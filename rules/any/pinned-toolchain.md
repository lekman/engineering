---
id: pinned-toolchain
title: The toolchain version is pinned in the repository
applies: [rust, typescript]
checks:
  rust:
    check: "`rust-toolchain.toml` names an exact version; CI fails when it is missing"
  typescript:
    check: "`mise.toml` names exact versions of Bun and Node; CI installs from it"
---

The repository names the exact compiler and runtime versions. Local builds
and CI use the same ones, and CI never picks a version by itself.

## Why

A new compiler can add lints or change behaviour. When CI picks the latest
version, a build that passed yesterday fails today with no change in the
repository.

## Exceptions

None.
