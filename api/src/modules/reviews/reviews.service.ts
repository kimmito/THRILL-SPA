import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '@src/prisma/prisma.service';
import { CreateReviewDto, UpdateReviewDto } from './dto/reviews.dto';

@Injectable()
export class ReviewsService {
  constructor(private readonly prisma: PrismaService) {}

  async getAll() {
    return this.prisma.client.review.findMany({
      where: { isVisible: true },
      orderBy: { sortOrder: 'asc' },
      select: {
        id: true,
        imagePath: true,
        stars: true,
        date: true,
        author: true,
        text: true,
      },
    });
  }

  async getAllForAdmin() {
    return this.prisma.client.review.findMany({
      orderBy: { sortOrder: 'asc' },
      include: {
        staff: {
          select: { name: true },
        },
      },
    });
  }

  async createReview(dto: CreateReviewDto) {
    return this.prisma.client.review.create({
      data: {
        author: dto.author,
        text: dto.text,
        staffId: dto.staffId,
        sortOrder: dto.sortOrder,
        imagePath: dto.imagePath,
        stars: dto.stars,
        date: new Date(dto.date),
        isVisible: dto.isVisible ?? true,
      },
    });
  }

  async updateReview(reviewId: number, dto: UpdateReviewDto) {
    const review = await this.prisma.client.review.findUnique({
      where: { id: reviewId },
    });

    if (!review) {
      throw new NotFoundException('Отзыв не найден');
    }

    return this.prisma.client.review.update({
      where: { id: reviewId },
      data: {
        ...(dto.author !== undefined ? { author: dto.author } : {}),
        ...(dto.text !== undefined ? { text: dto.text } : {}),
        ...(dto.staffId !== undefined ? { staffId: dto.staffId } : {}),
        ...(dto.sortOrder !== undefined ? { sortOrder: dto.sortOrder } : {}),
        ...(dto.imagePath !== undefined ? { imagePath: dto.imagePath } : {}),
        ...(dto.stars !== undefined ? { stars: dto.stars } : {}),
        ...(dto.date !== undefined ? { date: new Date(dto.date) } : {}),
        ...(dto.isVisible !== undefined ? { isVisible: dto.isVisible } : {}),
      },
    });
  }

  async deleteReview(reviewId: number) {
    return this.prisma.client.review.delete({
      where: { id: reviewId },
    });
  }
}
