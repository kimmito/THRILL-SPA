import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateCategoryAdminDto, UpdateCategoryAdminDto } from './dto/category-admin.dto';

@Injectable()
export class CategoryService {
  constructor(private readonly prisma: PrismaService) {}

  async getAll() {
    return await this.prisma.client.category.findMany({
      orderBy: {
        sortOrder: 'asc',
      },
      select: {
        id: true,
        name: true,
        slug: true,
        sortOrder: true,
      },
    });
  }

  async getAllForAdmin() {
    return this.prisma.client.category.findMany({
      orderBy: { sortOrder: 'asc' },
    });
  }

  async createCategory(dto: CreateCategoryAdminDto) {
    return this.prisma.client.category.create({
      data: {
        name: dto.name,
        slug: dto.slug,
        sortOrder: dto.sortOrder ?? 0,
      },
    });
  }

  async updateCategory(categoryId: number, dto: UpdateCategoryAdminDto) {
    const category = await this.prisma.client.category.findUnique({
      where: { id: categoryId },
    });
    if (!category) {
      throw new NotFoundException('Категория не найдена');
    }

    return this.prisma.client.category.update({
      where: { id: categoryId },
      data: {
        ...(dto.name !== undefined ? { name: dto.name } : {}),
        ...(dto.slug !== undefined ? { slug: dto.slug } : {}),
        ...(dto.sortOrder !== undefined ? { sortOrder: dto.sortOrder } : {}),
      },
    });
  }

  async deleteCategory(categoryId: number) {
    const category = await this.prisma.client.category.findUnique({
      where: { id: categoryId },
      select: { id: true },
    });
    if (!category) {
      throw new NotFoundException('Категория не найдена');
    }

    const serviceCount = await this.prisma.client.service.count({
      where: { categoryId },
    });
    if (serviceCount > 0) {
      throw new BadRequestException('Нельзя удалить категорию, пока в ней есть услуги.');
    }

    return this.prisma.client.category.delete({ where: { id: categoryId } });
  }
}
