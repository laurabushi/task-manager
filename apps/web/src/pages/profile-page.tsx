import { Mail, Settings2 } from 'lucide-react';
import { currentUserId, getUser } from '../data/mock-data';
import { UserAvatar } from '../components/task-presentation';

export function ProfilePage() {
  const user = getUser(currentUserId)!;

  return (
    <div className="mx-auto max-w-3xl">
      <p className="text-sm font-semibold text-brand-600">Profile</p>
      <h1 className="mt-1 text-3xl font-bold tracking-tight text-ink-950">Your profile</h1>
      <section className="mt-8 rounded-panel border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex items-center gap-4">
          <UserAvatar user={user} />
          <div>
            <h2 className="font-bold text-slate-950">{user.name}</h2>
            <p className="text-sm text-slate-600">Learning workspace owner</p>
          </div>
        </div>
        <dl className="mt-8 divide-y divide-slate-100 border-y border-slate-100">
          <div className="flex items-center gap-3 py-4">
            <Mail aria-hidden="true" className="text-slate-500" size={18} />
            <div>
              <dt className="text-sm text-slate-500">Email</dt>
              <dd className="font-medium text-slate-800">{user.email}</dd>
            </div>
          </div>
          <div className="flex items-center gap-3 py-4">
            <Settings2 aria-hidden="true" className="text-slate-500" size={18} />
            <div>
              <dt className="text-sm text-slate-500">Authentication</dt>
              <dd className="font-medium text-slate-800">Mocked until Phase 7</dd>
            </div>
          </div>
        </dl>
      </section>
    </div>
  );
}
