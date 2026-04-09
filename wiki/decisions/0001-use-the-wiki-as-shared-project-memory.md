# 0001: Use The Wiki As Shared Project Memory

## Status

Accepted

## Context

Marvin needs documentation that is useful to both humans and agents. Standard README-style documentation is too static and too thin to carry evolving architectural context, while hidden conversational memory is not inspectable or versioned.

## Decision

Use the `wiki/` directory as a maintained semantic layer for the project. It should document scope, architecture, workflows, decisions, and operational context in markdown files that can be read and updated by humans and agents.

## Consequences

- project context becomes inspectable and versioned
- coding agents have a stable place to orient themselves
- Marvin can eventually use the same wiki as part of its own memory model
- maintainers must keep the wiki aligned with code reality

## Related

- [../overview.md](../overview.md)
- [../architecture/memory.md](../architecture/memory.md)
