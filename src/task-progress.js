import { formatTaskStatus } from "./task-status.js";

const STATUS_LABELS = ["Planned", "In progress", "Blocked", "Completed", "Cancelled"];

export function getTaskProgressSummary(tasks) {
  if (!Array.isArray(tasks)) {
    throw new TypeError("tasks must be an array");
  }

  const summary = Object.fromEntries(STATUS_LABELS.map((label) => [label, 0]));

  for (const task of tasks) {
    try {
      const label = formatTaskStatus(task?.status);
      summary[label] += 1;
    } catch (error) {
      if (error instanceof TypeError || error instanceof RangeError) {
        continue;
      }
      throw error;
    }
  }

  return summary;
}
