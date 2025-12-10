import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
import { EmailCategory } from './index'; // Assuming index.ts is in the same directory

@Entity()
export class ScheduledEmail {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  subject: string;

  @Column()
  recipient: string;

  @Column()
  message: string;

  @Column({ type: 'text' }) // Changed from 'enum' to 'text'
  category: EmailCategory;

  @Column({ type: 'date' })
  scheduledDate: string;

  @Column({ type: 'time' })
  scheduledTime: string;

  @Column({ default: 'pending' })
  status: string; // e.g., 'pending', 'sent', 'failed'
}