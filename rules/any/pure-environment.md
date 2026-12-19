---
id: pure-environment
title: Library code takes settings and file contents as arguments
applies: [rust, typescript]
checks:
  rust:
    check: clippy `disallowed-methods` bans `std::env::var` and the `std::fs` read and write calls
    config: rust/clippy.toml
  typescript:
    gap: "`process.env`, `Bun.env` and file reads are not checked yet"
---

Code in a library package or crate never reads environment variables or
files. The caller reads them and passes in the values or the contents.

## Why

A setting read deep inside a library is a hidden input: the function's
signature does not show it, and a test must set the environment to change
it. Passing settings in makes every input visible and keeps reading
configuration in one place, at the edge of the service.

## Exceptions

None in library code.
