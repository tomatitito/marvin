# Wiki Maintenance

## Goal

Keep the wiki useful as shared project memory rather than letting it decay into stale notes.

## Core Rules

- Update affected wiki pages in the same change as relevant code or structure updates.
- Prefer revising existing pages over creating near-duplicates.
- Keep `wiki/index.md` current when adding notable pages.
- Append concise milestone entries to `wiki/log.md`.
- Create a decision record when a choice materially affects architecture or workflow.

## When To Update The Wiki

Update the wiki when you:

- change project scope
- introduce a new subsystem
- alter workflow boundaries
- settle an architectural question
- learn something non-obvious about the codebase that future agents should know

## When Not To Update The Wiki

Do not add wiki churn for:

- trivial refactors with no semantic impact
- transient debugging notes
- duplicate explanations already clear from tests or type definitions

## Suggested Review Loop

1. Read relevant pages before changing the system.
2. Make the change.
3. Re-read the touched pages for contradictions.
4. Update `wiki/index.md` and `wiki/log.md` if needed.
