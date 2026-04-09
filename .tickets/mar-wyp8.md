---
id: mar-wyp8
status: open
deps: [mar-ryim]
links: []
created: 2026-04-09T18:46:13Z
type: task
priority: 1
parent: mar-c66m
tags: [cli, assistant]
---
# Build CLI command for assistant message

Add a CLI entrypoint that starts Marvin from the command line, accepts a user message, dispatches the hello workflow, waits for the result, and prints the assistant reply.

## Acceptance Criteria

A documented CLI command exists for sending a message to Marvin. The command routes through the application path rather than printing a hard-coded response locally. On success it prints Hello Jens.

