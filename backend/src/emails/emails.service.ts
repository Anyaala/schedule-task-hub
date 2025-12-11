import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ScheduledEmail } from '../types';
import { CreateEmailDto } from './dto/create-email.dto';
import { UpdateEmailDto } from './dto/update-email.dto';
import { MailerService } from '../mailer/mailer.service';
import { Cron, CronExpression } from '@nestjs/schedule';
import { EmailStatus } from '../types';

@Injectable()
export class EmailsService {
  private readonly logger = new Logger(EmailsService.name);

  constructor(
    @InjectRepository(ScheduledEmail)
    private emailsRepository: Repository<ScheduledEmail>,
    private mailerService: MailerService,
  ) {}

  create(createEmailDto: CreateEmailDto) {
    const email = this.emailsRepository.create(createEmailDto);
    return this.emailsRepository.save(email);
  }

  findAll() {
    return this.emailsRepository.find();
  }

  async findOne(id: string) {
    const email = await this.emailsRepository.findOne({ where: { id } });
    if (!email) throw new NotFoundException(`Email with ID ${id} not found`);
    return email;
  }

  async update(id: string, updateEmailDto: UpdateEmailDto) {
    const email = await this.emailsRepository.preload({
      id,
      ...updateEmailDto,
    });
    if (!email) throw new NotFoundException(`Email with ID ${id} not found`);
    return this.emailsRepository.save(email);
  }

  async remove(id: string) {
    const result = await this.emailsRepository.delete(id);
    if (result.affected === 0)
      throw new NotFoundException(`Email with ID ${id} not found`);
    return { message: `Email with ID ${id} has been successfully deleted.` };
  }

  // ----------------------------------------------------------------------
  // SEND EMAIL
  // ----------------------------------------------------------------------
  async sendScheduledEmail(email: ScheduledEmail) {
    try {
      const formattedMessage = email.message.replace(/\n/g, '<br>'); // Convert newlines to <br> tags
      await this.mailerService.sendEmail(email.recipient, email.subject, formattedMessage);
      await this.emailsRepository.update(email.id, { status: EmailStatus.SENT });
      this.logger.log(`Email sent to: ${email.recipient}`);
    } catch (error) {
      this.logger.error(`Failed to send email to ${email.recipient}:`, error);
      await this.emailsRepository.update(email.id, { status: EmailStatus.FAILED });
    }
  }

  // ----------------------------------------------------------------------
  // CRON JOB
  // ----------------------------------------------------------------------
  @Cron(CronExpression.EVERY_MINUTE)
  async handleCron() {
    this.logger.debug(`Checking for scheduled emails...`);

    const now = new Date();
    const pendingEmails = await this.emailsRepository.find({
      where: { status: EmailStatus.PENDING },
    });

    for (const email of pendingEmails) {
      const { scheduledDate, scheduledTime } = email;

      // SAFETY CHECK 1: missing fields
      if (!scheduledDate || !scheduledTime) {
        this.logger.error(`Email ID ${email.id} missing date or time. Skipping.`);
        continue;
      }

      // SAFETY CHECK 2: invalid formats
      if (!scheduledDate.includes('-') || !scheduledTime.includes(':')) {
        this.logger.error(`Email ID ${email.id} has invalid date/time format. Skipping.`);
        continue;
      }

      // SAFETY CHECK 3: safe parsing
      const [hourStr, minuteStr] = scheduledTime.split(':');
      const [yearStr, monthStr, dayStr] = scheduledDate.split('-');

      const hour = Number(hourStr);
      const minute = Number(minuteStr);
      const year = Number(yearStr);
      const month = Number(monthStr);
      const day = Number(dayStr);

      // SAFETY CHECK 4: ensure numbers
      if ([hour, minute, year, month, day].some(isNaN)) {
        this.logger.error(`Email ID ${email.id} has corrupt date/time values.`);
        continue;
      }

      // Construct the scheduled datetime
      const scheduled = new Date(year, month - 1, day, hour, minute);

      this.logger.debug(
        `Email ${email.id} scheduled for ${scheduled.toISOString()}; now: ${now.toISOString()}`
      );

      // Check if it's time
      if (scheduled <= now) {
        this.logger.log(`Triggering send for email ID: ${email.id}`);
        await this.sendScheduledEmail(email);
      }
    }
  }
}