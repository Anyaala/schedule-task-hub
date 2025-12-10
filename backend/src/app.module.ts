import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ScheduleModule } from '@nestjs/schedule';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { EmailsModule } from './emails/emails.module';
import { TasksModule } from './tasks/tasks.module';
import { MailerModule } from './mailer/mailer.module';
import { ScheduledEmail } from './types'; // Import ScheduledEmail from index.ts
import { Task } from './types/task.entity'; // Assuming Task entity is also here

@Module({
  imports: [
    ScheduleModule.forRoot(),
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'db.sqlite',
      entities: [ScheduledEmail, Task], // Add ScheduledEmail and Task to entities array
      synchronize: true,
    }),
    EmailsModule,
    TasksModule,
    MailerModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}