-- 1. Project members and roles.
SELECT users.name, project_members.role
FROM project_members
JOIN users ON users.id = project_members.user_id
JOIN projects ON projects.id = project_members.project_id
WHERE projects.name = 'E-commerce Website'
ORDER BY users.name;

-- 2. Tasks and assignees. LEFT JOIN keeps tasks with no assignee.
SELECT tasks.title, tasks.status, tasks.priority, users.name AS assignee_name
FROM tasks
LEFT JOIN users ON users.id = tasks.assignee_id
ORDER BY tasks.created_at;

-- 3. Counts by status for one project.
SELECT tasks.status, count(*) AS task_count
FROM tasks
JOIN projects ON projects.id = tasks.project_id
WHERE projects.name = 'E-commerce Website'
GROUP BY tasks.status
ORDER BY tasks.status;

-- 4. Alex's unfinished work.
SELECT tasks.title, tasks.due_date, tasks.status
FROM tasks
JOIN users ON users.id = tasks.assignee_id
WHERE users.email = 'alex@example.com'
  AND tasks.status <> 'DONE'
ORDER BY tasks.due_date NULLS LAST;

-- 5. Project plus owner membership: both writes succeed or both are rolled back.
BEGIN;

WITH new_project AS (
  INSERT INTO projects (name, description, created_by_id)
  SELECT 'Mobile Application', 'Created in a transaction exercise.', id
  FROM users
  WHERE email = 'john@example.com'
  RETURNING id
)
INSERT INTO project_members (project_id, user_id, role)
SELECT new_project.id, users.id, 'OWNER'
FROM new_project
JOIN users ON users.email = 'john@example.com';

COMMIT;

-- 7. The tasks_project_id_status_idx index is designed for this shape.
EXPLAIN SELECT *
FROM tasks
WHERE project_id = '10000000-0000-0000-0000-000000000001'
  AND status = 'TODO';
