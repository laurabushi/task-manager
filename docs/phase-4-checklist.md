# Phase 4 checklist — NestJS fundamentals and Projects API

Phase 4 builds the first real REST resource. It deliberately uses the seeded user John as a temporary current user; authentication and real project-level permissions arrive in later phases.

## Learning goal

Follow one request all the way through:

```text
HTTP request
  -> global prefix and CORS
  -> ValidationPipe
  -> ProjectsController
  -> ProjectsService
  -> Prisma transaction/query
  -> PostgreSQL
  -> JSON response or ApiExceptionFilter error envelope
```

## What is implemented

- [x] `@nestjs/config` loads and validates environment variables at startup.
- [x] A global `ValidationPipe` transforms inputs, removes disallowed fields, and rejects unknown fields.
- [x] A global exception filter returns a stable JSON error shape with a request ID, timestamp, request path, machine-readable code, and validation details.
- [x] Prisma `P2002` (unique constraint) and `P2025` (missing record) errors are intentionally mapped rather than leaked. The current project rules do not create a `409` scenario yet, but the shared mapping is ready for future unique resources such as email or membership.
- [x] Swagger/OpenAPI is available at `/api/v1/docs`.
- [x] `ProjectsModule` exposes create, list, read, update, and delete endpoints.
- [x] Creating a project also creates its owner membership inside one Prisma transaction.
- [x] Unit tests mock Prisma at the service boundary; Supertest tests exercise real HTTP validation and PostgreSQL behavior.
- [x] E2E tests require the separate `task_manager_test` database.

## API contract

| Method   | Path                          | Success | Purpose                                                           |
| -------- | ----------------------------- | ------- | ----------------------------------------------------------------- |
| `POST`   | `/api/v1/projects`            | `201`   | Create a project and its owner membership.                        |
| `GET`    | `/api/v1/projects`            | `200`   | List projects created by the temporary current user.              |
| `GET`    | `/api/v1/projects/:projectId` | `200`   | Read one project belonging to that user.                          |
| `PATCH`  | `/api/v1/projects/:projectId` | `200`   | Update its name, description, or status.                          |
| `DELETE` | `/api/v1/projects/:projectId` | `204`   | Delete the project. PostgreSQL cascades its membership and tasks. |

The temporary user ID lives in `apps/api/src/projects/constants/development-user.ts`. It is a learning bridge, not authentication. Do not treat a client-supplied user ID as identity; Phase 7 will replace this with a verified JWT identity and authorization checks.

### Create example

```json
{
  "name": "Website redesign",
  "description": "Refresh the public marketing pages."
}
```

### Error example

```json
{
  "code": "VALIDATION_FAILED",
  "details": ["name should not be empty"],
  "message": "Request validation failed.",
  "path": "/api/v1/projects",
  "requestId": "a-request-id",
  "statusCode": 400,
  "timestamp": "2026-08-15T12:00:00.000Z"
}
```

## Why the code is organized this way

- **Module:** `ProjectsModule` groups the controller and service for one domain. `AppModule` composes feature modules rather than becoming a single large file.
- **Controller:** maps HTTP methods, routes, DTOs, and response codes. It is intentionally thin; it should not contain database queries or business decisions.
- **DTO:** a TypeScript class plus `class-validator` decorators. TypeScript helps developers while writing code; DTO decorators validate untrusted JSON at runtime.
- **Service:** owns the use case: a new project needs both a `projects` record and an `OWNER` `project_members` record.
- **Transaction:** either both writes succeed or neither does. Without it, a failed second write could leave a project with no owner.
- **Prisma service:** one injected database client manages the app lifecycle and gives services a testable dependency.
- **Exception filter:** avoids a different error shape from every controller and ensures unexpected database details are not sent to the browser.

## Prepare and run E2E tests

Do this once on your computer. Keep both `.env` and `.env.test` ignored by Git.

1. Copy `apps/api/.env.test.example` to `apps/api/.env.test`.
2. Replace `YOUR_URL_ENCODED_PASSWORD` with the same URL-encoded password you use in `.env`.
3. Confirm the database name is `task_manager_test`, never `task_manager_dev`.
4. Apply the committed migration to the test database:

```powershell
npm.cmd run prisma:migrate:test --workspace=api
```

5. Run the tests:

```powershell
npm.cmd run test --workspace=api -- --runInBand
npm.cmd run test:e2e
```

The E2E project test creates a fixture project, then deletes it. It also refuses to start unless its environment explicitly says `test` and names `task_manager_test`.

## Manual verification in Swagger

1. Start the API: `npm.cmd run dev:api`.
2. Open `http://localhost:3000/api/v1/docs`.
3. Call `POST /projects` with the example JSON.
4. Copy the returned `id`; use it with `GET`, `PATCH`, and `DELETE`.
5. Try `{ "name": "", "extra": true }` and inspect the `400` envelope.
6. Try `GET /projects/not-a-uuid` and then a valid-but-unknown UUID. Compare `400` with `404`.

## Explain it back

Before moving to Phase 5, explain these without reading the files:

1. Why can TypeScript not validate an HTTP request by itself?
2. What is dependency injection here, and why does it make `ProjectsService` easy to unit-test?
3. Why is the project-owner write a transaction?
4. Why does an invalid UUID return `400` while a valid UUID that does not exist returns `404`?
5. Why do we use a distinct test database even though the test deletes its own data?
6. Which phase will replace `DEVELOPMENT_CURRENT_USER_ID`, and what must replace it?

## Remaining Phase 4 exit checks

- [x] You have created `apps/api/.env.test` locally from the example without committing it.
- [x] The migration has been applied to `task_manager_test`.
- [x] `npm.cmd run test:e2e` passes.
- [x] You have performed the Swagger manual verification and answered the teach-back questions.
- [x] Run the full quality suite: lint, typecheck, unit tests, E2E tests, and build.
