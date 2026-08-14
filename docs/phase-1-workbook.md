# Phase 1 workbook — web, TypeScript, testing, and SQL foundations

## Why we are doing this before more framework work

React does not replace HTML, NestJS does not replace HTTP, Prisma does not replace SQL, and TypeScript does not validate data at runtime. This lab makes those boundaries visible while the code is small.

Phase 2 is paused while this workbook is completed. The generated React/NestJS skeleton stays in the repository, but we will not add application features until these concepts feel familiar.

## What is included

| Lab             | Files                               | Outcome                                                                                   |
| --------------- | ----------------------------------- | ----------------------------------------------------------------------------------------- |
| Semantic form   | `practice/phase-1/web/`             | Understand form labels, validation attributes, focus, and responsive CSS.                 |
| Typed task data | `practice/phase-1/src/` and `test/` | Understand TypeScript types, immutable array transformations, dates, and automated tests. |
| SQL model       | `practice/phase-1/sql/`             | Understand tables, keys, joins, constraints, aggregates, and transactions.                |
| Browser/network | This document                       | Inspect an HTTP request and distinguish the browser from the API.                         |

## Lab 1 — Semantic HTML and CSS

Open `practice/phase-1/web/login-form.html` in a browser.

1. Click every label and observe which input receives focus.
2. Submit the blank form and inspect native browser validation.
3. Use Tab and Shift+Tab only. The order should be logical and every control visibly focused.
4. Resize the window to a narrow phone width. Explain why the layout remains readable.
5. In browser developer tools, inspect the `<label for>` and matching input `id`.

Then make these changes yourself:

- Add a “Remember me” checkbox with an associated label.
- Add a password requirement message and connect it to the password input with `aria-describedby`.
- Change one visual style without changing the HTML structure.

Teach-back: explain why a clickable `div` is not a suitable substitute for a real button.

## Lab 2 — TypeScript task functions and tests

The task functions are a miniature version of future board/dashboard logic. They are deliberately framework-free.

Run these commands from the repository root:

```powershell
npm.cmd run practice:phase1
npm.cmd run typecheck
```

Read `practice/phase-1/src/task-utils.ts`, then answer before looking at the tests:

1. Why is `TaskStatus` a finite union instead of `string`?
2. Which function would accidentally mutate the original task list if it used `Array.prototype.sort()` directly?
3. Why does `dueDate` allow `null`?
4. Why does `isOverdue` receive an explicit reference date instead of reading the current clock itself?
5. What does a test prove, and what does it not prove?

### Change exercises

Do each in a small commit. Write/update a test first when you can.

1. Add `getTasksForAssignee(tasks, assigneeName)` without changing the input array.
2. Add an `URGENT` count assertion to the tests by extending the fixture data.
3. Decide and document whether a task due **today** is overdue. Update the test and function consistently.
4. Add a `completedPercentage(tasks)` function. Define the empty-list behavior before coding it.
5. Introduce one intentional bug, observe a failing test, then fix it.

Teach-back: TypeScript catches the wrong shape at development time; tests execute JavaScript behavior; neither alone replaces API validation or PostgreSQL constraints.

## Lab 3 — SQL schema and queries

PostgreSQL is not required to be installed today. Do this lab when it is available locally, before the Prisma phase.

Suggested commands after you have installed PostgreSQL and created a disposable database named `task_manager_learning`:

```powershell
psql -U postgres -d task_manager_learning -f practice/phase-1/sql/01_schema.sql
psql -U postgres -d task_manager_learning -f practice/phase-1/sql/02_seed.sql
psql -U postgres -d task_manager_learning -f practice/phase-1/sql/03_query_prompts.sql
```

Attempt every query in `03_query_prompts.sql` before opening `04_solutions.sql`.

Teach-back:

- Why is `project_members` necessary?
- Which rule is enforced by `UNIQUE (project_id, user_id)`?
- What is the difference between `INNER JOIN` and `LEFT JOIN` in the dashboard query?
- Why is a database transaction appropriate when creating both a project and its owner membership?

## Lab 4 — HTTP and browser tools

After Phase 2 dependencies are installed, start the API and web app in separate terminals:

```powershell
npm.cmd run dev:api
npm.cmd run dev:web
```

Open the web app, then in browser developer tools:

1. Go to the Network tab and reload the page.
2. Find the request to `/api/v1/health`.
3. Identify the request URL, method, status code, response headers, and JSON body.
4. Stop the API, reload the page, and describe the difference between a network failure and an HTTP `500` response.
5. Restart the API and confirm the UI recovers on reload.

Teach-back: draw `browser -> HTTP request -> NestJS controller -> service -> HTTP response -> browser`.

## AI learning protocol for this phase

Before requesting help, write your prediction. Ask for an explanation of the smallest concept or error, not a whole replacement file. After receiving help, explain every changed line, run a test, and add a short note in `docs/learning-log/`.

Useful prompt:

```text
I am working on the Phase 1 TypeScript task exercise.
My prediction is: [your prediction].
This test/code behaves unexpectedly: [small excerpt].
Do not write the final solution immediately. First explain the JavaScript/TypeScript concept,
show one small hint, identify edge cases, and ask me a question to check my understanding.
```

## Phase 1 exit check

Do not mark this phase complete until the learner can:

- Build a labeled, keyboard-usable form using semantic HTML.
- Explain the difference between a TypeScript type and runtime validation.
- Write a pure TypeScript array function and a test for its normal and edge cases.
- Explain why `sort()` can cause an accidental mutation.
- Write a SQL join across users, memberships, projects, and tasks.
- Name a primary key, foreign key, unique constraint, index, and transaction use case.
- Inspect one real HTTP request in browser developer tools.
- Explain the full health-check request path without reading the code.
