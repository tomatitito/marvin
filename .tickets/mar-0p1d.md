---
id: mar-0p1d
status: open
deps: []
links: []
created: 2026-04-09T21:37:58Z
type: task
priority: 2
assignee: Jens Kouros
tags: [dependencies, policy, tooling]
---
# Define and enforce dependency version pinning policy

Decide whether Marvin should require pinned dependency versions, record that policy in durable project docs, and enforce it automatically if possible rather than relying only on manual review.

## Acceptance Criteria

The project has an explicit dependency version policy recorded in the wiki or another durable project document.\nIf pinned versions are required, an automated check exists to detect non-compliant dependency declarations.\nThe enforcement path is wired into an existing validation flow such as pre-commit, CI, or both.\nAny exceptions or intentionally flexible dependency ranges are documented.

