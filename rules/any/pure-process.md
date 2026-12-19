---
id: pure-process
title: Library code never runs a program
applies: [rust, typescript]
checks:
  rust:
    check: clippy `disallowed-types` bans `std::process::Command` and `tokio::process::Command`
    config: rust/clippy.toml
  typescript:
    gap: "`child_process` and `Bun.spawn` are not checked yet"
---

Code in a library package or crate never starts another program. The
service or the command-line tool that uses the library does.

## Why

Starting a program depends on what is installed on the machine, on the path
and on the environment. Library code that does it works on one machine and
fails on another, and its tests need that program installed.

## Exceptions

A package whose purpose is to drive one program, such as a wrapper around
`git`, takes the function that runs the program as an argument.
