---
id: lint-clean
title: The linter passes with every warning treated as an error
applies: [rust, typescript]
checks:
  rust:
    check: "`cargo clippy --workspace --all-targets --locked -- -D warnings`, with `clippy::all` at deny"
    config: rust/lints.toml
  typescript:
    check: "`biome ci` with @lekman/biome-config, whose rules report errors"
---

The linter passes with no errors and no warnings that would fail the build.
A finding is fixed in the code. A rule is never turned off, and a finding is
never suppressed, to make a build pass.

## Why

A suppressed finding hides the problem from the next reader as well as from
the linter. A rule that does not fit the code base is changed in the shared
configuration, for every repository, with its reason.

## Exceptions

A rule that is wrong for one kind of file, such as an empty function in a
test stub, is narrowed in the shared configuration, not suppressed in the
file.
