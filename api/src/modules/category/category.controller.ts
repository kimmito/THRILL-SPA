import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { CategoryService } from './category.service';
import { UserRole } from '../../../generated/prisma/enums';
import { Authorization } from '../auth/decorators/auth.decorator';
import { CreateCategoryAdminDto, UpdateCategoryAdminDto } from './dto/category-admin.dto';

@Controller('category')
export class CategoryController {
  constructor(private readonly categoryService: CategoryService) {}

  @Get()
  getAll() {
    return this.categoryService.getAll();
  }

  @Get('admin')
  @Authorization(UserRole.ADMIN)
  getAllForAdmin() {
    return this.categoryService.getAllForAdmin();
  }

  @Post('admin/create')
  @Authorization(UserRole.ADMIN)
  createCategory(@Body() dto: CreateCategoryAdminDto) {
    return this.categoryService.createCategory(dto);
  }

  @Patch('admin/update/:categoryId')
  @Authorization(UserRole.ADMIN)
  updateCategory(
    @Param('categoryId', ParseIntPipe) categoryId: number,
    @Body() dto: UpdateCategoryAdminDto
  ) {
    return this.categoryService.updateCategory(categoryId, dto);
  }

  @Delete('admin/delete/:categoryId')
  @Authorization(UserRole.ADMIN)
  deleteCategory(@Param('categoryId', ParseIntPipe) categoryId: number) {
    return this.categoryService.deleteCategory(categoryId);
  }
}
