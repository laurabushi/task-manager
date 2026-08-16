import { LayoutGrid, List, Plus } from 'lucide-react';
import { useState } from 'react';
import { Link, useParams } from 'react-router';
import { getProject, getProjectTasks } from '../data/mock-data';
import { EmptyState, NotFoundState } from '../components/states';
import { TaskCard } from '../components/task-presentation';
import type { TaskStatus } from '../types/domain';

const columns: { label: string; status: TaskStatus }[] = [
  { label: 'To do', status: 'TODO' },
  { label: 'In progress', status: 'IN_PROGRESS' },
  { label: 'Done', status: 'DONE' },
];

export function ProjectDetailPage() {
  const { projectId } = useParams();
  const [view, setView] = useState<'board' | 'list'>('board');
  const project = getProject(projectId);

  if (!project) {
    return <NotFoundState resource="project" />;
  }

  const projectTasks = getProjectTasks(project.id);

  return (
    <div className="mx-auto max-w-7xl">
      <Link className="text-sm font-semibold text-brand-600 hover:text-brand-500" to="/projects">
        ← All projects
      </Link>
      <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-brand-600">Active project</p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-ink-950 sm:text-4xl">
            {project.name}
          </h1>
          <p className="mt-2 max-w-2xl text-slate-600">{project.description}</p>
        </div>
        <button
          className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-500"
          type="button"
        >
          <Plus aria-hidden="true" size={16} /> New task
        </button>
      </div>

      <div className="mt-8 flex items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <p className="text-sm text-slate-600">
          <strong className="text-slate-950">{projectTasks.length}</strong> tasks in this mock
          project
        </p>
        <div
          aria-label="Choose task presentation"
          className="inline-flex rounded-lg border border-slate-200 bg-white p-1"
        >
          <button
            aria-pressed={view === 'board'}
            className={`inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-semibold ${view === 'board' ? 'bg-brand-50 text-brand-600' : 'text-slate-600 hover:bg-slate-50'}`}
            onClick={() => setView('board')}
            type="button"
          >
            <LayoutGrid aria-hidden="true" size={16} /> Board
          </button>
          <button
            aria-pressed={view === 'list'}
            className={`inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-semibold ${view === 'list' ? 'bg-brand-50 text-brand-600' : 'text-slate-600 hover:bg-slate-50'}`}
            onClick={() => setView('list')}
            type="button"
          >
            <List aria-hidden="true" size={16} /> List
          </button>
        </div>
      </div>

      {projectTasks.length === 0 ? (
        <div className="mt-8">
          <EmptyState
            description="Create a task to begin planning this project."
            title="No tasks in this project"
          />
        </div>
      ) : view === 'board' ? (
        <section aria-label="Task board" className="mt-6 grid gap-5 xl:grid-cols-3">
          {columns.map((column) => {
            const columnTasks = projectTasks.filter((task) => task.status === column.status);
            return (
              <section
                aria-labelledby={`${column.status}-title`}
                className="rounded-panel bg-slate-100 p-4"
                key={column.status}
              >
                <div className="flex items-center justify-between">
                  <h2 className="font-bold text-slate-800" id={`${column.status}-title`}>
                    {column.label}
                  </h2>
                  <span className="grid size-6 place-items-center rounded-full bg-white text-xs font-semibold text-slate-500">
                    {columnTasks.length}
                  </span>
                </div>
                <div className="mt-4 space-y-3">
                  {columnTasks.map((task) => (
                    <TaskCard key={task.id} task={task} />
                  ))}
                </div>
              </section>
            );
          })}
        </section>
      ) : (
        <section
          aria-label="Task list"
          className="mt-6 overflow-hidden rounded-panel border border-slate-200 bg-white shadow-sm"
        >
          <ul className="divide-y divide-slate-100">
            {projectTasks.map((task) => (
              <li className="flex flex-wrap items-center gap-3 p-4" key={task.id}>
                <span className="min-w-0 flex-1">
                  <Link
                    className="font-semibold text-slate-900 hover:text-brand-600"
                    to={`/projects/${project.id}/tasks/${task.id}`}
                  >
                    {task.title}
                  </Link>
                  <span className="mt-1 block text-sm text-slate-500">{task.description}</span>
                </span>
                <label className="text-sm text-slate-600">
                  Status{' '}
                  <select
                    aria-label={`Status for ${task.title}`}
                    className="ml-2 rounded-md border border-slate-300 bg-white px-2 py-1.5"
                    defaultValue={task.status}
                  >
                    <option value="TODO">To do</option>
                    <option value="IN_PROGRESS">In progress</option>
                    <option value="DONE">Done</option>
                  </select>
                </label>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
