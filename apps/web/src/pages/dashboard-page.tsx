import { ArrowRight, CheckCircle2, CircleDotDashed, FolderKanban } from 'lucide-react';
import { Link } from 'react-router';
import { projects, tasks } from '../data/mock-data';
import { PriorityBadge, StatusBadge, UserAvatar } from '../components/task-presentation';
import { getUser } from '../data/mock-data';

export function DashboardPage() {
  const openTasks = tasks.filter((task) => task.status !== 'DONE');
  const dueSoon = [...openTasks]
    .filter((task) => task.dueDate)
    .sort((first, second) => first.dueDate!.localeCompare(second.dueDate!))
    .slice(0, 3);

  const stats = [
    {
      icon: FolderKanban,
      label: 'Active projects',
      value: projects.filter((project) => project.status === 'ACTIVE').length,
    },
    { icon: CircleDotDashed, label: 'Open tasks', value: openTasks.length },
    {
      icon: CheckCircle2,
      label: 'Completed tasks',
      value: tasks.filter((task) => task.status === 'DONE').length,
    },
  ];

  return (
    <div className="mx-auto max-w-6xl">
      <p className="text-sm font-semibold text-brand-600">Good morning, John</p>
      <div className="mt-1 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-ink-950 sm:text-4xl">
            Your work, at a glance.
          </h1>
          <p className="mt-2 text-slate-600">
            This dashboard is derived from local fixture data, not stored React state.
          </p>
        </div>
        <Link
          className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-500"
          to="/projects"
        >
          Browse projects <ArrowRight aria-hidden="true" size={16} />
        </Link>
      </div>

      <section aria-label="Project statistics" className="mt-8 grid gap-4 sm:grid-cols-3">
        {stats.map(({ icon: Icon, label, value }) => (
          <article
            className="rounded-panel border border-slate-200 bg-white p-5 shadow-sm"
            key={label}
          >
            <Icon aria-hidden="true" className="text-brand-600" size={20} />
            <p className="mt-5 text-3xl font-bold text-ink-950">{value}</p>
            <p className="mt-1 text-sm text-slate-600">{label}</p>
          </article>
        ))}
      </section>

      <section
        aria-labelledby="upcoming-title"
        className="mt-8 rounded-panel border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
      >
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-ink-950" id="upcoming-title">
              Upcoming work
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Tasks are sorted from the due-date field at render time.
            </p>
          </div>
          <Link
            className="text-sm font-semibold text-brand-600 hover:text-brand-500"
            to="/projects/ecommerce-website"
          >
            View project
          </Link>
        </div>
        <ul className="mt-5 divide-y divide-slate-100">
          {dueSoon.map((task) => (
            <li className="flex items-center gap-3 py-4 first:pt-0 last:pb-0" key={task.id}>
              <UserAvatar size="small" user={getUser(task.assigneeId)} />
              <div className="min-w-0 flex-1">
                <Link
                  className="font-semibold text-slate-900 hover:text-brand-600"
                  to={`/projects/${task.projectId}/tasks/${task.id}`}
                >
                  {task.title}
                </Link>
                <p className="mt-0.5 text-sm text-slate-500">Due {task.dueDate}</p>
              </div>
              <div className="hidden gap-2 sm:flex">
                <StatusBadge status={task.status} />
                <PriorityBadge priority={task.priority} />
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
