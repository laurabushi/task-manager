import * as Dialog from '@radix-ui/react-dialog';
import { format, parseISO } from 'date-fns';
import { CalendarDays, X } from 'lucide-react';
import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { getUser } from '../data/mock-data';
import type { ProjectStatus, Task, TaskPriority, TaskStatus, User } from '../types/domain';

const priorityClasses: Record<TaskPriority, string> = {
  HIGH: 'bg-orange-100 text-orange-800',
  LOW: 'bg-slate-100 text-slate-700',
  MEDIUM: 'bg-blue-100 text-blue-800',
  URGENT: 'bg-rose-100 text-rose-800',
};

const statusClasses: Record<TaskStatus, string> = {
  DONE: 'bg-emerald-100 text-emerald-800',
  IN_PROGRESS: 'bg-amber-100 text-amber-800',
  TODO: 'bg-slate-100 text-slate-700',
};

const statusLabels: Record<TaskStatus, string> = {
  DONE: 'Done',
  IN_PROGRESS: 'In progress',
  TODO: 'To do',
};

const projectStatusClasses: Record<ProjectStatus, string> = {
  ACTIVE: 'bg-emerald-100 text-emerald-800',
  ARCHIVED: 'bg-slate-200 text-slate-700',
};

export function StatusBadge({ status }: { status: TaskStatus }) {
  return (
    <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${statusClasses[status]}`}>
      {statusLabels[status]}
    </span>
  );
}

export function PriorityBadge({ priority }: { priority: TaskPriority }) {
  return (
    <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${priorityClasses[priority]}`}>
      {priority[0]}
      {priority.slice(1).toLowerCase()}
    </span>
  );
}

export function ProjectStatusBadge({ status }: { status: ProjectStatus }) {
  return (
    <span
      className={`rounded-full px-2.5 py-1 text-xs font-semibold ${projectStatusClasses[status]}`}
    >
      {status[0]}
      {status.slice(1).toLowerCase()}
    </span>
  );
}

export function UserAvatar({
  user,
  size = 'normal',
}: {
  size?: 'small' | 'normal';
  user: User | undefined;
}) {
  if (!user) {
    return (
      <span
        aria-label="Unassigned"
        className="grid size-8 place-items-center rounded-full bg-slate-200 text-xs text-slate-500"
      >
        ?
      </span>
    );
  }

  return (
    <span
      aria-label={`Assigned to ${user.name}`}
      className={`${size === 'small' ? 'size-7 text-[0.65rem]' : 'size-9 text-xs'} grid place-items-center rounded-full bg-brand-100 font-bold text-brand-600`}
      title={user.name}
    >
      {user.avatarInitials}
    </span>
  );
}

function DueDate({ dueDate }: { dueDate: string | null }) {
  if (!dueDate) {
    return <span className="text-xs text-slate-400">No due date</span>;
  }

  return (
    <span className="inline-flex items-center gap-1 text-xs text-slate-500">
      <CalendarDays aria-hidden="true" size={14} />
      {format(parseISO(dueDate), 'MMM d')}
    </span>
  );
}

export function TaskCard({ task }: { task: Task }) {
  const assignee = getUser(task.assigneeId);

  return (
    <article className="rounded-panel border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-panel">
      <div className="flex items-start justify-between gap-3">
        <StatusBadge status={task.status} />
        <PriorityBadge priority={task.priority} />
      </div>
      <h3 className="mt-4 text-sm font-semibold text-slate-950">
        <Link className="hover:text-brand-600" to={`/projects/${task.projectId}/tasks/${task.id}`}>
          {task.title}
        </Link>
      </h3>
      <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600">{task.description}</p>
      <div className="mt-4 flex items-center justify-between">
        <DueDate dueDate={task.dueDate} />
        <TaskPreviewDialog task={task}>
          <button
            className="rounded-md px-2 py-1 text-xs font-semibold text-brand-600 hover:bg-brand-50"
            type="button"
          >
            Preview
          </button>
        </TaskPreviewDialog>
        <UserAvatar size="small" user={assignee} />
      </div>
    </article>
  );
}

export function TaskPreviewDialog({ children, task }: { children: ReactNode; task: Task }) {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>{children}</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-20 bg-slate-950/45" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-30 w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-panel bg-white p-6 shadow-2xl">
          <div className="flex items-start justify-between gap-4">
            <div>
              <Dialog.Title className="text-lg font-bold text-ink-950">{task.title}</Dialog.Title>
              <Dialog.Description className="mt-2 text-sm leading-6 text-slate-600">
                {task.description}
              </Dialog.Description>
            </div>
            <Dialog.Close
              aria-label="Close task preview"
              className="rounded-md p-1 text-slate-500 hover:bg-slate-100"
              type="button"
            >
              <X aria-hidden="true" size={20} />
            </Dialog.Close>
          </div>
          <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-slate-200 pt-5 text-sm">
            <div>
              <dt className="text-slate-500">Status</dt>
              <dd className="mt-1">
                <StatusBadge status={task.status} />
              </dd>
            </div>
            <div>
              <dt className="text-slate-500">Due date</dt>
              <dd className="mt-1 font-medium text-slate-800">
                <DueDate dueDate={task.dueDate} />
              </dd>
            </div>
          </dl>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
