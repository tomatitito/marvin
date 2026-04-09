# Runtime

## Goal

Use [Absurd](https://github.com/earendil-works/absurd) as Marvin's durable execution runtime.

## Intended Role Of Absurd

Absurd should handle:

- task dispatch
- retries
- checkpointed step execution
- sleeping and waiting for events
- long-lived workflows that must survive crashes or restarts

## Intended Role Of Marvin

Marvin should provide:

- assistant-specific workflows
- tool wrappers and safety boundaries
- a memory model centered on the wiki
- user-facing interfaces

## Working Model

The likely initial workflow model is:

1. A user issues a command or request.
2. Marvin translates it into a durable workflow.
3. The workflow performs bounded steps with checkpoints.
4. Durable state needed for execution lives in Postgres.
5. Human-readable synthesized knowledge lives in `wiki/`.

## Constraints

- Do not use the wiki as a replacement for transactional runtime state.
- Do not let assistant abstractions leak directly into low-level runtime concerns.
- Keep each workflow narrow enough that retries and resumptions are easy to reason about.

## Initial Candidate Workflows

- source ingest
- query and synthesis
- reminder scheduling
- periodic review or lint passes over the wiki
