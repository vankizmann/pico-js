# Mix

Helpers for values of any type: type checks, comparison, object inspection and conversion
between strings, numbers, booleans and arrays.

```js
import { Mix } from "@kizmann/pico-js";
```

::: tip Old name
`Mix` used to be called `Any`. `Any` is still exported as a deprecated proxy: every call
logs a warning and is forwarded to the `Mix` method of the same name.
:::

## Type checks

### Mix.isEmpty

Checks if a value is empty. `null` and `undefined` are empty, a string is empty when it is
`''`, numbers and booleans are never empty, arrays and objects are empty when they have no
items or keys.

```js
Mix.isEmpty(value)
```

| Argument | Type  | Default | Description       |
| -------- | ----- | ------- | ----------------- |
| `value`  | `any` | —       | The value to test |

**Returns** `boolean` — `true` if the value is empty.

```js
Mix.isEmpty('');
// => true

Mix.isEmpty([]);
// => true

Mix.isEmpty({});
// => true

Mix.isEmpty(0);
// => false

Mix.isEmpty(false);
// => false
```

### Mix.isTrue

Checks if a value counts as true. Booleans and the strings `'true'` and `'false'` are
converted with [`Mix.bool`](#mix-bool); every other value is true when it is not empty
(see [`Mix.isEmpty`](#mix-isempty)).

```js
Mix.isTrue(value)
```

| Argument | Type  | Default | Description       |
| -------- | ----- | ------- | ----------------- |
| `value`  | `any` | —       | The value to test |

**Returns** `boolean` — `true` if the value counts as true.

```js
Mix.isTrue('foobar');
// => true

Mix.isTrue('false');
// => false

Mix.isTrue([]);
// => false

Mix.isTrue(0);
// => true
```

### Mix.isNull

Checks if a value is `null`.

```js
Mix.isNull(value)
```

| Argument | Type  | Default | Description       |
| -------- | ----- | ------- | ----------------- |
| `value`  | `any` | —       | The value to test |

**Returns** `boolean` — `true` only for `null`.

```js
Mix.isNull(null);
// => true

Mix.isNull(undefined);
// => false
```

### Mix.isUndef

Checks if a value is `undefined`.

```js
Mix.isUndef(value)
```

| Argument | Type  | Default | Description       |
| -------- | ----- | ------- | ----------------- |
| `value`  | `any` | —       | The value to test |

**Returns** `boolean` — `true` only for `undefined`.

```js
Mix.isUndef(undefined);
// => true

Mix.isUndef(null);
// => false
```

### Mix.isNix

Checks if a value is `null` or `undefined`.

```js
Mix.isNix(value)
```

| Argument | Type  | Default | Description       |
| -------- | ----- | ------- | ----------------- |
| `value`  | `any` | —       | The value to test |

**Returns** `boolean` — `true` for `null` and `undefined`.

```js
Mix.isNix(null);
// => true

Mix.isNix(0);
// => false
```

### Mix.isPrim

Checks if a value is a string or a number. Alias: `Mix.isPrimitive`.

```js
Mix.isPrim(value)
```

| Argument | Type  | Default | Description       |
| -------- | ----- | ------- | ----------------- |
| `value`  | `any` | —       | The value to test |

**Returns** `boolean` — `true` if `typeof` is `string` or `number`.

```js
Mix.isPrim('foo');
// => true

Mix.isPrim(2.2);
// => true

Mix.isPrim(null);
// => false
```

### Mix.isStr

Checks if a value is a string. Alias: `Mix.isString`.

```js
Mix.isStr(value)
```

| Argument | Type  | Default | Description       |
| -------- | ----- | ------- | ----------------- |
| `value`  | `any` | —       | The value to test |

**Returns** `boolean` — `true` if the value is a string.

```js
Mix.isStr('foo');
// => true

Mix.isStr(1);
// => false
```

### Mix.isNum

Checks if a value is a number or a numeric string. A numeric string is an optional minus,
digits and an optional decimal part, such as `'-4.3'`. Alias: `Mix.isNumber`.

```js
Mix.isNum(value)
```

| Argument | Type  | Default | Description       |
| -------- | ----- | ------- | ----------------- |
| `value`  | `any` | —       | The value to test |

**Returns** `boolean` — `true` for any `number` (including `NaN`) and for numeric strings.

```js
Mix.isNum(12.2);
// => true

Mix.isNum('-4.3');
// => true

Mix.isNum('13f');
// => false

Mix.isNum('.5');
// => false
```

### Mix.isInt

Checks if a value is an integer or an integer string. Alias: `Mix.isInteger`.

```js
Mix.isInt(value)
```

| Argument | Type  | Default | Description       |
| -------- | ----- | ------- | ----------------- |
| `value`  | `any` | —       | The value to test |

**Returns** `boolean` — `true` if the value is a whole number.

```js
Mix.isInt(12);
// => true

Mix.isInt('4');
// => true

Mix.isInt('-4.3');
// => false

Mix.isInt(3.4);
// => false
```

### Mix.isBool

Checks if a value is a boolean or the string `'true'` or `'false'`. Alias: `Mix.isBoolean`.

```js
Mix.isBool(value)
```

| Argument | Type  | Default | Description       |
| -------- | ----- | ------- | ----------------- |
| `value`  | `any` | —       | The value to test |

**Returns** `boolean` — `true` for booleans and the two lowercase strings.

```js
Mix.isBool(false);
// => true

Mix.isBool('true');
// => true

Mix.isBool(1);
// => false
```

### Mix.isFunc

Checks if a value is a function. Alias: `Mix.isFunction`.

```js
Mix.isFunc(value)
```

| Argument | Type  | Default | Description       |
| -------- | ----- | ------- | ----------------- |
| `value`  | `any` | —       | The value to test |

**Returns** `boolean` — `true` if `typeof` is `function`.

```js
Mix.isFunc(() => {});
// => true

Mix.isFunc({});
// => false
```

### Mix.isRef

Checks if a value is an object of any kind, arrays included. Functions and `null` are not.
Alias: `Mix.isReference`.

```js
Mix.isRef(value)
```

| Argument | Type  | Default | Description       |
| -------- | ----- | ------- | ----------------- |
| `value`  | `any` | —       | The value to test |

**Returns** `boolean` — `true` if `typeof` is `object` and the value is not `null`.

```js
Mix.isRef({});
// => true

Mix.isRef([]);
// => true

Mix.isRef(() => {});
// => false

Mix.isRef(null);
// => false
```

### Mix.isObj

Checks if a value is a plain object, meaning its constructor is `Object`. Alias:
`Mix.isObject`.

```js
Mix.isObj(value)
```

| Argument | Type  | Default | Description       |
| -------- | ----- | ------- | ----------------- |
| `value`  | `any` | —       | The value to test |

**Returns** `boolean` — `true` for plain objects.

```js
Mix.isObj({});
// => true

Mix.isObj([]);
// => false
```

### Mix.isArr

Checks if a value is an array, meaning its constructor is `Array`. Alias: `Mix.isArray`.

```js
Mix.isArr(value)
```

| Argument | Type  | Default | Description       |
| -------- | ----- | ------- | ----------------- |
| `value`  | `any` | —       | The value to test |

**Returns** `boolean` — `true` for arrays.

```js
Mix.isArr([]);
// => true

Mix.isArr({});
// => false
```

### Mix.isIter

Checks if a value is an iterable object: an object that is not an array and has an
`entries()` method, such as `FormData`, `Map` or `URLSearchParams`. Alias: `Mix.isIterable`.

```js
Mix.isIter(value)
```

| Argument | Type  | Default | Description       |
| -------- | ----- | ------- | ----------------- |
| `value`  | `any` | —       | The value to test |

**Returns** `boolean` — `true` for non-array objects with an `entries()` method.

```js
Mix.isIter(new FormData());
// => true

Mix.isIter({});
// => false
```

### Mix.isIsoDate

Checks if a value is a `Date` or an ISO 8601 date-time string with a time zone, such as
`'2023-01-01T00:00:00Z'` or `'2023-01-01 00:00:00+02:00'`.

```js
Mix.isIsoDate(value)
```

| Argument | Type  | Default | Description       |
| -------- | ----- | ------- | ----------------- |
| `value`  | `any` | —       | The value to test |

**Returns** `boolean` — `true` for `Date` instances and matching strings.

```js
Mix.isIsoDate(new Date());
// => true

Mix.isIsoDate('2023-01-01T00:00:00Z');
// => true

Mix.isIsoDate('2023-01-01 00:00:00');
// => false
```

### Mix.isDate

Checks if a value is a `Date` or a date string in the form `YYYY-MM-DD`.

```js
Mix.isDate(value)
```

| Argument | Type  | Default | Description       |
| -------- | ----- | ------- | ----------------- |
| `value`  | `any` | —       | The value to test |

**Returns** `boolean` — `true` for `Date` instances and matching strings.

```js
Mix.isDate('2023-01-01');
// => true

Mix.isDate('2023-01-01 00:00:00');
// => false
```

### Mix.isTime

Checks if a value is a `Date` or a time string in the form `HH:MM:SS`.

```js
Mix.isTime(value)
```

| Argument | Type  | Default | Description       |
| -------- | ----- | ------- | ----------------- |
| `value`  | `any` | —       | The value to test |

**Returns** `boolean` — `true` for `Date` instances and matching strings.

```js
Mix.isTime('00:00:00');
// => true

Mix.isTime('2023-01-01 00:00:00');
// => false
```

## Comparison

### Mix.isEqual

Compares two values. DOM nodes are compared with `Node.isEqualNode()`, so two different
nodes with the same content are equal. Everything else is compared by identity.

```js
Mix.isEqual(obj, val)
```

| Argument | Type  | Default | Description   |
| -------- | ----- | ------- | ------------- |
| `obj`    | `any` | —       | Source value  |
| `val`    | `any` | —       | Compare value |

**Returns** `boolean` — `true` if the values are equal.

```js
Mix.isEqual('a', 'a');
// => true

Mix.isEqual({}, {});
// => false
```

::: warning
The check for DOM nodes uses the global `Node`, so this method only runs where `Node` is
defined, such as in a browser.
:::

### Mix.compare

Compares two values for sorting, using the shared `Intl.Collator` from `Locale.collator()`
(numeric, base sensitivity). Use it as an `Array.sort()` callback for natural sorting.

```js
Mix.compare(value, compare)
```

| Argument  | Type  | Default | Description          |
| --------- | ----- | ------- | -------------------- |
| `value`   | `any` | —       | First compare value  |
| `compare` | `any` | —       | Second compare value |

**Returns** `number` — negative, zero or positive, as `Intl.Collator.compare()` returns.

```js
['a10', 'a2'].sort(Mix.compare);
// => ['a2', 'a10']
```

## Objects

### Mix.keys

Gets the keys of an object or array. A value with a `toJSON()` method is converted with it
first, and iterable objects are converted with [`Mix.iter`](#mix-iter).

```js
Mix.keys(value)
```

| Argument | Type  | Default | Description       |
| -------- | ----- | ------- | ----------------- |
| `value`  | `any` | —       | Object to iterate |

**Returns** `Array<any>` — the keys, or `[]` for `null` and `undefined`.

```js
Mix.keys({ a: 'v1', b: 'v2' });
// => ['a', 'b']

Mix.keys(['v1', 'v2']);
// => ['0', '1']
```

### Mix.vals

Gets the values of an object or array, with the same conversions as
[`Mix.keys`](#mix-keys).

```js
Mix.vals(value)
```

| Argument | Type  | Default | Description       |
| -------- | ----- | ------- | ----------------- |
| `value`  | `any` | —       | Object to iterate |

**Returns** `Array<any>` — the values, or `[]` for `null` and `undefined`.

```js
Mix.vals({ a: 'v1', b: 'v2' });
// => ['v1', 'v2']
```

### Mix.len

Gets the length of a value: the item count of an array, the key count of an object, and
the string length of everything else after conversion with [`Mix.str`](#mix-str).
Alias: `Mix.length`.

```js
Mix.len(value)
```

| Argument | Type  | Default | Description        |
| -------- | ----- | ------- | ------------------ |
| `value`  | `any` | —       | The value to count |

**Returns** `number` — the length.

```js
Mix.len({ a: 'v1', b: 'v2' });
// => 2

Mix.len('foobar');
// => 6

Mix.len(12);
// => 2

Mix.len(null);
// => 4
```

### Mix.each

Calls a callback for every key of an object or array, with `(value, key)`. Keys come from
[`Mix.keys`](#mix-keys), so array keys are strings.

```js
Mix.each(value, cb)
```

| Argument | Type       | Default | Description            |
| -------- | ---------- | ------- | ---------------------- |
| `value`  | `any`      | —       | Object or array to loop |
| `cb`     | `Function` | —       | Called with `(value, key)` |

**Returns** `Mix` — the `Mix` class, for chaining.

Throws an `Error` (`'Iterate non object'`) when the value is not an object.

```js
Mix.each({ a: 1, b: 2 }, (val, key) => {
    console.log(key, val);
});
```

### Mix.iter

Converts an iterable object to a plain object by reading its `entries()`. When a key
appears more than once, the last value wins.

```js
Mix.iter(value)
```

| Argument | Type  | Default | Description      |
| -------- | ----- | ------- | ---------------- |
| `value`  | `any` | —       | Value to convert |

**Returns** `Record<string, any>` — the object, or `{}` for `null` and `undefined`.

```js
Mix.iter(new Map([['a', 1]]));
// => { a: 1 }
```

### Mix.nodes

Converts an array-like value, such as a `NodeList`, to an array with
`Array.prototype.slice`.

```js
Mix.nodes(value)
```

| Argument | Type  | Default | Description  |
| -------- | ----- | ------- | ------------ |
| `value`  | `any` | —       | Source value |

**Returns** `Array<any>` — a new array.

```js
Mix.nodes(document.querySelectorAll('div'));
```

### Mix.props

Copies the own properties of a value into a new object, leaving out the excluded keys.

```js
Mix.props(value, exclude = [])
```

| Argument  | Type       | Default | Description  |
| --------- | ---------- | ------- | ------------ |
| `value`   | `any`      | —       | Source object |
| `exclude` | `string[]` | `[]`    | Keys to leave out |

**Returns** `Record<string, any>` — the copied properties.

```js
Mix.props({ a: 1, b: 2 }, ['a']);
// => { b: 2 }

Mix.props({ a: 1, b: 2 });
// => {}
```

::: warning
When `exclude` is empty nothing is copied, so the result is always `{}`.
:::

### Mix.extend

Copies the own properties of `value` onto `target`, skipping the excluded keys. Getters and
setters are copied as property descriptors, other properties as values.

```js
Mix.extend(target, value, exclude = ['constructor'])
```

| Argument  | Type       | Default           | Description       |
| --------- | ---------- | ----------------- | ----------------- |
| `target`  | `any`      | —                 | Target object     |
| `value`   | `any`      | —                 | Source object     |
| `exclude` | `string[]` | `['constructor']` | Keys to leave out |

**Returns** `any` — the target. It is returned unchanged when `value` is `null` or
`undefined`.

```js
Mix.extend({ a: 1 }, { b: 2 });
// => { a: 1, b: 2 }
```

### Mix.class

Gets the static properties of a class. `length`, `name`, `prototype` and `constructor` are
always left out.

```js
Mix.class(value, exclude = [])
```

| Argument  | Type       | Default | Description            |
| --------- | ---------- | ------- | ---------------------- |
| `value`   | `any`      | —       | Source class           |
| `exclude` | `string[]` | `[]`    | Further keys to leave out |

**Returns** `Record<string, any>` — the static properties.

```js
class Foo {
    static bar = 1;
    static baz() {}
}

Object.keys(Mix.class(Foo));
// => ['baz', 'bar']
```

### Mix.proto

Gets the properties of a class prototype, such as its methods. `constructor` is always
left out.

```js
Mix.proto(value, exclude = [])
```

| Argument  | Type       | Default | Description            |
| --------- | ---------- | ------- | ---------------------- |
| `value`   | `any`      | —       | Source class           |
| `exclude` | `string[]` | `[]`    | Further keys to leave out |

**Returns** `Record<string, any>` — the prototype properties.

```js
class Foo {
    bar() {}
}

Object.keys(Mix.proto(Foo));
// => ['bar']
```

### Mix.form

Creates a `FormData` from an object. Nested keys are flattened with `Obj.flattenForm`
into the bracket form, such as `user[name]`.

```js
Mix.form(value)
```

| Argument | Type  | Default | Description   |
| -------- | ----- | ------- | ------------- |
| `value`  | `any` | —       | Source object |

**Returns** `FormData` — a new form instance.

```js
Mix.form({ user: { name: 'John' } });
// => FormData, user[name] = 'John'
```

## Conversion

### Mix.str

Converts a value to a string with its `toString()` method, or with `String()` when there
is none. Alias: `Mix.string`.

```js
Mix.str(value)
```

| Argument | Type  | Default | Description          |
| -------- | ----- | ------- | -------------------- |
| `value`  | `any` | —       | The value to convert |

**Returns** `string` — the value as a string.

```js
Mix.str(12);
// => '12'

Mix.str(null);
// => 'null'

Mix.str([1, 2]);
// => '1,2'
```

### Mix.num

Converts a value to a number. Strings are parsed with `parseFloat`, numbers are returned
as they are, and every other type returns the fallback. Alias: `Mix.number`.

```js
Mix.num(value, fallback = NaN)
```

| Argument   | Type     | Default | Description                              |
| ---------- | -------- | ------- | ---------------------------------------- |
| `value`    | `any`    | —       | The value to convert                     |
| `fallback` | `number` | `NaN`   | Returned when value is not a string or number |

**Returns** `number` — the number, or `NaN` for strings that do not parse.

```js
Mix.num('-2.2');
// => -2.2

Mix.num('12px');
// => 12

Mix.num('foobar');
// => NaN

Mix.num(true, 0);
// => 0
```

### Mix.int

Converts a value to a number like [`Mix.num`](#mix-num), then rounds it to the nearest
integer with `Math.round`. Alias: `Mix.integer`.

```js
Mix.int(value, fallback = NaN)
```

| Argument   | Type     | Default | Description                              |
| ---------- | -------- | ------- | ---------------------------------------- |
| `value`    | `any`    | —       | The value to convert                     |
| `fallback` | `number` | `NaN`   | Returned when value is not a string or number |

**Returns** `number` — the rounded number.

```js
Mix.int('-2.2');
// => -2

Mix.int('2.5');
// => 3

Mix.int(true);
// => NaN
```

### Mix.bool

Converts a value to a boolean. Objects and arrays are `true` when they have values, numbers
and numeric strings are `true` when not zero, other strings are `true` when they are
`'true'` or `'yes'` in any case. Alias: `Mix.boolean`.

```js
Mix.bool(value)
```

| Argument | Type  | Default | Description          |
| -------- | ----- | ------- | -------------------- |
| `value`  | `any` | —       | The value to convert |

**Returns** `boolean` — the value as a boolean.

```js
Mix.bool(12);
// => true

Mix.bool('0');
// => false

Mix.bool('Yes');
// => true

Mix.bool('foobar');
// => false

Mix.bool({});
// => false
```

### Mix.arr

Converts a value to an array. Arrays are returned as they are, strings are split on
commas, and other values are wrapped in an array. For strings, surrounding brackets (with
an optional leading `@`) and quotes around each item are removed; spaces are kept.
Alias: `Mix.array`.

```js
Mix.arr(value)
```

| Argument | Type  | Default | Description  |
| -------- | ----- | ------- | ------------ |
| `value`  | `any` | —       | Source value |

**Returns** `Array<any>` — the array.

```js
Mix.arr('a,b');
// => ['a', 'b']

Mix.arr("['a','b']");
// => ['a', 'b']

Mix.arr('a, b');
// => ['a', ' b']

Mix.arr(5);
// => [5]
```

### Mix.null

Returns `null` when the value is the string `'null'` or empty (see
[`Mix.isEmpty`](#mix-isempty)); otherwise returns the fallback.

```js
Mix.null(value, fallback = null)
```

| Argument   | Type  | Default | Description                         |
| ---------- | ----- | ------- | ----------------------------------- |
| `value`    | `any` | —       | Input value                         |
| `fallback` | `any` | `null`  | Returned when the value is not empty |

**Returns** `any` — `null` or the fallback. The value itself is never returned.

```js
Mix.null('null', 'x');
// => null

Mix.null('', 'x');
// => null

Mix.null('foo', 'x');
// => 'x'
```

## Deprecated

These methods still exist but log a warning and forward to their replacement.

| Method                  | Use instead      |
| ----------------------- | ---------------- |
| `Mix.global`            | `go`             |
| `Mix.isPlain`           | `Mix.isObj`      |
| `Mix.float`             | `Mix.num`        |
| `Mix.delay`             | `Run.delay`      |
| `Mix.async`             | `Run.async`      |
| `Mix.debounce`          | `Run.debounce`   |
| `Mix.throttle`          | `Run.throttle`   |
| `Mix.framerate`         | `Run.framerate`  |
| `Mix.convertString`     | `Str.string`     |
| `Mix.convertDatetime`   | `Str.date`       |
| `Mix.convertBool`       | `Str.boolean`    |
| `Mix.convertBoolean`    | `Str.boolean`    |

See [Run](/api/run) and [Str](/api/str) for the replacements.