# 0003: Bootstrap The Codebase With Bun, Tsc, Dotenv, And Bun Test

## Status

Accepted

## Context

Marvin needed an initial runnable code scaffold for the hello-world vertical slice. That scaffold needed a package manager, a script runner, a TypeScript compiler, an environment loading approach, and tests from the start.

## Decision

Use `bun` as the package manager and script runner for the initial scaffold. Use `tsc` for compilation. Use `dotenv` for application configuration. Start with tests immediately and make config loading the first TDD-backed module shared by the CLI and worker.

## Consequences

- package scripts define the standard local commands for CLI, worker, test, build, and development use
- the first verified runtime behavior is config validation rather than file-presence checks
- the shared config module becomes a stable integration point for later CLI, worker, and workflow code

## Related

- [../overview.md](../overview.md)
- [../roadmap.md](../roadmap.md)
- [../operations/development.md](../operations/development.md)
