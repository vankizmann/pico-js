# Dom

Helpers to find, read, change and measure DOM elements. `Dom` has static helpers, and `Dom.find()` returns a wrapper around a list of elements with chainable instance methods.

```js
import { Dom } from "@kizmann/pico-js";
```

Static methods are called on the class, like `Dom.ready(cb)`, and their headings use the form `Dom.name`. They come first on this page, from [Creating](#creating) to [Inview lookup](#inview-lookup). Instance methods are called on a wrapper, like `Dom.find('.item').addClass('active')`, and their headings use the form `Dom.find(el).name`. They start at [Wrapper](#wrapper).

A wrapper has two public properties: `el` is the first element and `els` is the array of all elements. Most getters read from `el`; most setters apply to every element in `els`.

## Creating

### Dom.find

Wraps an element, a list of elements or the result of a CSS selector. `new Dom(el)` does the same.

```js
Dom.find(el)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `el` | `any` | — | A selector string (run through `document.querySelectorAll`), a `NodeList`, an array of elements, a single element, `window`, `document` or another wrapper. |

**Returns** `Dom` — a new wrapper. Passing another wrapper keeps only its first element.

```js
Dom.find('.item').length();
// => number of matching elements

Dom.find(document.body).get(0);
// => document.body
```

### Dom.make

Creates an element from a tag name, or takes an existing element, and wraps it.

```js
Dom.make(el, options = {})
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `el` | `string\|Element\|Dom` | — | A tag name to create, an element, or a wrapper (its first element is used). |
| `options` | `object` | `{}` | Copied onto the element with `Object.assign`. `class` is also applied with [`class()`](#dom-find-el-class) and `html` with [`html()`](#dom-find-el-html). |

**Returns** `Dom` — a wrapper around the element.

```js
let item = Dom.make('div', {
    id: 'item', class: ['item', 'active'], html: '<span>Hello</span>'
});

item.appendTo('body');
```

### Dom.win

Returns `window`, or an empty object when there is no window (for example during server-side rendering).

```js
Dom.win()
```

**Returns** `any` — `window` or `{}`.

```js
Dom.win().innerWidth;
// => number, or undefined without a window
```

### Dom.doc

Returns `document`, or an empty object when there is no document.

```js
Dom.doc()
```

**Returns** `any` — `document` or `{}`.

### Dom.body

Returns `document.body`, or an empty object when there is no body.

```js
Dom.body()
```

**Returns** `any` — `document.body` or `{}`.

## Document state

### Dom.getDomState

Returns `document.readyState`.

```js
Dom.getDomState()
```

**Returns** `string` — `'loading'`, `'interactive'` or `'complete'`.

### Dom.isDomReady

Checks if `document.readyState` is `'complete'`.

```js
Dom.isDomReady()
```

**Returns** `boolean` — `true` when the state is `'complete'`.

### Dom.isDomComplete

Checks if `document.readyState` is `'interactive'` or `'complete'`.

```js
Dom.isDomComplete()
```

**Returns** `boolean` — `true` when the state is `'interactive'` or `'complete'`.

### Dom.ready

Runs a callback once the DOM is ready. If `document.readyState` is not `'complete'` yet, it listens for `DOMContentLoaded` on `document`. Otherwise it checks the state every 10 ms and runs the callback once.

```js
Dom.ready(cb, delay = 0, limit = 6000)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `cb` | `Function` | — | Callback to run. |
| `delay` | `number` | `0` | Milliseconds to wait before the callback runs. |
| `limit` | `number` | `6000` | Maximum number of 10 ms checks. |

**Returns** `Dom` — the `Dom` class.

```js
Dom.ready(() => {
    Dom.find('.item').addClass('ready');
});
```

### Dom.complete

Runs a callback when the page has loaded. If `document.readyState` is `'loading'`, it listens for a `load` event on `document`. Otherwise it checks the state every 10 ms.

```js
Dom.complete(cb, delay = 0, limit = 6000)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `cb` | `Function` | — | Callback to run. |
| `delay` | `number` | `0` | Milliseconds to wait before the callback runs. |
| `limit` | `number` | `6000` | Maximum number of 10 ms checks. |

**Returns** `Dom` — the `Dom` class.

::: warning
When the state is already `'interactive'` or `'complete'`, the check never stops early, so the callback runs on every 10 ms check until `limit` is reached. When the state is `'loading'`, the listener is bound to `document`, which does not receive the window `load` event. Use [`Dom.ready`](#dom-ready) until this is fixed.
:::

### Dom.setMetaTitle

Sets `document.title`. The first call stores the current title, and every call combines the new value with that stored title.

```js
Dom.setMetaTitle(value, glue = ':value - :title')
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value` | `string` | — | The new page part of the title. |
| `glue` | `string` | `':value - :title'` | Template. `:value` is replaced with `value`, `:title` with the stored title. |

**Returns** `Dom` — the `Dom` class.

```js
// document.title is 'My Site'
Dom.setMetaTitle('Home');
// document.title => 'Home - My Site'
```

## Node helpers

### Dom.filterNodes

Keeps only the nodes of one node type.

```js
Dom.filterNodes(nodes, filter = 1)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `nodes` | `NodeList\|any[]` | — | Nodes to filter. |
| `filter` | `number` | `1` | Node type to keep (`1` is an element, `3` is a text node). |

**Returns** `any[]` — the matching nodes.

```js
Dom.filterNodes(document.body.childNodes, 1);
// => element children of body
```

### Dom.getNodePoint

Returns all elements at the pointer position of an event, using `document.elementsFromPoint`. For touch events the first touch is used.

```js
Dom.getNodePoint(event)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `event` | `Event` | — | A mouse, pointer, drag or touch event with `clientX` and `clientY`. |

**Returns** `any[]` — elements at the point, top-most first, or `null` when the browser has no `elementsFromPoint`.

### Dom.getNodeEvent

Finds the closest element matching a selector, starting from the event target. For `drag*` and `drop` events it starts from the top-most element under the pointer instead.

```js
Dom.getNodeEvent(selector, event = {})
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `selector` | `string` | — | CSS selector passed to `Element.closest`. |
| `event` | `Event` | `{}` | The event. |

**Returns** `Element|null` — the matching element.

```js
document.addEventListener('click', (event) => {
    let row = Dom.getNodeEvent('.row', event);
});
```

### Dom.num

Turns a CSS pixel value into a number. It strips `px` and surrounding spaces and parses the rest with `parseFloat`.

```js
Dom.num(value)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value` | `any` | — | A string such as `'10px'` or a number. |

**Returns** `number` — the number, or `0` when the value is not a string or number.

```js
Dom.num('10px');
// => 10

Dom.num(null);
// => 0
```

## Inview lookup

### Dom.inviewMaxY

Finds elements that are vertically in view, using [`isInviewY`](#dom-find-el-isinviewy) on each element.

```js
Dom.inviewMaxY(options, cb = null)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `options` | `string\|object` | — | A selector, or an object with `el` (required), `boundry` (`null`), `multiple` (`false`), `threshold` (`0`) and `mode` (`'ratio'`). |
| `cb` | `Function` | `null` | Called with each element that is in view. |

**Returns** `any` — the first element in view (or `null`), or an array of all of them when `multiple` is `true`.

Throws an `Error` when `options.el` is missing.

```js
Dom.inviewMaxY({ el: '.section', threshold: 0.5 });
// => first .section that is more than half visible
```

### Dom.inviewMaxX

The horizontal version of [`Dom.inviewMaxY`](#dom-inviewmaxy), using [`isInviewX`](#dom-find-el-isinviewx).

```js
Dom.inviewMaxX(options, cb = null)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `options` | `string\|object` | — | Same options as `Dom.inviewMaxY`. |
| `cb` | `Function` | `null` | Called with each element that is in view. |

**Returns** `any` — the first element in view, or an array when `multiple` is `true`.

Throws an `Error` when `options.el` is missing.

```js
Dom.inviewMaxX({ el: '.slide', threshold: 0.5 });
// => first .slide that is more than half visible horizontally
```

## Wrapper

### Dom.find(el).remove

Removes every element of the wrapper from the DOM.

```js
Dom.find(el).remove()
```

**Returns** `void`

```js
Dom.find('.toast').remove();
```

### Dom.find(el).get

Returns one element by index, or all elements.

```js
Dom.find(el).get(index = -1)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `index` | `number` | `-1` | Element index. `-1` returns all elements. |

**Returns** `any` — the element (`null` if missing), or the array of all elements for `-1`.

```js
Dom.find('body').get(0);
// => document.body
```

### Dom.find(el).first

Returns the element at an offset from the start.

```js
Dom.find(el).first(offset = 0)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `offset` | `number` | `0` | Offset from the start. |

**Returns** `any` — the element, or `null`.

### Dom.find(el).last

Returns the element at an offset from the end.

```js
Dom.find(el).last(offset = 1)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `offset` | `number` | `1` | Offset from the end; `1` is the last element. |

**Returns** `any` — the element, or `null`.

### Dom.find(el).each

Calls a callback for every element.

```js
Dom.find(el).each(cb)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `cb` | `Function` | — | Called with `(el, index)`. |

**Returns** `any[]` — the callback results, not the wrapper.

```js
Dom.find('.item').each((el, index) => {
    el.dataset.index = index;
});
```

### Dom.find(el).length

Returns the number of elements.

```js
Dom.find(el).length()
```

**Returns** `number` — the element count.

### Dom.find(el).empty

Checks if the wrapper holds no element.

```js
Dom.find(el).empty()
```

**Returns** `boolean` — `true` when there is no element.

```js
Dom.find('.does-not-exist').empty();
// => true
```

## Finder

### Dom.find(el).find

Searches inside the first element with `querySelectorAll`. When the first element is `window`, it searches `document.body`.

```js
Dom.find(el).find(selector)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `selector` | `any` | — | A CSS selector. Any other value is wrapped as is. |

**Returns** `Dom` — a wrapper with the matches; empty when this wrapper is empty.

```js
Dom.find('.list').find('.item').addClass('ready');
```

### Dom.find(el).filter

Keeps the elements that match a selector or callback.

```js
Dom.find(el).filter(selector)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `selector` | `any` | — | A selector or element tested with [`is()`](#dom-find-el-is), or a function called with `(el, index)`. |

**Returns** `any[]` — the matching elements (not a wrapper).

```js
Dom.find('.item').filter('.active');
// => array of .item.active elements
```

### Dom.find(el).except

Keeps the elements that do not match a selector. A function is used as is, like in `filter`.

```js
Dom.find(el).except(selector)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `selector` | `any` | — | A selector or element, or a function called with `(el, index)`. |

**Returns** `any[]` — the remaining elements.

### Dom.find(el).sanatize

Removes all nodes of other node types from `els`. `el` is not changed.

```js
Dom.find(el).sanatize(filter = 1)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `filter` | `number` | `1` | Node type to keep. |

**Returns** `Dom` — the same wrapper.

### Dom.find(el).parent

Wraps the parent node of the first element.

```js
Dom.find(el).parent()
```

**Returns** `Dom` — the parent wrapper; empty when this wrapper is empty.

### Dom.find(el).child

Wraps the first child element that matches a selector.

```js
Dom.find(el).child(selector = null, filter = 1)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `selector` | `any` | `null` | Selector or element to match; `null` takes the first child. |
| `filter` | `number` | `1` | Node type of the children. |

**Returns** `Dom` — the child wrapper, or an empty wrapper.

### Dom.find(el).childs

Returns the children of the first element, optionally matched against a selector.

```js
Dom.find(el).childs(selector = null, filter = 1)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `selector` | `any` | `null` | Selector or element to match; `null` returns all children. |
| `filter` | `number` | `1` | Node type of the children. |

**Returns** `any[]` — the child nodes.

```js
Dom.find('ul').childs('.active');
// => array of li.active elements
```

### Dom.find(el).closest

Finds the first element, or its nearest ancestor, that matches a selector.

```js
Dom.find(el).closest(selector)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `selector` | `any` | — | A CSS selector or an element. |

**Returns** `Element|null` — the matching element.

### Dom.find(el).upnode

Same as [`closest()`](#dom-find-el-closest), but wraps the result.

```js
Dom.find(el).upnode(selector)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `selector` | `any` | — | A CSS selector or an element. |

**Returns** `Dom` — a wrapper around the match; empty when nothing matches.

```js
Dom.find(button).upnode('.card').addClass('selected');
```

### Dom.find(el).prev

Wraps the nearest previous sibling of a node type.

```js
Dom.find(el).prev(type = 1)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `type` | `number` | `1` | Node type to look for. |

**Returns** `Dom` — the sibling wrapper, or an empty wrapper.

### Dom.find(el).next

Wraps the nearest next sibling of a node type.

```js
Dom.find(el).next(type = 1)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `type` | `number` | `1` | Node type to look for. |

**Returns** `Dom` — the sibling wrapper, or an empty wrapper.

### Dom.find(el).loopParent

Calls a callback for the first element and each of its parent nodes, until the boundary is reached.

```js
Dom.find(el).loopParent(cb, boundry = null)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `cb` | `Function` | — | Called with each node. |
| `boundry` | `any` | `null` | Node to stop at (not included). `null` means `window`. |

**Returns** `Dom` — the same wrapper.

### Dom.find(el).getNodeType

Returns the node type of the first element.

```js
Dom.find(el).getNodeType(fallback = -1)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `fallback` | `number` | `-1` | Returned when the wrapper is empty. |

**Returns** `number` — the node type.

```js
Dom.find('body').getNodeType();
// => 1
```

### Dom.find(el).getNodeParent

Wraps `parentNode` of the first element.

```js
Dom.find(el).getNodeParent(fallback = null)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `fallback` | `any` | `null` | Returned when the wrapper is empty. |

**Returns** `Dom` — the parent wrapper, or `fallback`.

### Dom.find(el).getNodePrev

Wraps `previousSibling` of the first element. This can be a text node.

```js
Dom.find(el).getNodePrev(fallback = null)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `fallback` | `any` | `null` | Returned when the wrapper is empty. |

**Returns** `Dom` — the sibling wrapper, or `fallback`.

### Dom.find(el).getNodeNext

Wraps `nextSibling` of the first element. This can be a text node.

```js
Dom.find(el).getNodeNext(fallback = null)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `fallback` | `any` | `null` | Returned when the wrapper is empty. |

**Returns** `Dom` — the sibling wrapper, or `fallback`.

### Dom.find(el).getNodeChilds

Returns the child nodes of the first element.

```js
Dom.find(el).getNodeChilds(type = -1, fallback = [])
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `type` | `number` | `-1` | Node type to keep; `-1` keeps all nodes. |
| `fallback` | `any` | `[]` | Returned when the wrapper is empty. |

**Returns** `any[]` — the child nodes.

## Checks

### Dom.find(el).is

Checks if the first element matches a selector, or is the given element. Selectors are tested with `querySelectorAll` on the parent node.

```js
Dom.find(el).is(selector, empty = false)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `selector` | `any` | — | A CSS selector or an element. |
| `empty` | `boolean` | `false` | Returned when the wrapper is empty. |

**Returns** `boolean` — `true` when it matches.

```js
Dom.find('.item.active').is('.active');
// => true
```

### Dom.find(el).matches

Returns `true` when the selector is the first element itself. For a selector string it searches the descendants of the element for the element.

```js
Dom.find(el).matches(selector)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `selector` | `any` | — | A CSS selector or an element. |

**Returns** `boolean`

### Dom.find(el).above

Checks if the parent node matches a selector.

```js
Dom.find(el).above(selector)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `selector` | `any` | — | A CSS selector or an element. |

**Returns** `boolean` — `true` when the direct parent matches.

### Dom.find(el).inside

Checks if the first element, or one of its ancestors, matches a selector.

```js
Dom.find(el).inside(selector)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `selector` | `any` | — | A CSS selector or an element. |

**Returns** `boolean` — `true` when [`closest()`](#dom-find-el-closest) finds a match.

```js
Dom.find(button).inside('.modal');
// => true when the button is in a .modal
```

### Dom.find(el).contains

Calls the native `Node.contains` on the first element.

```js
Dom.find(el).contains(node)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `node` | `Node` | — | The node to look for. A selector string is not supported. |

**Returns** `boolean` — `true` when the node is the element or inside it.

### Dom.find(el).visible

Meant to check if the first element is visible.

```js
Dom.find(el).visible()
```

**Returns** `boolean` — `false` when the wrapper is empty.

## Loading

### Dom.find(el).isNodeComplete

Checks if the first element has loaded, for example an image. It is `true` when `naturalWidth` or `naturalHeight` is set, or when `complete` is `true`.

```js
Dom.find(el).isNodeComplete()
```

**Returns** `boolean` — `false` for an empty wrapper.

### Dom.find(el).loaded

Checks [`isNodeComplete()`](#dom-find-el-isnodecomplete) every 10 ms and runs the callback once it is `true`.

```js
Dom.find(el).loaded(cb, limit = 6000)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `cb` | `Function` | — | Callback to run. |
| `limit` | `number` | `6000` | Maximum number of 10 ms checks. |

**Returns** `Dom` — the same wrapper.

```js
Dom.find('img.hero').loaded(() => {
    Dom.find('.hero').addClass('loaded');
});
```

## Form

### Dom.find(el).value

Gets the `value` of the first element, or sets it on all elements.

```js
Dom.find(el).value(value = undefined)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value` | `any` | `undefined` | New value; leave out to read. |

**Returns** `any` — the value when reading, the wrapper when writing.

```js
Dom.find('input[name="email"]').value('test@example.com');
```

## Events

Listeners added with these methods are kept in a list on `Dom`, so they can be removed with [`off()`](#dom-find-el-off) without keeping a reference to the callback.

### Dom.find(el).on

Adds an event listener to every element. The callback is called with `(event, target)` and `this` set to `event.target`.

```js
Dom.find(el).on(event, cb, options = {}, pause = false, selector = null)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `event` | `string\|string[]` | — | Event name, or an array of names. |
| `cb` | `Function` | — | Listener. |
| `options` | `object\|string\|number` | `{}` | Listener options passed to `addEventListener`. A string or number is turned into `{ id: value }`. |
| `pause` | `boolean` | `false` | Stored with the listener; not used otherwise. |
| `selector` | `string` | `null` | Stored with the listener so `off()` can match it. |

**Returns** `Dom` — the same wrapper.

```js
Dom.find('.button').on('click', (event, target) => {
    Dom.find(target).toggleClass('active');
}, 'my-button');
```

### Dom.find(el).off

Removes listeners that were added through this module and that match the event, selector and options.

```js
Dom.find(el).off(event, selector = null, options = {})
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `event` | `string\|string[]` | — | Event name, or an array of names. |
| `selector` | `string\|object` | `null` | Selector used with `live()`. A plain object here is used as `options`. |
| `options` | `object\|string\|number` | `{}` | Only listeners whose options contain these values are removed. A string or number means `{ id: value }`. |

**Returns** `Dom` — the same wrapper.

```js
Dom.find('.button').off('click', 'my-button');
```

### Dom.find(el).once

Adds a listener that removes itself after the first call. It sets `options.id` to a random hash.

```js
Dom.find(el).once(event, cb, options = {})
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `event` | `string\|string[]` | — | Event name, or an array of names. |
| `cb` | `Function` | — | Listener, called with `(event)`. |
| `options` | `object` | `{}` | Listener options. Its `id` is overwritten. |

**Returns** `Dom` — the same wrapper.

After the first call, the listener is removed from all elements of the wrapper.

### Dom.find(el).live

Adds a delegated listener. On each event it looks for the closest element matching `selector` from the event target (see [`Dom.getNodeEvent`](#dom-getnodeevent)) and calls the callback only when one is found.

```js
Dom.find(el).live(event, selector, cb, options = {}, pause = false)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `event` | `string\|string[]` | — | Event name, or an array of names. |
| `selector` | `string` | — | Selector for the target element. |
| `cb` | `Function` | — | Called with `(event, target)`. |
| `options` | `object\|string\|number` | `{}` | Listener options, as in `on()`. |
| `pause` | `boolean` | `false` | Stored with the listener; not used otherwise. |

**Returns** `Dom` — the same wrapper.

```js
Dom.find(document).live('click', '.row', (event, row) => {
    Dom.find(row).addClass('selected');
});

Dom.find(document).off('click', '.row');
```

### Dom.find(el).fire

Dispatches a `CustomEvent` on every element. The event does not bubble.

```js
Dom.find(el).fire(event, detail = {})
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `event` | `string` | — | Event name. |
| `detail` | `any` | `{}` | Value for `event.detail`. |

**Returns** `Dom` — the same wrapper.

```js
Dom.find('.slider').fire('slider:change', { index: 2 });
```

### Dom.find(el).pointerdown

Dispatches a bubbling `pointerdown` event on every element, at the center of the first element's [`rect()`](#dom-find-el-rect), with `buttons: 1`.

```js
Dom.find(el).pointerdown(button = 1)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `button` | `number` | `1` | Currently not used; `buttons` is always `1`. |

**Returns** `Dom` — the same wrapper.

### Dom.find(el).optoff

Removes the stored listeners whose options contain the given values (on the next tick), then calls `removeAllListeners()` on every element.

```js
Dom.find(el).optoff(options = {})
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `options` | `object` | `{}` | Options to match. |

**Returns** `Dom` — the same wrapper.

### Dom.find(el).bind

Low-level helper used by `on()`. Adds `cb` as a listener on `el` and stores it in the listener list. It does not use the wrapper's elements.

```js
Dom.find(el).bind(el, event, cb, selector = null, pause = false, options = {})
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `el` | `EventTarget` | — | Element to listen on. |
| `event` | `string` | — | Event name. |
| `cb` | `Function` | — | Listener, called with the raw event. |
| `selector` | `string` | `null` | Stored for matching in `unbind()`. |
| `pause` | `boolean` | `false` | Stored; not used otherwise. |
| `options` | `object\|string\|number` | `{}` | Listener options. A string or number means `{ id: value }`. |

**Returns** `Dom` — the same wrapper.

### Dom.find(el).unbind

Low-level helper used by `off()`. Removes the stored listeners on `el` that match the event, selector and options.

```js
Dom.find(el).unbind(el, event, selector = null, options = {})
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `el` | `EventTarget` | — | Element the listeners are on. |
| `event` | `string` | — | Event name. |
| `selector` | `string` | `null` | Selector to match. |
| `options` | `object\|string\|number` | `{}` | Options to match. A string or number means `{ id: value }`. |

**Returns** `Dom` — the same wrapper.

## Builder

### Dom.find(el).prepend

Calls the native `prepend` on every element.

```js
Dom.find(el).prepend(value)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value` | `Node\|string` | — | A node, or a string inserted as text. |

**Returns** `Dom` — the same wrapper.

### Dom.find(el).prependTo

Inserts the first element at the start of every target.

```js
Dom.find(el).prependTo(value)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value` | `any` | — | Target, anything `Dom.find()` accepts. |

**Returns** `Dom` — the same wrapper.

### Dom.find(el).append

Calls the native `append` on every element.

```js
Dom.find(el).append(value)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value` | `Node\|string` | — | A node, or a string inserted as text. |

**Returns** `Dom` — the same wrapper.

```js
Dom.find('.list').append(Dom.make('li', { html: 'New' }).get(0));
```

### Dom.find(el).appendTo

Inserts the first element at the end of every target.

```js
Dom.find(el).appendTo(value)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value` | `any` | — | Target, anything `Dom.find()` accepts. |

**Returns** `Dom` — the same wrapper.

```js
Dom.make('div', { class: 'toast' }).appendTo('body');
```

### Dom.find(el).replace

Replaces the first element with another node. Nothing happens when the element has no parent.

```js
Dom.find(el).replace(value)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value` | `Node` | — | Replacement node. |

**Returns** `Dom` — the same wrapper.

## Attributes

### Dom.find(el).attr

Gets, sets or removes an attribute on the first element.

```js
Dom.find(el).attr(key, value = undefined, fallback = null)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `key` | `string` | — | Attribute name. |
| `value` | `any` | `undefined` | Leave out to read. `null` removes the attribute. An array is joined with spaces; an object is written as `key: value;` pairs. |
| `fallback` | `any` | `null` | Returned when reading an empty or missing attribute. |

**Returns** `any` — the value (or `fallback`) when reading, the old value when removing, the wrapper when writing.

```js
Dom.find('a').attr('href', '/home');
Dom.find('a').attr('href');
// => '/home'
```

### Dom.find(el).data

Same as `attr()`, with `data-` added to the key.

```js
Dom.find(el).data(key, value = undefined, fallback = null)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `key` | `string` | — | Key without the `data-` prefix. |
| `value` | `any` | `undefined` | Leave out to read; `null` removes. |
| `fallback` | `any` | `null` | Returned when reading an empty or missing attribute. |

**Returns** `any` — see [`attr()`](#dom-find-el-attr).

```js
Dom.find('.item').data('id', 12);
Dom.find('.item').data('id');
// => '12'
```

### Dom.find(el).computed

Reads the computed style of the first element.

```js
Dom.find(el).computed(key = null, fallback = null)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `key` | `string` | `null` | Property name in camel case, such as `'marginTop'`. `null` returns the whole style object. |
| `fallback` | `any` | `null` | Returned for an empty wrapper, a non-element node or a missing key. |

**Returns** `any` — the value, or the `CSSStyleDeclaration`.

```js
Dom.find('.box').computed('display');
// => 'block'
```

### Dom.find(el).style

Reads or writes the inline `style` attribute of the first element as an object.

```js
Dom.find(el).style(value = undefined, combine = true)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value` | `object\|null` | `undefined` | Leave out to read. `null` removes the `style` attribute. An object sets the styles. |
| `combine` | `boolean` | `true` | Merge with the current inline styles instead of replacing them. |

Numbers for `top`, `left`, `width` and `height` get `px` added. A `translate` array such as `['10px', '20px']` becomes `transform: translate3d(10px, 20px, 0)`.

**Returns** `any` — the style object when reading, the old attribute value when removing, the wrapper when writing.

```js
Dom.find('.box').style({ width: 200, translate: ['10px', '0px'] });

Dom.find('.box').style();
// => object with width and transform
```

### Dom.find(el).class

Reads or writes the `class` attribute of the first element.

```js
Dom.find(el).class(value = undefined, combine = false)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value` | `string\|string[]\|null` | `undefined` | Leave out to read. `null` clears the classes. A string or array replaces them. |
| `combine` | `boolean` | `false` | Add the array to the current classes instead of replacing them. |

**Returns** `any` — an array of classes when reading, the wrapper when writing.

```js
Dom.find('.box').class(['box', 'active']);
Dom.find('.box').class();
// => ['box', 'active']
```

### Dom.find(el).html

Gets `innerHTML` of the first element, or sets it on all elements.

```js
Dom.find(el).html(html = undefined)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `html` | `string` | `undefined` | New HTML; leave out to read. |

**Returns** `any` — the HTML when reading, the wrapper when writing.

### Dom.find(el).actual

Applies a style for the duration of a callback, then restores the original `style` attribute. Useful to measure an element that is hidden.

```js
Dom.find(el).actual(cb, style = null)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `cb` | `Function` | — | Called with `(el, el)`. |
| `style` | `object` | `null` | Temporary styles, merged with the current ones. `null` removes the `style` attribute during the call. |

**Returns** `any` — what the callback returns.

```js
Dom.find('.dropdown').actual((el) => el.offsetHeight, { display: 'block' });
```

### Dom.find(el).hasClass

Checks if the first element has at least one of the given classes.

```js
Dom.find(el).hasClass(cls)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `cls` | `string\|string[]` | — | A class name or an array of class names. |

**Returns** `boolean` — `true` when any of them is set.

### Dom.find(el).addClass

Adds one or more classes to every element.

```js
Dom.find(el).addClass(cls)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `cls` | `string\|string[]` | — | Class names; a string can hold several, split by spaces. |

**Returns** `any` — the wrapper for one element; for several elements, an array of the per-element wrappers.

```js
Dom.find('.item').addClass('active visible');
```

### Dom.find(el).remClass

Removes one or more classes from every element.

```js
Dom.find(el).remClass(cls)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `cls` | `string\|string[]` | — | Class names; a string can hold several, split by spaces. |

**Returns** `any` — the wrapper for one element; for several elements, an array of the per-element wrappers.

### Dom.find(el).toggleClass

Removes the classes when the element has any of them, otherwise adds them. Each element is handled on its own.

```js
Dom.find(el).toggleClass(cls)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `cls` | `string\|string[]` | — | Class names. |

**Returns** `any` — the wrapper for one element; for several elements, an array of the per-element wrappers.

### Dom.find(el).stateClass

Adds the classes when `state` is true and removes them when it is false.

```js
Dom.find(el).stateClass(cls, state = true)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `cls` | `string\|string[]` | — | Class names. |
| `state` | `boolean` | `true` | Add or remove. |

**Returns** `any` — the wrapper for one element; for several elements, an array of the per-element wrappers.

```js
Dom.find('.menu').stateClass('open', isOpen);
```

## Rectangle

### Dom.find(el).rect

Returns `getBoundingClientRect()` of the first element as a plain object.

```js
Dom.find(el).rect(fallback = { left: 0, top: 0, width: 0, height: 0 })
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `fallback` | `object` | `{ left: 0, top: 0, width: 0, height: 0 }` | Returned when the element has no `getBoundingClientRect`, such as `window`. |

**Returns** `object` — `x`, `y`, `width`, `height`, `top`, `right`, `bottom` and `left`.

### Dom.find(el).margin

Returns the computed margins of the first element as numbers.

```js
Dom.find(el).margin(key = null, fallback = 0)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `key` | `string` | `null` | `'top'`, `'right'`, `'bottom'` or `'left'`. `null` returns all four. |
| `fallback` | `number` | `0` | Returned for an unknown key. |

**Returns** `any` — a number, or an object with all four sides.

```js
Dom.find('.box').margin('top');
// => 16
```

### Dom.find(el).padding

Returns the computed paddings of the first element as numbers.

```js
Dom.find(el).padding(key = null, fallback = 0)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `key` | `string` | `null` | `'top'`, `'right'`, `'bottom'` or `'left'`. `null` returns all four. |
| `fallback` | `number` | `0` | Returned for an unknown key. |

**Returns** `any` — a number, or an object with all four sides.

### Dom.find(el).height

Returns `offsetHeight` of the first element, or `innerHeight` for `window`.

```js
Dom.find(el).height()
```

**Returns** `number` — the height in pixels; `0` for an empty wrapper.

### Dom.find(el).clientHeight

Returns the computed CSS `height` of the first element as a number.

```js
Dom.find(el).clientHeight()
```

**Returns** `number` — the height; `0` for an empty wrapper.

### Dom.find(el).scrollHeight

Returns `scrollHeight` of the first element.

```js
Dom.find(el).scrollHeight()
```

**Returns** `number` — the scroll height; `0` for an empty wrapper.

### Dom.find(el).innerHeight

Returns `offsetHeight` minus top and bottom padding, or `innerHeight` for `window`.

```js
Dom.find(el).innerHeight()
```

**Returns** `number` — the height; `0` for an empty wrapper.

### Dom.find(el).realHeight

Returns [`height()`](#dom-find-el-height) measured while a temporary style is applied, using [`actual()`](#dom-find-el-actual).

```js
Dom.find(el).realHeight(style = {})
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `style` | `object` | `{}` | Temporary styles. |

**Returns** `number` — the height.

```js
Dom.find('.dropdown').realHeight({ display: 'block' });
```

### Dom.find(el).evaluateHeight

Hides the element with `display: none`, reads [`innerHeight()`](#dom-find-el-innerheight) of a target, and by default sets that as the element's own height.

```js
Dom.find(el).evaluateHeight(target = null, apply = true)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `target` | `any` | `null` | Element to measure, anything `Dom.find()` accepts. |
| `apply` | `boolean` | `true` | Set the measured value as inline `height`. |

**Returns** `number` — the measured height.

### Dom.find(el).width

Returns `offsetWidth` of the first element, or `innerWidth` for `window`.

```js
Dom.find(el).width()
```

**Returns** `number` — the width in pixels; `0` for an empty wrapper.

### Dom.find(el).clientWidth

Returns the computed CSS `width` of the first element as a number.

```js
Dom.find(el).clientWidth()
```

**Returns** `number` — the width; `0` for an empty wrapper.

### Dom.find(el).scrollWidth

Returns `scrollWidth` of the first element.

```js
Dom.find(el).scrollWidth()
```

**Returns** `number` — the scroll width; `0` for an empty wrapper.

### Dom.find(el).innerWidth

Returns `offsetWidth` minus left and right padding, or `innerWidth` for `window`.

```js
Dom.find(el).innerWidth()
```

**Returns** `number` — the width; `0` for an empty wrapper.

### Dom.find(el).realWidth

Returns [`width()`](#dom-find-el-width) measured while a temporary style is applied.

```js
Dom.find(el).realWidth(style = {})
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `style` | `object` | `{}` | Temporary styles. |

**Returns** `number` — the width.

### Dom.find(el).evaluateWidth

Hides the element with `display: none`, reads [`innerWidth()`](#dom-find-el-innerwidth) of a target, and by default sets that as the element's own width.

```js
Dom.find(el).evaluateWidth(target = null, apply = true)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `target` | `any` | `null` | Element to measure, anything `Dom.find()` accepts. |
| `apply` | `boolean` | `true` | Set the measured value as inline `width`. |

**Returns** `number` — the measured width.

### Dom.find(el).offset

Returns the position of the first element relative to a boundary, from [`getOffset()`](#dom-find-el-getoffset).

```js
Dom.find(el).offset(key = null, boundry = null)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `key` | `string` | `null` | `'top'`, `'bottom'`, `'left'` or `'right'`. `null` returns all four. |
| `boundry` | `any` | `null` | Boundary element; `null` means `document.body`. |

**Returns** `any` — a number, or an object with all four values.

```js
Dom.find('.item').offset('top');
// => distance from the top of the body in pixels
```

### Dom.find(el).offsetTop

Shortcut for `offset('top', boundry)`.

```js
Dom.find(el).offsetTop(boundry = null)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `boundry` | `any` | `null` | Boundary element; `null` means `document.body`. |

**Returns** `number`

### Dom.find(el).offsetBottom

Shortcut for `offset('bottom', boundry)`.

```js
Dom.find(el).offsetBottom(boundry = null)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `boundry` | `any` | `null` | Boundary element; `null` means `document.body`. |

**Returns** `number`

### Dom.find(el).offsetLeft

Shortcut for `offset('left', boundry)`.

```js
Dom.find(el).offsetLeft(boundry = null)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `boundry` | `any` | `null` | Boundary element; `null` means `document.body`. |

**Returns** `number`

### Dom.find(el).offsetRight

Shortcut for `offset('right', boundry)`.

```js
Dom.find(el).offsetRight(boundry = null)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `boundry` | `any` | `null` | Boundary element; `null` means `document.body`. |

**Returns** `number`

### Dom.find(el).getOffset

Adds up `offsetTop` and `offsetLeft` along the `offsetParent` chain of the first element and of the boundary, and returns the difference. `right` and `bottom` are measured from the scroll size of `document.body`.

```js
Dom.find(el).getOffset(boundry = null)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `boundry` | `any` | `null` | Boundary element; `null` means `document.body`. |

**Returns** `object` — `top`, `bottom`, `left` and `right`; all `0` for an empty wrapper.

### Dom.find(el).calcOffset

Adds `right` and `bottom` to an offset object, measured from the scroll size of `document.body`. Used by `getOffset()`.

```js
Dom.find(el).calcOffset(offset, width, height)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `offset` | `object` | — | Object with `top` and `left`. |
| `width` | `number` | — | Element width. |
| `height` | `number` | — | Element height. |

**Returns** `object` — the offset with `right` and `bottom` added.

### Dom.find(el).loopOffset

Calls a callback for the first element and each `offsetParent`, until the boundary is reached.

```js
Dom.find(el).loopOffset(cb, boundry = null)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `cb` | `Function` | — | Called with each element. |
| `boundry` | `any` | `null` | Element to stop at (not included); `null` means `document.body`. |

**Returns** `Dom` — the same wrapper.

### Dom.find(el).scroll

Returns the scroll position of the first element and its parents, from [`getScroll()`](#dom-find-el-getscroll).

```js
Dom.find(el).scroll(key = null, boundry = null)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `key` | `string` | `null` | `'top'` or `'left'`. `null` returns both. |
| `boundry` | `any` | `null` | Boundary element; `null` means `window`. |

**Returns** `any` — a number, or an object with `top` and `left`.

### Dom.find(el).scrollTop

Reads the scroll top like `scroll('top', boundry)`, or sets `scrollTop` on every element.

```js
Dom.find(el).scrollTop(value = null, boundry = null)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value` | `number` | `null` | New scroll position; `null` reads. |
| `boundry` | `any` | `null` | Boundary used when reading. |

**Returns** `any` — the position when reading, the wrapper when writing.

```js
Dom.find('.list').scrollTop(0);
```

### Dom.find(el).scrollLeft

Reads the scroll left like `scroll('left', boundry)`, or sets `scrollLeft` on every element.

```js
Dom.find(el).scrollLeft(value = null, boundry = null)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value` | `number` | `null` | New scroll position; `null` reads. |
| `boundry` | `any` | `null` | Boundary used when reading. |

**Returns** `number` — the scroll left position, also after writing (unlike `scrollTop`).

### Dom.find(el).getScroll

Adds up `scrollTop` and `scrollLeft` (or `pageYOffset` and `pageXOffset`) of the first element and all its parent nodes, and subtracts the same sum for the boundary.

```js
Dom.find(el).getScroll(boundry = null)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `boundry` | `any` | `null` | Boundary element; `null` means `window`. |

**Returns** `object` — `top` and `left`; both `0` for an empty wrapper.

## Inview

These methods compare the element's [`offset()`](#dom-find-el-offset) and [`scroll()`](#dom-find-el-scroll) with the window size.

### Dom.find(el).viewoffY

Returns how far the element's top edge is below the top of the viewport and how far its bottom edge is above the bottom of the viewport, both at least `0`. The scroll position of the parent is taken into account.

```js
Dom.find(el).viewoffY()
```

**Returns** `object` — `top` and `bottom`; both `0` for an empty wrapper.

### Dom.find(el).inviewY

Returns how many pixels of the element are vertically in view. When a boundary is given, its `viewoffY()` values shrink the viewport.

```js
Dom.find(el).inviewY(boundry = null)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `boundry` | `any` | `null` | Boundary element. |

**Returns** `number` — visible pixels, between `0` and the viewport height.

### Dom.find(el).inratioY

Returns `inviewY()` divided by the element height.

```js
Dom.find(el).inratioY(boundry = null)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `boundry` | `any` | `null` | Boundary element. |

**Returns** `number` — the visible part, from `0` to `1`.

### Dom.find(el).isInviewY

Checks if the visible part is greater than a threshold.

```js
Dom.find(el).isInviewY(threshold = 0.1, mode = 'ratio', boundry = null)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `threshold` | `number` | `0.1` | Ratio or pixel threshold. |
| `mode` | `string` | `'ratio'` | `'ratio'` compares with `inratioY()`, `'pixel'` with `inviewY()`. |
| `boundry` | `any` | `null` | Boundary element. |

**Returns** `boolean` — `true` when the value is greater than `threshold`.

```js
if ( Dom.find('.section').isInviewY(0.5) ) {
    Dom.find('.section').addClass('visible');
}
```

### Dom.find(el).viewoffX

The horizontal version of `viewoffY()`, using `left` and `right`.

```js
Dom.find(el).viewoffX()
```

**Returns** `object` — `left` and `right`. For an empty wrapper it returns `{ left: 0, right: 0 }`.

### Dom.find(el).inviewX

Returns how many pixels of the element are horizontally in view, limited to the visible width.

```js
Dom.find(el).inviewX(boundry = null)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `boundry` | `any` | `null` | Boundary element. |

**Returns** `number` — the visible pixels.

### Dom.find(el).inratioX

Returns `inviewX()` divided by the element width.

```js
Dom.find(el).inratioX(boundry = null)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `boundry` | `any` | `null` | Boundary element. |

**Returns** `number`

### Dom.find(el).isInviewX

The horizontal version of `isInviewY()`.

```js
Dom.find(el).isInviewX(threshold = 0.1, mode = 'ratio', boundry = null)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `threshold` | `number` | `0.1` | Ratio or pixel threshold. |
| `mode` | `string` | `'ratio'` | `'ratio'` or `'pixel'`. |
| `boundry` | `any` | `null` | Boundary element. |

**Returns** `boolean`

## Popover

These methods calculate where to place the wrapper's element (the popover) next to a target. They do not move anything; apply the result yourself.

The result is an object with `x` and `y` (page coordinates, rounded, including the page scroll), `self` (popover `width` and `height`), `rect` (target `width` and `height`) and `position` (the position used, or `'auto'`). The position is kept inside the window.

### Dom.find(el).popover

Calls `popoverY()` for positions starting with `top-` or `bottom-`, and `popoverX()` for `left-` or `right-`.

```js
Dom.find(el).popover(target, position = 'bottom-center', options = {})
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `target` | `any` | — | Target, anything `Dom.find()` accepts. |
| `position` | `string` | `'bottom-center'` | Side and alignment, such as `'bottom-start'` or `'left-center'`. |
| `options` | `object` | `{}` | Passed on; see `popoverY()`. |

**Returns** `object|undefined` — the position result, or `undefined` when the position matches no side.

```js
let pos = Dom.find('.tooltip').popover('.button', 'bottom-center');

Dom.find('.tooltip').style({ left: pos.x, top: pos.y });
```

### Dom.find(el).popoverY

Places the popover above (`top-`) or below (`bottom-`) the target, aligned with its `-start`, `-center` or `-end`. If it does not fit in the window, it tries the opposite side; if that does not fit either, it keeps the first result and returns `position: 'auto'`.

```js
Dom.find(el).popoverY(target, position = 'bottom-center', options = {})
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `target` | `any` | — | Target, anything `Dom.find()` accepts. |
| `position` | `string` | `'bottom-center'` | `top-` or `bottom-`, followed by `start`, `center` or `end`. |
| `options` | `object` | `{}` | `x` or `y` replace the target's left or top with a fixed point (for example the mouse position). |

**Returns** `object` — the position result.

```js
Dom.find('.menu').popoverY(document.body, 'bottom-start', {
    x: event.clientX, y: event.clientY
});
```

### Dom.find(el).popoverX

Places the popover left (`left-`) or right (`right-`) of the target, aligned with its `-start`, `-center` or `-end`. If it does not fit in the window horizontally, it tries the opposite side; if that does not fit either, it keeps the first result and returns `position: 'auto'`.

```js
Dom.find(el).popoverX(target, position = 'left-center', options = {})
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `target` | `any` | — | Target, anything `Dom.find()` accepts. |
| `position` | `string` | `'left-center'` | `left-` or `right-`, followed by `start`, `center` or `end`. |
| `options` | `object` | `{}` | Not used for the calculation; passed on when the side is flipped. |

**Returns** `object` — the position result.

## Deprecated aliases

These still work but log a warning. Use the new name.

| Old | New |
| --- | --- |
| `Dom.title(value)` | [`Dom.setMetaTitle(value)`](#dom-setmetatitle) |
| `isParent()` | [`above()`](#dom-find-el-above) |
| `previous()` | [`prev()`](#dom-find-el-prev) |
| `where()` | [`filter()`](#dom-find-el-filter) |
| `not()` | [`except()`](#dom-find-el-except) |
| `one()` | [`once()`](#dom-find-el-once) |
| `css()` | [`style()`](#dom-find-el-style) |
| `removeClass()` | [`remClass()`](#dom-find-el-remclass) |
| `loopOffsetParent()` | [`loopOffset()`](#dom-find-el-loopoffset) |
| `scrollTopGlobal()` | [`scroll('top')`](#dom-find-el-scroll) |
| `scrollLeftGlobal()` | [`scroll('left')`](#dom-find-el-scroll) |
| `inviewHeight()` | [`inviewY()`](#dom-find-el-inviewy) |
| `inviewWidth()` | [`inviewX()`](#dom-find-el-inviewx) |

`Dom.required()`, `getNot()`, `delayed()`, `pause()` and `unpause()` no longer do anything; they only log an error.