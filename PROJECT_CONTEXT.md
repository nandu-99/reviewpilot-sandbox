# ReviewPilot Sandbox — Project Context

## Purpose

This repository is a small JavaScript project used to verify ReviewPilot and
IssuePilot against real GitHub workflows, pull requests, issues, labels,
assignees, dependencies, and completion events.

## Technology

- JavaScript using ECMAScript modules
- Node.js 22 or newer
- The built-in `node:test` test runner
- GitHub Actions

Do not add a frontend framework, database, web server, TypeScript, or external
runtime dependencies.

## Planned Utility

The sandbox will contain small utilities for presenting task progress.

### Task status formatter

Create `src/task-status.js` and export:

```js
formatTaskStatus(status)
```

Rules:

- `status` must be a string.
- Leading and trailing whitespace must be removed.
- Matching must be case-insensitive.
- Spaces and hyphens must normalize to underscores.
- Supported normalized values and labels are:

| Input | Returned label |
| --- | --- |
| `planned` | `Planned` |
| `in_progress` | `In progress` |
| `blocked` | `Blocked` |
| `completed` | `Completed` |
| `cancelled` | `Cancelled` |

- A non-string value must throw `TypeError`.
- An empty, whitespace-only, or unsupported string must throw `RangeError`.
- The input value must not be mutated.

Add focused tests in `test/task-status.test.js` using `node:test` and
`node:assert/strict`.

### Task progress summary

After the formatter is complete, add a utility that accepts an array of task
objects, validates their statuses using the same rules, and returns counts for
each supported normalized status. It must not mutate the input array or task
objects.

## Documentation

After the JavaScript utilities are complete:

1. Add `WORKFLOW.md` explaining how ReviewPilot and IssuePilot were tested.
2. Add `CONTRIBUTING.md` explaining the linked-issue pull-request workflow.

## Development Rules

- Keep each issue small and independently verifiable.
- Assign every planned task to `nandu-99`.
- Add tests with every JavaScript behavior change.
- Use `Closes #<issue-number>` in pull-request descriptions.
- Do not start a dependent task before its dependency is complete.
- Work completed without a pull request is accepted only when the
  `completed-manually` label is added before closing the issue.
- Closing an issue without a merged closing PR or manual-completion label means
  cancellation and must not unlock dependent work.
- Do not add unrelated files or dependencies.

## Expected Automation

ReviewPilot must automatically review same-repository pull requests and update
one marked PR comment when commits change.

IssuePilot must create at most one active task for the configured assignee,
avoid duplicates, recognize merged closing PRs, accept approved manual
completion, and keep work blocked after cancellation.
