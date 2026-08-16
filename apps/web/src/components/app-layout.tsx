import { FolderKanban, LayoutDashboard, PanelLeftClose, UserRound } from 'lucide-react';
import { useState } from 'react';
import { NavLink, Outlet } from 'react-router';

const navigation = [
  { icon: LayoutDashboard, label: 'Dashboard', to: '/dashboard' },
  { icon: FolderKanban, label: 'Projects', to: '/projects' },
  { icon: UserRound, label: 'Profile', to: '/profile' },
];

export function AppLayout() {
  const [isNavigationOpen, setIsNavigationOpen] = useState(false);

  return (
    <div className="min-h-screen bg-surface text-slate-900">
      <header className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3 lg:hidden">
        <NavLink className="font-bold tracking-tight text-ink-950" to="/dashboard">
          Taskflow
        </NavLink>
        <button
          aria-expanded={isNavigationOpen}
          aria-label="Toggle navigation"
          className="rounded-lg p-2 text-slate-600 hover:bg-slate-100"
          onClick={() => setIsNavigationOpen((isOpen) => !isOpen)}
          type="button"
        >
          <PanelLeftClose aria-hidden="true" size={20} />
        </button>
      </header>

      <div className="mx-auto flex min-h-screen max-w-[90rem]">
        <aside
          className={`${isNavigationOpen ? 'block' : 'hidden'} fixed inset-x-0 top-[57px] z-10 border-b border-slate-200 bg-white p-4 shadow-lg lg:static lg:block lg:min-h-screen lg:w-64 lg:border-b-0 lg:border-r lg:p-5 lg:shadow-none`}
        >
          <NavLink
            className="mb-10 hidden items-center gap-2 px-2 text-xl font-bold tracking-tight text-ink-950 lg:flex"
            to="/dashboard"
          >
            <span className="grid size-8 place-items-center rounded-lg bg-brand-600 text-sm text-white">
              T
            </span>
            Taskflow
          </NavLink>
          <nav aria-label="Main navigation" className="space-y-1">
            {navigation.map(({ icon: Icon, label, to }) => (
              <NavLink
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? 'bg-brand-50 text-brand-600'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950'
                  }`
                }
                key={to}
                onClick={() => setIsNavigationOpen(false)}
                to={to}
              >
                <Icon aria-hidden="true" size={18} />
                {label}
              </NavLink>
            ))}
          </nav>
          <p className="mt-10 rounded-panel bg-brand-50 p-3 text-xs leading-5 text-slate-600">
            <strong className="block text-brand-600">Phase 5: mock UI</strong>
            These screens use typed local fixtures. Phase 6 will replace them with API queries.
          </p>
        </aside>

        <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
