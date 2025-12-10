// src/emails/entities.ts

import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
import {
  IsBoolean,
  IsDateString,
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
} from 'class-validator';

// ----------------- ENUMS -----------------

export enum EmailCategory {
  ACCREDITATION = 'Accreditation',
  MEETING = 'Meeting',
  TASK = 'Task',
  FOLLOW_UP = 'Follow-up',
  CUSTOM = 'Custom',
}

export enum EmailStatus {
  PENDING = 'pending',
  SENT = 'sent',
  FAILED = 'failed',
}

// TaskCategory and Priority enums are removed as per user's request to simplify Task entity
// If these enums are used elsewhere, they should be re-added.

// ----------------- ENTITIES -----------------

@Entity()
export class ScheduledEmail {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  subject: string;

  @Column()
  recipient: string;

  @Column('text')
  message: string;

  @Column({
    type: 'text',
    enum: EmailCategory,
  })
  category: EmailCategory;

  @Column()
  scheduledDate: string;

  @Column({ nullable: true })
  scheduledTime: string;

  @Column({
    type: 'text',
    default: EmailStatus.PENDING,
  })
  status: EmailStatus;
}

@Entity()
export class Task {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  action: string;

  @Column()
  timeline: string;

  @Column({ nullable: true })
  timelineTime: string;

  @Column({ nullable: true })
  note?: string;

  @Column({ nullable: true })
  remarks: string;
}

// ----------------- DTOs -----------------

export class CreateEmailDto {
  @IsString()
  subject: string;

  @IsEmail()
  recipient: string;

  @IsString()
  message: string;

  @IsEnum(EmailCategory)
  category: EmailCategory;

  @IsDateString()
  scheduledDate: string;

  @IsString()
  scheduledTime: string;
}

export class UpdateEmailDto {
  @IsOptional()
  @IsString()
  subject?: string;

  @IsOptional()
  @IsEmail()
  recipient?: string;

  @IsOptional()
  @IsString()
  message?: string;

  @IsOptional()
  @IsEnum(EmailCategory)
  category?: EmailCategory;

  @IsOptional()
  @IsDateString()
  scheduledDate?: string;

  @IsOptional()
  @IsString()
  scheduledTime?: string;

  @IsOptional()
  @IsEnum(EmailStatus)
  status?: EmailStatus;
}

export class CreateTaskDto {
  @IsString()
  action: string;

  @IsString()
  timeline: string;

  @IsOptional()
  @IsString()
  timelineTime?: string;

  @IsOptional()
  @IsString()
  note?: string;

  @IsOptional()
  @IsString()
  remarks?: string;
}

export class UpdateTaskDto {
  @IsOptional()
  @IsString()
  action?: string;

  @IsOptional()
  @IsString()
  timeline?: string;

  @IsOptional()
  @IsString()
  timelineTime?: string;

  @IsOptional()
  @IsString()
  note?: string;

  @IsOptional()
  @IsString()
  remarks?: string;
}