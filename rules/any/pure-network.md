---
id: pure-network
title: Library code takes the client as an argument
applies: [rust, typescript]
checks:
  rust:
    check: clippy `disallowed-types` bans the `std::net` and `tokio::net` sockets and `reqwest`'s clients
    config: rust/clippy.toml
  typescript:
    check: "@lekman/biome-config rule `no-requests`"
---

Code in a library package or crate never opens a connection or makes a
request. The caller passes in a client, or a function that makes the
request.

## Why

A library that makes its own requests decides where they go, how they
authenticate and how they retry, and its tests need a network or a mock
server. A library that takes the client leaves those choices to the service
and is tested with a plain function.

## Exceptions

A package whose only purpose is to be a client for one service, such as an
SDK, holds the request code. It still takes the transport (`fetch`, or a
`reqwest::Client`) as an argument.
