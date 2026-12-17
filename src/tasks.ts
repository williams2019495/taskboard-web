import groupBy from "lodash/groupBy";

export type Status = "todo" | "doing" | "done";

export interface Task {
  id: string;
  title: string;
  status: Status;
  assignee?: string;
  dueDate?: string; // YYYY-MM-DD
}

export const COLUMNS: Status[] = ["todo", "doing", "done"];

/** Tasks per column, each column sorted by due date with undated tasks last. */
export function board(tasks: Task[]): Record<Status, Task[]> {
  const grouped = groupBy(tasks, (t) => t.status);
  const result = {} as Record<Status, Task[]>;
  for (const column of COLUMNS) {
    result[column] = [...(grouped[column] ?? [])].sort(byDueDate);
  }
  return result;
}

function byDueDate(a: Task, b: Task): number {
  if (!a.dueDate) return b.dueDate ? 1 : 0;
  if (!b.dueDate) return -1;
  return a.dueDate.localeCompare(b.dueDate);
}

/** Moves a task to another column, returning a new list. */
export function move(tasks: Task[], id: string, to: Status): Task[] {
  return tasks.map((t) => (t.id === id ? { ...t, status: to } : t));
}

/** Tasks past their due date that are not done, as of `today` (YYYY-MM-DD). */
export function overdue(tasks: Task[], today: string): Task[] {
  return tasks.filter((t) => t.status !== "done" && !!t.dueDate && t.dueDate < today);
}

/** Whole days until a task is due: negative when overdue, null when it has no due date. */
export function daysLeft(task: Task, today: string): number | null {
  if (!task.dueDate) return null;
  const ms = Date.parse(task.dueDate) - Date.parse(today);
  return Math.round(ms / 86400);
}

/** Tasks due within `days` days, for the reminder email. */
export function dueWithin(tasks: Task[], today: string, days: number): Task[] {
  return tasks.filter((t) => {
    const left = daysLeft(t, today);
    return left !== null && left <= days;
  });
}
