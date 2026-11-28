# Num

Helpers for numbers: parsing, rounding, sums and a few calculations. Most methods accept
numbers or strings; values that are not numeric are first converted with
[`Mix.num`](/api/mix#mix-num), which parses strings with `parseFloat` and turns other
types into `NaN`.

```js
import { Num } from "@kizmann/pico-js";
```

## Num.fixed

Formats a number with a fixed number of decimals using `toFixed`.

```js
Num.fixed(value, decimals = 2)
```

| Argument   | Type     | Default | Description    |
| ---------- | -------- | ------- | -------------- |
| `value`    | `any`    | —       | Number value   |
| `decimals` | `number` | `2`     | Decimals count |

**Returns** `string` — the formatted number.

```js
Num.fixed(2.456);
// => '2.46'

Num.fixed('2.4', 0);
// => '2'

Num.fixed('2.5px');
// => '2.50'

Num.fixed(null);
// => 'NaN'
```

A value that is not a number is converted with `parseFloat` first, so a string is read up
to the first character that is not part of a number: `'2.5px'` becomes `2.5`, and `'1,5'`
becomes `1`.

## Num.float

Parses a value as a float.

```js
Num.float(value)
```

| Argument | Type  | Default | Description   |
| -------- | ----- | ------- | ------------- |
| `value`  | `any` | —       | Numeric value |

**Returns** `number` — the parsed float.

```js
Num.float('2.2');
// => 2.2

Num.float('1.5px');
// => 1.5
```

## Num.int

Parses a value as an integer with `parseInt`, which cuts off the decimals. This differs
from [`Mix.int`](/api/mix#mix-int), which rounds.

```js
Num.int(value)
```

| Argument | Type  | Default | Description   |
| -------- | ----- | ------- | ------------- |
| `value`  | `any` | —       | Numeric value |

**Returns** `number` — the parsed integer.

```js
Num.int('12');
// => 12

Num.int(12.9);
// => 12

Num.int(-1.5);
// => -1

Num.int('12px');
// => 12
```

## Num.ceil

Rounds a value up to the next integer.

```js
Num.ceil(value)
```

| Argument | Type  | Default | Description   |
| -------- | ----- | ------- | ------------- |
| `value`  | `any` | —       | Numeric value |

**Returns** `number` — the rounded value.

```js
Num.ceil(1.1);
// => 2

Num.ceil('1.1');
// => 2
```

## Num.floor

Rounds a value down to the previous integer.

```js
Num.floor(value)
```

| Argument | Type  | Default | Description   |
| -------- | ----- | ------- | ------------- |
| `value`  | `any` | —       | Numeric value |

**Returns** `number` — the rounded value.

```js
Num.floor(1.9);
// => 1
```

## Num.round

Rounds a value to the nearest integer.

```js
Num.round(value)
```

| Argument | Type  | Default | Description   |
| -------- | ----- | ------- | ------------- |
| `value`  | `any` | —       | Numeric value |

**Returns** `number` — the rounded value.

```js
Num.round(1.5);
// => 2

Num.round('2.2');
// => 2
```

## Num.minmax

Wraps a value around a range: a value below `min` becomes `max`, a value above `max`
becomes `min`, and a value inside the range is returned as it is. It does not clamp.

```js
Num.minmax(value, min = 0, max = Number.MAX_SAFE_INTEGER)
```

| Argument | Type     | Default                   | Description   |
| -------- | -------- | ------------------------- | ------------- |
| `value`  | `any`    | —                         | Input value   |
| `min`    | `number` | `0`                       | Minimum value |
| `max`    | `number` | `Number.MAX_SAFE_INTEGER` | Maximum value |

**Returns** `number` — the value, `min` or `max`.

```js
Num.minmax(3, 0, 5);
// => 3

Num.minmax(10, 0, 5);
// => 0

Num.minmax(-1, 0, 5);
// => 5
```

## Num.combine

Adds up all numbers in a list.

```js
Num.combine(value)
```

| Argument | Type       | Default | Description |
| -------- | ---------- | ------- | ----------- |
| `value`  | `number[]` | —       | Number list |

**Returns** `number` — the sum, or `0` for an empty list.

```js
Num.combine([1, 2, 3]);
// => 6

Num.combine([]);
// => 0
```

Items are not converted, so the list should hold numbers: `Num.combine(['1', 2])` returns
the string `'12'`.

## Num.subtract

Subtracts every following number in a list from the first one.

```js
Num.subtract(value)
```

| Argument | Type       | Default | Description |
| -------- | ---------- | ------- | ----------- |
| `value`  | `number[]` | —       | Number list |

**Returns** `number` — the result, or `0` for an empty list.

```js
Num.subtract([10, 3, 2]);
// => 5
```

## Num.decade

Rounds a value down to its multiple of ten.

```js
Num.decade(value)
```

| Argument | Type  | Default | Description   |
| -------- | ----- | ------- | ------------- |
| `value`  | `any` | —       | Numeric value |

**Returns** `number` — the decade.

```js
Num.decade(27);
// => 20

Num.decade('99');
// => 90

Num.decade(-5);
// => -10
```

## Num.matrix

Splits a number into the powers of two it is made of, largest first. Powers from `2^20`
down to `1` are checked, so decimals are dropped and values of `2^21` or more are not
fully split.

```js
Num.matrix(num, base = [])
```

| Argument | Type       | Default | Description                         |
| -------- | ---------- | ------- | ----------------------------------- |
| `num`    | `any`      | —       | Input number                        |
| `base`   | `number[]` | `[]`    | Array the powers are pushed onto |

**Returns** `Array<number>` — the `base` array with the powers appended.

```js
Num.matrix(5);
// => [4, 1]

Num.matrix(13);
// => [8, 4, 1]

Num.matrix(2.5);
// => [2]
```

## Num.distance

Calculates the great-circle distance between two coordinates given as objects with `lat`
and `lng`. Missing fields count as `0`.

```js
Num.distance(cord1, cord2, miles = false)
```

| Argument | Type      | Default | Description                                  |
| -------- | --------- | ------- | -------------------------------------------- |
| `cord1`  | `any`     | —       | First coordinate, `{ lat, lng }`             |
| `cord2`  | `any`     | —       | Second coordinate, `{ lat, lng }`            |
| `miles`  | `boolean` | `false` | Return statute miles instead of kilometres   |

**Returns** `number` — the distance in kilometres, or in miles when `miles` is `true`.

```js
const berlin = { lat: 52.52, lng: 13.405 };
const paris = { lat: 48.8566, lng: 2.3522 };

Num.distance(berlin, paris);
// => 877.42...

Num.distance(berlin, paris, true);
// => 545.20...
```

## Deprecated

These methods still exist but log a warning and forward to their replacement.

| Method       | Use instead   |
| ------------ | ------------- |
| `Num.format` | `Str.number`  |
| `Num.random` | `Hash.number` |

`Num.format(value, ...args)` passes only the third extra argument on, as
`Str.number(value, args[2] || null)`. See [Str](/api/str) and [Hash](/api/hash).