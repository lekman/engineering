---
id: no-panics-in-library
title: Library code returns errors and does not panic
applies: [rust]
checks:
  rust:
    check: clippy `unwrap_used`, `expect_used`, `panic`, `todo` and `unimplemented` at deny; tests are allowed to unwrap, expect and panic
    config: rust/lints.toml
---

Code in a library crate returns a `Result` when something can fail. It never
calls `unwrap`, `expect`, `panic!`, `todo!` or `unimplemented!`.

## Why

A panic stops the caller with no chance to handle the error, report it or
recover. A `Result` lets the caller decide, and the signature tells the
reader that the call can fail.

## Exceptions

Tests may unwrap, expect and panic, because a failed test is the report.
When a value can be proven never to fail, such as a constant that parses,
build it once in a test-covered function that returns a `Result`, or use a
type that cannot hold the bad value.
