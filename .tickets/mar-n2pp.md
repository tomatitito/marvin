---
id: mar-n2pp
status: open
deps: []
links: []
created: 2026-04-09T21:50:30Z
type: task
priority: 1
assignee: Jens Kouros
parent: mar-c66m
tags: [testing, absurd, workflow]
---
# Add end-to-end test for hello-world workflow

Add a real integration test that exercises Marvin's hello-world durable workflow against Postgres and Absurd rather than only unit-level helpers.

## Acceptance Criteria

A test database setup exists or is defined for running an Absurd-backed integration test.\nThe test applies the Absurd schema, creates the queue, registers a task named hello-world, starts a worker, and spawns that task.\nThe test waits for the terminal result and asserts the expected hello-world payload for a simple input such as Jens.\nThe test can run through the project's normal test workflow or a clearly documented adjacent command.

