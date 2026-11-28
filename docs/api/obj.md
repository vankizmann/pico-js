# Obj

Helpers for reading, writing and reshaping plain objects. Most methods accept a key path as a dot string (`'a.b.c'`) or as an array of segments.

```js
import { Obj } from "@kizmann/pico-js";
```

## Obj.keyoptim

Turns a key path into an array of segments. Strings are split on dots; arrays are returned as they are unless `flatten` is set.

```js
Obj.keyoptim(keys, flatten = false, isstr = null)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `keys`    | `string \| array` | — | Key path. |
| `flatten` | `boolean` | `false` | Join an array path and split it again, so segments that contain dots are split too. |
| `isstr`   | `boolean` | `null` | Treat `keys` as a string. When `null`, it is detected with `Mix.isStr`. |

**Returns** `array` — the key segments.

```js
Obj.keyoptim('a.b');
// => ['a', 'b']

Obj.keyoptim(['a.b', 'c'], true);
// => ['a', 'b', 'c']
```

## Obj.has

Checks whether a nested key exists. A key counts as present when its value is not `undefined`, so `null` values count as present.

```js
Obj.has(target, keys, flatten = false)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `target`  | `object` | — | Object to look in. |
| `keys`    | `string \| number \| array` | — | Key path. |
| `flatten` | `boolean` | `false` | Split dotted segments inside an array path. |

**Returns** `boolean` — `true` if the key exists.

When `keys` is an array, its last element is removed from that array. Pass a copy if you reuse it.

```js
Obj.has({ a: { b: 1 } }, 'a.b');
// => true

Obj.has({ a: {} }, 'a.b');
// => false
```

## Obj.get

Reads a nested value. A string key that exists as-is on the object (for example `'a.b'` as a literal key) is returned before the path is split.

```js
Obj.get(target, keys, fallback = null, flatten = false)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `target`   | `object` | — | Object to read from. |
| `keys`     | `string \| number \| array` | — | Key path. |
| `fallback` | `any` | `null` | Returned when the path is missing or the value is `null` or `undefined`. |
| `flatten`  | `boolean` | `false` | Split dotted segments inside an array path. |

**Returns** `any` — the value, or `fallback`.

```js
Obj.get({ a: { b: 1 } }, 'a.b');
// => 1

Obj.get({ a: [{ b: 3 }] }, 'a.0.b');
// => 3

Obj.get({ a: { b: null } }, 'a.b', 'none');
// => 'none'
```

## Obj.set

Writes a nested value and creates missing objects on the way. A segment ending in `[]` creates an array if needed and appends to it. The target is changed in place.

```js
Obj.set(target, keys, value, flatten = false)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `target`  | `object` | — | Object to write to. |
| `keys`    | `string \| number \| array` | — | Key path. |
| `value`   | `any` | — | Value to set. |
| `flatten` | `boolean` | `false` | Split dotted segments inside an array path. |

**Returns** `object` — the same `target`.

```js
Obj.set({}, 'a.b', 1);
// => { a: { b: 1 } }

Obj.set({ list: [1] }, 'list[]', 2);
// => { list: [1, 2] }

Obj.set({}, 'items[].name', 'x');
// => { items: [{ name: 'x' }] }
```

## Obj.unset

Deletes a nested key. The target is changed in place.

```js
Obj.unset(target, keys, flatten = false)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `target`  | `object` | — | Object to delete from. |
| `keys`    | `string \| number \| array` | — | Key path. |
| `flatten` | `boolean` | `false` | Split dotted segments inside an array path. |

**Returns** `object` — the same `target`.

When `keys` is an array, its last element is removed from that array. Pass a copy if you reuse it.

```js
Obj.unset({ a: { b: 1, c: 2 } }, 'a.b');
// => { a: { c: 2 } }
```

## Obj.empty

Checks whether a nested value is empty, using `Mix.isEmpty` on the result of `Obj.get`. Missing keys, `null`, `''`, empty arrays and empty objects are empty; numbers and booleans are not.

```js
Obj.empty(target, key)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `target` | `object` | — | Object to read from. |
| `key`    | `string \| number \| array` | — | Key path. |

**Returns** `boolean` — `true` if the value is empty.

```js
Obj.empty({ a: null }, 'a');
// => true

Obj.empty({ a: 0 }, 'a');
// => false
```

## Obj.remove

Deletes several key paths with `Obj.unset`. The target is changed in place. If `keys` is not an array, nothing happens.

```js
Obj.remove(target, keys)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `target` | `object` | — | Object to delete from. |
| `keys`   | `array` | — | Key paths to delete. |

**Returns** `object` — the same `target`.

```js
Obj.remove({ a: 1, b: 2, c: { d: 1 } }, ['a', 'c.d']);
// => { b: 2, c: {} }
```

## Obj.each

Calls `cb(value, key)` for every key and collects the results in a new object. The source is not changed.

```js
Obj.each(value, cb, retval = null)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value`  | `object` | — | Source object. |
| `cb`     | `function` | — | Called with `(value, key)`. |
| `retval` | `any` | `null` | When not `null`, returned instead of the new object. |

**Returns** `object` — the mapped object, or `retval`.

```js
Obj.each({ a: 1, b: 2 }, (val) => val + 1);
// => { a: 2, b: 3 }
```

## Obj.map

Replaces every value with the result of `cb(value, key)`. Unlike `Obj.each`, it changes the source object in place.

```js
Obj.map(value, cb)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value` | `object` | — | Object to map. |
| `cb`    | `function` | — | Called with `(value, key)`. |

**Returns** `object` — the same `value`.

```js
Obj.map({ a: 1 }, (val) => val * 2);
// => { a: 2 }
```

## Obj.filterIndex

Returns the keys whose values pass a filter. Uses `Arr.filterIndex`.

```js
Obj.filterIndex(value, filter = null)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value`  | `object` | — | Source object. |
| `filter` | `any` | `null` | `null` keeps non-empty values. A function is called with `(value, key)`. An object or array keeps values that include it (see `Obj.includes`). Anything else is compared with `===`. |

**Returns** `array` — the matching keys.

```js
Obj.filterIndex({ a: 1, b: null, c: '' });
// => ['a']

Obj.filterIndex({ a: 1, b: 2 }, (val) => val > 1);
// => ['b']
```

## Obj.filter

Returns a new object with only the entries that pass the filter. The filter works as in `Obj.filterIndex`.

```js
Obj.filter(value, filter = null)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value`  | `object` | — | Source object. |
| `filter` | `any` | `null` | Filter, as in `Obj.filterIndex`. |

**Returns** `object` — the filtered object.

```js
Obj.filter({ a: 1, b: null });
// => { a: 1 }

Obj.filter({ a: { t: 1 }, b: { t: 2 } }, { t: 2 });
// => { b: { t: 2 } }
```

## Obj.flatten

Flattens a nested object into one level with dot keys. Array items get their index as key.

```js
Obj.flatten(value, prefix = '', result = {})
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value`  | `object` | — | Source object. |
| `prefix` | `string` | `''` | Prefix for all keys. |
| `result` | `object` | `{}` | Object the entries are written to. |

**Returns** `object` — the flat object. If `value` itself is not an object, the value is returned instead.

```js
Obj.flatten({ a: { b: 1, c: [1, 2] }, d: 2 });
// => { 'a.b': 1, 'a.c.0': 1, 'a.c.1': 2, d: 2 }
```

## Obj.flattenForm

Like `Obj.flatten`, but builds form-style keys with brackets.

```js
Obj.flattenForm(value, prefix = '', result = {})
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value`  | `object` | — | Source object. |
| `prefix` | `string` | `''` | Prefix for all keys. |
| `result` | `object` | `{}` | Object the entries are written to. |

**Returns** `object` — the flat object. If `value` itself is not an object, the value is returned instead.

```js
Obj.flattenForm({ a: { b: 1, c: [1, 2] }, d: 2 });
// => { 'a[b]': 1, 'a[c][0]': 1, 'a[c][1]': 2, d: 2 }
```

## Obj.unpack

The reverse of `Obj.flatten`: writes every dot key into a nested object with `Obj.set`.

```js
Obj.unpack(value, result = {})
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value`  | `object` | — | Object with dot keys. |
| `result` | `object` | `{}` | Object the values are written to. |

**Returns** `object` — `result`.

```js
Obj.unpack({ 'a.b': 1, 'a.c': 2, d: 3 });
// => { a: { b: 1, c: 2 }, d: 3 }
```

## Obj.assign

Shortcut for `Object.assign`.

```js
Obj.assign(...args)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `args` | `object[]` | — | Target followed by the sources. |

**Returns** `object` — the target.

```js
Obj.assign({}, { a: 1 }, { b: 2 });
// => { a: 1, b: 2 }
```

## Obj.clone

Deep clones plain objects and arrays. Strings and numbers are returned as they are, and so is any other value that is not a plain object or array (for example a `Date` or a class instance).

```js
Obj.clone(value, merge = null)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value` | `any` | — | Value to clone. |
| `merge` | `object` | `null` | When `value` is a plain object, assigned onto the clone with `Object.assign`. |

**Returns** `any` — the clone.

```js
Obj.clone({ a: { b: 1 } }, { x: 1 });
// => { a: { b: 1 }, x: 1 }
```

## Obj.pluck

Reads a nested value with `Obj.get` and then deletes it with `Obj.unset`.

```js
Obj.pluck(value, key, fallback = null)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value`    | `object` | — | Source object, changed in place. |
| `key`      | `string \| number \| array` | — | Key path. |
| `fallback` | `any` | `null` | Returned when the value is missing. |

**Returns** `any` — the removed value, or `fallback`.

```js
let item = { a: 1, b: 2 };

Obj.pluck(item, 'a');
// => 1, item is now { b: 2 }
```

## Obj.only

Returns a new object with only the given top-level keys.

```js
Obj.only(value, keys, merge = null)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value` | `object` | — | Source object. |
| `keys`  | `string[]` | — | Keys to keep. |
| `merge` | `object` | `null` | Assigned onto the result when given. |

**Returns** `object` — the picked object.

```js
Obj.only({ a: 1, b: 2, c: 3 }, ['a', 'c']);
// => { a: 1, c: 3 }
```

## Obj.except

Returns a new object without the given top-level keys.

```js
Obj.except(value, keys, merge = null)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value` | `object` | — | Source object. |
| `keys`  | `string[]` | — | Keys to leave out. |
| `merge` | `object` | `null` | Assigned onto the result when given. |

**Returns** `object` — the remaining object.

```js
Obj.except({ a: 1, b: 2, c: 3 }, ['a']);
// => { b: 2, c: 3 }
```

## Obj.includes

Checks whether `value` contains everything in `search`. For an object search, every key in `search` must match the same key in `value`; extra keys in `value` are ignored. Arrays are checked with `Arr.includes` (any item found), other values with `===`.

```js
Obj.includes(value, search)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value`  | `any` | — | Value to check. |
| `search` | `any` | — | What must be contained. |

**Returns** `boolean` — `true` if `value` includes `search`.

```js
Obj.includes({ a: 1, b: 2 }, { a: 1 });
// => true

Obj.includes({ a: 1 }, { a: 1, b: 2 });
// => false

Obj.includes({ a: [1, 2, 3] }, { a: [2] });
// => true
```

## Obj.matches

Checks whether `value` and `search` hold the same keys and values. Unlike `Obj.includes`, keys present only in `value` make the check fail. Arrays are checked with `Arr.matches`, other values with `===`.

```js
Obj.matches(value, search)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value`  | `any` | — | Value to check. |
| `search` | `any` | — | Value to compare with. |

**Returns** `boolean` — `true` if both match.

```js
Obj.matches({ a: 1 }, { a: 1 });
// => true

Obj.matches({ a: 1, b: 2 }, { a: 1 });
// => false
```

## Obj.sort

Sorts items by a nested key with `Arr.sort` and returns them as an array. Every item in the input also gets a `_key` property set to its index in the input, so the sorted items still carry their original position.

```js
Obj.sort(value, key)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value` | `array` | — | Items to sort. The items are changed in place (`_key` is added). |
| `key`   | `string` | — | Key path to sort by. |

**Returns** `array` — the sorted items.

The `_key` step reads `value[0]`, `value[1]` and so on, so an object with non-numeric keys throws a `TypeError`.

```js
Obj.sort([{ n: 2 }, { n: 1 }], 'n');
// => [{ n: 1, _key: 1 }, { n: 2, _key: 0 }]
```

## Deprecated

These still work but log a warning and forward to the replacement.

| Method | Use instead |
| ------ | ----------- |
| `Obj.sortString` | `Obj.sort` |
| `Obj.values` | `Mix.vals` |
| `Obj.find` | `Arr.find` |
| `Obj.findIndex` | `Arr.findIndex` |