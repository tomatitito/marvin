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

## Current Runtime Bootstrap

The runtime is now wired to the TypeScript `absurd-sdk`.

- Marvin uses the same `DATABASE_URL` for both direct Postgres checks and the Absurd client
- the default Absurd queue is `default`, overridable through `ABSURD_QUEUE`
- `bun run db:setup:absurd` applies the bundled Absurd 0.3.0 schema SQL and creates the configured queue
- `bun run worker` now starts a real Absurd polling worker and stays alive until `SIGINT` or `SIGTERM`

## SDK To SQL Boundary

Marvin uses the TypeScript SDK as a thin client over database-side Absurd functions defined in `vendor/absurd/0.3.0/absurd.sql`.

- `app.createQueue()` maps to `absurd.create_queue`
- `app.spawn()` maps to `absurd.spawn_task`
- worker polling and leasing map to `absurd.claim_task`
- `ctx.step()` uses checkpoint read/write functions such as `absurd.get_task_checkpoint_state` and `absurd.set_task_checkpoint_state`
- `ctx.awaitEvent()` maps to `absurd.await_event`
- `app.emitEvent()` maps to `absurd.emit_event`
- successful completion maps to `absurd.complete_run`
- failures and retries map to `absurd.fail_run`

The practical implication is that durable workflow semantics are primarily enforced in Postgres, while the TypeScript layer defines task handlers and worker wiring.

## Constraints

- Do not use the wiki as a replacement for transactional runtime state.
- Do not let assistant abstractions leak directly into low-level runtime concerns.
- Keep each workflow narrow enough that retries and resumptions are easy to reason about.

## Initial Candidate Workflows

- source ingest
- query and synthesis
- reminder scheduling
- periodic review or lint passes over the wiki
