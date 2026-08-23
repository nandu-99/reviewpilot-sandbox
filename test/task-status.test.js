import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { formatTaskStatus } from "../src/task-status.js";

describe("formatTaskStatus", () => {
  it("formats every supported status", () => {
    assert.equal(formatTaskStatus("planned"), "Planned");
    assert.equal(formatTaskStatus("in_progress"), "In progress");
    assert.equal(formatTaskStatus("blocked"), "Blocked");
    assert.equal(formatTaskStatus("completed"), "Completed");
    assert.equal(formatTaskStatus("cancelled"), "Cancelled");
  });

  it("trims surrounding whitespace and normalizes delimiters", () => {
    assert.equal(formatTaskStatus("  planned  "), "Planned");
    assert.equal(formatTaskStatus("in-progress"), "In progress");
    assert.equal(formatTaskStatus("in progress"), "In progress");
  });

  it("matches supported statuses case-insensitively", () => {
    assert.equal(formatTaskStatus("  Planned  "), "Planned");
    assert.equal(formatTaskStatus("IN-PROGRESS"), "In progress");
    assert.equal(formatTaskStatus("BLOCKED"), "Blocked");
    assert.equal(formatTaskStatus("Completed"), "Completed");
    assert.equal(formatTaskStatus("CANCELLED"), "Cancelled");
  });

  it("rejects empty and unsupported strings", () => {
    assert.throws(() => formatTaskStatus(""), RangeError);
    assert.throws(() => formatTaskStatus("   "), RangeError);
    assert.throws(() => formatTaskStatus("unknown"), RangeError);
  });

  it("rejects non-string values", () => {
    assert.throws(() => formatTaskStatus(null), TypeError);
    assert.throws(() => formatTaskStatus(123), TypeError);
    assert.throws(() => formatTaskStatus(undefined), TypeError);
    assert.throws(() => formatTaskStatus({}), TypeError);
  });
});
