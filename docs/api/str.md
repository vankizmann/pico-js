# Str

Helpers for string editing, case conversion and turning values into display strings. Most methods convert non-string input with `Mix.str` first.

```js
import { Str } from "@kizmann/pico-js";
```

## Str.get

Returns the character at an index.

```js
Str.get(value, index)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value` | `any` | — | Input string. |
| `index` | `number` | — | Character index. |

**Returns** `string` — the character, or `''` when the index is out of range.

```js
Str.get('abc', 1);
// => 'b'
```

## Str.set

Overwrites characters starting at an index. As many characters are replaced as `replace` is long.

```js
Str.set(value, index, replace = '')
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value`   | `any` | — | Input string. |
| `index`   | `number` | — | Start index. |
| `replace` | `string` | `''` | Text written at `index`. |

**Returns** `string` — the new string.

```js
Str.set('abcdef', 1, 'XY');
// => 'aXYdef'
```

## Str.replace

Finds `replace` inside `search` and writes `replace` over the same position in `value`. Without `search` it looks in `value` itself, so the string comes back unchanged. Passing a lowercased copy as `search` lets you match without case and fix the casing of the match.

```js
Str.replace(value, replace, search = null)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value`   | `any` | — | Input string. |
| `replace` | `string` | — | Text to find in `search` and write into `value`. |
| `search`  | `string` | `null` | String the position is looked up in. Defaults to `value`. |

**Returns** `string` — the new string, or `value` when nothing was found.

```js
Str.replace('Hello World', 'world', 'hello world');
// => 'Hello world'
```

## Str.extract

Finds `replace` inside `search` and returns the part of `value` at the same position. Like `Str.replace`, this is meant for case-insensitive lookups with a lowercased `search`.

```js
Str.extract(value, replace, search = null)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value`   | `any` | — | Input string. |
| `replace` | `string` | — | Text to find in `search`. |
| `search`  | `string` | `null` | String the position is looked up in. Defaults to `value`. |

**Returns** `string | null` — the extracted part, or `null` when nothing was found.

```js
Str.extract('Hello World', 'world', 'hello world');
// => 'World'
```

## Str.match

Runs `String.prototype.match` on the value.

```js
Str.match(value, pattern, cb = null)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value`   | `any` | — | Input string. |
| `pattern` | `RegExp \| string` | — | Pattern to match. |
| `cb`      | `function` | `null` | Called with the match result; its return value is returned instead. |

**Returns** `any` — the match array, the callback result, or `[]` when nothing matched (the callback is not called then).

```js
Str.match('a1b2', /\d/g);
// => ['1', '2']

Str.match('abc', /b/, (match) => match[0]);
// => 'b'
```

## Str.regex

Escapes regex special characters so the string can be used inside a `RegExp`.

```js
Str.regex(value)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value` | `any` | — | Input string. |

**Returns** `string` — the escaped string.

```js
Str.regex('a.b(c)');
// => 'a\\.b\\(c\\)'
```

## Str.uc

Converts to uppercase. Alias: `Str.upper`.

```js
Str.uc(value)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value` | `any` | — | Input string. |

**Returns** `string` — the uppercase string.

```js
Str.uc('abc');
// => 'ABC'
```

## Str.ucfirst

Uppercases the first character.

```js
Str.ucfirst(value)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value` | `string` | — | Input string. Non-string values throw a `TypeError`. |

**Returns** `string` — the new string.

```js
Str.ucfirst('abc');
// => 'Abc'
```

## Str.lc

Converts to lowercase. Alias: `Str.lower`.

```js
Str.lc(value)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value` | `any` | — | Input string. |

**Returns** `string` — the lowercase string.

```js
Str.lc('ABC');
// => 'abc'
```

## Str.lcfirst

Lowercases the first character.

```js
Str.lcfirst(value)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value` | `string` | — | Input string. Non-string values throw a `TypeError`. |

**Returns** `string` — the new string.

```js
Str.lcfirst('ABC');
// => 'aBC'
```

## Str.cc

Converts to camelCase. Alias: `Str.camelcase`.

The case methods (`cc`, `kc`, `sc`, `pc`) all run the value through `For.slugify` first. That lowercases it, replaces accented letters and `_`, drops other symbols and joins words with `-`. Existing camelCase is therefore not split into words.

```js
Str.cc(value)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value` | `any` | — | Input string. |

**Returns** `string` — the camelCase string.

```js
Str.cc('hello-world');
// => 'helloWorld'

Str.cc('Hello World foo');
// => 'helloWorldFoo'
```

## Str.kc

Converts to kebab-case. Same as `For.slugify`. Alias: `Str.kebabcase`.

```js
Str.kc(value)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value` | `any` | — | Input string. |

**Returns** `string` — the kebab-case string.

```js
Str.kc('Hello World');
// => 'hello-world'

Str.kc('helloWorld');
// => 'helloworld'
```

## Str.sc

Converts to snake_case by slugifying and replacing the first `-` with `_`. Only the first dash is replaced. Alias: `Str.snakecase`.

```js
Str.sc(value)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value` | `any` | — | Input string. |

**Returns** `string` — the converted string.

```js
Str.sc('Hello World');
// => 'hello_world'

Str.sc('a b c');
// => 'a_b-c'
```

## Str.pc

Converts to PascalCase. Alias: `Str.pascalcase`.

```js
Str.pc(value)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value` | `any` | — | Input string. |

**Returns** `string` — the PascalCase string.

```js
Str.pc('hello world');
// => 'HelloWorld'
```

## Str.has

Checks whether a string contains another, ignoring case. An empty search always matches.

```js
Str.has(value, search)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value`  | `any` | — | Input string. |
| `search` | `any` | — | Text to look for. |

**Returns** `boolean` — `true` if found.

```js
Str.has('Hello', 'ELL');
// => true
```

## Str.range

Returns the start and end index of the first occurrence of `search`.

```js
Str.range(value, search, fallback = null)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value`    | `any` | — | Input string. |
| `search`   | `string` | — | Text to look for. Case-sensitive. |
| `fallback` | `any` | `null` | Returned when nothing is found. |

**Returns** `number[] | any` — `[start, end]`, or `fallback`.

```js
Str.range('abc', 'b');
// => [1, 2]
```

## Str.slice

Returns the part between two indexes, like `String.prototype.slice`.

```js
Str.slice(value, start, limit)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value` | `any` | — | Input string. |
| `start` | `number` | — | Start index. |
| `limit` | `number` | — | End index (not included). |

**Returns** `string` — the slice.

```js
Str.slice('abc', 1, 2);
// => 'b'
```

## Str.string

Turns a value into a display string. Empty values give the `empty` text, and HTML tags are removed unless `html` is set.

```js
Str.string(value, empty = '-', html = false)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value` | `any` | — | Input value. |
| `empty` | `string` | `'-'` | Returned when `value` is empty (`Mix.isEmpty`). |
| `html`  | `boolean` | `false` | Keep HTML tags. |

**Returns** `string` — the display string.

```js
Str.string('<b>a</b>');
// => 'a'

Str.string(null, 'n/a');
// => 'n/a'
```

## Str.boolean

Turns a value into a yes/no label using `Mix.bool`.

```js
Str.boolean(value, yes = 'Yes', no = 'No', empty = '-')
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value` | `any` | — | Input value. |
| `yes`   | `string` | `'Yes'` | Label for true values. |
| `no`    | `string` | `'No'` | Label for false values. |
| `empty` | `string` | `'-'` | Returned when `value` is empty (`Mix.isEmpty`). |

**Returns** `string` — the label.

```js
Str.boolean(true);
// => 'Yes'

Str.boolean(0);
// => 'No'

Str.boolean(null);
// => '-'
```

## Str.number

Formats a number with `toLocaleString`. Numeric strings are accepted; any other value is returned as a string unchanged.

```js
Str.number(value, fixed = null, locale = null, config = {})
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value`  | `any` | — | Number or numeric string. |
| `fixed`  | `number` | `null` | Exact number of decimals. When `null`, up to 12 decimals are shown. |
| `locale` | `string` | `null` | Locale code. Defaults to `Locale.code()`. |
| `config` | `object` | `{}` | Extra `Intl.NumberFormat` options. |

**Returns** `string` — the formatted number.

```js
Str.number(1234.56, 1, 'en-US');
// => '1,234.6'

Str.number(1234.5, null, 'de-DE');
// => '1.234,5'
```

## Str.integer

Rounds a number to an integer and optionally pads it to a fixed width. Non-numeric values are returned as a string unchanged.

```js
Str.integer(value, leading = 0, padding = '0')
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value`   | `any` | — | Number or numeric string. |
| `leading` | `number` | `0` | Minimum length of the result. `0` means no padding. |
| `padding` | `string` | `'0'` | Character used for padding. |

**Returns** `string` — the formatted integer.

```js
Str.integer(1, 2);
// => '01'

Str.integer(12.7);
// => '13'
```

## Str.datetime

Formats a date with `Now`. String values are parsed by `Now.make` with the format `YYYY-MM-DD HH:mm:ss`; a `Now` instance is used directly.

```js
Str.datetime(value, format = 'YYYY-MM-DD HH:mm:ss', empty = '-')
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value`  | `any` | — | Date string or `Now` instance. |
| `format` | `string` | `'YYYY-MM-DD HH:mm:ss'` | Output format. |
| `empty`  | `string` | `'-'` | Returned when the date is invalid. |

**Returns** `string` — the formatted date.

`null` is not treated as empty: it gives the current date and time. A `Date` object or a date-only string like `'2026-01-01'` is not wrapped in `Now` and throws a `TypeError`.

```js
Str.datetime('2026-01-01 10:20:30', 'DD.MM.YYYY HH:mm');
// => '01.01.2026 10:20'

Str.datetime('nope');
// => '-'
```

## Str.date

Same as `Str.datetime` with a date-only default format.

```js
Str.date(value, format = 'YYYY-MM-DD', empty = '-')
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value`  | `any` | — | Date string or `Now` instance. |
| `format` | `string` | `'YYYY-MM-DD'` | Output format. |
| `empty`  | `string` | `'-'` | Returned when the date is invalid. |

**Returns** `string` — the formatted date.

```js
Str.date('2026-01-01 00:00:00', 'DD.MM.YYYY');
// => '01.01.2026'
```

## Str.time

Same as `Str.datetime` with a time-only default format.

```js
Str.time(value, format = 'HH:mm:ss', empty = '-')
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value`  | `any` | — | Date string or `Now` instance. |
| `format` | `string` | `'HH:mm:ss'` | Output format. |
| `empty`  | `string` | `'-'` | Returned when the date is invalid. |

**Returns** `string` — the formatted time.

```js
Str.time('2026-01-01 12:00:00', 'HH:mm');
// => '12:00'
```

## Str.objectify

Parses a string into an object. Objects and arrays are returned as they are.

```js
Str.objectify(value, mode = 'options', toarray = false)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value`   | `any` | — | String to parse. |
| `mode`    | `string` | `'options'` | `'options'` uses `For.parseOptions`, `'params'` uses `For.parseParams`. Any other mode uses `JSON.parse`. |
| `toarray` | `boolean` | `false` | Return only the values, via `Mix.vals`. |

**Returns** `any` — the parsed object, or its values.

```js
Str.objectify('a: 1; b: foo;');
// => { a: 1, b: 'foo' }

Str.objectify('a=1&b=2', 'params');
// => { a: 1, b: 2 }

Str.objectify('{"a":1}', 'json');
// => { a: 1 }
```

## Str.stringify

Turns an object into a string. Strings are returned as they are.

```js
Str.stringify(value, mode = 'options')
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value` | `any` | — | Value to convert. |
| `mode`  | `string` | `'options'` | `'options'` uses `For.castOptions`, `'params'` uses `For.castParams`. Any other mode uses `JSON.stringify`. |

**Returns** `string` — the string.

```js
Str.stringify({ a: 1, b: 'x' });
// => 'a: 1; b: x;'

Str.stringify({ a: 1, b: 2 }, 'params');
// => 'a=1&b=2'
```

## Deprecated

These still exist but log a warning. Most forward to the replacement; `Str.real` and `Str.array` only log an error and return nothing.

| Method | Use instead |
| ------ | ----------- |
| `Str.regexEscape` | `Str.regex` |
| `Str.humancase` | `Str.pc` |
| `Str.slugify` | `For.slugify` |
| `Str.options` | `For.castOptions` |
| `Str.fromOptions` | `For.parseOptions` |
| `Str.params` | `For.castParams` |
| `Str.fromParams` | `For.parseParams` |
| `Str.filesize` | `For.filesize` |
| `Str.real` | — (removed) |
| `Str.array` | — (removed) |