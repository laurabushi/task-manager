# Data model

## Core design decision

`ProjectMember` represents a many-to-many relationship: one user can belong to many projects and one project can contain many users. It also stores the member's role in that particular project.

```mermaid
erDiagram
  USER ||--o{ PROJECT : creates
  USER ||--o{ PROJECT_MEMBER : joins
  PROJECT ||--o{ PROJECT_MEMBER : has
  PROJECT ||--o{ TASK : contains
  USER ||--o{ TASK : creates
  USER o|--o{ TASK : is_assigned
  TASK ||--o{ COMMENT : has
  USER ||--o{ COMMENT : writes

  USER {
    uuid id PK
    string name
    string email UK
    string password_hash
    enum system_role
    datetime created_at
    datetime updated_at
  }
  PROJECT {
    uuid id PK
    string name
    string description
    enum status
    uuid created_by_id FK
    datetime created_at
    datetime updated_at
  }
  PROJECT_MEMBER {
    uuid project_id PK, FK
    uuid user_id PK, FK
    enum role
    datetime joined_at
  }
  TASK {
    uuid id PK
    uuid project_id FK
    string title
    string description
    enum status
    enum priority
    datetime due_date
    uuid assignee_id FK
    uuid created_by_id FK
    datetime created_at
    datetime updated_at
  }
  COMMENT {
    uuid id PK
    uuid task_id FK
    uuid author_id FK
    string content
    datetime created_at
    datetime updated_at
  }
```

## First migration rules

- `User.email` is unique and normalized before comparison/storage.
- `ProjectMember(projectId, userId)` is unique.
- A project creator receives an `OWNER` membership in the same transaction that creates the project.
- `Task.projectId`, `Task.createdById`, and `Comment` foreign keys are required.
- `Task.assigneeId` is optional, but application logic must verify that a non-null assignee is a current member of the same project.
- Every core record has server-generated timestamps.
- The first version uses UUIDs to avoid exposing sequential identifiers and to practice ID validation.

## Open design questions to resolve before the related phase

| Question                              | Initial answer                                                                                   | Revisit when         |
| ------------------------------------- | ------------------------------------------------------------------------------------------------ | -------------------- |
| Can a `MEMBER` create tasks?          | Yes for the MVP, because teams commonly collaborate; project policy could be configurable later. | Roles phase          |
| Are deleted tasks restorable?         | No. Start with a hard delete; add soft deletion only with a recovery requirement.                | Tasks phase          |
| Does a due date include a time?       | Start with a date-only product rule; convert to an intentional UTC timestamp at API boundaries.  | Tasks phase          |
| Can a manager change another manager? | No, unless explicitly granted later. Owners control elevated roles.                              | Membership phase     |
| Are user roles global?                | Only `ADMIN` is global. Normal project capabilities use membership roles.                        | Authentication phase |
