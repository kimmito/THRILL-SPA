import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { ServiceService } from './service.service';
import { UserRole } from '../../../generated/prisma/enums';
import { Authorization } from '../auth/decorators/auth.decorator';
import { CreateServiceAdminDto, UpdateServiceAdminDto } from './dto/service-admin.dto';

@Controller('service')
export class ServiceController {
  constructor(private readonly serviceService: ServiceService) {}

  @Get()
  getAll() {
    return this.serviceService.getAll();
  }

  @Get('admin')
  @Authorization(UserRole.ADMIN)
  getAllForAdmin() {
    return this.serviceService.getAllForAdmin();
  }

  @Post('admin/create')
  @Authorization(UserRole.ADMIN)
  createService(@Body() dto: CreateServiceAdminDto) {
    return this.serviceService.createService(dto);
  }

  @Patch('admin/update/:serviceId')
  @Authorization(UserRole.ADMIN)
  updateService(
    @Param('serviceId', ParseIntPipe) serviceId: number,
    @Body() dto: UpdateServiceAdminDto
  ) {
    return this.serviceService.updateService(serviceId, dto);
  }

  @Delete('admin/delete/:serviceId')
  @Authorization(UserRole.ADMIN)
  deleteService(@Param('serviceId', ParseIntPipe) serviceId: number) {
    return this.serviceService.deleteService(serviceId);
  }

  @Get('category/:categoryId')
  getByCategoryId(@Param('categoryId') categoryId: string) {
    return this.serviceService.getByCategoryId(Number(categoryId));
  }

  @Get(':slug')
  getBySlug(@Param('slug') slug: string) {
    return this.serviceService.getBySlug(slug);
  }
}
