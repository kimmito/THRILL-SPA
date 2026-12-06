import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { StaffService } from './staff.service';
import { StaffDto } from './staff.dto';
import { UserRole } from '../../../generated/prisma/enums';
import { Authorization } from '../auth/decorators/auth.decorator';
import { CreateStaffAdminDto, UpdateStaffAdminDto } from './dto/staff-admin.dto';

@Controller('staff')
export class StaffController {
  constructor(private readonly staffService: StaffService) {}

  @Get()
  getAll(): Promise<StaffDto[]> {
    return this.staffService.getAll();
  }

  @Get('by-service/:serviceId')
  getByServiceId(@Param('serviceId', ParseIntPipe) serviceId: number) {
    return this.staffService.getByServiceId(serviceId);
  }

  @Get('admin')
  @Authorization(UserRole.ADMIN)
  getAllForAdmin() {
    return this.staffService.getAllForAdmin();
  }

  @Post('admin/create')
  @Authorization(UserRole.ADMIN)
  createStaff(@Body() dto: CreateStaffAdminDto) {
    return this.staffService.createStaff(dto);
  }

  @Patch('admin/update/:staffId')
  @Authorization(UserRole.ADMIN)
  updateStaff(@Param('staffId', ParseIntPipe) staffId: number, @Body() dto: UpdateStaffAdminDto) {
    return this.staffService.updateStaff(staffId, dto);
  }

  @Delete('admin/delete/:staffId')
  @Authorization(UserRole.ADMIN)
  deleteStaff(@Param('staffId', ParseIntPipe) staffId: number) {
    return this.staffService.deleteStaff(staffId);
  }
}
