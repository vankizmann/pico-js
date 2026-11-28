<p align="center"><img width="170" src="https://github.com/vankizmann/pico-js/blob/master/assets/pico-js-dark.svg?raw=true" alt="pico-js"></p>

<p align="center">
  <a href="https://www.npmjs.org/package/@kizmann/pico-js">
    <img src="https://img.shields.io/npm/v/@kizmann/pico-js.svg">
  </a>
  <a href="https://npmcharts.com/compare/@kizmann/pico-js?minimal=true">
    <img src="https://img.shields.io/npm/dm/@kizmann/pico-js.svg">
  </a>
  <br>
</p>

<p align="center">A small JavaScript helper library. <a href="https://vankizmann.github.io/pico-js/">Read the docs</a></p>

<!-- #region installation -->
## Installation

```bash
npm install @kizmann/pico-js
```
<!-- #endregion installation -->

<!-- #region usage -->
## Module usage

Import the modules you need from the package.

```js
import { Dom } from "@kizmann/pico-js";

Dom.ready(() => {
    console.log('Ready');
});
```

## Browser usage

Import the ES module straight from a CDN, no build step needed.

```html
<script type="module">
    import { Dom } from "https://cdn.jsdelivr.net/npm/@kizmann/pico-js@2/dist/pico-js.esm.js";

    Dom.ready(() => {
        console.log('Ready');
    });
</script>
```

Or load the browser build, which puts every module on the global `pi` object.

```html
<script src="https://cdn.jsdelivr.net/npm/@kizmann/pico-js@2/dist/pico-js.browser.js"></script>
```

```js
pi.Dom.ready(() => {
    console.log('Ready');
});
```

## Builds

| File                       | Format                      | Use it for                                              |
| -------------------------- | --------------------------- | ------------------------------------------------------- |
| `dist/pico-js.esm.js`      | ES module (package default) | `import` in bundlers, Node and `<script type="module">` |
| `dist/pico-js.umd.cjs`     | UMD                         | `require()`, AMD loaders and plain script tags          |
| `dist/pico-js.browser.js`  | Script                      | A script tag; sets the global `pi` and cleans up events on unload |

## Modules

| Module                                                        | Purpose                                                   |
| ------------------------------------------------------------- | --------------------------------------------------------- |
| [`Arr`](https://vankizmann.github.io/pico-js/api/arr)         | Array helpers                                             |
| [`Obj`](https://vankizmann.github.io/pico-js/api/obj)         | Object helpers                                            |
| [`Str`](https://vankizmann.github.io/pico-js/api/str)         | String helpers                                            |
| [`Num`](https://vankizmann.github.io/pico-js/api/num)         | Number helpers                                            |
| [`Mix`](https://vankizmann.github.io/pico-js/api/mix)         | Helpers for values of any type                            |
| [`Now`](https://vankizmann.github.io/pico-js/api/now)         | Date parsing, formatting and calculation                  |
| [`Dom`](https://vankizmann.github.io/pico-js/api/dom)         | DOM queries, events, attributes, forms and observers      |
| [`For`](https://vankizmann.github.io/pico-js/api/for)         | File sizes, slugs, and parsing of options and parameters  |
| [`Run`](https://vankizmann.github.io/pico-js/api/run)         | Delay, debounce, throttle, intervals and animation frames |
| [`Hash`](https://vankizmann.github.io/pico-js/api/hash)       | Ids, UUIDs, passwords and object hashes                   |
| [`Signal`](https://vankizmann.github.io/pico-js/api/signal)   | Global event bus                                          |
| [`Locale`](https://vankizmann.github.io/pico-js/api/locale)   | Translations, plurals and number formatting               |
| [`Cookie`](https://vankizmann.github.io/pico-js/api/cookie)   | Reading and writing cookies                               |

## Deprecated names

These names still work but log a warning. Switch to the new name.

| Old      | New           |
| -------- | ------------- |
| `Any`    | `Mix`         |
| `Event`  | `Signal`      |
| `UUID()` | `Hash.uuid()` |

`Route` and `Data` are still exported but will be removed.
<!-- #endregion usage -->

## Roadmap

- [ ] Dom.observer
- [ ] Dom.observerResize
- [ ] Dom.datas
- [ ] Element rework
- [ ] Maps rework

## Removed

- Moment.js
- UUID library
- Dom.location
- Dom.closestScrollable
- Now.decade
- Cookie.pattern
- Locale.pickByCount
- Str.convertFromOptions
- Str.convertFromParams