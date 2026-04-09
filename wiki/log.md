# Log

## 2026-04-09 | bootstrap | establish wiki and agent conventions

- moved the original concept note into `wiki/reference/`
- created a project wiki for overview, architecture, operations, decisions, and roadmap
- added `AGENTS.md` to define how coding agents should use and maintain the wiki

## 2026-04-09 | convention | use tk for ticket tracking

- recorded `tk` as the project ticket system in the overview, roadmap, and agent guide

## 2026-04-09 | operations | define tk and wiki responsibilities

- added a project management operations page describing when to use `tk` versus the wiki

## 2026-04-09 | decision | choose typescript, local postgres, and hello-world slice

- recorded TypeScript as the initial implementation language around Absurd
- recorded local Postgres as the development database choice
- defined the first milestone as a CLI-to-workflow pass that always replies with `Hello Jens`

## 2026-04-09 | convention | treat tk dependencies as task ordering

- recorded that actionable ordering should live in `tk` dependency links
- recorded `tk ready` as the default view for unblocked work

## 2026-04-09 | architecture | capture candidate channel model

- added a channels architecture page covering CLI, web plus Tailscale, and Signal via a dedicated number
- recorded the guidance to start the first web channel with HTTP and consider WebSockets later if needed

## 2026-04-09 | bootstrap | add initial TypeScript runtime scaffold

- added a Bun-managed TypeScript project with `tsc`, `dotenv`, and Bun tests
- created shared config loading plus minimal CLI and worker entrypoints
- documented the local setup and recorded the bootstrap decision

## 2026-04-09 | workflow | enforce lint and tests before commit

- added Biome linting and `prek` pre-commit hooks
- configured the commit gate to run `bun run lint` and `bun run test`

## 2026-04-09 | planning | track user-invoked self-update support

- created a ticket for a Marvin update command that can check for and apply updates through Marvin itself
- recorded self-update as an explicit future capability rather than an autonomous background behavior

## 2026-04-09 | release | automate version-based GitHub releases

- added GitHub Actions workflows for CI and release automation
- recorded `package.json` version bumps on `main` as the release trigger
- documented the human and agent publish workflow in the wiki

## 2026-04-09 | database | provision local postgres for development

- added `compose.yaml` with a local `postgres:18-alpine` service for Marvin development
- added package scripts to start, inspect, stop, and verify the local database
- updated the CLI and worker to perform a real Postgres connection check on startup
- aligned the local environment documentation around `MARVIN_ENV=dev`

## 2026-04-09 | runtime | wire absurd into the worker bootstrap

- added the `absurd-sdk` dependency and bundled the Absurd 0.3.0 schema SQL in `vendor/absurd/`
- added `bun run db:setup:absurd` to apply the schema and create the configured queue
- extended shared config with `ABSURD_QUEUE`, defaulting to `default`
- replaced the placeholder worker startup with a real Absurd worker and graceful signal handling
