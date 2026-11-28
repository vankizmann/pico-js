# Run

Helpers around timers and animation frames: delays, intervals, debounce, throttle and frame based buffering. Most methods return a function that cancels what they started.

```js
import { Run } from "@kizmann/pico-js";
```

## Run.interval

Calls a function repeatedly with `setInterval`.

```js
Run.interval(fn, intval = 0)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `fn` | `Function` | — | Callback |
| `intval` | `number` | `0` | Interval in ms |

**Returns** `Function` — clears the interval.

```js
const stop = Run.interval(() => {
    console.log('tick');
}, 1000);

stop();
```

## Run.clear

Clears a timer. A timer ID is passed to both `clearTimeout` and `clearInterval`, a function is called, and an array is cleared entry by entry.

```js
Run.clear(timer)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `timer` | `any` | — | Timer ID, clear function, or an array of them |

**Returns** `Run` — the static class.

```js
const id = setTimeout(() => {
    console.log('never');
}, 100);

Run.clear([id, Run.delay(() => {}, 100)]);
```

## Run.tryin

Calls a function and silently ignores any error it throws.

```js
Run.tryin(cb)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `cb` | `Function` | — | Callback |

**Returns** `Run` — the static class.

```js
Run.tryin(() => {
    JSON.parse('invalid');
});
```

## Run.wait

Checks a condition every `intval` ms and stops once it returns a truthy value. Checking also stops after `intval * limit` ms.

```js
Run.wait(fn, intval = 0, limit = 500)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `fn` | `Function` | — | Condition, called on each check |
| `intval` | `number` | `0` | Check interval in ms |
| `limit` | `number` | `500` | Number of intervals until checking stops |

**Returns** `Function` — clears the check interval.

```js
Run.wait(() => {
    if ( ! window.foo ) {
        return false;
    }

    console.log('foo is ready');

    return true;
}, 10, 100);
```

## Run.frame

Calls a function in the next animation frame with `requestAnimationFrame`.

```js
Run.frame(fn)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `fn` | `Function` | — | Callback |

**Returns** `Function` — cancels the frame.

```js
Run.frame(() => {
    el.classList.add('is-visible');
});
```

## Run.async

Calls a function asynchronously with a `setTimeout` without delay.

```js
Run.async(fn)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `fn` | `Function` | — | Callback |

**Returns** `Function` — clears the timeout.

```js
Run.async(() => {
    console.log('later');
});
```

## Run.delay

Calls a function after a delay with `setTimeout`.

```js
Run.delay(fn, delay = 0)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `fn` | `Function` | — | Callback |
| `delay` | `number` | `0` | Delay in ms |

**Returns** `Function` — clears the timeout.

```js
const cancel = Run.delay(() => {
    console.log('done');
}, 100);

cancel();
```

## Run.debounce

Creates a debounced function. Each call restarts the wait; once `timeout` ms pass without a call, the callback runs in the next animation frame with the arguments of the last call.

```js
Run.debounce(cb, timeout = 100)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `cb` | `Function` | — | Callback |
| `timeout` | `number` | `100` | Wait in ms |

**Returns** `Function` — the debounced function.

```js
const search = Run.debounce((value) => {
    console.log(value);
}, 300);

input.addEventListener('input', (e) => search(e.target.value));
```

## Run.throttle

Creates a throttled function. The first call runs the callback in the next animation frame. Later calls are dropped until `timeout` ms have passed without any call, so a steady stream of calls only runs the callback once.

```js
Run.throttle(cb, timeout = 100)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `cb` | `Function` | — | Callback |
| `timeout` | `number` | `100` | Quiet time in ms before the next call can run |

**Returns** `Function` — the throttled function.

```js
const save = Run.throttle(() => {
    console.log('save');
}, 500);

button.addEventListener('click', save);
```

## Run.framerate

Creates a function that runs the callback in an animation frame at most `fps` times per second. A call that comes too early is dropped; with `finish` it is retried after one frame period, but without its arguments.

```js
Run.framerate(cb, fps = 30, finish = true)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `cb` | `Function` | — | Callback |
| `fps` | `number` | `30` | Maximum calls per second |
| `finish` | `boolean` | `true` | Retry a dropped call so the last update is not lost |

**Returns** `Function` — the rate limited function.

```js
const onScroll = Run.framerate(() => {
    console.log(window.scrollY);
}, 30);

window.addEventListener('scroll', onScroll);
```

## Run.framebuffer

Creates an event handler that buffers its event under a shared buffer instead of calling the callback right away. Each call stores the latest arguments and triggers `Run.runFramebuffer`. Events whose type starts with `drag` get `preventDefault()` called.

```js
Run.framebuffer(cb, key, priority = 1000)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `cb` | `Function` | — | Callback, called with the event and extra arguments |
| `key` | `string` | — | Buffer key |
| `priority` | `number` | `1000` | Order within a flush; higher runs first |

**Returns** `Function` — the event handler. It expects an event object as first argument.

```js
el.addEventListener('wheel', Run.framebuffer((e) => {
    console.log(e.deltaY);
}, 'wheel'));
```

## Run.runFramebuffer

Flushes the buffer filled by `Run.framebuffer`. Flushes run at most every 50 ms; a call inside that window schedules a new attempt 50 ms later. Each pending handler runs once with its latest arguments, sorted by priority from high to low.

```js
Run.runFramebuffer()
```

**Returns** `void`.

```js
Run.runFramebuffer();
```
