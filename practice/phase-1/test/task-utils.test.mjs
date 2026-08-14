import assert from 'node:assert/strict';
import test from 'node:test';
import {
  countByStatus,
  filterTasks,
  getTasksForAssignee,
  isOverdue,
  sortByDueDate,
  countByPriority,
  completedPercentage,
} from '../dist/task-utils.js';

const tasks = [
  {
    id: '1',
    title: 'Create login page',
    status: 'IN_PROGRESS',
    priority: 'HIGH',
    dueDate: '2026-08-15',
    assigneeName: 'Alex',
  },
  {
    id: '2',
    title: 'Design product page',
    status: 'TODO',
    priority: 'MEDIUM',
    dueDate: null,
    assigneeName: 'Sara',
  },
  {
    id: '3',
    title: 'Create database schema',
    status: 'DONE',
    priority: 'URGENT',
    dueDate: '2026-08-10',
    assigneeName: 'Alex',
  },
  {
    id: '4',
    title: 'Fix production bug',
    status: 'TODO',
    priority: 'URGENT',
    dueDate: '2026-08-12',
    assigneeName: 'Sara',
  },
];

test('counts every known task status, including zero values', () => {
  assert.deepEqual(countByStatus(tasks), {
    TODO: 2,
    IN_PROGRESS: 1,
    DONE: 1,
  });
  assert.deepEqual(countByStatus([]), {
    TODO: 0,
    IN_PROGRESS: 0,
    DONE: 0,
  });
});

test('combines status, priority, and case-insensitive assignee filters', () => {
  assert.deepEqual(
    filterTasks(tasks, { assigneeName: 'alex' }).map((task) => task.id),
    ['1', '3'],
  );
  assert.deepEqual(
    filterTasks(tasks, { status: 'IN_PROGRESS', priority: 'HIGH' }).map((task) => task.id),
    ['1'],
  );
});

test('sorts by due date without mutating the input and places missing dates last', () => {
  const originalOrder = tasks.map((task) => task.id);
  const sorted = sortByDueDate(tasks);

  assert.deepEqual(
    sorted.map((task) => task.id),
    ['3', '4', '1', '2'],
  );
  assert.deepEqual(
    tasks.map((task) => task.id),
    originalOrder,
  );
});

test('treats tasks due today as not overdue', () => {
  assert.equal(isOverdue(tasks[0], '2026-08-15'), false);
  assert.equal(isOverdue(tasks[0], '2026-08-16'), true);

  assert.equal(isOverdue(tasks[2], '2026-08-16'), false);
  assert.equal(isOverdue(tasks[1], '2026-08-16'), false);
});

test('gets tasks for an assignee without mutating the input', () => {
  const originalOrder = tasks.map((task) => task.id);

  const result = getTasksForAssignee(tasks, 'alex');

  assert.deepEqual(
    result.map((task) => task.id),
    ['1', '3'],
  );

  assert.deepEqual(
    tasks.map((task) => task.id),
    originalOrder,
  );
});

test('counts tasks by priority, including URGENT', () => {
  assert.deepEqual(countByPriority(tasks), {
    LOW: 0,
    MEDIUM: 1,
    HIGH: 1,
    URGENT: 2,
  });
});

test('calculates the percentage of completed tasks', () => {
  assert.equal(completedPercentage(tasks), 25);
  assert.equal(completedPercentage([]), 0);
});
