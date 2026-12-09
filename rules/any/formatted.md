---
id: formatted
title: Code is formatted by the formatter, with its defaults
applies: [rust, typescript]
checks:
  rust:
    check: "`cargo fmt --all --check`"
  typescript:
    check: "`biome ci`, which checks formatting"
---

Code is formatted by rustfmt or Biome. The build fails when a file is not
formatted.

## Why

A formatter ends discussion about layout in review, and a diff shows only
changes that mean something.

## Exceptions

None.
