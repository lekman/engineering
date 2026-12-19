---
id: typed-errors
title: A library crate's errors are an enum the caller can match
applies: [rust]
checks:
  rust:
    review: Clippy has no lint for the shape of an error type, so the reviewer checks each new error variant
---

A library crate returns its own error type: an enum with one variant for each
way it can fail, which implements `std::error::Error` and `Display`. It does
not return `anyhow::Error`, `Box<dyn Error>` or a `String`.

## Why

The caller decides what to do from the variant: retry, report to the user or
stop. An opaque error leaves the caller only the message text to go on, and a
change to that text breaks them with no warning from the compiler.

## Exceptions

A binary, such as a service or a command-line tool, may use `anyhow` at its
top level, where errors are only reported.
