---
id: no-unsafe
title: Code is safe Rust, unless an exception is written down
applies: [rust]
checks:
  rust:
    check: "`unsafe_code = \"forbid\"` for the workspace, and clippy `undocumented_unsafe_blocks` for an exception"
    config: rust/lints.toml
---

Code uses no `unsafe` blocks or functions.

## Why

Safe Rust rules out whole classes of memory bugs at compile time. Each
`unsafe` block hands that check to the reader, for every future change to
the code around it.

## Exceptions

A crate that must call C code, or needs a measured speed-up that safe Rust
cannot give, may use `unsafe`. The crate copies the workspace lint tables
into its own `Cargo.toml` with `unsafe_code = "deny"`, allows it on the one
item that needs it, and writes a `// SAFETY:` comment above each block that
says why the block is sound. The exception is approved in review by the
owner of the workspace.
