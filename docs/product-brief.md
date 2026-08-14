# Product brief

## Product name

Task Manager

## One-sentence pitch

A lightweight team workspace where people organize projects, assign work, discuss tasks, and see progress without the complexity of a large enterprise project-management suite.

## Problem

Small teams often track work across chat messages, personal notes, and spreadsheets. This makes ownership, deadlines, and the current status of work hard to see. The Task Manager gives a team one shared, permission-aware place for that information.

## Target users

### Project owner

Creates a project, controls ownership, manages project settings, and can archive or delete the project.

### Project manager

Coordinates day-to-day work: adds ordinary members, creates tasks, assigns work, and monitors progress.

### Project member

Sees projects they belong to, works on assigned tasks, updates task status, and participates in comments.

### System administrator

An exceptional platform-level role used to support the application. It is not the normal way a project manager gains access to a project.

## Primary user journey

1. A visitor registers and signs in.
2. They create **Website Redesign** and become its owner.
3. They add another registered user as a project manager and a third as a member.
4. The manager creates **Create login page**, assigns it to the member, sets it to high priority, and adds a due date.
5. The member opens the project, moves the task from `TODO` to `IN_PROGRESS`, and comments with progress.
6. The dashboard and project board show the updated task status.

## Product goals

- Make ownership, status, priority, and deadlines obvious.
- Enforce project membership and roles in the API, not only in the interface.
- Provide a responsive, keyboard-usable experience.
- Use realistic full-stack practices: validation, migrations, tests, logs, and deployment.
- Keep the first release small enough for a learner to fully understand.

## Non-goals for the MVP

- Billing, organizations, and multi-tenant administration.
- File attachments and rich-text editing.
- Custom board columns/workflows.
- Email notifications and external integrations.
- Native mobile apps.
- Microservices or message queues.

## Key terms

| Term         | Meaning                                                 |
| ------------ | ------------------------------------------------------- |
| User         | A registered person with an account.                    |
| Project      | A collaborative workspace for related tasks.            |
| Membership   | The relationship that gives a user access to a project. |
| Project role | `OWNER`, `MANAGER`, or `MEMBER`, assigned per project.  |
| Task         | A unit of work belonging to one project.                |
| Assignee     | A current project member responsible for a task.        |
| Status       | `TODO`, `IN_PROGRESS`, or `DONE`.                       |
| Priority     | `LOW`, `MEDIUM`, `HIGH`, or `URGENT`.                   |
| Comment      | A dated message on a task.                              |

## Success measures for the learning project

- A user can complete the primary journey without manual database edits.
- Every protected API endpoint has both an allowed and denied automated test.
- A new contributor can start the system from the README.
- The learner can explain one request from UI event through PostgreSQL and back.
- The application is deployed with a documented migration and rollback process.
