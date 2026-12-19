---
id: spec-beside-logic
title: Each logic file has its tests beside it
applies: [rust]
checks:
  rust:
    gap: no public check yet; each `<file>.rs` with logic needs a `<file>.spec.rs`
---

Each Rust file that holds logic has its unit tests in a file beside it,
`<file>.spec.rs`. The logic file includes it at its end:

```rust
#[cfg(test)]
#[path = "<file>.spec.rs"]
mod spec;
```

## Why

Tests beside the code are found and updated with it. A separate file keeps
the logic file short, and the module can still test private functions.

## Exceptions

A file that holds only types, constants or re-exports needs no spec.
