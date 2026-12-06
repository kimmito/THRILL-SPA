import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '@src/prisma/prisma.service';
import { StaffDto } from './staff.dto';
import { CreateStaffAdminDto, UpdateStaffAdminDto } from './dto/staff-admin.dto';

@Injectable()
export class StaffService {
  constructor(private readonly prisma: PrismaService) {}
  async getAll(): Promise<StaffDto[]> {
    const staff = await this.prisma.client.staff.findMany({
      orderBy: {
        sortOrder: 'asc',
      },
      select: {
        id: true,
        name: true,
        photoPath: true,
        role: true,
        isActive: true,
        reviews: {
          orderBy: { date: 'desc' },
          select: {
            id: true,
            stars: true,
            date: true,
            author: true,
            text: true,
            imagePath: true,
          },
        },
        _count: {
          select: { reviews: true },
        },
      },
    });
    return staff.map(staff => this.toStaffDto(staff));
  }

  async getAllForAdmin() {
    const staff = await this.prisma.client.staff.findMany({
      orderBy: { sortOrder: 'asc' },
      select: {
        id: true,
        name: true,
        role: true,
        photoPath: true,
        isActive: true,
        sortOrder: true,
        staffServices: {
          select: {
            service: {
              select: { id: true, name: true },
            },
          },
        },
      },
    });
    return staff.map(({ staffServices, ...member }) => ({
      ...member,
      services: staffServices.map(({ service }) => service),
    }));
  }

  async createStaff(dto: CreateStaffAdminDto) {
    await this.validateServiceIds(dto.serviceIds);
    const staff = await this.prisma.client.staff.create({
      data: {
        name: dto.name,
        role: dto.role,
        photoPath: dto.photoPath,
        isActive: dto.isActive ?? true,
        sortOrder: dto.sortOrder ?? 0,
        ...(dto.serviceIds !== undefined
          ? {
              staffServices: {
                create: dto.serviceIds.map(serviceId => ({
                  service: { connect: { id: serviceId } },
                })),
              },
            }
          : {}),
      },
      select: {
        id: true,
        name: true,
        role: true,
        photoPath: true,
        isActive: true,
        sortOrder: true,
        staffServices: {
          select: {
            service: {
              select: { id: true, name: true },
            },
          },
        },
      },
    });
    const { staffServices, ...staffData } = staff;
    return {
      ...staffData,
      services: staffServices.map(({ service }) => service),
    };
  }

  async updateStaff(staffId: number, dto: UpdateStaffAdminDto) {
    const existingStaff = await this.prisma.client.staff.findUnique({
      where: { id: staffId },
    });
    if (!existingStaff) {
      throw new NotFoundException('Сотрудник не найден');
    }

    await this.validateServiceIds(dto.serviceIds);
    const updatedStaff = await this.prisma.client.staff.update({
      where: { id: staffId },
      data: {
        ...(dto.name !== undefined ? { name: dto.name } : {}),
        ...(dto.role !== undefined ? { role: dto.role } : {}),
        ...(dto.photoPath !== undefined ? { photoPath: dto.photoPath } : {}),
        ...(dto.isActive !== undefined ? { isActive: dto.isActive } : {}),
        ...(dto.sortOrder !== undefined ? { sortOrder: dto.sortOrder } : {}),
        ...(dto.serviceIds !== undefined
          ? {
              staffServices: {
                deleteMany: {},
                create: dto.serviceIds.map(serviceId => ({
                  service: { connect: { id: serviceId } },
                })),
              },
            }
          : {}),
      },
      select: {
        id: true,
        name: true,
        role: true,
        photoPath: true,
        isActive: true,
        sortOrder: true,
        staffServices: {
          select: {
            service: {
              select: { id: true, name: true },
            },
          },
        },
      },
    });
    const { staffServices, ...staffData } = updatedStaff;
    return {
      ...staffData,
      services: staffServices.map(({ service }) => service),
    };
  }

  async deleteStaff(staffId: number) {
    const staff = await this.prisma.client.staff.findUnique({
      where: { id: staffId },
      select: { id: true },
    });
    if (!staff) {
      throw new NotFoundException('Сотрудник не найден');
    }

    const appointmentCount = await this.prisma.client.appointment.count({
      where: { staffId },
    });
    if (appointmentCount > 0) {
      throw new BadRequestException(
        'Нельзя удалить сотрудника, у которого есть записи. Измените его статус на неактивный.'
      );
    }

    return this.prisma.client.staff.delete({ where: { id: staffId } });
  }

  private async validateServiceIds(serviceIds?: number[]) {
    if (!serviceIds?.length) return;

    const services = await this.prisma.client.service.findMany({
      where: { id: { in: serviceIds } },
      select: { id: true },
    });
    if (services.length !== serviceIds.length) {
      throw new NotFoundException('Одна или несколько выбранных услуг не найдены');
    }
  }

  async getByStaffId(staffId: number) {
    const staff = await this.prisma.client.staff.findUnique({
      where: {
        id: staffId,
        isActive: true,
      },
      select: {
        id: true,
        name: true,
        photoPath: true,
        role: true,
        isActive: true,
        reviews: {
          orderBy: { date: 'desc' },
          select: {
            id: true,
            stars: true,
            date: true,
            author: true,
            text: true,
            imagePath: true,
          },
        },
        _count: {
          select: { reviews: true },
        },
      },
    });
    if (!staff) {
      throw new NotFoundException('Мастер не найден');
    }
    return this.toStaffDto(staff);
  }
  async getByServiceId(serviceId: number) {
    const staff = await this.prisma.client.staff.findMany({
      where: {
        isActive: true,
        staffServices: {
          some: {
            serviceId,
          },
        },
      },
      orderBy: {
        sortOrder: 'asc',
      },
      select: {
        id: true,
        name: true,
        photoPath: true,
        role: true,
        isActive: true,
        reviews: {
          orderBy: { date: 'desc' },
          select: {
            id: true,
            stars: true,
            date: true,
            author: true,
            text: true,
            imagePath: true,
          },
        },
        _count: {
          select: { reviews: true },
        },
      },
    });
    if (!staff || staff.length === 0) {
      throw new NotFoundException(`Мастер не найден или не оказывает выбранную услугу`);
    }
    return staff.map(staffMember => this.toStaffDto(staffMember));
  }

  private toStaffDto(staff: {
    id: number;
    name: string;
    photoPath: string;
    role: string;
    isActive: boolean;
    reviews: Array<{ stars: number }>;
    _count: { reviews: number };
  }): StaffDto {
    const rating = staff.reviews.length
      ? staff.reviews.reduce((sum, review) => sum + review.stars, 0) / staff.reviews.length
      : null;

    return {
      id: staff.id,
      name: staff.name,
      photoPath: staff.photoPath,
      role: staff.role,
      isActive: staff.isActive,
      rating,
      reviewCount: staff._count.reviews,
      reviews: staff.reviews as StaffDto['reviews'],
    };
  }
}
