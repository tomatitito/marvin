# Overview

## Purpose

Marvin is intended to become a personal assistant agent with a deliberately narrow initial scope. The project should start smaller than systems like OpenClaw and focus on a coherent first capability set rather than broad assistant behavior.

## Current Direction

The initial wedge is a personal knowledge assistant with durable workflows:

- ingest sources into a maintained markdown wiki
- answer questions from that wiki
- produce durable follow-up tasks
- schedule reminders and recurring review tasks

Before that broader scope, Marvin should prove its runtime path with a minimal hello-world vertical slice: a CLI command sends a message through the application, a durable workflow runs via Absurd, and the reply is always `Hello Jens`.

## Why This Shape

This scope matches the durable workflow strengths of Absurd while keeping the surface area manageable. It also creates a useful dogfooding loop: Marvin can help maintain the same wiki that documents Marvin.

## Non-Goals For V0

- broad third-party app integration
- voice or multimodal assistant behavior beyond what is needed for wiki work
- autonomous action without clear user approval
- trying to replicate the full OpenClaw product surface

## Design Principles

- keep the runtime simple and durable
- prefer explicit files and inspectable state over opaque memory
- make side effects narrow and reviewable
- treat the wiki as shared semantic context, not as the only source of truth

## Project Conventions

- use `tk` as the ticket system for tracking planned and in-progress work
- use TypeScript for the initial implementation layer around Absurd
- use `bun` for package management and script execution in the first scaffold
- use local Postgres for development, preferably via Docker Compose
