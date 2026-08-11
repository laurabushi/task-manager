import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import App from './App';

describe('App', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('renders the application shell and reports a healthy API', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ status: 'ok', service: 'task-manager-api' }),
      }),
    );

    render(<App />);

    expect(screen.getByRole('heading', { name: 'Task Manager' })).toBeInTheDocument();
    expect(await screen.findByText('API connection is healthy.')).toBeInTheDocument();
  });
});
