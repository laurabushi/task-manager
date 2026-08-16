import { FolderOpen, TriangleAlert } from 'lucide-react';
import { Link } from 'react-router';

export function EmptyState({ description, title }: { description: string; title: string }) {
  return (
    <section className="grid min-h-72 place-items-center rounded-panel border border-dashed border-slate-300 bg-white p-8 text-center">
      <div>
        <FolderOpen aria-hidden="true" className="mx-auto text-brand-600" size={32} />
        <h2 className="mt-4 text-lg font-bold text-ink-950">{title}</h2>
        <p className="mt-2 max-w-sm text-sm leading-6 text-slate-600">{description}</p>
      </div>
    </section>
  );
}

export function NotFoundState({ resource = 'page' }: { resource?: string }) {
  return (
    <section className="grid min-h-96 place-items-center rounded-panel border border-slate-200 bg-white p-8 text-center shadow-sm">
      <div>
        <TriangleAlert aria-hidden="true" className="mx-auto text-amber-500" size={36} />
        <h1 className="mt-4 text-2xl font-bold text-ink-950">We could not find that {resource}.</h1>
        <p className="mt-2 text-slate-600">
          This mock route is useful for learning how an empty error boundary feels.
        </p>
        <Link
          className="mt-6 inline-flex rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-500"
          to="/projects"
        >
          View projects
        </Link>
      </div>
    </section>
  );
}

export function SkeletonList() {
  return (
    <div
      aria-label="Loading projects"
      aria-live="polite"
      className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
      role="status"
    >
      {[1, 2, 3].map((item) => (
        <div className="h-44 animate-pulse rounded-panel bg-slate-200" key={item} />
      ))}
    </div>
  );
}
