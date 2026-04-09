# Marvin Agent Guide

This repository treats the `wiki/` directory as shared project memory.

## Priorities

1. The source of truth for behavior is code, tests, and machine-enforced configuration.
2. The source of truth for agent operating rules is this file.
3. The wiki is the synthesized semantic layer for the project: architecture, decisions, plans, workflows, and subsystem summaries.

## Working Agreement

- Read [wiki/index.md](./wiki/index.md) before making substantial changes.
- Update the wiki when you make a meaningful architectural, workflow, or product change.
- Prefer editing an existing wiki page over scattering duplicate notes across new files.
- Keep the wiki concise, factual, and current. Remove stale statements instead of appending contradictory ones.
- When a code change invalidates a wiki claim, update the wiki in the same change.
- Use `tk` as the project ticket system when tracking work that should persist beyond the current session.
- Express ticket ordering with `tk` dependency links and use `tk ready` as the default view for unblocked work.

## What Belongs In The Wiki

- Product scope and non-goals
- Architecture overviews
- Component and subsystem maps
- Decision records
- Project management conventions
- Operational workflows
- Constraints, assumptions, and known limitations
- Short summaries of important code paths

## What Does Not Belong Only In The Wiki

- Rules that must be enforced by software
- API contracts that should live in code or schemas
- Security-critical policy that should live only in prose
- Large raw research dumps better kept in reference documents

## Maintenance Workflow

When changing the project:

1. Read the relevant wiki pages.
2. Make the code or structure change.
3. Update impacted wiki pages.
4. Append a short note to `wiki/log.md` for material milestones.
5. If the change establishes a durable direction, add or update a decision record under `wiki/decisions/`.

## Writing Style

- Prefer short markdown pages with clear headings.
- State current reality, not aspirations, unless the page is explicitly a roadmap or proposal.
- Link related pages with relative markdown links.
- Mark open questions explicitly.
- Avoid marketing language.

## Reference Material

The original concept note that inspired this repo lives at [wiki/reference/llm-wiki-pattern.md](./wiki/reference/llm-wiki-pattern.md).
