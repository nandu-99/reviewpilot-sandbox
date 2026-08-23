# ReviewPilot Sandbox

This public JavaScript sandbox demonstrates the complete ReviewPilot workflow:

- IssuePilot releases one dependency-ready task at a time.
- ReviewPilot checks pull requests against their linked issue requirements.
- Merged closing pull requests release the next planned task.
- Approved manual completion and cancelled-task blocking can be tested safely.

The repository intentionally stays small so every agent decision is easy to inspect.
