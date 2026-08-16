import type { Project, Task, TaskStatus, User } from '../types/domain';

export const currentUserId = 'user-john';

export const users: User[] = [
  { avatarInitials: 'JD', email: 'john@example.com', id: currentUserId, name: 'John Doe' },
  { avatarInitials: 'AM', email: 'alex@example.com', id: 'user-alex', name: 'Alex Morgan' },
  { avatarInitials: 'SK', email: 'sara@example.com', id: 'user-sara', name: 'Sara Khan' },
];

export const projects: Project[] = [
  {
    description: 'Refresh the storefront, product experience, and checkout flow.',
    id: 'ecommerce-website',
    memberIds: [currentUserId, 'user-alex', 'user-sara'],
    name: 'E-commerce Website',
    status: 'ACTIVE',
  },
  {
    description: 'Plan and ship the companion mobile experience.',
    id: 'mobile-application',
    memberIds: [currentUserId, 'user-alex'],
    name: 'Mobile Application',
    status: 'ACTIVE',
  },
  {
    description: 'Experiment with a clearer, faster onboarding flow.',
    id: 'onboarding-experiment',
    memberIds: [currentUserId, 'user-sara'],
    name: 'Onboarding experiment',
    status: 'ARCHIVED',
  },
];

export const tasks: Task[] = [
  {
    assigneeId: 'user-alex',
    description: 'Build an accessible email/password screen from the approved layout.',
    dueDate: '2026-08-18',
    id: 'task-login',
    priority: 'HIGH',
    projectId: 'ecommerce-website',
    status: 'IN_PROGRESS',
    title: 'Create login page',
  },
  {
    assigneeId: 'user-sara',
    description: 'Design the responsive product detail view and document handoff states.',
    dueDate: '2026-08-22',
    id: 'task-product-page',
    priority: 'MEDIUM',
    projectId: 'ecommerce-website',
    status: 'TODO',
    title: 'Design product page',
  },
  {
    assigneeId: currentUserId,
    description: 'Review the first migration, indexes, and seed data together.',
    dueDate: '2026-08-15',
    id: 'task-schema',
    priority: 'URGENT',
    projectId: 'ecommerce-website',
    status: 'DONE',
    title: 'Create database schema',
  },
  {
    assigneeId: currentUserId,
    description: 'Map primary navigation, project context, and the task list.',
    dueDate: '2026-08-26',
    id: 'task-navigation',
    priority: 'HIGH',
    projectId: 'mobile-application',
    status: 'TODO',
    title: 'Define app navigation',
  },
  {
    assigneeId: 'user-alex',
    description: 'Create an accessible empty state before adding drag-and-drop.',
    dueDate: null,
    id: 'task-board',
    priority: 'LOW',
    projectId: 'mobile-application',
    status: 'IN_PROGRESS',
    title: 'Prototype the task board',
  },
];

export function getProject(projectId: string | undefined): Project | undefined {
  return projects.find((project) => project.id === projectId);
}

export function getTask(taskId: string | undefined): Task | undefined {
  return tasks.find((task) => task.id === taskId);
}

export function getUser(userId: string | null): User | undefined {
  return users.find((user) => user.id === userId);
}

export function getProjectTasks(projectId: string): Task[] {
  return tasks.filter((task) => task.projectId === projectId);
}

export function getTaskCountByStatus(projectId: string, status: TaskStatus): number {
  return getProjectTasks(projectId).filter((task) => task.status === status).length;
}
