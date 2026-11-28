# For

Helpers to parse and cast values, query strings, option strings, slugs and file sizes.

```js
import { For } from "@kizmann/pico-js";
```

## For.keyed

Converts a bracket key path into a dot key path. Strings without `[` are returned unchanged.

```js
For.keyed(value, fallback = null)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value` | `any` | — | Key to convert |
| `fallback` | `any` | `null` | Returned when `value` is not a string |

**Returns** `string` — the dot key path, or `fallback`.

```js
For.keyed('a[b][c]');
// => 'a.b.c'
```

## For.parsed

Parses a string into a typed value. Surrounding single or double quotes are removed first. Custom parsers are tried before the built-in ones, which turn `null`/`undefined` into `null`, `true`/`false`/`yes`/`no` into a boolean, integer and decimal strings into numbers, and strings wrapped in `{}` or `[]` into JSON. Anything else is returned as a string.

```js
For.parsed(value, fallback = null, parsers = [])
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value` | `any` | — | String to parse |
| `fallback` | `any` | `null` | Returned when `value` is not a string |
| `parsers` | `Array` | `[]` | Extra parsers as `{ match(val), parse(val) }` objects |

**Returns** `any` — the parsed value, or `fallback`.

```js
For.parsed('true');
// => true

For.parsed('"12"');
// => 12

For.parsed('[1,2]');
// => [1, 2]
```

## For.casted

Casts a value to a string. Strings are returned as they are, arrays are turned into JSON, everything else goes through `Mix.str`. With `encode` the value is passed through `encodeURI` first.

```js
For.casted(value, encode = false, casters = [])
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value` | `any` | — | Value to cast |
| `encode` | `boolean` | `false` | Run `encodeURI` on the value first |
| `casters` | `Array` | `[]` | Extra casters as `{ match(val), parse(val) }` objects, tried before the built-in ones |

**Returns** `string` — the cast value.

```js
For.casted(true);
// => 'true'

For.casted([1, 2]);
// => '[1,2]'

For.casted('a b', true);
// => 'a%20b'
```

## For.castParams

Builds a query string from an object. Nested objects become `key[sub]=` and arrays of plain values become `key[]=`.

```js
For.castParams(params = {})
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `params` | `Object` | `{}` | Params to cast |

**Returns** `string` — the params joined with `&`, or an empty string for empty input.

```js
For.castParams({ a: 1, b: [1, 2], c: { d: 'x' } });
// => 'a=1&b[]=1&b[]=2&c[d]=x'
```

## For.castParam

Casts a single key and value to a query string part. Values are URI encoded. Objects and arrays are expanded recursively.

```js
For.castParam(key, value, path = null)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `key` | `string` | — | Param key |
| `value` | `any` | — | Param value |
| `path` | `string` | `null` | Parent key; the key becomes `path[key]` |

**Returns** `string` — the param string.

```js
For.castParam('a', 1);
// => 'a=1'
```

## For.parseParams

Parses a query string into an object. The string is URI decoded first, bracket keys become nested objects and each value goes through `For.parsed`. A leading `?` is not stripped and ends up in the first key.

```js
For.parseParams(value)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value` | `string` | — | Query string to parse |

**Returns** `Object` — the parsed params, or `{}` for empty input.

```js
For.parseParams('a=1&b[c]=true&d=foo');
// => { a: 1, b: { c: true }, d: 'foo' }
```

## For.castOptions

Builds an options string such as `a: 1; b.c: true;` from an object. Nested objects become dot keys.

```js
For.castOptions(options = {}, space = true)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `options` | `Object` | `{}` | Options to cast |
| `space` | `boolean` | `true` | Add a space after `:` and `;` |

**Returns** `string` — the options string ending with `;`, or an empty string for empty input.

```js
For.castOptions({ a: 1, b: { c: true } });
// => 'a: 1; b.c: true;'

For.castOptions({ a: 1 }, false);
// => 'a:1;'
```

## For.castOption

Casts a single key and value to an options string part. Objects are expanded recursively into dot keys.

```js
For.castOption(key, value, path = null, space = true)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `key` | `string` | — | Option key |
| `value` | `any` | — | Option value |
| `path` | `string` | `null` | Parent key; the key becomes `path.key` |
| `space` | `boolean` | `true` | Add a space after `:` and `;` |

**Returns** `string` — the option string, without a trailing `;`.

```js
For.castOption('a', 1);
// => 'a: 1'
```

## For.parseOptions

Parses an options string into an object. Entries are split by `;`, keys and values by `:`. Dot or bracket keys become nested objects and each value goes through `For.parsed`.

```js
For.parseOptions(value)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value` | `string` | — | Options string to parse |

**Returns** `Object` — the parsed options, or `{}` for empty input.

```js
For.parseOptions('a: 1; b.c: true; d: "x y"');
// => { a: 1, b: { c: true }, d: 'x y' }
```

## For.slugify

Creates a URL slug. The value is trimmed and lowercased, common accented letters and German umlauts are transliterated, `. · / _ , : ;` become `-`, other characters outside `a-z0-9-` are removed, and whitespace and repeated dashes collapse into one `-`.

```js
For.slugify(value)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value` | `any` | — | Value to slugify; converted with `String()` |

**Returns** `string` — the slug.

```js
For.slugify(' Hello Wörld_foo! ');
// => 'hello-woerld-foo'
```

## For.filesize

Formats a byte count with a unit from `B` to `YB`, using steps of 1000. A value equal to a step boundary stays in the lower unit.

```js
For.filesize(value, decimals = 1)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value` | `any` | — | Bytes; non-numbers are converted with `Mix.num` |
| `decimals` | `number` | `1` | Decimal places |

**Returns** `string` — the formatted size.

```js
For.filesize(1500000);
// => '1.5 MB'

For.filesize(1000);
// => '1000.0 B'

For.filesize('2048', 2);
// => '2.05 KB'
```
