# Development Setup

## Goal

Describe the current local bootstrap for Marvin's first runnable TypeScript scaffold.

## Tooling

- use `bun` for dependency management and script execution
- use `tsc` for TypeScript compilation
- use `dotenv` to load local environment variables
- use Docker Compose to provision local Postgres
- use `bun test` for the initial test runner
- use Biome for linting
- use `prek` for Git pre-commit hooks

## Current Layout

- `src/shared/` contains code shared by future entrypoints
- `src/cli/` contains the CLI entrypoint
- `src/worker/` contains the worker entrypoint
- `tests/` contains Bun tests

## Config Model

The first shared module is `src/shared/config.ts`.

- it loads environment variables through `dotenv`
- it requires `DATABASE_URL`
- it defaults `MARVIN_ENV` to `dev`
- it rejects unsupported `MARVIN_ENV` values early

This is the first TDD-backed slice of the codebase. The initial failing test covered missing `DATABASE_URL`, and the green implementation now lives in the shared config module.

## Local Postgres

The repository now includes `compose.yaml` with a `postgres` service for development.

- image: `postgres:18-alpine`
- database: `marvin`
- user: `marvin`
- password: `marvin`
- host port: `5432`

Use the package scripts for the common flow:

- `bun run db:up`
- `bun run db:check`
- `bun run db:logs`
- `bun run db:down`

`bun run db:check` loads the local environment and performs a real Postgres connection plus `select current_database()`. The CLI and worker run the same connectivity check on startup, so a local launch now verifies both config loading and database reachability.

## Common Commands

- `bun install`
- `bun run hooks:install`
- `bun run lint`
- `bun test`
- `bun run test`
- `bun run build`
- `bun run check`
- `bun run cli`
- `bun run db:check`
- `bun run db:down`
- `bun run db:logs`
- `bun run db:up`
- `bun run release:version`
- `bun run worker`

## Commit Gate

Install Git hooks once with `bun run hooks:install`.

The pre-commit hook runs:

- `bun run lint`
- `bun run test`

Both checks must pass before Git allows the commit to proceed.

## Local Environment

Copy `.env.example` to `.env` and set at least:

- `DATABASE_URL`
- `MARVIN_ENV`

Default local values:

- `DATABASE_URL=postgres://marvin:marvin@localhost:5432/marvin`
- `MARVIN_ENV=dev`

The CLI and worker now connect to Postgres on startup and print a readiness message after the database check succeeds. They do not yet dispatch workflows.
