---
id: locked-dependencies
title: The lockfile is committed and every build uses it
applies: [rust, typescript]
checks:
  rust:
    check: CI passes `--locked` to every cargo command
  typescript:
    check: CI runs `bun install --frozen-lockfile`
---

The lockfile (`Cargo.lock`, `bun.lock`) is committed. Every build installs
exactly the versions it names, and fails if it is out of date.

## Why

Without a locked install, two builds of the same commit can use different
dependency versions. A failure then cannot be reproduced, and a compromised
release of a dependency can enter the build without a change in the
repository.

## Exceptions

None.
