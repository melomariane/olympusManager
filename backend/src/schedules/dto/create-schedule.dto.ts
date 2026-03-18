import { Type } from 'class-transformer';
import { IsString, IsNotEmpty, IsDateString, IsOptional, IsArray, ValidateNested } from 'class-validator';

class SubtaskDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsOptional()
  status?: string;

  @IsDateString()
  @IsOptional()
  startDate?: string;

  @IsDateString()
  @IsOptional()
  endDate?: string;
}

export class CreateScheduleDto {
    @IsString()
    @IsNotEmpty()
    projectId: string;

    @IsString()
    @IsNotEmpty()
    milestone: string;

    @IsString()
    @IsNotEmpty()
    category: string;

    @IsDateString()
    @IsNotEmpty()
    startDate: string;

    @IsDateString()
    @IsNotEmpty()
    targetDate: string;

    @IsDateString()
    @IsOptional()
    actualEndDate?: string;

    @IsString()
    @IsOptional()
    status?: string;

    @IsOptional()
    progressPercent?: number;

    @IsString()
    @IsOptional()
    stages?: string; // CSV: kick off, desenvolvimento, entrega

    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => SubtaskDto)
    @IsOptional()
    subtasks?: SubtaskDto[];
}
