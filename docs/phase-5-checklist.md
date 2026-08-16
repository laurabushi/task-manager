# Phase 5 checklist — React fundamentals and mock-data UI

Phase 5 deliberately does **not** call the NestJS API. Keeping data in typed fixtures lets you learn rendering, routing, local state, responsive layout, forms, and accessibility without mixing in network failures or cache behavior. Phase 6 will replace these fixtures with API queries.

## What was added

- [x] Tailwind CSS v4 through the official Vite plugin, with small project design tokens in `src/index.css`.
- [x] React Router routes for login, registration, dashboard, projects, project detail, task detail, profile, and unknown URLs.
- [x] A responsive sidebar/application layout with active navigation states and a mobile navigation toggle.
- [x] Typed `User`, `Project`, and `Task` fixtures in `src/data/mock-data.ts`.
- [x] Reusable `TaskCard`, status/priority/project-status badges, avatars, empty state, error state, and skeleton components.
- [x] A project page that presents the **same task data** as either a board or accessible list.
- [x] Keyboard-accessible native task-status selects; drag and drop is intentionally deferred.
- [x] Radix Dialog task previews rather than a hand-built modal.
- [x] React Hook Form + Zod login/registration validation and Sonner local feedback.
- [x] React Testing Library tests for routes, board/list state, the dialog, and form validation.

## Route map

| Route                                | Screen                    | What it teaches                                           |
| ------------------------------------ | ------------------------- | --------------------------------------------------------- |
| `/login`, `/register`                | Mock authentication forms | Controlled form flow, runtime client validation, links.   |
| `/dashboard`                         | Summary and upcoming work | Mapping arrays and deriving counts/sorted tasks.          |
| `/projects`                          | Project-card collection   | Reusable components, keys, progress derived from tasks.   |
| `/projects/:projectId`               | Board/list project view   | Route parameters and local UI state.                      |
| `/projects/:projectId/tasks/:taskId` | Task detail               | Nested route parameters and defensive not-found handling. |
| `/profile`                           | Current-user mock profile | Composition and static presentational data.               |
| `*`                                  | Not-found screen          | Client-side routing fallback.                             |

## Important ideas in this implementation

### Props, state, and derived values

- A `TaskCard` receives one `task` prop. It does not own a copied version of that task.
- `ProjectDetailPage` owns only the chosen presentation (`board` or `list`) in `useState`, because it is temporary UI state.
- Counts, completion percentage, dashboard statistics, and the upcoming-task list are **derived** from the fixture arrays during render. We do not use separate state for values that can be calculated from existing data.
- Array IDs are React keys. Do not use the array index for tasks because tasks will eventually be sortable/reorderable.

### Routing and layouts

`main.tsx` provides `BrowserRouter`; `App.tsx` maps URLs to screens; `AppLayout` renders `Outlet`, which is where the active child screen appears. A `NavLink` knows whether its own route is active, so navigation styling is derived rather than manually tracked.

### Validation and accessibility

TypeScript does not validate what a browser submits. The login/register forms use Zod at runtime through the React Hook Form resolver. Each field has a visible label, error messages use `role="alert"`, and invalid fields receive `aria-invalid` and `aria-describedby`.

The task preview uses Radix Dialog, which supplies the difficult modal behavior: focus management, an accessible dialog role, and Escape/overlay handling. The project view uses buttons and native selects, so it remains keyboard usable before future drag-and-drop work.

## Run it

```powershell
npm.cmd run dev:web
```

Open `http://localhost:5173`. The API does not need to be running for this phase.

## Automated verification

```powershell
npm.cmd run test --workspace=web
npm.cmd run lint --workspace=web
npm.cmd run typecheck --workspace=web
npm.cmd run build --workspace=web
```

## Manual verification

- [x] At desktop width, navigate Dashboard → Projects → E-commerce Website → a task → Profile.
- [x] On the project page, switch Board/List and open/close a task Preview with keyboard only.
- [x] Narrow the browser below 1024px and open/close the mobile navigation.
- [x] On `/login`, submit an invalid email and short password; confirm both field errors are announced and visible.
- [x] Visit a nonexistent URL and verify the not-found screen.

## Explain it back

1. Why are task counts and completion percentages calculated during render rather than saved in `useState`?
2. What does `Outlet` do, and why does `AppLayout` not need to know which page is active?
3. What is the difference between a `TaskCard` prop and the board/list view state?
4. Why would an array index become an unreliable task key after drag and drop?
5. Why does Zod still matter when the form is written in TypeScript?
6. Which parts of a dialog are safer to delegate to Radix than to hand-write?

## Phase exit checks

- [x] You can explain the route map and navigate every screen.
- [x] You completed the manual accessibility and responsive checks above.
- [x] Web tests, lint, typecheck, and build pass.
- [x] You can explain the six teach-back questions without opening the code.
