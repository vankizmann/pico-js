/plugin install claude-mem# AGENTS.md

## Syntax

Rules stack in three layers. `.editorconfig` is the baseline every file obeys,
`guide/syntax/DEFAULT.md` adds what every language in this repository shares, and each
language file records only its additions and departures. Before writing or editing any
source file, read `DEFAULT.md` and then the file for the language you are touching;
the baseline is summarised below so you rarely need to open it.

| Writing      | Read                                                                                                           |
| ------------ | -------------------------------------------------------------------------------------------------------------- |
| Any file     | `.editorconfig` — baseline: UTF-8, LF line endings, 4-space indent, no final newline, no line-length limit     |
| Any language | `guide/syntax/DEFAULT.md` — indentation, braces, spacing, quoting, trailing commas, naming, comments, packing, literal layout, statement flow, block opening gap |
| PHP          | `guide/syntax/PHP.md` — optional type hints, docblocks, CakePHP underscore methods, constants                   |
| TypeScript   | `guide/syntax/TYPESCRIPT.md` — deliberate loose typing, `name : type` spacing, import specifiers, `#src/` alias |
| SCSS         | `guide/syntax/SCSS.md` — flat BEM selectors, block names from the View class, helpers import, forward chain     |

Every rule in the syntax files was measured against the existing codebase. Follow the
measured convention even where it contradicts general language advice; the files say
so explicitly where that happens (loose TypeScript types, absent PHP type hints,
unnested SCSS).

`.editorconfig` is a JetBrains export: beyond the universal keys above it carries
`ij_*` formatter settings per language. Where a syntax file and the editor config
disagree, the syntax file wins, because it was measured against the code and the
export was not.

Keep edits to the convention you are asked for. Tightening a type, adding a type hint,
or nesting a selector as a drive-by improvement is a departure from the measured rules,
not a cleanup.

## Changelog

Every change a user of the package can notice gets a changelog entry in the same change:
a fixed bug, a new or changed function, a changed default, a new, renamed or reformatted
file in `dist/`, or a change to the `package.json` fields that pick the entry point
(`main`, `exports`, `type`, `files`). Refactors, tests, docs and tooling stay out.

- Each version is one page in `docs/changelog/`, named after the version, such as
  `docs/changelog/2.2.0.md`. The sidebar lists the files there, newest first, so a new
  version needs no config edit. Add to the newest page while it is unreleased, and
  create the next one after a release.
- The page starts with `# 2.2.0` and `Released 2026-12-01.`; when the release date shifts,
  update the date.
- Then comes `## Changelog` with a plain list, one line per change. New, changed, renamed,
  deprecated and removed things all go into this list; there are no category headings
  for them.
- When a change needs code to be updated, the same line names the quick fix, for example
  ``- `Any` is deprecated. Quick fix: replace `Any.` with `Mix.`.``
- Bug fixes follow in a `## Fixed` list. Name the function as the docs do (`Arr.cascade`,
  `Dom.find(el).replace`) and say what happens now and what happened before, in one or
  two sentences.
- Only an extensive change, such as a new build format, gets a short `##` section of its
  own after the fixes, with the details; its list line links to that section.
- A build change also updates the Builds table in `README.md`.