import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2 } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { cloneElement, type ReactElement } from 'react';
import { Link, useNavigate } from 'react-router';
import { toast } from 'sonner';
import { z } from 'zod';

type AuthPageProps = { mode: 'login' | 'register' };

const authSchema = z.object({
  email: z.email('Enter a valid email address.'),
  name: z.string().trim().max(100).optional(),
  password: z.string().min(8, 'Password must be at least 8 characters.'),
});

type AuthValues = z.infer<typeof authSchema>;

export function AuthPage({ mode }: AuthPageProps) {
  const isRegister = mode === 'register';
  const navigate = useNavigate();
  const schema = isRegister
    ? authSchema.refine((values) => values.name && values.name.length >= 2, {
        message: 'Name must be at least 2 characters.',
        path: ['name'],
      })
    : authSchema;
  const form = useForm<AuthValues>({
    defaultValues: { email: '', name: '', password: '' },
    resolver: zodResolver(schema),
  });

  function onSubmit(values: AuthValues) {
    toast.success(isRegister ? `Welcome, ${values.name ?? 'there'}.` : 'Welcome back.', {
      description:
        'This Phase 5 form validates locally; Phase 7 will authenticate against the API.',
    });
    navigate('/dashboard');
  }

  return (
    <main className="grid min-h-screen place-items-center bg-slate-950 p-4">
      <section className="w-full max-w-md rounded-panel bg-white p-6 shadow-2xl sm:p-8">
        <Link
          className="inline-flex items-center gap-2 text-lg font-bold text-ink-950"
          to="/dashboard"
        >
          <span className="grid size-8 place-items-center rounded-lg bg-brand-600 text-sm text-white">
            T
          </span>{' '}
          Taskflow
        </Link>
        <p className="mt-8 text-sm font-semibold text-brand-600">Phase 5 mock screen</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-ink-950">
          {isRegister ? 'Create your account' : 'Welcome back'}
        </h1>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          {isRegister
            ? 'Set up your local learning profile.'
            : 'Use the form to practise accessible client-side validation.'}
        </p>

        <form className="mt-7 space-y-5" noValidate onSubmit={form.handleSubmit(onSubmit)}>
          {isRegister && (
            <Field error={form.formState.errors.name?.message} label="Name">
              <input autoComplete="name" className="field" id="name" {...form.register('name')} />
            </Field>
          )}
          <Field error={form.formState.errors.email?.message} label="Email address">
            <input
              autoComplete="email"
              className="field"
              id="email"
              type="email"
              {...form.register('email')}
            />
          </Field>
          <Field error={form.formState.errors.password?.message} label="Password">
            <input
              autoComplete={isRegister ? 'new-password' : 'current-password'}
              className="field"
              id="password"
              type="password"
              {...form.register('password')}
            />
          </Field>
          <button
            className="w-full rounded-lg bg-brand-600 px-4 py-3 text-sm font-semibold text-white hover:bg-brand-500 disabled:cursor-not-allowed disabled:opacity-70"
            disabled={form.formState.isSubmitting}
            type="submit"
          >
            {isRegister ? 'Create account' : 'Sign in'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-600">
          {isRegister ? 'Already have an account?' : 'New to Taskflow?'}{' '}
          <Link
            className="font-semibold text-brand-600 hover:text-brand-500"
            to={isRegister ? '/login' : '/register'}
          >
            {isRegister ? 'Sign in' : 'Create an account'}
          </Link>
        </p>
        <p className="mt-6 flex gap-2 rounded-lg bg-brand-50 p-3 text-xs leading-5 text-slate-600">
          <CheckCircle2 aria-hidden="true" className="shrink-0 text-brand-600" size={16} />
          React Hook Form manages input state while Zod validates submitted values. No credentials
          leave the browser yet.
        </p>
      </section>
    </main>
  );
}

function Field({
  children,
  error,
  label,
}: {
  children: ReactElement<{ 'aria-describedby'?: string; 'aria-invalid'?: boolean }>;
  error: string | undefined;
  label: string;
}) {
  const inputId = label === 'Name' ? 'name' : label === 'Email address' ? 'email' : 'password';
  const errorId = `${inputId}-error`;

  return (
    <div>
      <label className="text-sm font-semibold text-slate-800" htmlFor={inputId}>
        {label}
      </label>
      {cloneElement(children, {
        'aria-describedby': error ? errorId : undefined,
        'aria-invalid': Boolean(error),
      })}
      {error && (
        <p className="mt-1 text-sm text-rose-600" id={errorId} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
