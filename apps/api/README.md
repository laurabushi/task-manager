# Task Manager API

NestJS, Prisma, and PostgreSQL API for the learning project.

## Run locally

Create an ignored `.env` from `.env.example`, then use PowerShell:

```powershell
npm.cmd run prisma:generate --workspace=api
npm.cmd run prisma:migrate:deploy --workspace=api
npm.cmd run dev:api
```

The API is at `http://localhost:3000/api/v1`; Swagger is at `http://localhost:3000/api/v1/docs`.

## Testing

Unit tests use mocked Prisma calls:

```powershell
npm.cmd run test --workspace=api -- --runInBand
```

E2E tests use a different database. Copy `.env.test.example` to ignored `.env.test`, put the `task_manager_test` connection URL in it, then run:

```powershell
npm.cmd run prisma:migrate:test --workspace=api
npm.cmd run test:e2e
```

See [the Phase 4 checklist](../../docs/phase-4-checklist.md) for the API contract and detailed learning notes.
