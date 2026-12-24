# Changelog

All notable changes to `tree-sitter-tptp`, `codemirror-lang-tptp`, `monaco-tptp` and
`textmate-tptp` are recorded here. The packages share one version and are released
together. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and versions follow [semantic versioning](https://semver.org/spec/v2.0.0.html) over what
the packages expose: node names and queries, the exported JavaScript API, Monaco token classes and
TextMate scopes.

The TPTP BNF a release was generated from is recorded in each package's `package.json`
under `tptp.bnf`; it moves when TPTP moves, not when these packages do.

## [0.4.1] - 2026-12-24

### Changed

- Regenerated from TPTP BNF v10.0.1.1 (through `tptp` 0.4.3); it was v10.0.0.2. Each
  package records the BNF version under `tptp.bnf` in its `package.json`.
  The BNF records what changed:

  ```text
  
  ```

## [0.4.0] - 2026-12-10

### Changed

- Regenerated from TPTP BNF v10.0.0.2 (through `tptp` 0.4.2); it was v10.0.0.1. Each
  package records the BNF version under `tptp.bnf` in its `package.json`. This
  breaks queries and highlighters that name what the BNF removed:
  - `<thf_atomic_type>` (`:==`) no longer admits `<thf_mapping_type>`
  The BNF records what changed:

  ```text
  % v10.0.0.2 - Added ()s to (<thf_mapping_type>) in <thf_atomic_type>.
  ```

## [Unreleased]

## [0.3.0] - 2026-12-07

### Added

- `textmate-tptp`: a TextMate grammar (`tptp.tmLanguage.json`), generated like the
  Monarch tokenizer and with the same highlight categories.

## [0.2.0] - 2026-11-19

### Changed

- Regenerated from TPTP BNF v10.0.0.1 (through `tptp` 0.4.0); it was v10.0.0.0. Each
  package records the BNF version under `tptp.bnf` in its `package.json`. This
  breaks queries and highlighters that name what the BNF removed:
  - `<alpha>` (`:::`) changed
  - `<alpha_numeric>` (`:::`) changed
  - `<do_char>` (`:::`) changed
  - `<exp_integer>` (`:::`) changed
  - `<integer>` (`::-`) changed
  - `<rational>` (`::-`) changed
  - `<real>` (`::-`) changed
  - `<sq_char>` (`:::`) changed
  - `<unsigned_integer>` (`:::`) changed
  - `<unsigned_real>` (`:::`) changed
    The BNF records what changed:

  ```text

  ```

## [0.1.3] - 2026-11-12

### Fixed

- `codemirror-lang-tptp`: `(`, `[` and `{` now carry `closedBy`/`openedBy`, so CodeMirror
  matches brackets through the syntax tree. `@detectDelim` set none of them.

## [0.1.2] - 2026-11-07

### Changed

- Regenerated from TPTP BNF v10.0.0.0 (through `tptp` 0.3.1); it was v9.3.1.6. Each
  package records the BNF version under `tptp.bnf` in its `package.json`.
  The BNF records what changed:

  ```text

  ```

## [0.1.1] - 2026-10-20

### Changed

- No changes to what the packages contain. This is the first release published through
  npm trusted publishing (OIDC) instead of an access token; like 0.1.0, every package
  carries a provenance attestation.

## [0.1.0] - 2026-10-20

### Added

- `tree-sitter-tptp`: a tree-sitter grammar for TPTP problems and TSTP solutions in every
  dialect (THF, TFF, TCF, FOF, CNF, TPI), with highlight and fold queries and a `.wasm`
  build.
- `codemirror-lang-tptp`: a CodeMirror 6 language (Lezer parser) with highlighting,
  folding and indentation.
- `monaco-tptp`: a Monarch tokenizer and language configuration for Monaco.

All three are generated from TPTP BNF v9.3.1.6 through `tptp` 0.3.0.

[0.4.1]: https://github.com/jcschuster/lang-tptp/compare/v0.4.0...v0.4.1
[0.4.0]: https://github.com/jcschuster/lang-tptp/compare/v0.3.0...v0.4.0
[0.2.0]: https://github.com/jcschuster/lang-tptp/compare/v0.1.3...v0.2.0
[0.1.2]: https://github.com/jcschuster/lang-tptp/compare/v0.1.1...v0.1.2
[0.1.1]: https://github.com/jcschuster/lang-tptp/compare/v0.1.0...v0.1.1
[0.1.0]: https://github.com/jcschuster/lang-tptp/releases/tag/v0.1.0
