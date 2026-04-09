# Releases

## Goal

Define how Marvin versions are validated and published.

## Version Source Of Truth

The release version comes from `package.json`.

- update the `version` field when you want to publish a new Marvin version
- the release tag format is `v<package.json version>`
- GitHub releases are created only once per version

## Validation

GitHub Actions runs CI on pushes to `main` and on pull requests.

The CI workflow runs:

- `bun install --frozen-lockfile`
- `bun run check`

`bun run check` runs:

- `bun run lint`
- `bun run test`
- `bun run build`

## Publish Flow

The release workflow runs on:

- pushes to `main` that include a `package.json` change
- manual `workflow_dispatch`

The workflow:

1. checks out the repository
2. installs Bun
3. runs the full validation suite
4. reads the current version from `package.json`
5. checks whether a GitHub release already exists for tag `v<version>`
6. creates the GitHub release if that tag has not been released yet

This means a version bump merged to `main` is the publish trigger. Re-running the workflow for the same version is safe because the workflow skips release creation when that version already exists.

## Human Workflow

To publish a new version:

1. update `package.json` with the new version
2. commit the version bump and related code changes
3. merge or push that change to `main`
4. let GitHub Actions run the release workflow
5. confirm the new GitHub release for tag `v<version>`

## Local Workflow

Before pushing a release candidate locally, run:

- `bun run check`
- `bun run release:version`

`bun run release:version` prints the current release version and tag derived from `package.json`.
