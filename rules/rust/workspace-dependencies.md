---
id: workspace-dependencies
title: Third-party crates are declared once, in the workspace root
applies: [rust]
checks:
  rust:
    gap: no public check yet; a crate's `Cargo.toml` must use `workspace = true` for every third-party dependency
---

A crate takes each third-party dependency from the root
`[workspace.dependencies]` table with `workspace = true`, or depends on a
sibling crate by path. It never names a version of its own.

## Why

One place holds every version, so the workspace uses one version of each
crate. Adding a crate means changing the root file, which the code owner
reviews.

## Exceptions

None.
