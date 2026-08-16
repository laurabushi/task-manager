import { CalendarDays } from 'lucide-react';
import { Link, useParams } from 'react-router';
import { getTask, getUser } from '../data/mock-data';
import { NotFoundState } from '../components/states';
import { PriorityBadge, StatusBadge, UserAvatar } from '../components/task-presentation';

export function TaskDetailPage() {
  const { projectId, taskId } = useParams();
  const task = getTask(taskId);

  if (!task || task.projectId !== projectId) {
    return <NotFoundState resource="task" />;
  }

  return (
    <div className="mx-auto max-w-3xl">
      <Link
        className="text-sm font-semibold text-brand-600 hover:text-brand-500"
        to={`/projects/${task.projectId}`}
      >
        ← Back to project
      </Link>
      <article className="mt-5 rounded-panel border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap gap-2">
          <StatusBadge status={task.status} />
          <PriorityBadge priority={task.priority} />
        </div>
        <h1 className="mt-5 text-3xl font-bold tracking-tight text-ink-950">{task.title}</h1>
        <p className="mt-4 leading-7 text-slate-600">{task.description}</p>
        <dl className="mt-8 grid gap-5 border-t border-slate-200 pt-6 sm:grid-cols-2">
          <div>
            <dt className="text-sm text-slate-500">Assignee</dt>
            <dd className="mt-2 flex items-center gap-2 font-semibold text-slate-800">
              <UserAvatar user={getUser(task.assigneeId)} />
              {getUser(task.assigneeId)?.name ?? 'Unassigned'}
            </dd>
          </div>
          <div>
            <dt className="text-sm text-slate-500">Due date</dt>
            <dd className="mt-3 inline-flex items-center gap-2 font-semibold text-slate-800">
              <CalendarDays aria-hidden="true" size={18} />
              {task.dueDate ?? 'No due date'}
            </dd>
          </div>
        </dl>
      </article>
    </div>
  );
}
