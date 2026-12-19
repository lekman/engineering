---
id: pure-clock
title: Library code takes the time as an argument
applies: [rust, typescript]
checks:
  rust:
    check: clippy `disallowed-methods` bans `SystemTime::now`, `Instant::now` and `chrono`'s `now`
    config: rust/clippy.toml
  typescript:
    check: "@lekman/biome-config rule `logic-takes-now`"
---

Code in a library package or crate never reads the clock. The caller reads
it once and passes `now` in.

## Why

A function that reads the clock gives a different answer each time it runs,
so its tests need a fake clock or they become flaky. Passing `now` in keeps
the function pure: the same input gives the same output, and a test states
the time it needs.

## Exceptions

None in library code. The service or app that calls the library reads the
clock.
