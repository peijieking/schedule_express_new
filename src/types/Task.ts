export interface Task {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  tag: Tag;
  createdAt: string;
  updatedAt: string;
}

export type Tag = 'work' | 'personal' | 'shopping' | 'study';

export type Filter = 'all' | 'active' | 'completed';
