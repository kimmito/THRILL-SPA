import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { Request } from 'express';
import { UserRole } from '../../../../generated/prisma/enums';
import { Authorization } from '@src/modules/auth/decorators/auth.decorator';
import { Authorized } from '@src/modules/auth/decorators/authorized.decorator';
import { OptionalAuthGuard } from '@src/modules/auth/guards/optional-auth.guard';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { RescheduleAppointmentDto } from './dto/reschedule-appointment.dto';
import { CreateAdminAppointmentDto, UpdateAdminAppointmentDto } from './dto/admin-appointment.dto';
import { AppointmentsService } from './appointment.service';

@Controller('appointments')
export class AppointmentsController {
  constructor(private readonly appointmentsService: AppointmentsService) {}

  @Post()
  @UseGuards(OptionalAuthGuard)
  createAppointment(@Body() dto: CreateAppointmentDto, @Req() req: Request) {
    return this.appointmentsService.createAppointment(dto, req.user);
  }

  @Get('my')
  @Authorization()
  getMyAppointments(@Authorized('id') userId: string) {
    return this.appointmentsService.getMyAppointments(userId);
  }

  @Patch('cancel/:appointmentId')
  @Authorization()
  cancelAppointment(
    @Authorized('id') userId: string,
    @Param('appointmentId', ParseIntPipe) appointmentId: number
  ) {
    return this.appointmentsService.cancelAppointment(userId, appointmentId);
  }

  @Patch('reschedule/:appointmentId')
  @Authorization()
  rescheduleMyAppointment(
    @Authorized('id') userId: string,
    @Param('appointmentId', ParseIntPipe) appointmentId: number,
    @Body() dto: RescheduleAppointmentDto
  ) {
    return this.appointmentsService.rescheduleMyAppointment(appointmentId, userId, dto);
  }

  @Patch('guest/cancel/:appointmentId')
  cancelGuestAppointment(
    @Param('appointmentId', ParseIntPipe) appointmentId: number,
    @Query('token') token: string
  ) {
    return this.appointmentsService.cancelGuestAppointment(appointmentId, token);
  }

  @Get('admin/all')
  @Authorization(UserRole.ADMIN)
  getAllAppointments() {
    return this.appointmentsService.getAllAppointments();
  }

  @Patch('admin/cancel/:appointmentId')
  @Authorization(UserRole.ADMIN)
  cancelAppointmentAsAdmin(@Param('appointmentId', ParseIntPipe) appointmentId: number) {
    return this.appointmentsService.cancelAppointmentAsAdmin(appointmentId);
  }

  @Patch('admin/update/:appointmentId')
  @Authorization(UserRole.ADMIN)
  updateAppointmentAsAdmin(
    @Param('appointmentId', ParseIntPipe) appointmentId: number,
    @Body() dto: UpdateAdminAppointmentDto
  ) {
    return this.appointmentsService.updateAppointmentAsAdmin(appointmentId, dto);
  }

  @Patch('admin/reschedule/:appointmentId')
  @Authorization(UserRole.ADMIN)
  rescheduleAppointment(
    @Param('appointmentId', ParseIntPipe) appointmentId: number,
    @Body() dto: RescheduleAppointmentDto
  ) {
    return this.appointmentsService.rescheduleAppointment(appointmentId, dto);
  }

  @Post('admin/create')
  @Authorization(UserRole.ADMIN)
  createAppointmentAsAdmin(@Body() dto: CreateAdminAppointmentDto) {
    return this.appointmentsService.createAppointmentAsAdmin(dto);
  }
}
