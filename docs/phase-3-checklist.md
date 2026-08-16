# Phase 3 checklist — PostgreSQL, Prisma, migrations, and seed data

## Outcome

The Task Manager API now connects to local PostgreSQL through Prisma.

```text
NestJS health route
  -> AppService
  -> PrismaService
  -> Prisma Client + PostgreSQL driver adapter
  -> PostgreSQL
  -> SELECT 1
  -> { database: "connected", status: "ok", service: "task-manager-api" }
```

## Completed technical work

- [x] PostgreSQL 18 is running locally on `localhost:5432`.
- [x] Separate `task_manager_dev` and `task_manager_test` databases exist.
- [x] The app connects with the dedicated `task_manager_app` role.
- [x] Prisma is configured in `apps/api/prisma.config.ts`.
- [x] The schema models users, projects, memberships, tasks, and comments.
- [x] The initial migration is committed under `apps/api/prisma/migrations/`.
- [x] Prisma Client is generated from the schema.
- [x] The idempotent seed adds 3 users, 2 projects, 4 memberships, 3 tasks, and 1 comment.
- [x] `PrismaService` creates a reusable database client for NestJS.
- [x] The health route runs a real `SELECT 1` query and reports database connectivity.
- [x] API type checks, unit test, HTTP integration test, and live health request pass.

## Important files

| File                                         | Responsibility                                                         |
| -------------------------------------------- | ---------------------------------------------------------------------- |
| `apps/api/prisma/schema.prisma`              | Data models, enums, relations, mapped column names, and indexes.       |
| `apps/api/prisma/migrations/*/migration.sql` | The actual SQL history applied to PostgreSQL.                          |
| `apps/api/prisma/seed.ts`                    | Repeatable demo records for local development.                         |
| `apps/api/prisma.config.ts`                  | Prisma schema, migrations, seed command, and datasource configuration. |
| `apps/api/src/prisma/prisma.service.ts`      | One Prisma Client connection managed by NestJS lifecycle hooks.        |
| `apps/api/src/prisma/prisma.module.ts`       | Makes `PrismaService` available across application modules.            |

## Commands to know

Run these from the repository root:

```powershell
npm.cmd run prisma:generate --workspace=api
npm.cmd run prisma:migrate:dev --workspace=api -- --name meaningful_change_name
npm.cmd run prisma:migrate:deploy --workspace=api
npm.cmd run prisma:seed --workspace=api
npm.cmd run prisma:studio --workspace=api
```

Use `migrate:dev` only for local development. It can create migrations and detect schema drift. A future deployment pipeline uses `migrate:deploy`, which applies the committed migration history without inventing a new migration.

## What the migration teaches

- `CREATE TYPE` creates PostgreSQL enum types for roles, project status, task status, and priority.
- `CREATE TABLE` creates the persistent entities.
- `PRIMARY KEY` uniquely identifies each row; `project_members` uses a composite primary key of `(project_id, user_id)`.
- `FOREIGN KEY` connects records and defines deletion behavior.
- `UNIQUE INDEX` ensures email cannot be duplicated.
- Ordinary indexes support expected board/list queries, such as project plus task status.

Prisma generated this SQL from the schema, but the SQL is still the source of truth for what PostgreSQL actually applies. Read it before every migration is committed.

## Learner exit check

- [ ] Explain why there are development and test databases.
- [ ] Open the migration SQL and identify an enum, table, primary key, foreign key, unique index, and ordinary index.
- [ ] Explain why `ProjectMember` needs both `projectId` and `userId` as its key.
- [ ] Explain why a task assignee must be checked as a current project member in NestJS service logic, even though foreign keys exist.
- [ ] Explain what `PrismaService.onModuleInit()` and `onModuleDestroy()` do.
- [ ] Run `prisma:seed` twice and explain why the result is not duplicated.
- [ ] Use Prisma Studio to find Alex’s tasks and comments.
- [ ] Explain why passwords and `DATABASE_URL` stay in `.env`, not in source code or the frontend.

## Next phase

Phase 4 uses this database foundation to build the first NestJS CRUD API for projects. It adds DTO validation, consistent errors, Swagger/OpenAPI documentation, and database-backed integration tests.
