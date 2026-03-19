export interface Task {
  id?: number;
  title: string;
  description?: string;
  status: string;
  due?: string | null;
}

export interface UpdateStatusPayload {
  id: number;
  status: string;
}

export const TASK_STATUSES = ['started', 'in_progress', 'closed', 'pending'];
