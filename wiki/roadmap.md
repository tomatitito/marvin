# Roadmap

## Near Term

1. Establish repository structure and agent conventions.
2. Bootstrap the TypeScript project structure.
3. Provision local Postgres for development.
4. Integrate Absurd as the runtime for durable workflows.
5. Build the hello-world vertical slice: CLI -> workflow -> `Hello Jens`.
6. Define the next workflow set for ingest, query, and reminders.
7. Add tests around workflow behavior and safety boundaries.

## Current Status

- the TypeScript scaffold now exists with Bun package management, `tsc` compilation, `dotenv` config loading, and Bun tests
- the shared config module is the first verified code path and is intended to be reused by both the CLI and the worker
- local Postgres can now be provisioned through Docker Compose, and the runtime checks database connectivity on startup
- Absurd is now installed in the TypeScript project, the bundled schema can be applied locally, and the worker starts a real Absurd polling loop against the configured queue
- GitHub Actions now validates the repo and can publish a GitHub release from a new `package.json` version on `main`

## First Useful Milestone

Marvin can:

- start from the command line
- accept a user message
- dispatch a durable workflow through Absurd
- return `Hello Jens`

## Next Milestone

Marvin can:

- ingest a markdown or web source into the wiki
- update index and log files
- answer questions by reading the wiki
- create a follow-up task or reminder that survives restarts
- check for an available Marvin update and run an explicit self-update path through Marvin

## Open Questions

- what state should remain only in Postgres versus being mirrored into the wiki
- what approval model should gate side effects outside the repository
