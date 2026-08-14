# Phase 2 checklist — monorepo and application skeleton

## Outcome

The repository contains two applications managed by one npm workspace:

```text
apps/web  -> React + Vite browser application
apps/api  -> NestJS REST API
```

The first vertical slice is a health check:

```text
React App
  -> GET http://localhost:3000/api/v1/health
  -> NestJS AppController
  -> AppService
  -> { "status": "ok", "service": "task-manager-api" }
  -> React renders the healthy state
```

## What was configured

- Root npm workspaces for `apps/*` and `practice/*`.
- Root scripts for development, build, linting, type checking, tests, and formatting.
- One shared `package-lock.json` for reproducible installs.
- Vite React TypeScript client in `apps/web`.
- NestJS API in `apps/api`.
- API version prefix: `/api/v1`.
- Development CORS policy allowing the Vite origin `http://localhost:5173`.
- `.env.example` files for each application.
- ESLint + Prettier across both applications.
- Vitest + React Testing Library frontend test setup.
- Jest + Supertest NestJS unit and HTTP integration test setup.

## How to run it

Use `npm.cmd` in this PowerShell environment.

```powershell
# Install exactly what package-lock.json describes.
npm.cmd install

# Start both applications together.
npm.cmd run dev

# Or run them in separate terminals.
npm.cmd run dev:api
npm.cmd run dev:web
```

Then open `http://localhost:5173`. The React shell should say **“API connection is healthy.”**

The API can be checked directly at `http://localhost:3000/api/v1/health`.

## Verification completed on 2026-08-12

- [x] Production build passes for API, web, and foundations practice package.
- [x] ESLint passes for API and web.
- [x] Strict TypeScript checks pass for API, web, and foundations.
- [x] API unit test passes.
- [x] API HTTP integration test passes for `GET /api/v1/health`.
- [x] Web component test passes for the rendered healthy API state.
- [x] Phase 1 task utility tests pass.
- [x] Prettier formatting check passes.
- [x] Direct running-server API check returned `200` and `{ "status": "ok", "service": "task-manager-api" }`.
- [x] Direct running-server web check returned `200` from `http://localhost:5173`.

## Commands to use before every commit

```powershell
npm.cmd run build
npm.cmd run lint
npm.cmd run typecheck
npm.cmd run test
npm.cmd run test:e2e
npm.cmd run format:check
```

## Explain these files before moving on

### `apps/api/src/main.ts`

This is the NestJS entry point. `NestFactory.create(AppModule)` creates the application. `configureApp(app)` applies shared setup such as the `/api/v1` prefix and CORS. `app.listen(...)` starts the HTTP server on port `3000` unless `PORT` supplies another value.

### `apps/api/src/app.controller.ts`

The controller owns the HTTP route. `@Controller('health')` supplies the `/health` portion, and `@Get()` says this method handles HTTP GET requests. The controller does not decide the response data itself; it asks the service.

### `apps/api/src/app.service.ts`

The service owns the small piece of application logic: it returns the health object. Separating controller and service means later business logic can be tested without starting an HTTP server.

### `apps/api/src/app.setup.ts`

This is a shared setup function used by the real server and the HTTP integration test. Reusing it means the test has the same route prefix and CORS behavior as the running app.

### `apps/web/src/App.tsx`

React starts in `loading` state, uses `useEffect` after its first render to request `/health`, and moves to `healthy` or `error` based on the response. Changing state with `setHealth` triggers another render, which changes the visible message.

### `apps/web/src/App.test.tsx`

This test replaces the browser's `fetch` with a controlled successful response, renders `<App />`, and verifies that the healthy message appears. It tests what a user sees instead of testing React implementation details.

## Learner exit check

Answer these without reading source code:

1. Why does the API route include `/api/v1`?
2. What does CORS permit here, and what does it not secure?
3. What is the responsibility of a controller versus a service?
4. Why is the `configureApp` function reused in the HTTP test?
5. What does React render before the API request finishes?
6. Why must `VITE_API_URL` never contain a secret?
7. Explain the difference between `build`, `lint`, `typecheck`, `test`, and `test:e2e`.

## Next phase

Phase 3 installs PostgreSQL locally, configures development and test databases, adds Prisma, creates the real data model, runs migrations, and seeds safe demo data.
