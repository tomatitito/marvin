# Channels

## Goal

Marvin should support multiple ways of receiving and replying to user messages without coupling channel-specific concerns to the assistant core.

## Channel Model

Marvin should have a small internal message interface that channel adapters can use. Examples:

- CLI
- web
- chat platform integrations

The core assistant logic should not care whether a message came from a terminal, a browser, or a messaging app.

## Current Channel Options

### CLI

This is the first channel. It is the simplest way to validate the end-to-end path through Marvin and Absurd.

### Web Plus Tailscale

Run Marvin locally with a small web server and access it privately from a phone over Tailscale.

Pros:

- fully controlled by the project
- does not require a public internet endpoint
- good fit for private personal use
- can evolve from a simple API into a real chat UI

Cons:

- requires Marvin to be running on a reachable machine
- less native than using an existing chat app

### Signal Via Dedicated Number

One possible future channel is a dedicated Signal account for Marvin, potentially registered with a virtual phone number such as a `satellite.me` number.

Pros:

- natural chat experience on mobile
- dedicated assistant identity
- convenient if Signal is already part of the user's daily workflow

Cons:

- Signal automation generally depends on unofficial tooling
- more operational fragility than a first-party web channel
- depends on external services for both number provisioning and message transport

## Recommended Sequence

1. CLI
2. web channel
3. private phone access via Tailscale
4. optional chat-platform channels later if still useful

## HTTP Versus WebSocket

For the first web channel, start with plain HTTP.

HTTP is simpler and is enough for:

- submit message
- start or observe a workflow
- return a final response

WebSockets become useful later if Marvin needs:

- streaming responses
- live run-status updates
- richer interactive chat behavior

The default assumption for Marvin should be:

- start with HTTP for the first web channel
- add WebSockets only when the product actually needs real-time behavior

## Constraints

- channel adapters should stay thin
- channel-specific auth and transport concerns should not leak into assistant workflows
- remote access should not be confused with the channel itself; for example, Tailscale is an access layer, not the message protocol
