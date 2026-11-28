# Performance

How fast pico-js is compared to [lodash](https://lodash.com) (and
[moment](https://momentjs.com) for dates) and to the native code you would write without a
library. The numbers come from the load tests in `tests/load/`, run in Chrome and Firefox
with `TASK_CFG.detail` and `TASK_CFG.native` switched on.

## Reading the tables

Every cell is the speed of pico-js **relative to** the other side, in the same browser:

- `1.00×` means as fast.
- `2.00×` means pico-js does twice as many operations per second.
- `0.50×` means pico-js is half as fast.
- Values of `1.00×` or more are **bold**: pico-js is faster there.
- Each function has a row for lodash (or moment) and one for native code, where the load
  tests have a task for it.

Most helpers do more than the native line they are compared with: they accept more kinds of
input, take filter objects instead of callbacks or resolve paths at runtime. See
[What is compared](#what-is-compared).

## Results

### Arr

| pico-js | Compared with | Chrome | Firefox |
| ------- | ------------- | ------ | ------- |
| `Arr.each(arr, fn)` | `_.each` | **6.17×** | **1.17×** |
|  | `arr.forEach` | 0.48× | 1.00× |
| `Arr.each(obj, fn)` | `_.each` | **1.05×** | 0.92× |
|  | `Object.keys().forEach` | 0.83× | 0.74× |
| `Arr.map(arr, fn)` | `_.map` | 0.05× | 0.49× |
|  | `arr.map` | 0.07× | 0.50× |
| `Arr.clone(arr)` | `_.cloneDeep` | **4.24×** | **3.79×** |
|  | `structuredClone` | **3.22×** | **3.99×** |
| `Arr.includes(arr, list)` | `some` + `includes` | 0.21× † | 0.48× |
| `Arr.filterIndex(arr, { foo })` | `flatMap` | 0.29× | 0.16× |
| `Arr.filter(arr, { foo })` | `arr.filter` | 0.06× | 0.06× |
| `Arr.findIndex(arr, { foo })` | `arr.findIndex` | 0.03× † | 0.07× |
| `Arr.find(arr, { foo })` | `arr.find` | 0.03× † | 0.03× |
| `Arr.unique(arr)` | `_.uniq` | 0.54× | 0.66× |
|  | `new Set` | 0.88× | **1.91×** |
| `Arr.has(arr, 4)` | `arr.includes` | 0.37× | 0.41× |

### Obj

| pico-js | Compared with | Chrome | Firefox |
| ------- | ------------- | ------ | ------- |
| `Obj.get(obj, 'a.b.c')` | `_.get` | **1.19×** | 0.87× |
|  | `obj?.a?.b?.c` | 0.07× † | 0.04× † |
| `Obj.get(obj, ['a', 'b', 'c'])` | `_.get` | **1.20×** | **1.13×** |
|  | `obj?.a?.b?.c` | 0.14× † | 0.14× † |
| `Obj.set({}, 'a.b.c', v)` | `_.set` | **35.44×** ‡ | **4.98×** ‡ |
|  | object literal | 0.01× † | 0.01× † |
| `Obj.set({}, ['a', 'b', 'c'], v)` | `_.set` | 0.96× | **3.20×** |
|  | object literal | 0.01× † | 0.03× † |
| `Obj.each(obj, fn)` | `_.each` | 0.85× | 0.85× |
|  | `Object.keys().forEach` | 0.70× | 0.51× |
| `Obj.map(obj, fn)` | `_.map` | 0.88× | 0.97× |
|  | `Object.keys().forEach` | 0.83× | 0.79× |
| `Obj.assign(obj, a, b)` | `_.assign` | **1.03×** | **1.13×** |
|  | `Object.assign` | 0.98× | **1.04×** |
| `Obj.clone(obj)` | `_.cloneDeep` | **4.84×** | **6.01×** |
|  | `structuredClone` | **2.60×** | **2.80×** |

### Mix

| pico-js | Compared with | Chrome | Firefox |
| ------- | ------------- | ------ | ------- |
| `Mix.keys(obj)` | `_.keys` | **1.02×** | 0.62× ~ |
|  | `Object.keys` | **1.01×** | 0.01× † |
| `Mix.keys(arr)` | `_.keys` | **8.07×** | **7.33×** |
|  | `Object.keys` | **1.02×** | **2.47×** |
| `Mix.vals(obj)` | `_.values` | **1.06×** | **3.24×** |
|  | `Object.values` | **2.97×** | 0.69× |
| `Mix.vals(arr)` | `_.values` | **45.64×** | **26.09×** |
|  | `Object.values` | **1.00×** | 0.98× |
| `Mix.isEmpty(...)` | `_.isEmpty` | **1.00×** | **2.15×** |

### Hash

| pico-js | Compared with | Chrome | Firefox |
| ------- | ------------- | ------ | ------- |
| `Hash.uuid()` | `crypto.randomUUID` | **12.90×** | 0.76× |

### Now

| pico-js | Compared with | Chrome | Firefox |
| ------- | ------------- | ------ | ------- |
| `Now.make().format()` | `Date` + manual format | 0.16× | 0.18× |
| `Now.make('+1day')` | `moment` | 0.82× | 0.35× |
|  | `Date` + manual format | 0.14× | 0.14× |
| `Now.make('2023-12-01 00:40:0')` | `moment` | 0.73× | 0.78× |
| `Now.make(iso).add(1, 'day')` | `moment` | **4.12×** | **4.58×** |
|  | `Date` + manual format | 0.24× | 0.20× |

### Dom

| pico-js | Compared with | Chrome | Firefox |
| ------- | ------------- | ------ | ------- |
| `Dom.find` + `closest` + `attr` | `querySelector` + `setAttribute` | 0.08× | 0.12× |

† The native line ran at more than 50 million operations per second. The tests do not use
the result, so the browser most likely optimized part of the native code away. The real gap
is smaller than shown; read these rows as "native is much faster", not as exact ratios.

‡ Not a like-for-like comparison: the `_.set` string task writes into a copy of a 101-key
object, while `Obj.set` writes into `{}`.

~ `_.keys` on an object varied by 62 % between the two Firefox runs, so this ratio is
uncertain.

## What is compared

Where a helper does more than the native line, the native side is the shortest code that
gives the same result for the test data.

| Helper | Difference to native |
| ------ | -------------------- |
| `Arr.filter`, `Arr.find`, `Arr.findIndex`, `Arr.filterIndex` | Take a filter object such as `{ foo: 'bar1' }` and match it against every item. Native gets a hand-written callback. |
| `Arr.has` | Compares with `==`, so `'2'` also finds `2`. `includes` compares strictly. |
| `Arr.unique` | Returns the values as strings. `new Set` and `_.uniq` keep their types. |
| `Arr.clone`, `Obj.clone` | Copy plain arrays and objects only. `structuredClone` and `_.cloneDeep` also copy `Date`, `Map`, `Set` and circular references, which makes them slower. |
| `Obj.get`, `Obj.set` | Resolve the path at runtime and create missing levels. Native code has a fixed path written into it. |
| `Obj.map` | Changes the object in place. `_.map` returns a new array. |
| `Hash.uuid` | Uses `Math.random`, so it is **not** cryptographically secure. `crypto.randomUUID` is. Use it for anything that needs to be hard to guess. |
| `Now.make(...).format(...)` | Parses relative values such as `'+1day'` and any format string. Native builds one fixed format by hand. |
| `Dom.find` | Wraps the result so it can be chained, and works on several elements. |

## All measurements

::: details Operations per second for every task

| Suite | Task | Chrome | Firefox |
| ----- | ---- | ------ | ------- |
| Array | `_.each` | 237.5k | 75.9k |
| Array | `_.each (obj)` | 37.4k | 178.4k |
| Array | `Array.forEach()` | 3.08M | 88.6k |
| Array | `Arr.each` | 1.47M | 88.5k |
| Array | `Object.keys().forEach() (obj)` | 47.5k | 223.7k |
| Array | `Arr.each (obj)` | 39.3k | 164.9k |
| Array | `_.map` | 1.26M | 84.5k |
| Array | `Array.map()` | 862.5k | 81.9k |
| Array | `Arr.map` | 63.2k | 41.1k |
| Array | `_.cloneDeep` | 2.0k | 1.4k |
| Array | `structuredClone() (array)` | 2.6k | 1.4k |
| Array | `Arr.clone` | 8.3k | 5.4k |
| Array | `Array.some() + includes()` | 83.02M | 18.60M |
| Array | `Arr.includes` | 17.46M | 8.94M |
| Array | `Array.flatMap() (indexes)` | 5.88M | 5.73M |
| Array | `Arr.filterIndex` | 1.69M | 898.3k |
| Array | `Array.filter()` | 27.23M | 15.01M |
| Array | `Arr.filter` | 1.76M | 932.8k |
| Array | `Array.findIndex()` | 74.24M | 19.86M |
| Array | `Arr.findIndex` | 2.38M | 1.40M |
| Array | `Array.find()` | 75.73M | 42.65M |
| Array | `Arr.find` | 2.33M | 1.48M |
| Array | `_.uniq` | 8.73M | 4.88M |
| Array | `new Set()` | 5.37M | 1.70M |
| Array | `Arr.unique` | 4.70M | 3.24M |
| Array | `Array.includes()` | 33.97M | 11.71M |
| Array | `Arr.has` | 12.69M | 4.83M |
| Object | `_.get (string)` | 5.69M | 3.36M |
| Object | `Optional chaining (get)` | 99.43M | 65.46M |
| Object | `Obj.get (string)` | 6.78M | 2.92M |
| Object | `_.get (array)` | 11.43M | 8.29M |
| Object | `Obj.get (array)` | 13.69M | 9.39M |
| Object | `_.set (string)` | 46.8k | 272.3k |
| Object | `Object literal (set)` | 171.31M | 123.10M |
| Object | `Obj.set (string)` | 1.66M | 1.36M |
| Object | `_.set (array)` | 1.98M | 1.31M |
| Object | `Obj.set (array)` | 1.90M | 4.20M |
| Object | `_.each` | 38.8k | 163.2k |
| Object | `Object.keys().forEach()` | 47.2k | 272.4k |
| Object | `Obj.each` | 33.0k | 138.2k |
| Object | `_.map` | 37.9k | 138.2k |
| Object | `Object.keys() + assign (map)` | 40.2k | 170.9k |
| Object | `Obj.map` | 33.5k | 134.5k |
| Object | `_.assign` | 45.6k | 291.7k |
| Object | `Object.assign()` | 47.9k | 316.8k |
| Object | `Obj.assign` | 47.0k | 329.0k |
| Object | `_.cloneDeep` | 2.4k | 2.4k |
| Object | `structuredClone() (object)` | 4.5k | 5.1k |
| Object | `Obj.clone` | 11.7k | 14.4k |
| Object | `Obj.flatten` | 12.0k | 11.3k |
| Object | `Obj.includes` | 12.53M | 5.55M |
| Object | `Obj.filterIndex` | 3.06M | 1.77M |
| Object | `Obj.filter` | 3.02M | 1.72M |
| Mixed | `Object.keys() (object)` | 188.8k | 79.52M |
| Mixed | `_.keys (object)` | 187.7k | 1.26M |
| Mixed | `Mix.keys (object)` | 191.0k | 777.1k |
| Mixed | `Object.keys() (array)` | 179.1k | 59.0k |
| Mixed | `_.keys (array)` | 22.5k | 19.9k |
| Mixed | `Mix.keys (array)` | 181.8k | 145.6k |
| Mixed | `Object.values() (object)` | 40.3k | 597.7k |
| Mixed | `_.vals (object)` | 113.1k | 127.6k |
| Mixed | `Mix.vals (object)` | 119.7k | 413.1k |
| Mixed | `Object.values() (array)` | 877.0k | 446.0k |
| Mixed | `_.vals (array)` | 19.2k | 16.7k |
| Mixed | `Mix.vals (array)` | 878.1k | 435.5k |
| Mixed | `_.isEmpty` | 179.5k | 1.29M |
| Mixed | `Mix.isEmpty` | 180.3k | 2.77M |
| Hash | `crypto.randomUUID()` | 80.4k | 1.22M |
| Hash | `Hash.uuid` | 1.04M | 933.5k |
| Hash | `Hash.make (32 char)` | 1.39M | 1.51M |
| Now | `moment.format (+1day)` | 441.6k | 789.7k |
| Now | `moment.format (2023-12-01 00:40:0)` | 184.7k | 147.3k |
| Now | `moment.format (2026-02-03T11:00:00+01:00)` | 73.4k | 58.9k |
| Now | `Date (null)` | 4.04M | 2.77M |
| Now | `Now.format (null)` | 654.3k | 485.0k |
| Now | `Date (+1day)` | 2.50M | 1.95M |
| Now | `Now.format (+1day)` | 362.1k | 277.6k |
| Now | `Now.format (2023-12-01 00:40:0)` | 134.0k | 114.3k |
| Now | `Date (2026-02-03T11:00:00+01:00)` | 1.26M | 1.35M |
| Now | `Now.format (2026-02-03T11:00:00+01:00)` | 302.4k | 269.7k |
| Now | `Now.first (+1day)` | 1.13M | 914.4k |
| Now | `Now.last (+1day)` | 1.28M | 910.4k |
| Dom | `querySelector()` | 2.31M | 1.15M |
| Dom | `Dom.find()` | 173.9k | 141.3k |

:::

## How the numbers were taken

| | |
| --- | --- |
| Date | 2026-11-26 |
| Chrome | Google Chrome 158.0.8127.88, visible window |
| Firefox | Firefox 153.0 (Playwright build), visible window |
| Machine | Intel Core i7-6820HQ 2.70 GHz, 16 GB, macOS 14.8.9 |
| Runner | tinybench 6.2.5, 200 ms warm-up and 1 s per task, mean throughput |
| Libraries | lodash 4.18.1, moment 2.31.0 |
| Result | Mean of two full runs; median difference between the runs 4.5 % |

Each test file ran on its own page, in the order the tasks are defined in the file, with the
same fixtures as `tests/load.test.js`.

Browsers round `performance.now()` to protect against timing attacks: to 100 µs in Chrome
and 1 ms in Firefox. Most tasks take far less than that per call, so the pages were served
cross-origin isolated (COOP and COEP headers), which brings the step down to 5 µs and 20 µs,
and every sample runs the task several hundred times in a row. The operations per second are
divided back to single calls.

::: tip
Benchmarks vary between machines and browser versions. Take the ratios as a guide, not
exact values, and measure your own hot paths before optimizing.
:::