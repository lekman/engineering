---
id: documented-public-api
title: Every public item has a doc comment
applies: [rust, typescript]
checks:
  rust:
    check: "`missing_docs = \"deny\"`"
    config: rust/lints.toml
  typescript:
    gap: JSDoc on exports is not checked by a public check yet
---

Every public function, type, constant and module has a doc comment that
says what it does and what it returns, in plain words.

## Why

The doc comment is what a caller reads in their editor. Without it, they
read the implementation, and then depend on details the author meant to
keep free to change.

## Exceptions

None.
