import { PartialType } from '@nestjs/mapped-types';
import {
  IsInt,
  IsBoolean,
  IsISO8601,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
  MinLength,
} from 'class-validator';

export class CreateReviewDto {
  @IsString()
  @MinLength(2)
  @MaxLength(100)
  author!: string;

  @IsISO8601()
  date!: string;

  @IsInt()
  @Min(0)
  @Max(5)
  stars!: number;

  @IsString()
  @MinLength(1)
  @MaxLength(1000)
  text!: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  staffId?: number | null;

  @IsOptional()
  @IsString()
  imagePath?: string | null;

  @IsOptional()
  @IsInt()
  sortOrder?: number;

  @IsOptional()
  @IsBoolean()
  isVisible?: boolean;
}

export class UpdateReviewDto extends PartialType(CreateReviewDto) {}
