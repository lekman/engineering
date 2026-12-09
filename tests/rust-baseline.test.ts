/**
 * Proves that the Rust baseline in rust/ enforces the rules it names: a probe
 * crate built with the baseline passes when clean and fails on each
 * violation. Needs cargo with clippy on the path.
 */
import { afterAll, beforeAll, describe, expect, test } from "bun:test";
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const ROOT = join(import.meta.dir, "..");
let workspace = "";

beforeAll(() => {
  workspace = mkdtempSync(join(tmpdir(), "rust-baseline-"));
  const lints = readFileSync(join(ROOT, "rust/lints.toml"), "utf8");
  writeFileSync(
    join(workspace, "Cargo.toml"),
    `[workspace]\nmembers = ["probe"]\nresolver = "3"\n\n${lints}`,
  );
  copyFileSync(join(ROOT, "rust/clippy.toml"), join(workspace, "clippy.toml"));
  mkdirSync(join(workspace, "probe/src"), { recursive: true });
  writeFileSync(
    join(workspace, "probe/Cargo.toml"),
    '[package]\nname = "probe"\nversion = "0.1.0"\nedition = "2024"\n\n[lints]\nworkspace = true\n',
  );
});

afterAll(() => rmSync(workspace, { recursive: true, force: true }));

/** Runs clippy on a probe crate whose lib.rs is the given source. */
function clippy(source: string): { ok: boolean; output: string } {
  writeFileSync(join(workspace, "probe/src/lib.rs"), `//! Probe.\n${source}\n`);
  const run = Bun.spawnSync(["cargo", "clippy", "--quiet", "--all-targets", "--", "-D", "warnings"], {
    cwd: workspace,
    env: { ...process.env, CARGO_TERM_COLOR: "never" },
  });
  return { ok: run.exitCode === 0, output: run.stderr.toString() };
}

const long = Array.from({ length: 85 }, (_, i) => `    let v${i} = ${i};`).join("\n");

const violations: [string, string, string][] = [
  ["pure-clock", "/// Now.\npub fn f() -> std::time::SystemTime { std::time::SystemTime::now() }", "pure-clock"],
  ["pure-randomness", "/// Map.\npub fn f() -> usize { std::collections::HashMap::<u8, u8>::new().len() }", "pure-randomness"],
  ["pure-environment", '/// Env.\npub fn f() -> bool { std::env::var("X").is_ok() }', "pure-environment"],
  ["pure-network", '/// Net.\npub fn f() -> bool { std::net::TcpStream::connect("a:1").is_ok() }', "pure-network"],
  ["pure-process", '/// Run.\npub fn f() -> bool { std::process::Command::new("x").status().is_ok() }', "pure-process"],
  ["no-panics-in-library", '/// Parse.\npub fn f() -> u8 { "1".parse().unwrap() }', "unwrap_used"],
  ["no-unsafe", "/// Raw.\npub fn f() -> u8 { unsafe { *(&1u8 as *const u8) } }", "unsafe-code"],
  ["documented-public-api", "pub fn f() {}", "missing-docs"],
  ["function-length", `/// Long.\npub fn f() {\n${long}\n}`, "too_many_lines"],
];

describe("the Rust baseline", () => {
  test("passes a clean crate", () => {
    const result = clippy("/// Adds two numbers.\npub fn add(a: u32, b: u32) -> u32 {\n    a + b\n}");
    expect(result.output).toBe("");
    expect(result.ok).toBe(true);
  }, 120_000);

  test.each(violations)("fails on a %s violation", (_rule, source, finding) => {
    const result = clippy(source);
    expect(result.ok).toBe(false);
    expect(result.output).toContain(finding);
  }, 120_000);
});
