export type ProjectStatus = 'ACTIVE' | 'ARCHIVED';
export type TaskPriority = 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
export type TaskStatus = 'TODO' | 'IN_PROGRESS' | 'DONE';

export type User = {
  avatarInitials: string;
  email: string;
  id: string;
  name: string;
};

export type Project = {
  description: string;
  id: string;
  memberIds: string[];
  name: string;
  status: ProjectStatus;
};

export type Task = {
  assigneeId: string | null;
  description: string;
  dueDate: string | null;
  id: string;
  priority: TaskPriority;
  projectId: string;
  status: TaskStatus;
  title: string;
};
