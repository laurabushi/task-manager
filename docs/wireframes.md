# Phase 0 wireframes

These are intentionally low-fidelity. Their purpose is to agree on information and user flow before styling components.

## Login

```text
+-----------------------------------------------------+
| Task Manager                                        |
|                                                     |
| Sign in                                             |
| Email    [________________________________]         |
| Password [________________________________]         |
|                                                     |
| [ Sign in ]                                         |
|                                                     |
| New here? Create an account                         |
+-----------------------------------------------------+
```

## Dashboard

```text
+----------------+----------------------------------------------+
| Task Manager   | Welcome back, Alex                            |
|                |                                              |
| Dashboard      | [ Projects ] [ Assigned ] [ Completed ]      |
| Projects       |      5             12             8          |
| Profile        |                                              |
|                | My tasks                                     |
|                | TODO          3                              |
|                | IN PROGRESS   4                              |
|                | DONE          8                              |
|                |                                              |
|                | Upcoming deadlines                            |
|                | Create checkout API             Aug 12        |
+----------------+----------------------------------------------+
```

## Projects list

```text
+-----------------------------------------------------+
| Projects                              [ New project ]|
|                                                     |
| [ Website Redesign ]   24 tasks   68% complete      |
| [ Mobile App ]         15 tasks   40% complete      |
|                                                     |
| Empty state: "Create your first project"            |
+-----------------------------------------------------+
```

## Project board

```text
+---------------------------------------------------------------+
| Website Redesign   [Members] [Settings] [Create task]         |
| Search [__________]  Status [All v] Priority [All v]          |
|                                                               |
| TODO                  IN PROGRESS           DONE              |
| +----------------+    +----------------+    +----------------+|
| | Create login   |    | Design header  |    | DB schema      ||
| | HIGH  Aug 15   |    | MEDIUM Aug 12  |    | LOW             ||
| | Alex           |    | Sara           |    | Alex            ||
| +----------------+    +----------------+    +----------------+|
|                                                               |
| [Previous] Page 1 of 3 [Next]                                |
+---------------------------------------------------------------+
```

## Task detail

```text
+-----------------------------------------------------+
| < Back to Website Redesign                          |
| Create login page                    [ Edit ]       |
| HIGH  | IN PROGRESS | Due Aug 15 | Alex             |
|                                                     |
| Implement the email/password login screen.          |
|                                                     |
| Activity                                            |
| Alex moved TODO -> IN PROGRESS                       |
|                                                     |
| Comments                                            |
| Sara: Please include the loading state.              |
| [Add a comment____________________________] [Send]  |
+-----------------------------------------------------+
```

## Responsive behavior

- On narrow screens, the sidebar becomes a menu and dashboard cards stack.
- Project-board columns become horizontally scrollable or switch to a list view; never shrink task cards until unreadable.
- Filters stay available through a compact dialog/sheet.
- Every pointer interaction, including future drag-and-drop, has a keyboard-accessible alternative.
