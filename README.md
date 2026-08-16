# Task Manager

A learning-focused full-stack task manager inspired by Jira and Trello, built with React, NestJS, Prisma, and PostgreSQL.

## Current status

Phase 5 is complete: the React app uses routing, Tailwind, typed mock data, accessible UI primitives, and client-side form validation. Phase 6 will replace the fixtures with real NestJS API calls and cached server state.

## Documentation

- [Full learning plan](FULL_STACK_TASK_MANAGER_LEARNING_PLAN.md)
- [Product brief](docs/product-brief.md)
- [MVP backlog](docs/backlog.md)
- [Acceptance criteria](docs/acceptance-criteria.md)
- [Architecture](docs/architecture.md)
- [Data model](docs/data-model.md)
- [Phase 1 workbook](docs/phase-1-workbook.md)
- [Phase 2 checklist](docs/phase-2-checklist.md)
- [Phase 3 checklist](docs/phase-3-checklist.md)
- [Phase 4 checklist](docs/phase-4-checklist.md)
- [Phase 5 checklist](docs/phase-5-checklist.md)

## Commands

Use `npm.cmd` in this PowerShell environment.

```powershell
npm.cmd install
npm.cmd run dev
npm.cmd run lint
npm.cmd run typecheck
npm.cmd run test
npm.cmd run build
```

The API runs at `http://localhost:3000/api/v1`; Swagger is at `http://localhost:3000/api/v1/docs`; the web app runs at `http://localhost:5173`.

PostgreSQL is installed and run directly on the computer in these early phases. Docker is intentionally deferred until Phase 16.
