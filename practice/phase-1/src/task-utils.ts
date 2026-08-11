export const taskStatuses = ['TODO', 'IN_PROGRESS', 'DONE'] as const;
export type TaskStatus = (typeof taskStatuses)[number];

export const taskPriorities = ['LOW', 'MEDIUM', 'HIGH', 'URGENT'] as const;
export type TaskPriority = (typeof taskPriorities)[number];

export interface Task {
  id: string;
  title: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: string | null;
  assigneeName: string | null;
}

export interface TaskFilters {
  status?: TaskStatus;
  priority?: TaskPriority;
  assigneeName?: string;
}

export function countByStatus(tasks: readonly Task[]): Record<TaskStatus, number> {
  const counts: Record<TaskStatus, number> = {
    TODO: 0,
    IN_PROGRESS: 0,
    DONE: 0,
  };

  for (const task of tasks) {
    counts[task.status] += 1;
  }

  return counts;
}

export function countByPriority(
  tasks: readonly Task[],
): Record<TaskPriority, number> {
  const counts: Record<TaskPriority, number> = {
    LOW: 0,
    MEDIUM: 0,
    HIGH: 0,
    URGENT: 0,
  };

  for (const task of tasks) {
    counts[task.priority] += 1;
  }

  return counts;
}
export function completedPercentage(tasks: readonly Task[]): number {
  if (tasks.length === 0) {
    return 0;
  }

  const completedTasks = tasks.filter(
    (task) => task.status === 'DONE',
  ).length;

  return (completedTasks / tasks.length) * 100;
}

export function filterTasks(tasks: readonly Task[], filters: TaskFilters): Task[] {
  return tasks.filter((task) => {
    const hasMatchingStatus = !filters.status || task.status === filters.status;
    const hasMatchingPriority = !filters.priority || task.priority === filters.priority;
    const hasMatchingAssignee =
      !filters.assigneeName || task.assigneeName?.toLowerCase() === filters.assigneeName.toLowerCase();

    return hasMatchingStatus && hasMatchingPriority && hasMatchingAssignee;
  });
}

export function sortByDueDate(tasks: readonly Task[]): Task[] {
  return [...tasks].sort((left, right) => {
    if (left.dueDate === null) {
      return 1;
    }

    if (right.dueDate === null) {
      return -1;
    }

    return left.dueDate.localeCompare(right.dueDate);
  });
}

// A task due today is not overdue.
// It becomes overdue only after its due date has passed.
export function isOverdue(task: Task, referenceDate: string): boolean {
  return task.dueDate !== null && task.dueDate < referenceDate && task.status !== 'DONE';
}
export function getTasksForAssignee(
  tasks: readonly Task[],
  assigneeName: string,
): Task[] {
  return tasks.filter(
    (task) =>
      task.assigneeName?.toLowerCase() === assigneeName.toLowerCase(),
  );
}