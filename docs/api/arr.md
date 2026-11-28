# Arr

Helpers for reading, searching, sorting and changing arrays, plus a few helpers for walking nested trees. Methods marked as mutating change the array you pass in.

```js
import { Arr } from "@kizmann/pico-js";
```

## Arr.all

Wraps a value in an array. Arrays are returned as they are.

```js
Arr.all(value)
```

| Argument | Type  | Default | Description    |
| -------- | ----- | ------- | -------------- |
| `value`  | `any` | —       | Value to wrap. |

**Returns** `array` — the array itself, or a new array holding the value.

```js
Arr.all(1);
// => [1]

Arr.all([1]);
// => [1]
```

## Arr.get

Returns the item at an index, or a fallback when the item is missing or falsy. A value that is not an array is returned unchanged.

```js
Arr.get(value, index, fallback = null)
```

| Argument   | Type     | Default | Description                              |
| ---------- | -------- | ------- | ---------------------------------------- |
| `value`    | `array`  | —       | Array to read from.                      |
| `index`    | `number` | —       | Index to read.                           |
| `fallback` | `any`    | `null`  | Returned when the item is missing or falsy. |

**Returns** `any` — the item or the fallback.

```js
Arr.get(['a', 'b'], 1);
// => 'b'

Arr.get(['a'], 9, 'x');
// => 'x'

Arr.get([0, 1], 0, 'x');
// => 'x'
```

## Arr.set

Replaces the item at an index. Mutates the array.

```js
Arr.set(target, index, value)
```

| Argument | Type     | Default | Description         |
| -------- | -------- | ------- | ------------------- |
| `target` | `array`  | —       | Array to change.    |
| `index`  | `number` | —       | Index to replace.   |
| `value`  | `any`    | —       | New value.          |

**Returns** `array` — the removed items, as returned by `Array.prototype.splice`.

```js
let list = [1, 2, 3];

Arr.set(list, 0, 9);
// => [1]

list;
// => [9, 2, 3]
```

## Arr.unset

Removes the item at an index. Mutates the array.

```js
Arr.unset(target, index)
```

| Argument | Type     | Default | Description       |
| -------- | -------- | ------- | ----------------- |
| `target` | `array`  | —       | Array to change.  |
| `index`  | `number` | —       | Index to remove.  |

**Returns** `array` — the removed items.

```js
let list = [1, 2, 3];

Arr.unset(list, 0);
// => [1]

list;
// => [2, 3]
```

## Arr.prev

Returns the index before the given one. Wraps around to the last index when the start is reached.

```js
Arr.prev(target, index)
```

| Argument | Type     | Default | Description    |
| -------- | -------- | ------- | -------------- |
| `target` | `array`  | —       | Array to step through. |
| `index`  | `number` | —       | Current index. |

**Returns** `number` — the previous index, or `0` when `target` is empty or not an array.

```js
Arr.prev([1, 2, 3], 2);
// => 1

Arr.prev([1, 2, 3], 0);
// => 2
```

## Arr.next

Returns the index after the given one. Wraps around to `0` when the end is reached.

```js
Arr.next(target, index)
```

| Argument | Type     | Default | Description    |
| -------- | -------- | ------- | -------------- |
| `target` | `array`  | —       | Array to step through. |
| `index`  | `number` | —       | Current index. |

**Returns** `number` — the next index, or `0` when `target` is empty or not an array.

```js
Arr.next([1, 2, 3], 0);
// => 1

Arr.next([1, 2, 3], 2);
// => 0
```

## Arr.make

Creates an array of a given length. Each item is the index, a fixed value, or the result of a callback.

```js
Arr.make(length, cb = null)
```

| Argument | Type              | Default | Description                                                        |
| -------- | ----------------- | ------- | ------------------------------------------------------------------ |
| `length` | `number`          | —       | Number of items.                                                   |
| `cb`     | `function \| any` | `null`  | Called as `cb(index)` for each item, or used as the value itself. Without it, each item is its index. |

**Returns** `array` — the new array.

```js
Arr.make(3);
// => [0, 1, 2]

Arr.make(2, 'x');
// => ['x', 'x']

Arr.make(3, (i) => i * 2);
// => [0, 2, 4]
```

## Arr.has

Checks whether a list contains a value. Strings and numbers are compared with loose equality (`==`). For any other search value, it uses `Arr.findIndex`, so an object matches any item that holds the same key and value pairs.

```js
Arr.has(value, search)
```

| Argument | Type             | Default | Description                                                   |
| -------- | ---------------- | ------- | ------------------------------------------------------------- |
| `value`  | `array \| object` | —      | List to search. Object values are searched too, and a single value is treated as a one-item list. |
| `search` | `any`            | —       | Value to look for.                                            |

**Returns** `boolean` — `true` when the value is found.

```js
Arr.has([1, 2], 2);
// => true

Arr.has([1, 2], '2');
// => true

Arr.has([{ id: 1, name: 'a' }], { id: 1 });
// => true
```

## Arr.unique

Removes duplicate values. The values are used as object keys, so the result holds strings.

```js
Arr.unique(value)
```

| Argument | Type    | Default | Description     |
| -------- | ------- | ------- | --------------- |
| `value`  | `array` | —       | Array to dedupe. |

**Returns** `array` — the unique values as strings.

```js
Arr.unique(['a', 'a', 'b']);
// => ['a', 'b']

Arr.unique([1, 1, 2]);
// => ['1', '2']
```

## Arr.lengths

Checks whether all given arrays have the same length.

```js
Arr.lengths(value, ...args)
```

| Argument  | Type    | Default | Description              |
| --------- | ------- | ------- | ------------------------ |
| `value`   | `array` | —       | Array to compare against. |
| `...args` | `array` | —       | Other arrays.            |

**Returns** `boolean` — `true` when every array has the length of `value`.

```js
Arr.lengths([1], [2]);
// => true

Arr.lengths([1], [2, 3]);
// => false
```

## Arr.first

Returns the first item, or a fallback. Uses `Arr.get`, so a falsy item also returns the fallback.

```js
Arr.first(value, fallback = null)
```

| Argument   | Type    | Default | Description     |
| ---------- | ------- | ------- | --------------- |
| `value`    | `array` | —       | Array to read.  |
| `fallback` | `any`   | `null`  | Fallback value. |

**Returns** `any` — the first item or the fallback.

```js
Arr.first([1, 2]);
// => 1

Arr.first([], 'x');
// => 'x'
```

## Arr.second

Meant to return the second item, but the source reads index `2`, so it currently returns the third item. Uses `Arr.get`, so a falsy item also returns the fallback.

```js
Arr.second(value, fallback = null)
```

| Argument   | Type    | Default | Description     |
| ---------- | ------- | ------- | --------------- |
| `value`    | `array` | —       | Array to read.  |
| `fallback` | `any`   | `null`  | Fallback value. |

**Returns** `any` — the item at index `2` or the fallback.

```js
Arr.second([1, 2, 3]);
// => 3
```

## Arr.third

Returns the third item, or a fallback. Uses `Arr.get`, so a falsy item also returns the fallback.

```js
Arr.third(value, fallback = null)
```

| Argument   | Type    | Default | Description     |
| ---------- | ------- | ------- | --------------- |
| `value`    | `array` | —       | Array to read.  |
| `fallback` | `any`   | `null`  | Fallback value. |

**Returns** `any` — the third item or the fallback.

```js
Arr.third([1, 2, 3]);
// => 3
```

## Arr.last

Returns the last item, or a fallback. Uses `Arr.get`, so a falsy item also returns the fallback.

```js
Arr.last(value, fallback = null)
```

| Argument   | Type    | Default | Description     |
| ---------- | ------- | ------- | --------------- |
| `value`    | `array` | —       | Array to read.  |
| `fallback` | `any`   | `null`  | Fallback value. |

**Returns** `any` — the last item or the fallback.

```js
Arr.last([1, 2, 3]);
// => 3
```

## Arr.each

Calls a callback for each item and collects the results in a new array. Plain objects are passed on to `Arr.eachObj`. `null` is treated as an empty array.

```js
Arr.each(value, cb, retval = null)
```

| Argument | Type              | Default | Description                                         |
| -------- | ----------------- | ------- | --------------------------------------------------- |
| `value`  | `array \| object` | —       | List to walk.                                       |
| `cb`     | `function`        | —       | Called as `cb(item, index)`.                        |
| `retval` | `any`             | `null`  | Returned instead of the results when not `null`.    |

**Returns** `array | any` — the callback results, or `retval` when given.

```js
Arr.each([1, 2], (val) => val + 1);
// => [2, 3]

Arr.each({ a: 1, b: 2 }, (val, key) => key + val);
// => ['a1', 'b2']
```

## Arr.eachObj

Calls a callback for each key of an object and collects the results in an array. Arrays are passed on to `Arr.each`. `null` is treated as an empty object.

```js
Arr.eachObj(value, cb, retval = null)
```

| Argument | Type              | Default | Description                                      |
| -------- | ----------------- | ------- | ------------------------------------------------ |
| `value`  | `object \| array` | —       | Object to walk.                                  |
| `cb`     | `function`        | —       | Called as `cb(value, key)`.                      |
| `retval` | `any`             | `null`  | Returned instead of the results when not `null`. |

**Returns** `array | any` — the callback results, or `retval` when given.

```js
Arr.eachObj({ a: 1 }, (val, key) => val + 1);
// => [2]
```

## Arr.map

Replaces each item with the result of a callback. Mutates the input. Works on arrays and objects; for arrays the key is passed as a number.

```js
Arr.map(value, cb)
```

| Argument | Type              | Default | Description                 |
| -------- | ----------------- | ------- | --------------------------- |
| `value`  | `array \| object` | —       | List to change.             |
| `cb`     | `function`        | —       | Called as `cb(item, key)`.  |

**Returns** `array | object` — the same input, changed.

```js
let list = [1, 2];

Arr.map(list, (val, key) => val + key);
// => [1, 3]

list;
// => [1, 3]
```

## Arr.recursive

Walks a tree and calls a callback for every object node. If the callback returns something other than `null` or `undefined`, it replaces the node. Child lists are changed in place.

```js
Arr.recursive(value, key, cb, cascade = [])
```

| Argument  | Type              | Default | Description                                         |
| --------- | ----------------- | ------- | --------------------------------------------------- |
| `value`   | `array \| object` | —       | Tree or list of trees.                              |
| `key`     | `string`          | —       | Key that holds the children.                        |
| `cb`      | `function`        | —       | Called as `cb(node, parents)`, where `parents` is the list of ancestor nodes. |
| `cascade` | `array`           | `[]`    | Starting list of ancestors.                         |

**Returns** `array | object` — the walked tree.

```js
let tree = [
    { id: 1, children: [{ id: 2 }] }
];

Arr.recursive(tree, 'children', (node, parents) => {
    return { ...node, depth: parents.length };
});
// => [{ id: 1, depth: 0, children: [{ id: 2, depth: 1 }] }]
```

## Arr.cascade

Walks a tree depth-first and collects the callback result for every object node in a flat array.

```js
Arr.cascade(value, childs, cb, cascade = [], result = [])
```

| Argument  | Type              | Default | Description                                      |
| --------- | ----------------- | ------- | ------------------------------------------------ |
| `value`   | `array \| object` | —       | Tree or list of trees.                           |
| `childs`  | `string`          | —       | Key that holds the children.                     |
| `cb`      | `function`        | —       | Called as `cb(node, parents)`.                   |
| `cascade` | `array`           | `[]`    | Starting list of ancestors.                      |
| `result`  | `array`           | `[]`    | Array the results are pushed into.               |

**Returns** `array` — the callback results in walk order.

```js
let tree = [
    { id: 1, children: [{ id: 2, children: [{ id: 3 }] }] }
];

Arr.cascade(tree, 'children', (node, parents) => node.id + ':' + parents.length);
// => ['1:0', '2:1', '3:2']
```

The child key may hold an array of nodes or a single node object. The callback receives the original nodes, so changes it makes to them stay in the tree.

## Arr.cascadeFlatten

Flattens a tree into a single list, depth-first. The nodes are the original objects; their child lists are not removed.

```js
Arr.cascadeFlatten(items, key = 'children', result = [])
```

| Argument | Type     | Default      | Description                        |
| -------- | -------- | ------------ | ---------------------------------- |
| `items`  | `array`  | —            | List of root nodes.                |
| `key`    | `string` | `'children'` | Key that holds the children.       |
| `result` | `array`  | `[]`         | Array the nodes are pushed into.   |

**Returns** `array` — every node of the tree.

```js
let tree = [
    { id: 1, children: [{ id: 2, children: [{ id: 3 }] }] }
];

Arr.extract(Arr.cascadeFlatten(tree), 'id');
// => [1, 2, 3]
```

## Arr.cascadeFind

Finds the first node in a tree for which the callback returns a truthy value, and returns the path to it.

```js
Arr.cascadeFind(value, childs, cb)
```

| Argument | Type              | Default | Description                     |
| -------- | ----------------- | ------- | ------------------------------- |
| `value`  | `array \| object` | —       | Tree or list of trees.          |
| `childs` | `string`          | —       | Key that holds the children.    |
| `cb`     | `function`        | —       | Called as `cb(node, parents)`.  |

**Returns** `array | null` — the ancestors followed by the found node, or `null` when nothing matches.

```js
let tree = [
    { id: 1, children: [{ id: 2, children: [{ id: 3 }] }] }
];

Arr.extract(Arr.cascadeFind(tree, 'children', (node) => node.id === 3), 'id');
// => [1, 2, 3]
```

## Arr.cascadeMap

Builds an object that maps each node's key value to the key values on its path from the root.

```js
Arr.cascadeMap(value, childs, key)
```

| Argument | Type              | Default | Description                         |
| -------- | ----------------- | ------- | ----------------------------------- |
| `value`  | `array \| object` | —       | Tree or list of trees.              |
| `childs` | `string`          | —       | Key that holds the children.        |
| `key`    | `string`          | —       | Key whose value is used for the map. |

**Returns** `object` — a new object with the map, or `{}` when `value` is `null` or holds no nodes.

```js
let tree = [
    { id: 1, children: [{ id: 2, children: [{ id: 3 }] }] }
];

Arr.cascadeMap(tree, 'children', 'id');
// => { 1: [1], 2: [1, 2], 3: [1, 2, 3] }

Arr.cascadeMap([], 'children', 'id');
// => {}
```

## Filters

`Arr.filterIndex`, `Arr.filterRemove`, `Arr.filter`, `Arr.findIndex` and `Arr.find` accept the same kind of filter:

- a function, called as `filter(item, key)`; a truthy result is a match,
- an object or array, matched with `Arr.includes`, so an object matches items that hold the same key and value pairs,
- any other value, matched with `===`,
- nothing, in which case every item that is not empty (`null`, `undefined`, `''`, empty array or object) matches. `0` counts as not empty.

## Arr.filterIndex

Returns the keys of all items that match a filter. The keys are strings.

```js
Arr.filterIndex(value, filter = null)
```

| Argument | Type              | Default | Description                     |
| -------- | ----------------- | ------- | ------------------------------- |
| `value`  | `array \| object` | —       | List to search.                 |
| `filter` | `any`             | `null`  | Filter, see [Filters](#filters). |

**Returns** `array` — the matching keys, or `[]` when `value` is `null`.

```js
Arr.filterIndex([0, 1, 2], (val) => val > 0);
// => ['1', '2']

Arr.filterIndex([{ a: 1 }, { a: 2 }], { a: 2 });
// => ['1']
```

## Arr.filterRemove

Removes all items that match a filter. Mutates the array.

```js
Arr.filterRemove(value, filter = null)
```

| Argument | Type    | Default | Description                     |
| -------- | ------- | ------- | ------------------------------- |
| `value`  | `array` | —       | Array to change.                |
| `filter` | `any`   | `null`  | Filter, see [Filters](#filters). |

**Returns** `array` — the same array.

```js
Arr.filterRemove([1, 2, 3], 2);
// => [1, 3]

Arr.filterRemove([1, 2, 3, 2], 2);
// => [1, 3]
```

The remaining items keep their order.

## Arr.filter

Returns the items that match a filter as a new array. Objects are filtered by their values.

```js
Arr.filter(value, filter = null)
```

| Argument | Type              | Default | Description                     |
| -------- | ----------------- | ------- | ------------------------------- |
| `value`  | `array \| object` | —       | List to filter.                 |
| `filter` | `any`             | `null`  | Filter, see [Filters](#filters). |

**Returns** `array` — the matching items, or `[]` when `value` is `null`.

```js
Arr.filter([1, 2, 3], (val) => val > 1);
// => [2, 3]

Arr.filter([0, '', null, 1]);
// => [0, 1]

Arr.filter([{ a: 1 }, { a: 2 }], { a: 2 });
// => [{ a: 2 }]
```

## Arr.findIndex

Returns the index of the first item that matches a filter.

```js
Arr.findIndex(value, filter = null, fallback = -1)
```

| Argument   | Type     | Default | Description                       |
| ---------- | -------- | ------- | --------------------------------- |
| `value`    | `array`  | —       | Array to search.                  |
| `filter`   | `any`    | `null`  | Filter, see [Filters](#filters).  |
| `fallback` | `number` | `-1`    | Returned when nothing matches.    |

**Returns** `number` — the index or the fallback.

```js
Arr.findIndex([1, 2], 2);
// => 1

Arr.findIndex([{ id: 1 }, { id: 2 }], { id: 2 });
// => 1

Arr.findIndex([1], 5);
// => -1
```

## Arr.find

Returns the first item that matches a filter.

```js
Arr.find(value, filter = null, fallback = null)
```

| Argument   | Type    | Default | Description                       |
| ---------- | ------- | ------- | --------------------------------- |
| `value`    | `array` | —       | Array to search.                  |
| `filter`   | `any`   | `null`  | Filter, see [Filters](#filters).  |
| `fallback` | `any`   | `null`  | Returned when nothing matches.    |

**Returns** `any` — the item or the fallback.

```js
Arr.find([{ id: 1 }, { id: 2 }], { id: 2 });
// => { id: 2 }

Arr.find([1], 5, 'x');
// => 'x'
```

## Arr.sort

Returns a sorted copy. With a function it uses `Arr.sortFunc`, with any other key it uses `Arr.sortDeep`, and without a key it uses `Arr.sortPrim`.

```js
Arr.sort(value, key = null)
```

| Argument | Type                | Default | Description                         |
| -------- | ------------------- | ------- | ----------------------------------- |
| `value`  | `array \| object`   | —       | List to sort.                       |
| `key`    | `string \| function` | `null` | Key path or compare function.       |

**Returns** `array` — a new sorted array.

```js
Arr.sort([{ n: 2 }, { n: 1 }], 'n');
// => [{ n: 1 }, { n: 2 }]

Arr.sort([3, 1, 2], (a, b) => a - b);
// => [1, 2, 3]
```

## Arr.sortFunc

Returns a sorted copy, using a compare function on the items.

```js
Arr.sortFunc(value, cb)
```

| Argument | Type              | Default | Description                         |
| -------- | ----------------- | ------- | ----------------------------------- |
| `value`  | `array \| object` | —       | List to sort.                       |
| `cb`     | `function`        | —       | Called as `cb(a, b)`, like `Array.prototype.sort`. |

**Returns** `array` — a new sorted array.

```js
Arr.sortFunc([2, 1], (a, b) => a - b);
// => [1, 2]
```

## Arr.sortDeep

Returns a sorted copy, ordered by the value at a key path in each item. Values are compared with the locale collator (`Mix.compare`).

```js
Arr.sortDeep(value, key)
```

| Argument | Type              | Default | Description                       |
| -------- | ----------------- | ------- | --------------------------------- |
| `value`  | `array \| object` | —       | List to sort.                     |
| `key`    | `string`          | —       | Key path, read with `Obj.get`.    |

**Returns** `array` — a new sorted array.

```js
Arr.sortDeep([{ a: { n: 2 } }, { a: { n: 1 } }], 'a.n');
// => [{ a: { n: 1 } }, { a: { n: 2 } }]
```

## Arr.sortPrim

Returns the values ordered by their keys, compared with the locale collator. It sorts by key, not by value, so an array comes back in its original order.

```js
Arr.sortPrim(value)
```

| Argument | Type              | Default | Description    |
| -------- | ----------------- | ------- | -------------- |
| `value`  | `object \| array` | —       | List to sort.  |

**Returns** `array` — the values in key order.

```js
Arr.sortPrim({ b: 1, a: 2 });
// => [2, 1]

Arr.sortPrim(['b', 'a']);
// => ['b', 'a']
```

## Arr.merge

Joins arrays into a new array, like `Array.prototype.concat`.

```js
Arr.merge(value, ...args)
```

| Argument  | Type    | Default | Description      |
| --------- | ------- | ------- | ---------------- |
| `value`   | `array` | —       | First array.     |
| `...args` | `array` | —       | Arrays to add.   |

**Returns** `array` — the merged array.

```js
Arr.merge([1], [2], [3, 4]);
// => [1, 2, 3, 4]
```

## Arr.prepend

Adds items to the start of an array. Mutates the array.

```js
Arr.prepend(value, ...args)
```

| Argument  | Type    | Default | Description       |
| --------- | ------- | ------- | ----------------- |
| `value`   | `array` | —       | Array to change.  |
| `...args` | `any`   | —       | Items to add.     |

**Returns** `array` — the same array.

```js
Arr.prepend([3], 1, 2);
// => [1, 2, 3]
```

## Arr.append

Adds items to the end of an array. Mutates the array.

```js
Arr.append(value, ...args)
```

| Argument  | Type    | Default | Description       |
| --------- | ------- | ------- | ----------------- |
| `value`   | `array` | —       | Array to change.  |
| `...args` | `any`   | —       | Items to add.     |

**Returns** `array` — the same array.

```js
Arr.append([1], 2, 3);
// => [1, 2, 3]
```

## Arr.add

Adds an item to the end of an array unless a match is already there. Mutates the array.

```js
Arr.add(value, target, finder = null)
```

| Argument | Type    | Default | Description                                                   |
| -------- | ------- | ------- | ------------------------------------------------------------- |
| `value`  | `array` | —       | Array to change.                                              |
| `target` | `any`   | —       | Item to add.                                                  |
| `finder` | `any`   | `null`  | Filter used to look for an existing item. Defaults to `target`. |

**Returns** `array` — the same array.

```js
Arr.add([1], 2);
// => [1, 2]

Arr.add([1, 2], 2);
// => [1, 2]

Arr.add([{ id: 1 }], { id: 1, name: 'a' }, { id: 1 });
// => [{ id: 1 }]
```

## Arr.replace

Removes the first matching item, if any, and adds the new item to the end. Mutates the array.

```js
Arr.replace(value, target, finder = null)
```

| Argument | Type    | Default | Description                                                   |
| -------- | ------- | ------- | ------------------------------------------------------------- |
| `value`  | `array` | —       | Array to change.                                              |
| `target` | `any`   | —       | Item to add.                                                  |
| `finder` | `any`   | `null`  | Filter used to find the item to remove. Defaults to `target`. |

**Returns** `array` — the same array.

```js
Arr.replace([{ id: 1, name: 'a' }, { id: 2 }], { id: 1, name: 'b' }, { id: 1 });
// => [{ id: 2 }, { id: 1, name: 'b' }]
```

## Arr.remove

Removes the first matching item. Mutates the array.

```js
Arr.remove(value, target, finder = null)
```

| Argument | Type    | Default | Description                                                   |
| -------- | ------- | ------- | ------------------------------------------------------------- |
| `value`  | `array` | —       | Array to change.                                              |
| `target` | `any`   | —       | Item to remove.                                               |
| `finder` | `any`   | `null`  | Filter used to find the item. Defaults to `target`.           |

**Returns** `array` — the same array.

```js
Arr.remove([1, 2], 1);
// => [2]

Arr.remove([{ id: 1 }, { id: 2 }], null, { id: 1 });
// => [{ id: 2 }]
```

## Arr.toggle

Removes the first matching item, or adds the item to the end when there is no match. Mutates the array.

```js
Arr.toggle(value, target, finder = null)
```

| Argument | Type    | Default | Description                                                   |
| -------- | ------- | ------- | ------------------------------------------------------------- |
| `value`  | `array` | —       | Array to change.                                              |
| `target` | `any`   | —       | Item to toggle.                                               |
| `finder` | `any`   | `null`  | Filter used to find the item. Defaults to `target`.           |

**Returns** `array` — the same array.

```js
Arr.toggle([1], 1);
// => []

Arr.toggle([], 1);
// => [1]
```

## Arr.insert

Inserts an item at an index. Mutates the array.

```js
Arr.insert(value, index, target)
```

| Argument | Type     | Default | Description        |
| -------- | -------- | ------- | ------------------ |
| `value`  | `array`  | —       | Array to change.   |
| `index`  | `number` | —       | Insert position.   |
| `target` | `any`    | —       | Item to insert.    |

**Returns** `array` — the same array.

```js
Arr.insert([1, 3], 1, 2);
// => [1, 2, 3]
```

## Arr.slice

Calls `Array.prototype.slice` with a start and an end index. The second argument is named `length` in the source but is passed on as the end index.

```js
Arr.slice(value, index, length = 1)
```

| Argument | Type               | Default | Description                              |
| -------- | ------------------ | ------- | ---------------------------------------- |
| `value`  | `array`            | —       | Source array.                            |
| `index`  | `number \| string` | —       | Start index. Strings are parsed as numbers. |
| `length` | `number`           | `1`     | End index (not included).                |

**Returns** `array` — a new array.

```js
Arr.slice([1, 2, 3, 4], 1, 3);
// => [2, 3]

Arr.slice([1, 2, 3], 0);
// => [1]
```

## Arr.splice

Calls `Array.prototype.splice`. Mutates the array.

```js
Arr.splice(value, index, length = 1, ...args)
```

| Argument  | Type               | Default | Description                              |
| --------- | ------------------ | ------- | ---------------------------------------- |
| `value`   | `array`            | —       | Array to change.                         |
| `index`   | `number \| string` | —       | Start index. Strings are parsed as numbers. |
| `length`  | `number`           | `1`     | Number of items to remove.               |
| `...args` | `any`              | —       | Items to insert.                         |

**Returns** `array` — the removed items.

```js
let list = [1, 2, 3];

Arr.splice(list, 0, 1);
// => [1]

list;
// => [2, 3]
```

## Arr.splices

Removes the items at a list of indexes. Mutates the array. The indexes refer to the array as it was before the call and may be given in any order; they are removed from the highest down, so no removal shifts an index that is still to come. The remaining items keep their order.

```js
Arr.splices(value, indexies, length = 1)
```

| Argument   | Type     | Default | Description                         |
| ---------- | -------- | ------- | ----------------------------------- |
| `value`    | `array`  | —       | Array to change.                    |
| `indexies` | `array`  | —       | Indexes to remove at, in any order. |
| `length`   | `number` | `1`     | Number of items to remove each time. |

**Returns** `array` — the same array.

```js
Arr.splices([1, 2, 3], [0, 1]);
// => [3]

Arr.splices([1, 2, 3], [0, 2]);
// => [2]
```

## Arr.clone

Deep clones an array. Plain objects are cloned with `Obj.clone`. Other values are returned as they are.

```js
Arr.clone(value)
```

| Argument | Type  | Default | Description     |
| -------- | ----- | ------- | --------------- |
| `value`  | `any` | —       | Value to clone. |

**Returns** `any` — the clone.

```js
let list = [1, { a: 1 }];
let copy = Arr.clone(list);

copy[1] === list[1];
// => false
```

## Arr.diff

Returns the items of the first array that are in none of the other arrays. Items are compared with `Array.prototype.includes`. `Arr.diffrence` is an alias.

```js
Arr.diff(...args)
```

| Argument  | Type    | Default | Description                                   |
| --------- | ------- | ------- | --------------------------------------------- |
| `...args` | `array` | —       | The first array, then the arrays to subtract. |

**Returns** `array` — the remaining items.

```js
Arr.diff([1, 2, 3], [2], [3]);
// => [1]
```

## Arr.isect

Returns the items of the first array that are in all of the other arrays. Items are compared with `Array.prototype.includes`. `Arr.intersect` is an alias.

```js
Arr.isect(...args)
```

| Argument  | Type    | Default | Description          |
| --------- | ------- | ------- | -------------------- |
| `...args` | `array` | —       | Arrays to intersect. |

**Returns** `array` — the shared items.

```js
Arr.isect([1, 2], [2, 3]);
// => [2]
```

## Arr.extract

Reads a key path from every item and returns the values.

```js
Arr.extract(value, key)
```

| Argument | Type     | Default | Description                     |
| -------- | -------- | ------- | ------------------------------- |
| `value`  | `array`  | —       | List of items.                  |
| `key`    | `string` | —       | Key path, read with `Obj.get`.  |

**Returns** `array` — the values, one per item.

```js
Arr.extract([{ id: 1 }, { id: 2 }], 'id');
// => [1, 2]

Arr.extract([{ a: { b: 1 } }], 'a.b');
// => [1]
```

## Arr.reduce

Reduces the values of an array or object, like `Array.prototype.reduce`.

```js
Arr.reduce(value, callback, accumulator)
```

| Argument      | Type              | Default | Description                         |
| ------------- | ----------------- | ------- | ----------------------------------- |
| `value`       | `array \| object` | —       | List to reduce.                     |
| `callback`    | `function`        | —       | Called as `callback(acc, item, index)`. |
| `accumulator` | `any`             | —       | Start value.                        |

**Returns** `any` — the reduced value.

```js
Arr.reduce([1, 2], (acc, val) => acc + val, 0);
// => 3

Arr.reduce({ a: 1, b: 2 }, (acc, val) => acc + val, 0);
// => 3
```

## Arr.chunk

Splits an array into arrays of a given size. The last chunk holds the rest.

```js
Arr.chunk(value, chunk = 10)
```

| Argument | Type     | Default | Description      |
| -------- | -------- | ------- | ---------------- |
| `value`  | `array`  | —       | Array to split.  |
| `chunk`  | `number` | `10`    | Chunk size.      |

**Returns** `array` — the list of chunks.

```js
Arr.chunk([1, 2, 3], 2);
// => [[1, 2], [3]]
```

## Arr.includes

Matches a value against a search value. The check depends on the type of `search`:

- a plain object: the value must hold the same key and value pairs (`Obj.includes`),
- an array: at least one of its items must be in the value (`Arr.has`); an empty array always matches,
- anything else: the value must be strictly equal (`===`).

```js
Arr.includes(value, search)
```

| Argument | Type  | Default | Description      |
| -------- | ----- | ------- | ---------------- |
| `value`  | `any` | —       | Value to check.  |
| `search` | `any` | —       | Search value.    |

**Returns** `boolean` — `true` on a match.

```js
Arr.includes([1, 2], [2, 3]);
// => true

Arr.includes(2, [1, 2]);
// => true

Arr.includes({ a: 1, b: 2 }, { a: 1 });
// => true

Arr.includes([1, 2], 2);
// => false
```

## Arr.contains

Checks whether an array holds every value of another array. Values are compared with `===`.

```js
Arr.contains(arr, val)
```

| Argument | Type    | Default | Description         |
| -------- | ------- | ------- | ------------------- |
| `arr`    | `array` | —       | Array to check.     |
| `val`    | `array` | —       | Required values.    |

**Returns** `boolean` — `true` when every value is found.

```js
Arr.contains([1, 2, 3], [1, 2]);
// => true

Arr.contains([1, 2], [3]);
// => false
```

## Arr.matches

Checks whether two arrays hold the same values in any order. A plain object as `search` is compared with `Obj.matches`; a value that is not an array is compared with `===`.

```js
Arr.matches(value, search)
```

| Argument | Type              | Default | Description       |
| -------- | ----------------- | ------- | ----------------- |
| `value`  | `array`           | —       | Array to check.   |
| `search` | `array \| object` | —       | Expected values.  |

**Returns** `boolean` — `true` when both hold the same values.

```js
Arr.matches([1, 2], [2, 1]);
// => true

Arr.matches([1, 2], [1]);
// => false
```

`search` is passed through `Arr.unique` first, so duplicates in it are dropped and the lengths must still agree: `Arr.matches([1, 1], [1, 1])` returns `false`.

## Deprecated

These still work but log a warning. Use the replacement instead.

| Method             | Use instead     |
| ------------------ | --------------- |
| `Arr.removeIndex`  | `Arr.unset`     |
| `Arr.sortString`   | `Arr.sortPrim`  |
| `Arr.push`         | `Arr.append`    |
| `Arr.concat`       | `Arr.merge`     |
| `Arr.equal`        | `Arr.matches`   |
