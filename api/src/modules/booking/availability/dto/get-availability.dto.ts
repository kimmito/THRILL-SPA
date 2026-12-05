import { Type } from 'class-transformer';
import { IsInt, IsISO8601, IsOptional, Max, Min } from 'class-validator';

export class GetAvailabilityDto {
  @Type(() => Number)
  @IsInt({ message: 'serviceId должен быть числом' })
  @Min(1, { message: 'serviceId должен быть больше 0' })
  serviceId!: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'staffId должен быть числом' })
  @Min(1, { message: 'staffId должен быть больше 0' })
  staffId?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'durationMinutes должно быть целым числом' })
  @Min(1)
  @Max(1440)
  durationMinutes?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'excludeAppointmentId должно быть целым числом' })
  @Min(1)
  excludeAppointmentId?: number;

  @IsISO8601({ strict: true }, { message: 'Дата должна быть в формате ISO 8601' })
  date!: string;
}
