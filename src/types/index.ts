export interface Task {
  id: string;
  title: string;
  description: string;
  status: 'todo' | 'inprogress' | 'done';
  priority: 'low' | 'medium' | 'high';
  category: string;
  dueDate?: string;
  assignees: string[];
  comments: number;
  files: number;
  createdAt: string;
}

export interface TaskState {
  tasks: Task[];
  filters: {
    category: string;
    priority: string;
    dueDate: string;
  };
}

export interface RootState {
  tasks: TaskState;
}