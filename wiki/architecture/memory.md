# Memory

## Overview

Marvin should use multiple memory layers with different responsibilities.

## Layers

### Raw Inputs

Immutable user-provided material such as notes, clipped articles, and imported documents.

### Wiki

Human-readable synthesized knowledge in markdown. This is where Marvin records architecture notes, decisions, summaries, and linked knowledge artifacts.

### Runtime State

Durable execution state stored in Postgres via Absurd. This includes workflow checkpoints, pending waits, and other operational state that should not depend on markdown files.

## Guideline

If information is needed for correct execution, it belongs in runtime state or code. If information is primarily for orientation, understanding, or synthesis, it likely belongs in the wiki.

## Why The Wiki Matters

The wiki gives Marvin and coding agents an inspectable, versioned working memory. It is preferable to hidden conversational state for long-running project context because it can be reviewed, edited, and cited directly.

## Risks

- stale wiki pages drifting from code reality
- duplication between wiki pages and code comments
- overloading the wiki with low-signal logs or raw data

## Mitigations

- update the wiki alongside meaningful code changes
- keep pages short and linked
- move raw source material to dedicated reference locations
