# Signal

A small global event bus. Bind callbacks to event names, fire events with arguments, and pause or remove listeners.

```js
import { Signal } from "@kizmann/pico-js";
```

::: warning Deprecated name
`Signal` used to be called `Event`. The `Event` export still exists, but every call logs a deprecation warning and forwards to `Signal`. Use `Signal` in new code.
:::

Listeners are stored with their `options`. When `options` is a string or number, it is stored as `{ id: options }`. `unbind`, `pause` and `unpause` find listeners by event name and an options filter: a listener matches when every key in the filter has the same value in the listener's options. An empty filter `{}` matches any listener of that event.

## Signal.bind

Adds a listener for one or more event names.

```js
Signal.bind(event, cb, options = {}, paused = false)
```

| Argument  | Type                 | Default | Description |
| --------- | -------------------- | ------- | ----------- |
| `event`   | `string \| string[]` | —       | Event name, or a list of names to bind the same callback to. |
| `cb`      | `Function`           | —       | Called with the arguments passed to `fire`. |
| `options` | `any`                | `{}`    | Listener options. A string or number becomes `{ id: options }`. |
| `paused`  | `boolean`            | `false` | Start the listener paused. |

**Returns** `Signal` — the class, for chaining.

```js
Signal.bind('user:login', (user) => {
    console.log('Logged in', user);
});

Signal.bind(['user:login', 'user:logout'], (user) => {
    console.log('Auth change', user);
}, 'auth');
```

## Signal.unbind

Removes the first listener of an event that matches the options filter.

```js
Signal.unbind(event, options = {})
```

| Argument  | Type                 | Default | Description |
| --------- | -------------------- | ------- | ----------- |
| `event`   | `string \| string[]` | —       | Event name, or a list of names. |
| `options` | `any`                | `{}`    | Options filter. A string or number becomes `{ id: options }`. |

**Returns** `Signal` — the class, for chaining.

Only one listener is removed per event name and call. With the default `{}` filter that is the first listener bound to the event; to remove a specific listener, bind it with an id and pass the same id here.

```js
Signal.bind('save', onSave, 'editor');

Signal.unbind('save', 'editor');
```

## Signal.fire

Calls every listener of the event that is not paused, in the order they were bound.

```js
Signal.fire(event, ...args)
```

| Argument | Type     | Default | Description |
| -------- | -------- | ------- | ----------- |
| `event`  | `string` | —       | Event name. |
| `args`   | `any[]`  | —       | Arguments passed to each callback. |

**Returns** `Signal` — the class, for chaining.

```js
Signal.bind('cart:add', (id, qty) => {
    console.log(id, qty);
});

Signal.fire('cart:add', 42, 3);
// logs 42 3
```

## Signal.pause

Pauses the first listener of an event that matches the options filter. A paused listener is skipped by `fire` until it is unpaused.

```js
Signal.pause(event, options = {})
```

| Argument  | Type                 | Default | Description |
| --------- | -------------------- | ------- | ----------- |
| `event`   | `string \| string[]` | —       | Event name, or a list of names. |
| `options` | `any`                | `{}`    | Options filter. |

**Returns** `Signal` — the class, for chaining.

Unlike `bind` and `unbind`, `pause` does not turn a string or number into `{ id: options }`. Pass the object form to match a listener by id.

```js
Signal.bind('resize', onResize, 'layout');

Signal.pause('resize', { id: 'layout' });
```

## Signal.unpause

Unpauses the first listener of an event that matches the options filter.

```js
Signal.unpause(event, options = {})
```

| Argument  | Type     | Default | Description |
| --------- | -------- | ------- | ----------- |
| `event`   | `string` | —       | Event name. |
| `options` | `any`    | `{}`    | Options filter. Use the object form, such as `{ id: 'layout' }`. |

**Returns** `Signal` — the class, for chaining.

Pass a single event name. When given an array, the current code calls `pause` for each name instead of unpausing.

```js
Signal.unpause('resize', { id: 'layout' });
```
