/** Checks the rule records and the guides generated from them. */
import { describe, expect, test } from "bun:test";
import { guide, problems, readRules, type Rule } from "../scripts/rules";

const rules = readRules();

describe("the rule records", () => {
  test("are complete", () => {
    expect(problems(rules)).toEqual([]);
  });

  test("report a language with no check, review or gap", () => {
    const broken: Rule = { ...rules[0], checks: {} };
    expect(problems([broken]).join("\n")).toContain("needs exactly one of check, review or gap");
  });

  test("report a config file that does not exist", () => {
    const language = rules[0].applies[0];
    const broken: Rule = { ...rules[0], checks: { [language]: { check: "x", config: "rust/none.toml" } } };
    expect(problems([broken]).join("\n")).toContain("does not exist");
  });
});

describe("the guides", () => {
  test("say when a rule is not checked yet", () => {
    expect(guide(rules, "typescript")).toContain("**Not checked yet.**");
  });
});
