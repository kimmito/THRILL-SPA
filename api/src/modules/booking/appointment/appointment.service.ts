import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { createHash, randomBytes } from 'node:crypto';
import { User } from '../../../../generated/prisma/client';
import { AppointmentStatus } from '../../../../generated/prisma/enums';
import { PrismaService } from '@src/prisma/prisma.service';
import { AvailabilityService } from '../availability/availability.service';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { RescheduleAppointmentDto } from './dto/reschedule-appointment.dto';
import { CreateAdminAppointmentDto, UpdateAdminAppointmentDto } from './dto/admin-appointment.dto';
import { REQUIRE_AUTH_FOR_BOOKING } from '@src/config/booking.config';

const ACTIVE_STATUSES: AppointmentStatus[] = [
  AppointmentStatus.PENDING,
  AppointmentStatus.CONFIRMED,
];
const CANCELLATION_WINDOW_MS = 2 * 60 * 60 * 1000;

@Injectable()
export class AppointmentsService {
  constructor(
    private readonly service: PrismaService,
    private readonly availabilityService: AvailabilityService
  ) {}

  async getMyAppointments(userId: string) {
    return this.service.client.appointment.findMany({
      where: { userId },
      orderBy: { startAt: 'desc' },
    });
  }

  async getAllAppointments() {
    return this.service.client.appointment.findMany({
      orderBy: { startAt: 'desc' },
    });
  }

  async cancelAppointment(userId: string, appointmentId: number) {
    const appointment = await this.service.client.appointment.findFirst({
      where: {
        id: appointmentId,
        userId,
        status: { in: ACTIVE_STATUSES },
      },
    });

    if (!appointment) {
      throw new NotFoundException('Запись не найдена');
    }

    this.assertCancellationAllowed(appointment.startAt);
    return this.cancelOwnedAppointment(appointmentId, userId);
  }

  async cancelGuestAppointment(appointmentId: number, token: string) {
    const appointment = await this.service.client.appointment.findFirst({
      where: {
        id: appointmentId,
        guestCancellationTokenHash: this.hashToken(token),
        status: { in: ACTIVE_STATUSES },
      },
    });

    if (!appointment) {
      throw new NotFoundException('Запись не найдена');
    }

    this.assertCancellationAllowed(appointment.startAt);

    const result = await this.service.client.appointment.updateMany({
      where: {
        id: appointmentId,
        guestCancellationTokenHash: this.hashToken(token),
        status: { in: ACTIVE_STATUSES },
      },
      data: { status: 'CANCELLED' },
    });

    if (result.count !== 1) {
      throw new ConflictException('Запись уже недоступна для отмены');
    }

    return this.service.client.appointment.findUniqueOrThrow({
      where: { id: appointmentId },
    });
  }

  async createAppointmentAsAdmin(dto: CreateAdminAppointmentDto) {
    const service = await this.availabilityService.getBookableService(dto.serviceId);
    const staff = await this.getBookableStaff(service.id, dto.staffId);
    const startAt = new Date(dto.startAt);
    const durationMinutes = dto.durationMinutes ?? service.durationMinutes;
    const status = dto.status ?? AppointmentStatus.PENDING;
    const endAt = ACTIVE_STATUSES.includes(status)
      ? await this.availabilityService.assertSlotAvailableWithDuration(
          service.id,
          staff.id,
          startAt,
          durationMinutes
        )
      : this.getEndAt(startAt, durationMinutes);

    try {
      return await this.service.client.appointment.create({
        data: {
          name: dto.name,
          phone: this.normalizePhone(dto.phone),
          guestEmail: dto.guestEmail,
          staffId: staff.id,
          serviceId: service.id,
          startAt,
          endAt,
          status,
          comment: dto.comment,
          serviceNameSnapshot: service.name,
          staffNameSnapshot: staff.name,
          priceSnapshot: dto.price ?? service.price,
          durationMinutesSnapshot: durationMinutes,
        },
      });
    } catch (error: unknown) {
      if (this.isAppointmentOverlapError(error)) {
        throw new ConflictException('Выбранное время уже занято');
      }
      throw error;
    }
  }

  async updateAppointmentAsAdmin(appointmentId: number, dto: UpdateAdminAppointmentDto) {
    const appointment = await this.service.client.appointment.findUnique({
      where: { id: appointmentId },
    });

    if (!appointment) {
      throw new NotFoundException('Запись не найдена');
    }

    const serviceId = dto.serviceId ?? appointment.serviceId;
    const staffId = dto.staffId ?? appointment.staffId;
    const startAt = dto.startAt ? new Date(dto.startAt) : appointment.startAt;
    const nextStatus = dto.status ?? appointment.status;
    const serviceChanged = serviceId !== appointment.serviceId;
    const staffChanged = staffId !== appointment.staffId;
    const scheduleChanged =
      dto.startAt !== undefined ||
      serviceChanged ||
      staffChanged ||
      dto.durationMinutes !== undefined;
    const needsAvailabilityCheck =
      scheduleChanged ||
      (ACTIVE_STATUSES.includes(nextStatus) && !ACTIVE_STATUSES.includes(appointment.status));

    let service: Awaited<ReturnType<AvailabilityService['getBookableService']>> | undefined;
    let staff: Awaited<ReturnType<AppointmentsService['getBookableStaff']>> | undefined;
    let durationMinutes = dto.durationMinutes ?? appointment.durationMinutesSnapshot;
    let endAt = appointment.endAt;

    if (needsAvailabilityCheck) {
      service = await this.availabilityService.getBookableService(serviceId);
      staff = await this.getBookableStaff(serviceId, staffId);
      if (serviceChanged && dto.durationMinutes === undefined) {
        durationMinutes = service.durationMinutes;
      }

      endAt = ACTIVE_STATUSES.includes(nextStatus)
        ? await this.availabilityService.assertSlotAvailableWithDuration(
            serviceId,
            staffId,
            startAt,
            durationMinutes,
            appointment.id
          )
        : this.getEndAt(startAt, durationMinutes);
    }

    const data = {
      ...(dto.name !== undefined ? { name: dto.name.trim() } : {}),
      ...(dto.phone !== undefined ? { phone: this.normalizePhone(dto.phone) } : {}),
      ...(dto.guestEmail !== undefined ? { guestEmail: dto.guestEmail } : {}),
      ...(dto.comment !== undefined ? { comment: dto.comment } : {}),
      ...(dto.status !== undefined ? { status: dto.status } : {}),
      ...(needsAvailabilityCheck
        ? { startAt, endAt, durationMinutesSnapshot: durationMinutes }
        : {}),
      ...(serviceChanged && service
        ? {
            serviceId,
            serviceNameSnapshot: service.name,
            priceSnapshot: dto.price ?? service.price,
          }
        : dto.price !== undefined
          ? { priceSnapshot: dto.price }
          : {}),
      ...(staffChanged && staff ? { staffId, staffNameSnapshot: staff.name } : {}),
    };

    try {
      return await this.service.client.appointment.update({
        where: { id: appointmentId },
        data,
      });
    } catch (error: unknown) {
      if (this.isAppointmentOverlapError(error)) {
        throw new ConflictException('Новое время пересекается с другой записью');
      }
      throw error;
    }
  }

  async cancelAppointmentAsAdmin(appointmentId: number) {
    const result = await this.service.client.appointment.updateMany({
      where: {
        id: appointmentId,
        status: { in: ACTIVE_STATUSES },
      },
      data: { status: AppointmentStatus.CANCELLED },
    });

    if (result.count !== 1) {
      throw new NotFoundException('Активная запись не найдена');
    }

    return this.service.client.appointment.findUniqueOrThrow({
      where: { id: appointmentId },
    });
  }

  async rescheduleAppointment(appointmentId: number, dto: RescheduleAppointmentDto) {
    const appointment = await this.service.client.appointment.findFirst({
      where: {
        id: appointmentId,
        status: { in: ACTIVE_STATUSES },
      },
    });

    if (!appointment) {
      throw new NotFoundException('Запись не найдена или недоступна для переноса');
    }

    const startAt = new Date(dto.startAt);
    const endAt = await this.availabilityService.assertSlotAvailableWithDuration(
      appointment.serviceId,
      appointment.staffId,
      startAt,
      appointment.durationMinutesSnapshot,
      appointment.id
    );

    return this.saveRescheduledAppointment(appointment.id, startAt, endAt);
  }

  async rescheduleMyAppointment(
    appointmentId: number,
    userId: string,
    dto: RescheduleAppointmentDto
  ) {
    const appointment = await this.service.client.appointment.findFirst({
      where: {
        id: appointmentId,
        userId,
        status: { in: ACTIVE_STATUSES },
      },
    });

    if (!appointment) {
      throw new NotFoundException('Запись не найдена или недоступна для переноса');
    }

    if (appointment.startAt.getTime() - Date.now() < CANCELLATION_WINDOW_MS) {
      throw new ConflictException('Нельзя перенести запись менее чем за 2 часа');
    }

    const startAt = new Date(dto.startAt);
    const endAt = await this.availabilityService.assertSlotAvailableWithDuration(
      appointment.serviceId,
      appointment.staffId,
      startAt,
      appointment.durationMinutesSnapshot,
      appointment.id
    );

    return this.saveRescheduledAppointment(appointment.id, startAt, endAt);
  }

  private async saveRescheduledAppointment(appointmentId: number, startAt: Date, endAt: Date) {
    try {
      return await this.service.client.appointment.update({
        where: { id: appointmentId },
        data: { startAt, endAt },
      });
    } catch (error: unknown) {
      if (this.isAppointmentOverlapError(error)) {
        throw new ConflictException('Новое время уже занято');
      }
      throw error;
    }
  }

  private async getBookableStaff(serviceId: number, staffId: number) {
    const staff = await this.service.client.staff.findFirst({
      where: {
        id: staffId,
        isActive: true,
        staffServices: { some: { serviceId } },
      },
    });

    if (!staff) {
      throw new NotFoundException('Сотрудник не оказывает услугу или недоступен');
    }

    return staff;
  }

  private getEndAt(startAt: Date, durationMinutes: number) {
    if (Number.isNaN(startAt.getTime())) {
      throw new BadRequestException('Укажите корректные дату и время');
    }
    if (!Number.isInteger(durationMinutes) || durationMinutes < 1 || durationMinutes > 1440) {
      throw new BadRequestException('Длительность услуги должна быть от 1 до 1440 минут');
    }

    return new Date(startAt.getTime() + durationMinutes * 60_000);
  }

  async createAppointment(dto: CreateAppointmentDto, user?: User) {
    if (REQUIRE_AUTH_FOR_BOOKING && !user?.id) {
      throw new UnauthorizedException('Для записи необходимо войти в аккаунт');
    }

    if (!user?.id && !dto.guestEmail) {
      throw new BadRequestException('Для гостевой записи необходимо указать email');
    }

    const phone = dto.phone ? this.normalizePhone(dto.phone) : user?.phoneNumber?.trim();
    if (!phone) {
      throw new BadRequestException('Необходимо указать номер телефона');
    }

    if (user?.id && user.phoneNumber !== phone) {
      await this.service.client.user.update({
        where: { id: user.id },
        data: { phoneNumber: phone },
      });
    }

    const service = await this.availabilityService.getBookableService(dto.serviceId);
    const staff = await this.service.client.staff.findFirst({
      where: {
        id: dto.staffId,
        isActive: true,
        staffServices: { some: { serviceId: dto.serviceId } },
      },
    });

    if (!staff) {
      throw new NotFoundException('Сотрудник не найден или не доступен для записи');
    }

    const startAt = new Date(dto.startAt);
    const endAt = await this.availabilityService.assertSlotAvailable(
      dto.serviceId,
      dto.staffId,
      startAt
    );
    const cancellationToken = user ? undefined : randomBytes(32).toString('hex');

    try {
      const appointment = await this.service.client.appointment.create({
        data: {
          name: dto.name,
          phone,
          userId: user?.id,
          guestEmail: user ? undefined : dto.guestEmail,
          guestCancellationTokenHash: cancellationToken
            ? this.hashToken(cancellationToken)
            : undefined,
          staffId: dto.staffId,
          serviceId: dto.serviceId,
          startAt,
          endAt,
          status: AppointmentStatus.PENDING,
          comment: dto.comment,
          serviceNameSnapshot: service.name,
          staffNameSnapshot: staff.name,
          priceSnapshot: service.price,
          durationMinutesSnapshot: service.durationMinutes,
        },
      });

      return {
        appointment,
        ...(cancellationToken ? { cancellationToken } : {}),
      };
    } catch (error: unknown) {
      if (this.isAppointmentOverlapError(error)) {
        throw new ConflictException('Выбранное время уже занято');
      }
      throw error;
    }
  }

  private async cancelOwnedAppointment(appointmentId: number, userId: string) {
    const result = await this.service.client.appointment.updateMany({
      where: {
        id: appointmentId,
        userId,
        status: { in: ACTIVE_STATUSES },
      },
      data: { status: 'CANCELLED' },
    });

    if (result.count !== 1) {
      throw new ConflictException('Запись уже недоступна для отмены');
    }

    return this.service.client.appointment.findUniqueOrThrow({
      where: { id: appointmentId },
    });
  }

  private assertCancellationAllowed(startAt: Date) {
    if (startAt.getTime() <= Date.now()) {
      throw new ConflictException('Нельзя отменить запись, которая уже началась');
    }
    if (startAt.getTime() - Date.now() < CANCELLATION_WINDOW_MS) {
      throw new ConflictException('Нельзя отменить запись менее чем за 2 часа');
    }
  }

  private hashToken(token: string): string {
    return createHash('sha256').update(token).digest('hex');
  }

  private normalizePhone(phone: string): string {
    return `+${phone.replace(/\D/g, '')}`;
  }

  private isAppointmentOverlapError(error: unknown): boolean {
    return (
      typeof error === 'object' &&
      error !== null &&
      'code' in error &&
      error.code === 'P2004' &&
      'meta' in error &&
      typeof error.meta === 'object' &&
      error.meta !== null &&
      'constraint' in error.meta &&
      error.meta.constraint === 'appointments_staff_active_time_no_overlap'
    );
  }
}
