# MVP backlog

## Prioritization rules

- `P0` means essential to a secure, usable first release.
- `P1` is valuable after the MVP works.
- `P2` is deliberately deferred.
- A story is not complete until its acceptance criteria and appropriate tests pass.

## P0 — foundations

| ID     | User story                                                                                    | Depends on    |
| ------ | --------------------------------------------------------------------------------------------- | ------------- |
| FND-01 | As a developer, I can run the frontend, API, and PostgreSQL locally from documented commands. | Phase 0 setup |
| FND-02 | As a developer, I can apply schema migrations and load safe demo data.                        | FND-01        |
| FND-03 | As a developer, I receive consistent validation and error responses from the API.             | FND-01        |

## P0 — account and access

| ID      | User story                                                                    | Depends on |
| ------- | ----------------------------------------------------------------------------- | ---------- |
| AUTH-01 | As a visitor, I can register with name, email, and password.                  | FND-02     |
| AUTH-02 | As a registered user, I can log in, refresh my session, and log out securely. | AUTH-01    |
| AUTH-03 | As a signed-in user, I can view and update my profile.                        | AUTH-02    |
| AUTH-04 | As a visitor, I am redirected away from protected screens.                    | AUTH-02    |

## P0 — projects and membership

| ID     | User story                                                             | Depends on |
| ------ | ---------------------------------------------------------------------- | ---------- |
| PRJ-01 | As a signed-in user, I can create a project and become its owner.      | AUTH-02    |
| PRJ-02 | As a project member, I can see only projects I belong to.              | PRJ-01     |
| PRJ-03 | As an owner or manager, I can add a registered user to a project.      | PRJ-01     |
| PRJ-04 | As an owner, I can change project roles and transfer ownership safely. | PRJ-03     |
| PRJ-05 | As an owner or manager, I can edit project details.                    | PRJ-01     |

## P0 — tasks and collaboration

| ID     | User story                                                                                                             | Depends on     |
| ------ | ---------------------------------------------------------------------------------------------------------------------- | -------------- |
| TSK-01 | As an authorized project user, I can create a task with title, description, priority, due date, and optional assignee. | PRJ-01         |
| TSK-02 | As a project member, I can see the project's task list/board.                                                          | TSK-01         |
| TSK-03 | As a manager, I can assign a task only to a current project member.                                                    | PRJ-03, TSK-01 |
| TSK-04 | As an assignee, I can update the task status.                                                                          | TSK-01         |
| TSK-05 | As an authorized user, I can edit or delete a task according to the permission matrix.                                 | TSK-01         |
| CMT-01 | As a project member, I can add a comment to a task.                                                                    | TSK-02         |
| CMT-02 | As a comment author, I can edit or delete my own comment.                                                              | CMT-01         |

## P0 — discovery and visibility

| ID     | User story                                                                                                  | Depends on |
| ------ | ----------------------------------------------------------------------------------------------------------- | ---------- |
| DSH-01 | As a signed-in user, I can see my projects, assigned-task counts, completion count, and upcoming deadlines. | TSK-04     |
| SRH-01 | As a project member, I can search, filter, sort, and paginate project tasks.                                | TSK-02     |

## P0 — quality and delivery

| ID     | User story                                                                                            | Depends on     |
| ------ | ----------------------------------------------------------------------------------------------------- | -------------- |
| QLT-01 | As a user, I receive accessible loading, empty, validation-error, and unexpected-error states.        | all UI stories |
| QLT-02 | As a maintainer, I can run unit, integration, component, and end-to-end tests.                        | all P0 stories |
| OPS-01 | As a maintainer, I can build and deploy the application with documented configuration and migrations. | QLT-02         |

## P1 — after the MVP

- Drag and drop task status changes with a keyboard-accessible fallback.
- Activity log for significant project and task changes.
- Stored notifications and unread count.
- Real-time notification delivery with WebSockets.
- Task labels/tags.
- Avatar upload through a dedicated storage provider.

## P2 — intentionally deferred

- Email invitations and reminders.
- Custom workflows, arbitrary boards, and task dependencies.
- File attachments.
- OAuth/SSO.
- Organizations, billing, and audit retention policies.
