import { useEffect, useState } from 'react';
import './App.css';

type HealthState =
  | { kind: 'loading' }
  | { kind: 'healthy'; service: string }
  | { kind: 'error' };

const apiBaseUrl = import.meta.env.VITE_API_URL ?? 'http://localhost:3000/api/v1';

function App() {
  const [health, setHealth] = useState<HealthState>({ kind: 'loading' });

  useEffect(() => {
    let isCurrent = true;

    async function checkApiHealth() {
      try {
        const response = await fetch(`${apiBaseUrl}/health`);

        if (!response.ok) {
          throw new Error('The API health check failed.');
        }

        const payload: { service: string; status: string } = await response.json();

        if (isCurrent && payload.status === 'ok') {
          setHealth({ kind: 'healthy', service: payload.service });
        }
      } catch {
        if (isCurrent) {
          setHealth({ kind: 'error' });
        }
      }
    }

    void checkApiHealth();

    return () => {
      isCurrent = false;
    };
  }, []);

  return (
    <main className="app-shell">
      <p className="eyebrow">Phase 2 · Application skeleton</p>
      <h1>Task Manager</h1>
      <p className="intro">
        React, NestJS, and PostgreSQL—built one understandable vertical slice at a time.
      </p>

      <section className="health-card" aria-labelledby="api-health-title">
        <h2 id="api-health-title">API connection</h2>
        {health.kind === 'loading' && <p role="status">Checking the API…</p>}
        {health.kind === 'healthy' && <p>API connection is healthy.</p>}
        {health.kind === 'error' && (
          <p role="alert">
            The API is unavailable. Start it with <code>npm.cmd run dev:api</code>.
          </p>
        )}
        <p className="detail">Endpoint: {apiBaseUrl}/health</p>
      </section>

      <section className="next-steps" aria-labelledby="next-steps-title">
        <h2 id="next-steps-title">What this proves</h2>
        <ul>
          <li>The React application renders and owns browser interaction.</li>
          <li>NestJS exposes a versioned HTTP endpoint.</li>
          <li>The browser can call the API through an explicit development origin.</li>
        </ul>
      </section>
    </main>
  );
}

export default App;
