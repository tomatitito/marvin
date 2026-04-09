---
id: mar-d155
status: open
deps: []
links: []
created: 2026-04-09T20:18:37Z
type: feature
priority: 2
assignee: Jens Kouros
tags: [cli, operations, self-update]
---
# Add Marvin self-update command

Allow Marvin to check whether a newer version is available and apply the update through Marvin itself rather than requiring a separate manual tool invocation.

The command should stay explicit and user-invoked. It should report whether an update is available, and when one is available it should be able to run the update path through Marvin.

## Acceptance Criteria

- Marvin exposes a user-facing update command
- The command can determine whether an update is available
- When an update is available, Marvin can execute the update path through the application itself
- The update flow is explicit and user-invoked, not autonomous
- The setup and operational expectations are documented

