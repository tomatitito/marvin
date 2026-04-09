# 0004: Publish GitHub Releases From Package.json Version Bumps

## Status

Accepted

## Context

Marvin needs a release process early in development so new versions can be published while the application is still being bootstrapped. The process should be simple, visible in the repository, and easy for both humans and agents to follow.

## Decision

Use GitHub Actions for validation and release automation. Treat the `version` field in `package.json` as the release trigger. When `main` contains a `package.json` version that does not yet have a matching GitHub release tag, GitHub Actions should create tag `v<version>` and publish the release.

## Consequences

- release intent is explicit in version control
- CI validation becomes part of the release path
- release creation is idempotent for a given version because existing release tags are skipped
- humans and agents need to know that changing `package.json` version is a publish action once merged to `main`

## Related

- [../operations/releases.md](../operations/releases.md)
- [../operations/development.md](../operations/development.md)
- [../roadmap.md](../roadmap.md)
