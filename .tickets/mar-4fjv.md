---
id: mar-4fjv
status: open
deps: []
links: []
created: 2026-04-09T21:36:02Z
type: task
priority: 2
assignee: Jens Kouros
tags: [architecture, codebase, refactor]
---
# Replace shared/ with responsibility-based module boundaries

The codebase is starting to use src/shared/ as a reuse bucket for unrelated concerns. Replace that category with responsibility-based module boundaries so future code lands in clearer homes.

## Acceptance Criteria

A target module layout is defined for current Marvin code paths.\nExisting uses of src/shared/ are mapped to concrete responsibilities such as config, infrastructure, or workflows.\nThe wiki reflects the chosen structure or an explicit migration plan.\nAny immediate code changes are limited to boundary clarification rather than broad behavior changes.

