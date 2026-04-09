---
id: mar-7l3s
status: open
deps: []
links: []
created: 2026-04-09T21:36:55Z
type: task
priority: 2
assignee: Jens Kouros
tags: [dependencies, maintenance, tooling]
---
# Review pinned dependency versions and update to current releases

Review the repo's dependency version strategy, unpin versions where appropriate, and verify whether the project is using current dependency releases for both runtime and development tooling.

## Acceptance Criteria

The current dependency version policy is documented or made explicit in code changes.\nDependencies that should not remain pinned are updated to appropriate semver ranges.\nA pass is made over runtime and development dependencies to identify outdated packages.\nAny follow-up updates that are too risky or large are captured as separate tickets.

