# engineering

> Tobias Lekman's engineering principles: rules for TypeScript, Rust and any
> language, each with the check that enforces it.

These are the rules I build software by, and the rules I bring to the
teams I work with. Each rule is written once, in plain words, with the
reason for it. Each language that the rule applies to names how it is
enforced:

- **checked**: a linter, a compiler setting or a CI command fails the build;
- **review**: no tool can check it, so the reviewer does, and the record says why;
- **not checked yet**: a check is planned, and the guide says so openly.

A rule that only lives in prose drifts. The aim is that every rule fails a
build when code breaks it, and the guides show how far that aim is met.

## What It Holds

| Path                 | Holds                                                                     |
| -------------------- | ------------------------------------------------------------------------- |
| `rules/any/`         | Rules for every language, with a check for each                           |
| `rules/rust/`        | Rules for Rust only                                                       |
| `guides/`            | The Rust and TypeScript guides, generated from the rules                  |
| `rust/clippy.toml`   | The Rust baseline: banned calls and types, and limits                      |
| `rust/lints.toml`    | The Rust baseline lint levels, for a workspace's `Cargo.toml`             |
| `rust/deny.toml`     | The Rust dependency policy for cargo-deny                                 |

The TypeScript checks are in
[`@lekman/biome-config`](https://github.com/lekman/ai-toolkit/tree/main/packages/biome-config),
which is planned to move here.

## A Rule Record

A rule is a Markdown file in `rules/<area>/<id>.md`:

```markdown
---
id: pure-clock
title: Library code takes the time as an argument
applies: [rust, typescript]
checks:
  rust:
    check: clippy `disallowed-methods` bans `SystemTime::now`
    config: rust/clippy.toml
  typescript:
    check: "@lekman/biome-config rule `logic-takes-now`"
---

The rule in one or two sentences.

## Why

## Exceptions
```

Each language in `applies` has exactly one of `check`, `review` or `gap`.
`config` names the file in this repository that holds the check.

## Use the Rust Baseline

Copy `rust/clippy.toml` and `rust/deny.toml` to the root of a Rust
workspace, add the tables in `rust/lints.toml` to its `Cargo.toml`, and
give each crate `[lints] workspace = true`. CI then runs:

```sh
cargo fmt --all --check
cargo clippy --workspace --all-targets --locked -- -D warnings
cargo deny --locked check
cargo llvm-cov nextest --workspace --locked --fail-under-lines 80
```

## Change a Rule

Edit or add a record in `rules/`, then regenerate the guides:

```sh
mise install
bun run guides
bun run check
```

`bun run check` fails when a record is incomplete, when a guide is out of
date, or when the Rust baseline no longer enforces a rule it names.

## Licence

[MIT](LICENSE).
