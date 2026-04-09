# Development Setup

## Goal

Describe the current local bootstrap for Marvin's first runnable TypeScript scaffold.

## Tooling

- use `bun` for dependency management and script execution
- use `tsc` for TypeScript compilation
- use `dotenv` to load local environment variables
- use `bun test` for the initial test runner

## Current Layout

- `src/shared/` contains code shared by future entrypoints
- `src/cli/` contains the CLI entrypoint
- `src/worker/` contains the worker entrypoint
- `tests/` contains Bun tests

## Config Model

The first shared module is `src/shared/config.ts`.

- it loads environment variables through `dotenv`
- it requires `DATABASE_URL`
- it defaults `MARVIN_ENV` to `development`
- it rejects unsupported `MARVIN_ENV` values early

This is the first TDD-backed slice of the codebase. The initial failing test covered missing `DATABASE_URL`, and the green implementation now lives in the shared config module.

## Common Commands

- `bun install`
- `bun test`
- `bun run build`
- `bun run cli`
- `bun run worker`

## Local Environment

Copy `.env.example` to `.env` and set at least:

- `DATABASE_URL`
- `MARVIN_ENV`

The CLI and worker currently validate config on startup and print a readiness message. They do not yet dispatch workflows.
