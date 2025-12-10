import { IsString, IsOptional, IsDateString } from 'class-validator';

export class CreateTaskDto {
  @IsString()
  title: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsDateString()
  dueDate?: Date;

  @IsOptional()
  @IsString()
  action?: string;

  @IsOptional()
  @IsString()
  timeline?: string;

  @IsOptional()
  @IsString() // Assuming time will be passed as a string, e.g., "14:30"
  timelineTime?: string;

  @IsOptional()
  @IsString()
  note?: string;

  @IsOptional()
  @IsString()
  remarks?: string;
}