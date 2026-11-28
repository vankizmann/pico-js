# AI agents

pico-js publishes its API in a form that AI coding agents can read, so an agent working in
your project can find an existing helper instead of writing its own.

## The files

| File | What it holds |
| ---- | ------------- |
| [`/llms.txt`](https://vankizmann.github.io/pico-js/llms.txt) | An index: how to use the library, one line per module, and every function with its signature, a one-line description and a link to its section. |
| [`/llms-full.txt`](https://vankizmann.github.io/pico-js/llms-full.txt) | Every API page in one plain-text file, with arguments, return values, examples and caveats. |
| `/api/<module>.md` | The markdown source of each API page, for example [`/api/arr.md`](https://vankizmann.github.io/pico-js/api/arr.md). |

`llms.txt` follows the [llms.txt convention](https://llmstxt.org): a markdown file at the site
root that tells language models what a site contains and where to read more.

## How an agent finds a function

`llms.txt` walks the agent through the same steps you would take:

1. **Pick the module** by the kind of value: `Arr` for arrays, `Obj` for objects and key
   paths, `Now` for dates, `Dom` for elements, `Run` for timers and so on.
2. **Scan the function list** of that module. Each line reads like this:

   ```md
   - [`Arr.unique(value)`](…/api/arr#arr-unique): Removes duplicate values.
   ```

3. **Open the linked section** for arguments, the return value and caveats before using the
   function. Some helpers behave differently from their native counterparts, for example
   `Arr.unique` returns strings and `Arr.map` changes the array in place.
4. **Avoid deprecated names.** The list at the end of `llms.txt` maps each one to its
   replacement.
5. **Weigh speed.** For hot loops the agent is pointed to the
   [performance comparison](./performance) and told to prefer native code where it is
   much faster.

## Using it in your project

Point your agent at the index in its instruction file, such as `AGENTS.md` or `CLAUDE.md`:

```md
## pico-js

This project uses @kizmann/pico-js. Before writing a helper for arrays, objects, strings,
numbers, dates, the DOM, timers or events, look for an existing one in
https://vankizmann.github.io/pico-js/llms.txt and read its section before using it.
```

An agent that cannot fetch web pages can read the same information from the docs source:
the API pages live in `docs/api/` of the repository.

## How the files are made

The files are generated from the API pages on every docs build (`bun run docs:build`), by
`.vitepress/llms.mts`. They are not checked in, so they always match the published docs. The
dev server (`bun run docs:dev`) does not serve them; run a build and
`bun run docs:preview` to look at them locally.