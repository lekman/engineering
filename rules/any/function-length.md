---
id: function-length
title: A function is at most 80 lines
applies: [rust, typescript]
checks:
  rust:
    check: clippy `too_many_lines` at a threshold of 80
    config: rust/clippy.toml
  typescript:
    check: "@lekman/biome-config rules `function-length` (error over 80 lines) and `function-length-warning` (warning over 50)"
---

A function has at most 80 lines. Over 50 lines is a warning to split it.

## Why

A long function does several things, and a reader must hold all of them at
once to change one. Splitting it names each step, and each part can be
tested on its own.

## Exceptions

None. A table of data, such as a lookup map, moves out of the function into
a constant.
