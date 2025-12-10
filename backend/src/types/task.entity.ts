import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
@Entity()
export class Task {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  action: string;

  @Column()
  timeline: string;

  @Column({ type: 'time', nullable: true })
  timelineTime: string;

  @Column({ nullable: true })
  note: string;

  @Column({ nullable: true })
  remarks: string;
}