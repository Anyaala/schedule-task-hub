import { IsDateString, IsEmail, IsEnum, IsNotEmpty, IsString } from 'class-validator';
import { EmailCategory, EmailStatus } from '../../types'; // Import EmailStatus

export class CreateEmailDto {
  @IsNotEmpty()
  @IsString()
  subject: string;

  @IsNotEmpty()
  @IsEmail()
  recipient: string;

  @IsNotEmpty()
  @IsString()
  message: string;

  @IsEnum(EmailCategory)
  category: EmailCategory;

  @IsNotEmpty()
  @IsDateString()
  scheduledDate: string;

  @IsNotEmpty()
  @IsString()
  scheduledTime: string;

  @IsEnum(EmailStatus)
  status: EmailStatus; // Add status field
}