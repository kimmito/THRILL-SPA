import { Controller, Get, Query } from '@nestjs/common';
import { UserRole } from '../../../../generated/prisma/enums';
import { Authorization } from '@src/modules/auth/decorators/auth.decorator';
import { AvailabilityService } from './availability.service';
import { GetAvailableDatesDto } from './dto/get-available-dates.dto';
import { GetAvailabilityDto } from './dto/get-availability.dto';

@Controller('booking/availability')
export class AvailabilityController {
  constructor(private readonly availabilityService: AvailabilityService) {}
  @Get('dates')
  getAvailableDates(@Query() dto: GetAvailableDatesDto) {
    return this.availabilityService.getAvailableDates(dto);
  }

  @Get()
  getAvailableSlots(@Query() dto: GetAvailabilityDto) {
    return this.availabilityService.getAvailableSlots(dto);
  }

  @Get('admin/dates')
  @Authorization(UserRole.ADMIN)
  getAdminAvailableDates(@Query() dto: GetAvailableDatesDto) {
    return this.availabilityService.getAvailableDates(dto, dto.excludeAppointmentId);
  }

  @Get('admin/slots')
  @Authorization(UserRole.ADMIN)
  getAdminAvailableSlots(@Query() dto: GetAvailabilityDto) {
    return this.availabilityService.getAvailableSlots(dto, dto.excludeAppointmentId);
  }
}
