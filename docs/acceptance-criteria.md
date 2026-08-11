# Acceptance criteria

These criteria define observable behavior. They will become manual checks first and automated tests as the project progresses.

## Registration and session

### AUTH-01 — Register

- A visitor can register with a non-empty name, valid email, and password meeting the documented rule.
- Invalid or missing input returns field-level validation feedback.
- A duplicate email cannot create a second user.
- The API never returns a password or password hash.
- A successful registration results in an authenticated session or a documented login next step.

### AUTH-02 — Login, refresh, logout

- Valid credentials create an authenticated session.
- Invalid credentials do not disclose whether the email exists.
- Protected endpoints return `401` without a valid session.
- Refreshing a valid session results in a usable new session according to the documented rotation rule.
- Logging out prevents the current refresh session from being reused.

## Projects and membership

### PRJ-01 — Create project

- A signed-in user can create a project with a valid name and optional description.
- Creating a project also creates exactly one `OWNER` membership for the creator.
- If either write fails, neither a partial project nor orphan membership remains.
- The creator sees the new project immediately in their project list.

### PRJ-02 — Project visibility

- Members see their own projects and never projects to which they have no membership.
- A direct request for a non-member's project does not expose its name, members, tasks, or statistics.
- A system administrator behavior is explicitly documented and separately tested.

### PRJ-03/04 — Member management

- An owner can add a registered user to the project and choose a permitted role.
- A manager can add ordinary members but cannot create or remove an owner.
- Duplicate memberships are rejected.
- A task assignee list contains only current project members.
- Removing or demoting the final owner is rejected until ownership is transferred.

## Tasks

### TSK-01 — Create task

- An authorized user can create a task in a project with a title, optional description, status, priority, optional due date, and optional assignee.
- Status and priority accept only documented values.
- A due date is stored and returned in documented ISO date/time form.
- A selected assignee must currently belong to the project.
- Task creation records the creator and timestamps server-side.

### TSK-04 — Status update

- A permitted user can move a task between `TODO`, `IN_PROGRESS`, and `DONE`.
- A member without permission cannot change another protected field by changing the HTTP request manually.
- The UI updates after a successful request and recovers accurately after a failed request.

### CMT-01/02 — Comments

- A project member can add a non-empty comment to a task in their project.
- A user cannot comment on a task outside their project.
- A comment author can edit/delete their own comment; elevated permissions are documented and tested.
- Comment content is rendered safely as text, not unsanitized HTML.

## Search and dashboard

### SRH-01 — Task discovery

- Search, status, priority, and assignee filters combine correctly.
- Filters are represented in the URL and survive refresh.
- Pagination reports the total and does not return rows outside the selected project.
- Invalid sort/filter query parameters are rejected or normalized according to the documented API contract.

### DSH-01 — Dashboard

- Dashboard totals are calculated only from projects the current user can access.
- Empty accounts show a helpful zero-data state.
- Upcoming-deadline and overdue behavior is documented for dates, time zones, and tasks without due dates.

## Cross-cutting behavior

- Every mutation shows success or actionable error feedback.
- Every screen has loading, empty, error, and populated behavior where applicable.
- Forms have visible labels, understandable errors, and keyboard operation.
- Server-side authorization is enforced for every protected action.
- The relevant tests pass before a story is marked complete.
