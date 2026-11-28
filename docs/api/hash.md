# Hash

Helpers to create random numbers, hashes, UUIDs and passwords, and a numeric hash for any JSON value.

```js
import { Hash } from "@kizmann/pico-js";
```

::: warning Deprecated `UUID()`
The global `UUID()` export is deprecated and logs a warning. It returns `Hash.uuid()`, so use [`Hash.uuid()`](#hash-uuid) instead.
:::

## Hash.radix

Returns a random char from the first `limit` chars of a radix. The default radix is `0-9`, `a-z` and `A-Z` (62 chars).

```js
Hash.radix(limit = 60, radix = null)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `limit` | `number` | `60` | Number of radix chars to pick from |
| `radix` | `string[]` | `null` | Custom radix, or `null` for the default |

**Returns** `string` — a single random char.

```js
Hash.radix(2, ['R', 'f']);
// => 'R' or 'f'

Hash.radix(10);
// => a digit from '0' to '9'
```

## Hash.number

Returns a random integer between `start` and `limit`, both included.

```js
Hash.number(limit = 1024, start = 0)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `limit` | `number` | `1024` | Maximum value |
| `start` | `number` | `0` | Minimum value |

**Returns** `number` — the random integer.

```js
Hash.number(20, 18);
// => 18, 19 or 20
```

## Hash.make

Creates a random hash of a fixed length. `radix` limits the chars used: `10` for `0-9`, `36` adds `a-z`, `62` adds `A-Z`. The `map` object replaces chars at given positions afterwards.

```js
Hash.make(length = 6, radix = 62, map = {})
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `length` | `number` | `6` | Length of the hash |
| `radix` | `number` | `62` | Number of radix chars to pick from |
| `map` | `Object` | `{}` | Position to string map, applied with `Str.set` |

**Returns** `string` — the random hash.

```js
Hash.make();
// => e.g. 'x8WjQ2'

Hash.make(4, 62, { 0: '?' });
// => e.g. '?bWH'
```

## Hash.uuid

Creates a random UUID in the `8-4-4-4-12` format. The third group starts with `version`, the fourth group starts with `8`, `9`, `a` or `b`. The hex chars are mixed upper and lower case.

```js
Hash.uuid(version = 4)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `version` | `number` | `4` | Version digit written into the third group |

**Returns** `string` — the UUID.

```js
Hash.uuid();
// => e.g. '9bf6EFeF-25A1-4aEd-b9dA-90a2629d9147'
```

## Hash.password

Creates a random password from `0-9`, `a-z`, `A-Z` and a set of symbols. Without `symbols` the default set `@#$%^&*()_+-=[]{};:,./<>?` is used.

```js
Hash.password(length = 24, symbols = null)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `length` | `number` | `24` | Length of the password |
| `symbols` | `string[]` | `null` | Custom symbols, or `null` for the default set |

**Returns** `string` — the password.

```js
Hash.password(12, ['%', '&']);
// => e.g. '0unJ%VDi2RJX'
```

## Hash.object

Creates a numeric hash from the `JSON.stringify` output of a value. The same input always gives the same hash. A negative result gets `X` instead of `-`.

```js
Hash.object(value)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value` | `any` | — | Value to hash |

**Returns** `string` — the hash as a string of digits, possibly prefixed with `X`.

```js
Hash.object({ a: 1 });
// => 'X1442153986'
```
