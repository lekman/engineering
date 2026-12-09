---
id: pure-randomness
title: Library code takes the random source as an argument
applies: [rust, typescript]
checks:
  rust:
    check: clippy `disallowed-methods` and `disallowed-types` ban `rand`, `getrandom`, `Uuid::new_v4` and the randomly seeded `HashMap` and `HashSet`
    config: rust/clippy.toml
  typescript:
    gap: "`Math.random` and `crypto.randomUUID` are not checked yet"
---

Code in a library package or crate never reads randomness. The caller passes
the random source, or the random value, in. In Rust, use `BTreeMap` and
`BTreeSet`, which keep a fixed order, in place of `HashMap` and `HashSet`,
which seed themselves from randomness.

## Why

Randomness makes output differ between runs, for the same reason as the
clock in [pure-clock](pure-clock.md). A map that iterates in a random order
also makes serialised output, logs and snapshots differ between runs.

## Exceptions

None in library code. A crate that needs a hash map for speed takes a
`BuildHasher` with a fixed seed from the caller.
