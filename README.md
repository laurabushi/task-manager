# Task Manager

A learning-focused, full-stack task manager inspired by Jira and Trello. It will be built as a React frontend, NestJS REST API, and PostgreSQL database.

The application will support authenticated users, projects, project-specific roles, tasks, comments, search/filtering, a dashboard, and later real-time notifications.

## Current status

Phase 2 — monorepo and application skeleton — is complete. The React client, NestJS API, shared quality checks, and tested health-check flow are ready. Phase 3 will add local PostgreSQL and Prisma.

## Project documentation

- [Full learning plan](FULL_STACK_TASK_MANAGER_LEARNING_PLAN.md)
- [Product brief](docs/product-brief.md)
- [MVP backlog](docs/backlog.md)
- [Acceptance criteria](docs/acceptance-criteria.md)
- [Architecture](docs/architecture.md)
- [Data model](docs/data-model.md)
- [Wireframes](docs/wireframes.md)
- [Phase 0 checklist](docs/phase-0-checklist.md)
- [Phase 1 workbook](docs/phase-1-workbook.md)
- [Phase 2 checklist](docs/phase-2-checklist.md)

## Intended stack

- Frontend: React, TypeScript, Vite, React Router, Tailwind CSS, TanStack Query, React Hook Form, and Zod.
- Backend: NestJS, TypeScript, Prisma ORM, PostgreSQL, JWT authentication, Swagger/OpenAPI.
- Quality: ESLint, Prettier, Vitest, React Testing Library, Jest, Supertest, Playwright, Docker, and GitHub Actions.

## Repository layout (target)

```text
apps/
  api/      # NestJS API
  web/      # React client
docs/       # Product, design, decision, and learning documentation
e2e/        # Playwright tests
```

## Before Phase 1

Complete the setup tasks in [the Phase 0 checklist](docs/phase-0-checklist.md). We will run PostgreSQL directly on the computer during the initial build and introduce Docker later as a dedicated packaging and deployment phase. npm is installed, but this PowerShell profile currently blocks its `npm.ps1` launcher; use `npm.cmd` until that execution-policy setting is intentionally changed.

## Phase 2 commands

Use `npm.cmd` in this PowerShell environment.

```powershell
npm.cmd install
npm.cmd run dev
npm.cmd run build
npm.cmd run lint
npm.cmd run typecheck
npm.cmd run test
npm.cmd run test:e2e
```

The API starts at `http://localhost:3000/api/v1/health`; the web app starts at `http://localhost:5173`.

## Phase 1 commands

```powershell
npm.cmd run practice:phase1
npm.cmd run typecheck --workspace=foundations
```
