import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { MemoryRouter } from 'react-router';
import App from './App';

function renderApp(pathname: string) {
  return render(
    <MemoryRouter initialEntries={[pathname]}>
      <App />
    </MemoryRouter>,
  );
}

describe('Taskflow mock UI', () => {
  it('renders the dashboard from fixture-derived data', () => {
    renderApp('/dashboard');

    expect(screen.getByRole('heading', { name: 'Your work, at a glance.' })).toBeInTheDocument();
    expect(screen.getByText('Active projects')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /browse projects/i })).toHaveAttribute(
      'href',
      '/projects',
    );
  });

  it('switches a project between its board and list presentations', async () => {
    const user = userEvent.setup();
    renderApp('/projects/ecommerce-website');

    expect(screen.getByRole('region', { name: 'Task board' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /list/i }));

    expect(screen.getByRole('region', { name: 'Task list' })).toBeInTheDocument();
    expect(
      screen.getByRole('combobox', { name: 'Status for Create login page' }),
    ).toBeInTheDocument();
  });

  it('opens a keyboard-accessible task preview dialog', async () => {
    const user = userEvent.setup();
    renderApp('/projects/ecommerce-website');

    const loginTaskCard = screen
      .getByRole('link', { name: 'Create login page' })
      .closest('article');

    if (!loginTaskCard) {
      throw new Error('The login task card was not rendered.');
    }

    await user.click(within(loginTaskCard).getByRole('button', { name: 'Preview' }));

    expect(screen.getByRole('dialog', { name: 'Create login page' })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Close task preview' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('shows client-side login validation errors', async () => {
    const user = userEvent.setup();
    renderApp('/login');

    await user.type(screen.getByLabelText('Email address'), 'not-an-email');
    await user.type(screen.getByLabelText('Password'), 'short');
    await user.click(screen.getByRole('button', { name: 'Sign in' }));

    expect(await screen.findByText('Enter a valid email address.')).toBeInTheDocument();
    expect(screen.getByText('Password must be at least 8 characters.')).toBeInTheDocument();
  });
});
