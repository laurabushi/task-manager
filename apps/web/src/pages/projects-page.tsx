import { ArrowRight, UsersRound } from 'lucide-react';
import { Link } from 'react-router';
import { getProjectTasks, getUser, projects } from '../data/mock-data';
import { EmptyState } from '../components/states';
import { ProjectStatusBadge, UserAvatar } from '../components/task-presentation';
import type { Project } from '../types/domain';

function ProjectCard({ project }: { project: Project }) {
  const projectTasks = getProjectTasks(project.id);
  const completedTasks = projectTasks.filter((task) => task.status === 'DONE').length;
  const progress =
    projectTasks.length === 0 ? 0 : Math.round((completedTasks / projectTasks.length) * 100);

  return (
    <article className="flex min-h-56 flex-col rounded-panel border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-panel">
      <div className="flex items-start justify-between gap-3">
        <ProjectStatusBadge status={project.status} />
        <span className="text-xs font-medium text-slate-500">{projectTasks.length} tasks</span>
      </div>
      <h2 className="mt-5 text-lg font-bold text-ink-950">
        <Link className="hover:text-brand-600" to={`/projects/${project.id}`}>
          {project.name}
        </Link>
      </h2>
      <p className="mt-2 text-sm leading-6 text-slate-600">{project.description}</p>
      <div className="mt-auto pt-6">
        <div className="flex items-center justify-between text-xs text-slate-500">
          <span>
            {completedTasks} of {projectTasks.length} complete
          </span>
          <span>{progress}%</span>
        </div>
        <div
          aria-label={`${progress}% complete`}
          className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100"
          role="progressbar"
          aria-valuemax={100}
          aria-valuemin={0}
          aria-valuenow={progress}
        >
          <div className="h-full rounded-full bg-brand-600" style={{ width: `${progress}%` }} />
        </div>
        <div className="mt-5 flex items-center justify-between">
          <div aria-label="Project members" className="flex -space-x-2">
            {project.memberIds.slice(0, 3).map((memberId) => (
              <UserAvatar key={memberId} size="small" user={getUser(memberId)} />
            ))}
          </div>
          <Link
            aria-label={`Open ${project.name}`}
            className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600 hover:text-brand-500"
            to={`/projects/${project.id}`}
          >
            Open <ArrowRight aria-hidden="true" size={16} />
          </Link>
        </div>
      </div>
    </article>
  );
}

export function ProjectsPage() {
  const activeProjects = projects.filter((project) => project.status === 'ACTIVE');

  return (
    <div className="mx-auto max-w-6xl">
      <p className="text-sm font-semibold text-brand-600">Projects</p>
      <div className="mt-1 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-ink-950 sm:text-4xl">
            Keep work moving.
          </h1>
          <p className="mt-2 text-slate-600">
            Project cards are composed from typed fixtures and derived task counts.
          </p>
        </div>
        <button
          className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          type="button"
        >
          <UsersRound aria-hidden="true" size={16} /> Invite members
        </button>
      </div>

      {activeProjects.length > 0 ? (
        <section
          aria-label="Active projects"
          className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3"
        >
          {activeProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </section>
      ) : (
        <div className="mt-8">
          <EmptyState
            description="When the API is connected, this state will appear when the current user has no projects."
            title="No active projects yet"
          />
        </div>
      )}
    </div>
  );
}
