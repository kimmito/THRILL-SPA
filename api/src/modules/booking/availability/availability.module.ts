import { Module } from '@nestjs/common';
import { AvailabilityService } from './availability.service';
import { AvailabilityController } from './availability.controller';
import { StaffModule } from '@src/modules/staff/staff.module';
import { UserModule } from '@src/modules/user/user.module';

@Module({
  controllers: [AvailabilityController],
  providers: [AvailabilityService],
  imports: [StaffModule, UserModule],
  exports: [AvailabilityService],
})
export class AvailabilityModule {}
