export interface ScheduledEmail {
  id: string;
  subject: string;
  recipient: string;
  message: string;
  category: string;
  customCategory?: string;
  scheduledDate: string;
  scheduledTime: string;
  status: 'Pending' | 'Sent' | 'Failed';
}

export interface Task {
  id: string;
  action: string;
  timeline: string;
  timelineTime: string;
  note: string;
  remarks: 'Completed' | 'Pending';
}

export type EmailCategory = 
  | 'Accreditation'
  | 'Meeting'
  | 'Task'
  | 'Follow-up'
  | 'Custom';

export type TaskCategory = 
  | 'Task'
  | 'Meeting'
  | 'Accreditation'
  | 'Other';

export type Priority = 'Low' | 'Medium' | 'High';
