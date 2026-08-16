# Phase 3 — local PostgreSQL and Prisma

## Current prerequisite

PostgreSQL 18 is installed and the server on `localhost:5432` is running. The next action uses your **local PostgreSQL administrator password**. Keep that password private: do not commit it and do not paste it into chat.

## 1. Create a dedicated application role and databases

Open **SQL Shell (psql)** from the PostgreSQL Start menu, sign in as `postgres`, then run this. Choose a long local development password in place of `REPLACE_WITH_A_LOCAL_PASSWORD`.

```sql
CREATE ROLE task_manager_app WITH LOGIN PASSWORD 'REPLACE_WITH_A_LOCAL_PASSWORD';

CREATE DATABASE task_manager_dev
  OWNER task_manager_app
  ENCODING 'UTF8';

CREATE DATABASE task_manager_test
  OWNER task_manager_app
  ENCODING 'UTF8';
```

Why two databases?

- `task_manager_dev` contains data you inspect and use while building.
- `task_manager_test` will later be wiped/reset by integration tests. It must never be the development database.

## 2. Create your ignored local environment file

Copy `apps/api/.env.example` to `apps/api/.env` and replace only the password:

```text
DATABASE_URL="postgresql://task_manager_app:YOUR_LOCAL_PASSWORD@localhost:5432/task_manager_dev?schema=public"
```

`.env` is ignored by Git. `VITE_` environment variables are browser-visible; database URLs and passwords must never be placed in the web app's `.env` file.

## 3. Check the connection yourself

From the repository root, run:

```powershell
psql -h localhost -p 5432 -U task_manager_app -d task_manager_dev -c "SELECT current_user, current_database();"
```

Expected result:

```text
 current_user     | current_database
------------------+------------------
 task_manager_app | task_manager_dev
```

## 4. Create the first migration and generated client

Run these only after the connection check works:

```powershell
Set-Location apps/api
npm.cmd run prisma:migrate:dev -- --name init_task_manager
npm.cmd run prisma:seed
npm.cmd run prisma:studio
```

`migrate dev` compares `prisma/schema.prisma` with the local database, generates a timestamped SQL migration in `prisma/migrations/`, applies it, and generates the typed Prisma client. Read the generated `migration.sql`; it is part of the source code and must be committed.

`prisma:seed` is idempotent: running it again updates the same known demo records rather than creating duplicates.

## Initial model explained

```text
User --< ProjectMember >-- Project --< Task --< Comment
                                      |
                                      +-- optional assignee: User
```

- `User.email` is unique.
- `ProjectMember` has a composite primary key of `(projectId, userId)`, so the same person cannot join a project twice.
- The membership row stores `OWNER`, `MANAGER`, or `MEMBER` per project.
- Task status and priority are database enums, so arbitrary strings cannot be stored.
- Tasks have indexes matching future project-board and assignee filters.
- The database can enforce foreign keys and uniqueness. A future NestJS service must enforce the cross-table rule that a task assignee belongs to that task's project.

## Phase 3 exit check

- [ ] You can explain the difference between `task_manager_dev` and `task_manager_test`.
- [ ] `psql` connects as `task_manager_app` to `task_manager_dev`.
- [ ] `prisma migrate dev` creates and applies `init_task_manager`.
- [ ] You have read the migration SQL and can identify tables, enum types, foreign keys, and indexes.
- [ ] `prisma:seed` creates John, Alex, Sara, two projects, memberships, tasks, and a comment.
- [ ] Prisma Studio displays the same records.
- [ ] You can explain why Prisma does not remove the need to understand SQL.
