---
id: mar-ryim
status: closed
deps: []
links: []
created: 2026-04-09T18:45:59Z
type: task
priority: 1
parent: mar-c66m
tags: [runtime, typescript]
---
# Bootstrap TypeScript project

Create the initial TypeScript project structure for Marvin, including package metadata, TypeScript configuration, and a basic source layout suitable for a CLI and worker.

## Decisions

- use `bun` as the package manager and script runner
- compile TypeScript with `tsc`
- load environment variables with `dotenv`
- start with tests immediately rather than adding them later
- use red/green TDD for the initial scaffold work

## Initial TDD Target

The first test should validate configuration loading rather than only checking file existence.

Proposed first red test:

- given Marvin loads its application config
- when required environment such as `DATABASE_URL` is missing
- then config loading fails with a clear error

Proposed first green step:

- implement a small config module shared by future CLI and worker entrypoints
- load environment variables through `dotenv`
- provide a typed config object with sensible defaults such as `MARVIN_ENV=development`

## Acceptance Criteria

- the repo contains a runnable TypeScript project scaffold
- `bun` is used for package management and script execution
- `tsc` is configured for compilation
- `dotenv` is wired for application configuration
- package scripts exist for the CLI, worker, test, build, and local development commands
- a basic source layout exists for shared code, CLI code, and worker code
- tests are present from the beginning
- at least one red/green TDD cycle has been completed for config loading
- the setup approach is documented
