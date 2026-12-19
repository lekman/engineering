---
id: test-coverage
title: Tests cover at least 80 % of lines
applies: [rust, typescript]
checks:
  rust:
    check: "`cargo llvm-cov nextest --workspace --locked --fail-under-lines 80`"
  typescript:
    check: "`coverageThreshold = 0.8` in `bunfig.toml`, so `bun test --coverage` fails under it"
---

Tests run in CI on every pull request, and the build fails when they cover
less than 80 % of lines. The coverage report is kept with the build.

## Why

The floor catches new code that ships with no tests. It is a floor, not a
goal: a test is written for behaviour that matters, not to raise the
number.

## Exceptions

Generated code is left out of the measurement, in the coverage
configuration, with its reason.
