# Locale

A global translation store with `:token` replacement, plural choices and parsing of localized number strings.

```js
import { Locale } from "@kizmann/pico-js";
```

Translation keys are dot paths into the dictionary, so `'user.greet'` reads `{ user: { greet: ... } }`.

## Locale.has

Checks whether a translation key exists in the dictionary.

```js
Locale.has(key = undefined)
```

| Argument | Type  | Default     | Description |
| -------- | ----- | ----------- | ----------- |
| `key`    | `any` | `undefined` | Dot path. Without a key the method returns `true`. |

**Returns** `boolean` — `true` if the key exists.

```js
Locale.set({ user: { greet: 'Hi :name' } });

Locale.has('user.greet');
// => true

Locale.has('user.missing');
// => false
```

## Locale.get

Returns the value at a key, or the whole dictionary when called without a key.

```js
Locale.get(key = undefined, fallback = null)
```

| Argument   | Type  | Default     | Description |
| ---------- | ----- | ----------- | ----------- |
| `key`      | `any` | `undefined` | Dot path. Without a key the whole dictionary is returned. |
| `fallback` | `any` | `null`      | Returned when the value is missing or `null`. |

**Returns** `any` — the stored value, the dictionary, or `fallback`.

```js
Locale.get('user.greet');
// => 'Hi :name'

Locale.get('user.missing', 'none');
// => 'none'
```

## Locale.set

Replaces the whole dictionary, or sets a single key.

```js
Locale.set(key = undefined, value = undefined)
```

| Argument | Type  | Default     | Description |
| -------- | ----- | ----------- | ----------- |
| `key`    | `any` | `undefined` | Dot path, or the new dictionary when `value` is left out. |
| `value`  | `any` | `undefined` | Value to store at `key`. |

**Returns** `any` — the dictionary.

When `value` is `undefined`, `key` becomes the new dictionary. Otherwise the value is written into the existing dictionary at `key`, creating nested objects as needed.

```js
Locale.set({ user: { greet: 'Hi :name' } });

Locale.set('user.bye', 'Bye :name');
// => { user: { greet: 'Hi :name', bye: 'Bye :name' } }
```

## Locale.code

Gets or sets the active locale code. The default code is `'en'`.

```js
Locale.code(code = null)
```

| Argument | Type     | Default | Description |
| -------- | -------- | ------- | ----------- |
| `code`   | `string` | `null`  | New locale code. Without it the current code is returned. |

**Returns** `string` — the active code.

`collator` and `decimals` cache their result on first use. Set the code before calling them; changing it later does not update the cached values.

```js
Locale.code();
// => 'en'

Locale.code('de');
// => 'de'
```

## Locale.collator

Returns an `Intl.Collator` for the active locale, with numeric sorting and base sensitivity. The instance is created once and reused.

```js
Locale.collator()
```

**Returns** `Intl.Collator` — the cached collator.

```js
['item10', 'item9', 'Item1'].sort(Locale.collator().compare);
// => ['Item1', 'item9', 'item10']
```

## Locale.decimals

Returns the group and decimal separators of the active locale, read from `Intl.NumberFormat`. The result is computed once and reused.

```js
Locale.decimals()
```

**Returns** `string[]` — `[group, decimal]`.

```js
Locale.decimals();
// => [',', '.']
```

The group separator is read from how the locale formats `1234.5`. For a locale that writes that number without a group separator, such as `'es'`, the method throws a `TypeError`.

## Locale.replace

Replaces every `:key` token in a text with the matching value from a map.

```js
Locale.replace(text, replace = null)
```

| Argument  | Type     | Default | Description |
| --------- | -------- | ------- | ----------- |
| `text`    | `string` | —       | Text with `:key` tokens. |
| `replace` | `object` | `null`  | Token values. When `null`, the text is returned unchanged. |

**Returns** `string` — the text with tokens replaced.

Tokens are replaced in the order of the map's keys. A key that is the start of another key, such as `name` and `names`, also matches inside the longer token.

```js
Locale.replace('Hi :name', { name: 'Bob' });
// => 'Hi Bob'
```

## Locale.trans

Looks up a key and replaces its tokens. When the key is not found, the key itself is used as the text.

```js
Locale.trans(text, replace = null)
```

| Argument  | Type     | Default | Description |
| --------- | -------- | ------- | ----------- |
| `text`    | `string` | —       | Dot path, or plain text. |
| `replace` | `object` | `null`  | Token values passed to `replace`. |

**Returns** `string` — the translated text.

```js
Locale.set({ user: { greet: 'Hi :name' } });

Locale.trans('user.greet', { name: 'Bob' });
// => 'Hi Bob'

Locale.trans('Hello :name', { name: 'Bob' });
// => 'Hello Bob'
```

## Locale.choice

Looks up a key, picks the plural variant for a count, and replaces its tokens. Variants are separated by `|`; see `countpick` for how one is chosen.

```js
Locale.choice(text, count = 0, replace = {})
```

| Argument  | Type     | Default | Description |
| --------- | -------- | ------- | ----------- |
| `text`    | `string` | —       | Dot path, or plain text with `\|`-separated variants. |
| `count`   | `number` | `0`     | Count used to pick the variant. |
| `replace` | `object` | `{}`    | Token values. If it has no `count` key, `count` is added to it, so `:count` works in the text. |

**Returns** `string` — the chosen and replaced text.

The `replace` object you pass is modified: `count` is written into it when missing.

```js
Locale.set({ apples: 'no apples|one apple|:count apples' });

Locale.choice('apples', 0);
// => 'no apples'

Locale.choice('apples', 1);
// => 'one apple'

Locale.choice('apples', 5);
// => '5 apples'
```

## Locale.countpick

Picks a plural variant from a list by count.

```js
Locale.countpick(splits, count = 0)
```

| Argument | Type       | Default | Description |
| -------- | ---------- | ------- | ----------- |
| `splits` | `string[]` | —       | Variants. |
| `count`  | `number`   | `0`     | Count used to pick the variant. |

**Returns** `string` — the picked variant.

With three variants: `0` picks the first, `1` the second, `2` or more the third. With two variants: `1` picks the first, any other count the second. In every other case the first variant is returned.

```js
Locale.countpick(['none', 'one', 'many'], 0);
// => 'none'

Locale.countpick(['one', 'many'], 2);
// => 'many'
```

## Locale.num

Parses a number string written with the active locale's separators.

```js
Locale.num(value)
```

| Argument | Type     | Default | Description |
| -------- | -------- | ------- | ----------- |
| `value`  | `string` | —       | Localized number string. |

**Returns** `number` — the parsed number, or `NaN`.

Spaces and group separators are removed and the decimal separator becomes `.` before the string is parsed with `parseFloat`.

```js
Locale.num('1,234.50');
// => 1234.5
```

## Locale.int

Parses a number string written with the active locale's separators and rounds it to an integer.

```js
Locale.int(value)
```

| Argument | Type     | Default | Description |
| -------- | -------- | ------- | ----------- |
| `value`  | `string` | —       | Localized number string. |

**Returns** `number` — the rounded number, or `NaN`.

```js
Locale.int('1,234');
// => 1234

Locale.int('1,234.5');
// => 1235
```
