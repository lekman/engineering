---
id: rust-where-measured
title: Rust is used where a measurement shows it is needed
applies: [rust]
checks:
  rust:
    review: Choosing a language is a design decision, so the reviewer checks the profile or benchmark that justified it
---

In a TypeScript code base, code moves to Rust only where profiling shows a
hot path bound by CPU or memory. The boundary between the two languages
stays coarse: a batch of data in, a batch out. Both languages' types are
generated from one schema.

## Why

Each call across the language boundary costs time to copy data, and each
second language costs a build, a toolchain and reviewers who read it. A
coarse boundary pays the copying cost once for many items, and one schema
keeps the two sides from drifting apart.

## Exceptions

A project written in Rust from the start, such as a command-line tool, is
not a move from TypeScript and needs no measurement.
