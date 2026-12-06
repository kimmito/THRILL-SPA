import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { ReviewsService } from './reviews.service';
import { UserRole } from '../../../generated/prisma/enums';
import { Authorization } from '../auth/decorators/auth.decorator';
import { CreateReviewDto, UpdateReviewDto } from './dto/reviews.dto';

@Controller('reviews')
export class ReviewsController {
  constructor(private readonly reviewsService: ReviewsService) {}

  @Get()
  getAll() {
    return this.reviewsService.getAll();
  }
  @Get('admin')
  @Authorization(UserRole.ADMIN)
  getAllForAdmin() {
    return this.reviewsService.getAllForAdmin();
  }
  @Post('admin/create')
  @Authorization(UserRole.ADMIN)
  createReview(@Body() dto: CreateReviewDto) {
    return this.reviewsService.createReview(dto);
  }

  @Patch('admin/update/:reviewId')
  @Authorization(UserRole.ADMIN)
  updateReview(@Param('reviewId', ParseIntPipe) reviewId: number, @Body() dto: UpdateReviewDto) {
    return this.reviewsService.updateReview(reviewId, dto);
  }

  @Delete('admin/delete/:reviewId')
  @Authorization(UserRole.ADMIN)
  deleteReview(@Param('reviewId', ParseIntPipe) reviewId: number) {
    return this.reviewsService.deleteReview(reviewId);
  }
}
