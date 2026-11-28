# Cookie

Reads and writes browser cookies through `document.cookie`, with a cached key-value map and optional decoding of values.

```js
import { Cookie } from "@kizmann/pico-js";
```

Values are not URL-encoded. A `;` in a value is stored as `{:}` and turned back into `;` when cookies are parsed.

## Cookie.global

Returns the raw cookie string of the document.

```js
Cookie.global()
```

**Returns** `string` — `document.cookie`, or `''` when there is no document or no cookies.

```js
Cookie.global();
// => 'theme=dark; lang=de'
```

## Cookie.parse

Parses the cookie string into an object. The result is cached; later calls return the cache unless `fresh` is `true`.

```js
Cookie.parse(fresh = false)
```

| Argument | Type      | Default | Description |
| -------- | --------- | ------- | ----------- |
| `fresh`  | `boolean` | `false` | Re-read `document.cookie` instead of using the cache. |

**Returns** `object` — map of cookie names to raw string values.

```js
Cookie.parse();
// => { theme: 'dark', lang: 'de' }

Cookie.parse(true);
```

## Cookie.get

Returns a cookie value from the cache, parsing the cookies on first use.

```js
Cookie.get(key, fallback = null, decode = 'string')
```

| Argument   | Type     | Default    | Description |
| ---------- | -------- | ---------- | ----------- |
| `key`      | `string` | —          | Cookie name. |
| `fallback` | `any`    | `null`     | Returned when the cookie does not exist. |
| `decode`   | `string` | `'string'` | How to decode the value: `'bool'` / `'boolean'`, `'obj'` / `'object'`, or anything else for a string. |

**Returns** `any` — the decoded value, or `fallback`.

`'bool'` converts the value with `Mix.bool`, so `'true'`, `'yes'` and non-zero numbers become `true`. `'obj'` parses a value written by `Cookie.set` from an object. The modes `'num'` / `'number'` and `'int'` / `'integer'` are accepted, but in the current code they also return a boolean, not a number.

Because values are read from the cache, cookies changed outside of `Cookie` are only seen after `Cookie.parse(true)`.

```js
Cookie.get('theme');
// => 'dark'

Cookie.get('missing', 'light');
// => 'light'

Cookie.set('settings', { theme: 'dark', size: 12 });

Cookie.get('settings', {}, 'object');
// => { theme: 'dark', size: 12 }
```

## Cookie.set

Writes a cookie and updates the cache.

```js
Cookie.set(key, value, expire = null, options = {})
```

| Argument  | Type     | Default       | Description |
| --------- | -------- | ------------- | ----------- |
| `key`     | `string` | —             | Cookie name. |
| `value`   | `any`    | —             | Value to store. Objects and arrays are written as an options string like `theme:dark;size:12;`. |
| `expire`  | `any`    | `'+7 days'`   | Expiry. A `Now` instance, or a value passed to `Now.make`, such as `'+1 day'` or a date string. |
| `options` | `object` | `{}`          | Extra cookie attributes. `path` defaults to `'/'`. |

**Returns** `Cookie` — the class, for chaining.

The expiry is written as `expires`. Each entry in `options` is appended as `;name=value`. A number for `expire` is not read as seconds: `Now.make` treats it as the current time, so the cookie expires at once. When `value` is `null` or `undefined`, the cache is not updated but the cookie is still written. See [Now](/api/now) for accepted date values.

```js
Cookie.set('theme', 'dark');

Cookie.set('theme', 'dark', '+30 days');

Cookie.set('settings', { theme: 'dark' }, '+1 year', { samesite: 'Lax' });
```

## Cookie.forget

Removes a cookie by writing it with an expiry date in the past, and deletes it from the cache.

```js
Cookie.forget(key, options = {})
```

| Argument  | Type     | Default | Description |
| --------- | -------- | ------- | ----------- |
| `key`     | `string` | —       | Cookie name. |
| `options` | `object` | `{}`    | Extra cookie attributes. `path` defaults to `'/'`; pass the same `path` and `domain` the cookie was set with. |

**Returns** `Cookie` — the class, for chaining.

`forget` reads the cache without parsing first. Call `Cookie.get`, `Cookie.set` or `Cookie.parse` before it, otherwise it throws a `TypeError`.

```js
Cookie.forget('theme');

Cookie.forget('settings', { domain: 'example.com' });
```
