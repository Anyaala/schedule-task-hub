import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ScheduledEmail } from '../types';
import { MailerModule } from '../mailer/mailer.module';
import { EmailsController } from './emails.controller'; // Import EmailsController
import { EmailsService } from './emails.service'; // Import EmailsService

@Module({
  imports: [TypeOrmModule.forFeature([ScheduledEmail]), MailerModule],
  controllers: [EmailsController],
  providers: [EmailsService],
})
export class EmailsModule {}