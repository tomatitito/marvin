---
id: mar-xfg3
status: open
deps: [mar-9pfs]
links: []
created: 2026-04-09T18:46:10Z
type: task
priority: 1
parent: mar-c66m
tags: [workflow, assistant, absurd]
---
# Implement hello-reply workflow

Create the first durable assistant workflow. It should accept a message input and deterministically produce the reply 'Hello Jens'. No LLM integration is needed for this slice.

## Acceptance Criteria

A durable workflow can be dispatched with a message payload. When the workflow completes, its logical result is always Hello Jens. The code path is simple and documented enough to extend later.

