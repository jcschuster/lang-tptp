import assert from "node:assert/strict"
import {readdirSync, readFileSync} from "node:fs"
import {createRequire} from "node:module"
import {join} from "node:path"
import {before, describe, it} from "node:test"
import oniguruma from "vscode-oniguruma"
import textmate from "vscode-textmate"

const fixtures = join(import.meta.dirname, "..", "..", "..", "fixtures")
const grammarPath = join(import.meta.dirname, "..", "tptp.tmLanguage.json")

let grammar

before(async () => {
  const wasm = readFileSync(createRequire(import.meta.url).resolve("vscode-oniguruma/release/onig.wasm"))
  await oniguruma.loadWASM(wasm.buffer)
  const registry = new textmate.Registry({
    onigLib: Promise.resolve({
      createOnigScanner: (patterns) => new oniguruma.OnigScanner(patterns),
      createOnigString: (s) => new oniguruma.OnigString(s),
    }),
    loadGrammar: async (scopeName) =>
      scopeName == "source.tptp" ? textmate.parseRawGrammar(readFileSync(grammarPath, "utf8"), grammarPath) : null,
  })
  grammar = await registry.loadGrammar("source.tptp")
})

// Each token as its text and innermost scope, whitespace-only tokens left out.
function tokenize(source) {
  let state = textmate.INITIAL
  return source.split("\n").map((line) => {
    const result = grammar.tokenizeLine(line, state)
    state = result.ruleStack
    return result.tokens
      .map((token) => ({text: line.slice(token.startIndex, token.endIndex), scope: token.scopes.at(-1)}))
      .filter((token) => token.text.trim() != "")
  })
}

describe("fixtures", () => {
  for (const file of readdirSync(fixtures).sort()) {
    it(`${file} leaves no text unscoped`, () => {
      const lines = tokenize(readFileSync(join(fixtures, file), "utf8"))
      const unscoped = lines.flatMap((tokens, row) =>
        tokens.filter((t) => t.scope == "source.tptp").map((t) => `${row + 1}: ${JSON.stringify(t.text)}`),
      )
      assert.deepEqual(unscoped, [])
    })

    it(`${file} token stream`, (t) => {
      const lines = tokenize(readFileSync(join(fixtures, file), "utf8"))
      t.assert.snapshot(lines.map((tokens) => tokens.map((t) => `${t.scope} ${t.text}`).join("\n")).join("\n"))
    })
  }
})

describe("scopes", () => {
  const scopes = (source) => Object.fromEntries(tokenize(source)[0].map((t) => [t.text, t.scope]))

  it("separates statement keyword, name and role", () => {
    assert.deepEqual(
      tokenize("fof(fof, axiom, fof).")[0].map((t) => t.scope),
      [
        "keyword.other.tptp",
        "punctuation.section.bracket.tptp",
        "entity.name.label.tptp",
        "punctuation.separator.tptp",
        "storage.modifier.tptp",
        "punctuation.separator.tptp",
        "constant.other.tptp",
        "punctuation.section.bracket.tptp",
        "punctuation.separator.tptp",
      ],
    )
  })

  it("classifies words inside formulas", () => {
    const expected = {
      "!": "keyword.operator.tptp",
      X: "variable.other.tptp",
      $int: "support.type.tptp",
      $less: "support.function.tptp",
      $$sk: "entity.name.function.macro.tptp",
      "1.5": "constant.numeric.tptp",
      "-3/4": "constant.numeric.tptp",
    }
    const actual = scopes("tff(a, axiom, ! [X: $int] : $less(X, $$sk(1.5, -3/4))).")
    assert.deepEqual(Object.fromEntries(Object.keys(expected).map((k) => [k, actual[k]])), expected)
  })

  it("ends the statement at its own closing parenthesis", () => {
    const tokens = tokenize("fof(a, axiom, p((q))). fof(b, axiom, r).")[0]
    assert.deepEqual(
      tokens.filter((t) => t.text == "b" || t.text == "r").map((t) => t.scope),
      ["entity.name.label.tptp", "constant.other.tptp"],
    )
  })

  it("treats a block comment spanning lines as comment", () => {
    const lines = tokenize("/* one\ntwo */ fof(a, axiom, p).")
    assert.ok(lines[0].every((t) => t.scope == "comment.block.tptp"))
    assert.deepEqual(lines[1].slice(0, 2), [
      {text: "two ", scope: "comment.block.tptp"},
      {text: "*/", scope: "comment.block.tptp"},
    ])
    assert.equal(lines[1][2].scope, "keyword.other.tptp")
  })

  it("scopes an included file as a path", () => {
    assert.equal(scopes("include('Axioms/SET001-0.ax').")["'Axioms/SET001-0.ax'"], "string.quoted.single.path.tptp")
  })
})
