# Project Management

## Goal

Use `tk` to track actionable work, while using the wiki to preserve durable project context.

## Division Of Responsibility

Use `tk` for:

- tasks that need to be completed
- priorities and sequencing
- dependency ordering
- work in progress
- bugs, follow-ups, and deferred items

Use the wiki for:

- architecture and design rationale
- workflow definitions
- decisions and constraints
- subsystem summaries
- durable context that future agents should understand before changing the system

## Practical Rule

If something is an action item, it should usually exist in `tk`. If something explains the system, it should usually exist in the wiki.

Ordering between actionable tasks should be expressed with `tk` dependency links rather than duplicated manually in wiki pages.

## Expected Workflow

1. Read the relevant wiki pages for context.
2. Check `tk ready` to see which tickets are actually unblocked.
3. Check or create the corresponding `tk` ticket for actionable work.
4. Implement the change.
5. Update the wiki if the change affects architecture, workflow, or project understanding.
6. Update or close the `tk` ticket.

## Avoid

- using the wiki as a substitute backlog
- manually duplicating ticket ordering in multiple places when `tk` dependencies already express it
- storing architectural decisions only in `tk`
- leaving important context trapped in ticket comments without reflecting it in the wiki
