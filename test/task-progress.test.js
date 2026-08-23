import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { getTaskProgressSummary } from "../src/task-progress.js";

const EMPTY_SUMMARY = {
  Planned: 0,
  "In progress": 0,
  Blocked: 0,
  Completed: 0,
  Cancelled: 0
};

describe("getTaskProgressSummary", () => {
  it("counts supported task statuses after normalization", () => {
    const tasks = [
      { id: "task1", status: "planned" },
      { id: "task2", status: "In Progress" },
      { id: "task3", status: "blocked" },
      { id: "task4", status: "completed" },
      { id: "task5", status: "cancelled" },
      { id: "task6", status: "in-progress" }
    ];

    assert.deepEqual(getTaskProgressSummary(tasks), {
      Planned: 1,
      "In progress": 2,
      Blocked: 1,
      Completed: 1,
      Cancelled: 1
    });
  });

  it("ignores tasks with invalid statuses", () => {
    const tasks = [
      { status: "planned" },
      { status: "unknown status" },
      { status: "" },
      { status: "   " },
      { status: null },
      { status: 123 },
      {},
      null
    ];

    assert.deepEqual(getTaskProgressSummary(tasks), {
      ...EMPTY_SUMMARY,
      Planned: 1
    });
  });

  it("returns zero counts for an empty task array", () => {
    assert.deepEqual(getTaskProgressSummary([]), EMPTY_SUMMARY);
  });

  it("does not mutate the input array or task objects", () => {
    const firstTask = Object.freeze({ id: "task1", status: "  PLANNED  " });
    const secondTask = Object.freeze({ id: "task2", status: "in-progress" });
    const tasks = Object.freeze([firstTask, secondTask]);

    assert.deepEqual(getTaskProgressSummary(tasks), {
      ...EMPTY_SUMMARY,
      Planned: 1,
      "In progress": 1
    });
    assert.equal(tasks[0], firstTask);
    assert.equal(tasks[1], secondTask);
  });

  it("rejects a non-array input", () => {
    assert.throws(() => getTaskProgressSummary(null), TypeError);
    assert.throws(() => getTaskProgressSummary({}), TypeError);
    assert.throws(() => getTaskProgressSummary("planned"), TypeError);
  });
});
