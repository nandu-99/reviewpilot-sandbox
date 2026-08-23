const STATUS_LABELS = Object.freeze({
  planned: "Planned",
  in_progress: "In progress",
  blocked: "Blocked",
  completed: "Completed",
  cancelled: "Cancelled"
});

export function formatTaskStatus(status) {
  if (typeof status !== "string") {
    throw new TypeError("status must be a string");
  }

  const normalizedStatus = status.trim().toLowerCase().replace(/[ -]/g, "_");
  const label = STATUS_LABELS[normalizedStatus];

  if (label === undefined) {
    throw new RangeError(`Unsupported task status: ${status}`);
  }

  return label;
}
