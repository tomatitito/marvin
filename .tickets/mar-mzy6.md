---
id: mar-mzy6
status: closed
deps: []
links: []
created: 2026-04-09T20:26:55Z
type: chore
priority: 1
assignee: Jens Kouros
tags: [release, github-actions, operations]
---
# Automate GitHub releases from package version bumps

Create GitHub Actions workflows so Marvin validates changes in CI and automatically creates a GitHub release when the version in package.json advances on main.

The release mechanism should be available early in development so new versions can be published while the project is still being bootstrapped.

## Acceptance Criteria

- CI runs lint, tests, and build on pushes and pull requests
- A release workflow can determine the current package version from package.json
- When main contains a package.json version that has not yet been released, the workflow creates a Git tag and GitHub release for that version
- Re-running the workflow does not create duplicate releases for the same version
- The release and publish process is documented in the wiki

