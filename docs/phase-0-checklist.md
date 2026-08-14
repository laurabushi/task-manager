# Phase 0 checklist

## Completed in this workspace

- [x] Read and refine the application idea.
- [x] Define product goal, users, primary journey, scope, and glossary.
- [x] Define MVP/P1/P2 backlog.
- [x] Define initial acceptance criteria.
- [x] Draw initial browser/API/database architecture.
- [x] Design an initial relational model and explain project-level roles.
- [x] Draft login, dashboard, project, board, and task-detail wireframes.
- [x] Add root README, `.editorconfig`, `.nvmrc`, and expanded ignore rules.
- [x] Initialize a Git repository (already present, no commits yet).

## Local development tools — checked on 2026-08-10

| Tool              | Status                                 | Required action                                                                                                                                                                 |
| ----------------- | -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Node.js           | Installed: `v24.14.1`                  | Keep it aligned with `.nvmrc`.                                                                                                                                                  |
| npm               | Installed: `11.11.0` through `npm.cmd` | PowerShell blocks `npm.ps1` under its current execution policy. Use `npm.cmd` for now, or intentionally change the current-user policy after understanding the security impact. |
| Git               | Installed: `2.55.0.windows.3`          | Configure name/email if not already configured.                                                                                                                                 |
| Docker            | Not available from the command line    | Deliberately deferred to the Docker/deployment phase.                                                                                                                           |
| PostgreSQL client | Not checked                            | Install PostgreSQL and a client before Phase 3; Docker is not required for the first database setup.                                                                            |

## Learner tasks before Phase 1

- [ ] Read `docs/product-brief.md` aloud and identify one scope item to defer.
- [ ] Draw the primary user journey from memory.
- [ ] Explain why project role is on `ProjectMember`, not `User`.
- [ ] Configure Git identity (`git config --global user.name` and `git config --global user.email`) if needed.
- [x] Verify npm with `npm.cmd --version` (`11.11.0`).
- [ ] Decide whether to keep using `npm.cmd` or change the PowerShell execution policy. Do not change it blindly; understand the difference between `Restricted` and `RemoteSigned` first.
- [ ] Install PostgreSQL locally before Phase 3 and verify a local connection with `psql --version` or a chosen database client.
- [ ] Install Docker Desktop later, during the Docker/CI/CD phase—not as a Phase 0 prerequisite.
- [ ] Create the repository's first commit after reviewing all Phase 0 documents.
- [ ] Perform the three Git exercises below.

## Git exercises

1. Run `git status` and explain untracked versus staged changes.
2. Make a branch named `docs/phase-0-review`, change one sentence in a document, commit it, merge it into `master`, and inspect `git log --oneline --graph`.
3. Make a harmless temporary change, inspect it with `git diff`, then restore it deliberately with an editor before committing anything.

## Phase 0 exit check

Do not start Phase 1 until the learner can answer these without looking at the files:

1. What problem does this product solve and who are its three normal project users?
2. What is the difference between a system administrator and a project owner?
3. Why do we need `ProjectMember`?
4. Describe the path of a task-creation request from browser to database and back.
5. Which features are intentionally not part of the MVP?
6. What is a Git commit, and why should migrations and documentation be committed?
7. Why are we starting with a local PostgreSQL installation, and what will Docker add later?
