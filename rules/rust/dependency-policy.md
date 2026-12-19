---
id: dependency-policy
title: Dependencies pass the advisory, licence and source checks
applies: [rust]
checks:
  rust:
    check: "`cargo deny --locked check`"
    config: rust/deny.toml
---

Every dependency, direct or not, passes cargo-deny:

- no known vulnerability and no yanked version;
- a licence from the allowed list;
- downloaded from crates.io;
- no wildcard version.

A failed check fails the build.

## Why

An advisory that is only reported is read by no one. Failing the build makes
someone decide: update the crate, replace it, or record why the advisory
does not apply, in `deny.toml`, with its reason.

## Exceptions

An advisory that does not apply is ignored by its ID in `deny.toml`, with
the reason and the date to look at it again.
