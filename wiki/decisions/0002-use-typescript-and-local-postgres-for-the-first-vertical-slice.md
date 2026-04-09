# 0002: Use TypeScript And Local Postgres For The First Vertical Slice

## Status

Accepted

## Context

Marvin needs a minimal end-to-end implementation pass that proves the runtime path before broader assistant features are added. That slice needs a language choice around Absurd and a development database setup.

## Decision

Use TypeScript as the first implementation language around Absurd. Use local Postgres for development, preferably via Docker Compose. The first milestone is a hello-world assistant flow where a CLI command sends a message through the application and a durable workflow returns `Hello Jens`.

## Consequences

- the first code scaffold should optimize for a TypeScript CLI and worker
- a local Postgres setup becomes part of baseline development setup
- the initial goal stays narrow and verifiable before real assistant behavior is introduced

## Related

- [../overview.md](../overview.md)
- [../architecture/runtime.md](../architecture/runtime.md)
- [../roadmap.md](../roadmap.md)
