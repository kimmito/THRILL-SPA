import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateServiceAdminDto, UpdateServiceAdminDto } from './dto/service-admin.dto';

@Injectable()
export class ServiceService {
  constructor(private readonly prisma: PrismaService) {}

  async getAll() {
    return await this.prisma.client.service.findMany({
      where: {
        isActive: true,
      },
      orderBy: {
        sortOrder: 'asc',
      },
      select: {
        id: true,
        name: true,
        slug: true,
        isActive: true,
        sortOrder: true,
        price: true,
        durationMinutes: true,
        isBookable: true,
        createdAt: true,
        updatedAt: true,
        categoryId: true,
      },
    });
  }

  async getAllForAdmin() {
    return this.prisma.client.service.findMany({
      orderBy: { sortOrder: 'asc' },
    });
  }

  async createService(dto: CreateServiceAdminDto) {
    return this.prisma.client.service.create({
      data: {
        name: dto.name,
        slug: dto.slug,
        categoryId: dto.categoryId,
        price: dto.price,
        durationMinutes: dto.durationMinutes,
        isActive: dto.isActive ?? true,
        isBookable: dto.isBookable ?? true,
        sortOrder: dto.sortOrder ?? 0,
      },
    });
  }

  async updateService(serviceId: number, dto: UpdateServiceAdminDto) {
    const service = await this.prisma.client.service.findUnique({
      where: { id: serviceId },
    });
    if (!service) {
      throw new NotFoundException('Услуга не найдена');
    }

    return this.prisma.client.service.update({
      where: { id: serviceId },
      data: {
        ...(dto.name !== undefined ? { name: dto.name } : {}),
        ...(dto.slug !== undefined ? { slug: dto.slug } : {}),
        ...(dto.categoryId !== undefined ? { categoryId: dto.categoryId } : {}),
        ...(dto.price !== undefined ? { price: dto.price } : {}),
        ...(dto.durationMinutes !== undefined ? { durationMinutes: dto.durationMinutes } : {}),
        ...(dto.isActive !== undefined ? { isActive: dto.isActive } : {}),
        ...(dto.isBookable !== undefined ? { isBookable: dto.isBookable } : {}),
        ...(dto.sortOrder !== undefined ? { sortOrder: dto.sortOrder } : {}),
      },
    });
  }

  async deleteService(serviceId: number) {
    const service = await this.prisma.client.service.findUnique({
      where: { id: serviceId },
      select: { id: true },
    });
    if (!service) {
      throw new NotFoundException('Услуга не найдена');
    }

    const appointmentCount = await this.prisma.client.appointment.count({
      where: { serviceId },
    });
    if (appointmentCount > 0) {
      throw new BadRequestException(
        'Нельзя удалить услугу, у которой есть записи. Измените её статус на неактивный.'
      );
    }

    return this.prisma.client.service.delete({ where: { id: serviceId } });
  }

  async getByCategoryId(categoryId: number) {
    return await this.prisma.client.service.findMany({
      orderBy: {
        sortOrder: 'asc',
      },
      where: {
        categoryId: categoryId,
      },
      select: {
        id: true,
        name: true,
        slug: true,
        sortOrder: true,
        price: true,
        durationMinutes: true,
        isActive: true,
        isBookable: true,
        createdAt: true,
        updatedAt: true,
        categoryId: true,
      },
    });
  }

  async getBySlug(slug: string) {
    return await this.prisma.client.service.findFirst({
      where: {
        slug,
      },
      select: {
        id: true,
        name: true,
        slug: true,
        sortOrder: true,
        price: true,
        durationMinutes: true,
        isActive: true,
        isBookable: true,
        createdAt: true,
        updatedAt: true,
        categoryId: true,
      },
    });
  }
}
