import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm'; // New import
import { Task } from '../types/task.entity'; // New import
import { TasksController } from './tasks.controller';
import { TasksService } from './tasks.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([Task]), // Register entity for repository access
  ],
  controllers: [TasksController],
  providers: [TasksService]
})
export class TasksModule {}