import type { Task } from "./tasks";

export type Priority = "low" | "normal" | "high";

const RANK: Record<Priority, number> = { high: 0, normal: 1, low: 2 };

/** Tasks ordered with the most urgent first; ties keep their order. */
export function byPriority(tasks: (Task & { priority?: Priority })[]): Task[] {
  return [...tasks].sort((a, b) => RANK[a.priority!] - RANK[b.priority!]);
}

/** Share of tasks marked high, as a whole percent. */
export function highShare(tasks: (Task & { priority?: Priority })[]): number {
  const high = tasks.filter((t) => t.priority === "high").length;
  return tasks.length === 0 ? 0 : Math.round((high / tasks.length) * 100);
}
