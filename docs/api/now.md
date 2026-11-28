# Now

A small date wrapper around the native `Date`. It parses strings, formats dates, does date math, compares dates and builds lists of dates for calendars and pickers.

```js
import { Now } from "@kizmann/pico-js";
```

`Now.make()` is the only static method on this page. Every other method is an instance method: `now` in the headings and examples stands for an instance returned by `Now.make()`.

Most setters and math methods (`set`, `add`, `sub`, `modify`, `apply`, `reset`, `parse`) change the instance in place and return it. The walking methods (`prev`, `next`, `first`, `last` and friends) return a new instance and leave the original alone. Use `now.clone()` when you need a copy before changing it.

Several methods take a `scope` string. Singular and plural forms both work (`'hour'` or `'hours'`). `'date'` is the day of the month, `'day'` is the day of the week.

## Creating

### Now.make

Creates a new instance. `new Now(value, format)` does the same.

```js
Now.make(value = null, format = 'YYYY-MM-DD HH:mm:ss')
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value`  | `string\|Date\|Now\|null` | `null` | Date to wrap. `null` or `'now'` means the current time. |
| `format` | `string` | `'YYYY-MM-DD HH:mm:ss'` | Format used to parse a string `value`. |

**Returns** `Now` — a new instance.

How `value` is handled:

- `null`, `'now'` or anything that is not a string, `Date` or `Now` gives the current time. Numbers are not read as timestamps.
- A `Date` or `Now` is wrapped directly, not copied. Changing the new instance also changes the original. Call `clone()` first if that is not what you want.
- A string is passed to [`now.parse`](#now-parse). Parts the format does not contain keep the value of the current time.

```js
Now.make('2026-01-15 10:30:45').format();
// => '2026-01-15 10:30:45'

Now.make('15.01.2026', 'DD.MM.YYYY').format('YYYY-MM-DD');
// => '2026-01-15'

Now.make('+1 day');
// => tomorrow at the current time
```

### now.clone

Creates a copy with its own `Date`.

```js
now.clone()
```

**Returns** `Now` — a new instance.

```js
let a = Now.make('2026-01-15 00:00:00');
let b = a.clone().add(1, 'day');

a.format('YYYY-MM-DD');
// => '2026-01-15'

b.format('YYYY-MM-DD');
// => '2026-01-16'
```

### now.valid

Checks if the instance holds a valid date. A string that does not match its format gives an invalid date.

```js
now.valid()
```

**Returns** `boolean` — `true` if the date is valid.

```js
Now.make('2026-01-15').valid();
// => true

Now.make('x').valid();
// => false
```

### now.toDate

Returns the wrapped `Date`. It is the same object the instance uses, not a copy.

```js
now.toDate()
```

**Returns** `Date` — the wrapped date.

### now.toUTC

Returns the date as a UTC string, using `Date.prototype.toUTCString()`.

```js
now.toUTC()
```

**Returns** `string` — the UTC string.

## Parsing

### now.parse

Reads a string into the instance. It picks the parser from the shape of the string:

- `HH:mm:ss` (for example `'10:30:00'`) is parsed with `'HH:mm:ss'`, whatever `format` says.
- `YYYY-MM-DD` (for example `'2026-01-15'`) is parsed with `'YYYY-MM-DD'`, whatever `format` says.
- A modify string such as `'+1 day -2 hours'` is passed to [`now.modify`](#now-modify).
- An ISO string with a `Z` or `+hh:mm` offset (for example `'2026-01-15T10:30:45Z'`) is passed to `new Date()`.
- Anything else goes to [`now.parseFormat`](#now-parseformat).

```js
now.parse(value, format = 'YYYY-MM-DD HH:mm:ss')
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value`  | `string` | — | String to parse. |
| `format` | `string` | `'YYYY-MM-DD HH:mm:ss'` | Format of `value`. |

**Returns** `Now` — the same instance.

```js
Now.make('2026-01-15 10:30:45').parse('20.03.2025', 'DD.MM.YYYY').format();
// => '2025-03-20 10:30:45'
```

### now.parseFormat

Reads a string using a format. Only these tokens are read: `YYYY`, `MM`, `DD`, `HH`, `mm`, `ss`. Parts the format does not contain are left as they are. If the string does not fit the format, the date becomes invalid.

```js
now.parseFormat(value, format)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value`  | `string` | — | String to parse. |
| `format` | `string` | — | Format of `value`. |

**Returns** `Now` — the same instance.

```js
Now.make('2026-01-15 10:30:45').parseFormat('20.03.2025', 'DD.MM.YYYY').format();
// => '2025-03-20 10:30:45'
```

### now.isParsable

Checks if a string fits a format, comparing the positions of the `YYYY`, `MM`, `DD`, `HH`, `mm` and `ss` tokens.

```js
now.isParsable(value, format = 'YYYY-MM-DD HH:mm:ss')
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value`  | `string` | — | String to test. |
| `format` | `string` | `'YYYY-MM-DD HH:mm:ss'` | Format to test against. |

**Returns** `boolean` — `true` if the string fits.

```js
Now.make().isParsable('2026-01-15 10:30:45');
// => true

Now.make().isParsable('2026-01-15');
// => false

Now.make().isParsable('15/01/2026', 'DD/MM/YYYY');
// => true
```

## Formatting

### now.format

Formats the date as a string.

```js
now.format(format = 'YYYY-MM-DD HH:mm:ss')
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `format` | `string` | `'YYYY-MM-DD HH:mm:ss'` | Output format, made of the tokens below or one preset name. |

**Returns** `string` — the formatted date.

| Token  | Output | Example |
| ------ | ------ | ------- |
| `YYYY` | Year, 4 digits | `2026` |
| `YY`   | Year, 2 digits | `26` |
| `MMMM` | Month name | `February` |
| `MMM`  | Month name, first 3 letters | `Feb` |
| `MM`   | Month, 2 digits | `02` |
| `DD`   | Day of the month, 2 digits | `03` |
| `dddd` | Weekday name | `Tuesday` |
| `ddd`  | Weekday name, first 3 letters | `Tue` |
| `dd`   | Weekday name, first 2 letters | `Tu` |
| `HH`   | Hours, 24-hour, 2 digits | `04` |
| `mm`   | Minutes, 2 digits | `05` |
| `ss`   | Seconds, 2 digits | `06` |
| `X`    | Timestamp in milliseconds | `1770087906000` |
| `x`    | Timestamp in seconds, rounded | `1770087906` |

Month and weekday names go through `Locale.trans`, so they follow the active locale. Each token is replaced once only: in `'MM MM'` only the first `MM` is replaced.

A format that is exactly one of these preset names is swapped for its pattern first. If the locale has a text with the same key (for example `L`), that text is used as the pattern instead.

| Preset | Pattern |
| ------ | ------- |
| `L`    | `DD/MM/YYYY` |
| `LL`   | `MMMM DD, YYYY` |
| `LLL`  | `MMMM DD, YYYY HH:mm` |
| `LLLL` | `dddd, MMMM DD, YYYY HH:mm` |
| `LT`   | `HH:mm` |
| `LTS`  | `HH:mm:ss` |
| `LTSD` | `DD/MM/YYYY HH:mm:ss` |

```js
let now = Now.make('2026-02-03 04:05:06');

now.format();
// => '2026-02-03 04:05:06'

now.format('dddd, DD. MMMM YYYY');
// => 'Tuesday, 03. February 2026'

now.format('LLL');
// => 'February 03, 2026 04:05'
```

### now.liveformat

Formats the date relative to the current time, such as `30 seconds ago`. A date older than the last step is formatted with `fallback` instead, and a date in the future gives `just now`.

```js
now.liveformat(fallback = 'LTSD')
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `fallback` | `string` | `'LTSD'` | [`now.format`](#now-format) pattern or preset for dates past the last step. |

**Returns** `string` — the relative text, or the date formatted with `fallback`.

The age of the date picks the first step it fits into:

| Age up to | Text | Example |
| --------- | ---- | ------- |
| 1 second | `just now` | `just now` |
| 60 seconds | `:s second ago\|:s seconds ago` | `30 seconds ago` |
| 1 hour | `:m minute ago\|:m minutes ago` | `5 minutes ago` |
| 3 hours | `:h hour ago\|:h hours ago` | `2 hours ago` |
| older | `fallback` format | `03/02/2026 04:05:06` |

The texts go through [`Locale.choice`](./locale#locale-choice), so `:s`, `:m` and `:h` are replaced by the count and the singular or plural part is picked by it. To translate a text, set it with the text itself as the key:

```js
Locale.set(':s second ago|:s seconds ago', 'vor :s Sekunde|vor :s Sekunden');
```

```js
Now.make('-30seconds').liveformat();
// => '30 seconds ago'

Now.make('-2hours').liveformat();
// => '2 hours ago'

Now.make('2026-02-03 04:05:06').liveformat('L');
// => '03/02/2026'
```

### now.code

Formats the date and turns the result into a number. Useful for comparing dates by a part of them.

```js
now.code(format = 'X')
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `format` | `string` | `'X'` | Output format, see [`now.format`](#now-format). |

**Returns** `number` — the formatted date as a number. The default `'X'` gives the timestamp in milliseconds.

```js
Now.make('2026-02-03 04:05:06').code('YYYYMMDD');
// => 20260203

Now.make('2026-02-03 04:05:06').code('HHmmss');
// => 40506
```

## Getting and setting

### now.get

Returns one part of the date.

```js
now.get(scope)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `scope`  | `string` | — | `'second'`, `'minute'`, `'hour'`, `'day'`, `'date'`, `'month'`, `'year'` or `'time'`. |

**Returns** `number` — the value. `'day'` is the weekday from `0` (Sunday) to `6` (Saturday), `'month'` runs from `1` to `12`, `'time'` is the timestamp in milliseconds. For an unknown scope the instance itself is returned.

```js
let now = Now.make('2026-01-15 10:30:45');

now.get('month');
// => 1

now.get('day');
// => 4
```

### now.set

Sets one part of the date.

```js
now.set(value, scope)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value`  | `number\|string` | — | New value. `null` or `undefined` changes nothing. |
| `scope`  | `string` | — | `'second'`, `'minute'`, `'hour'`, `'day'`, `'date'`, `'month'`, `'year'` or `'time'`. |

**Returns** `Now` — the same instance.

`'month'` takes `1` to `12`. `'time'` takes a timestamp in milliseconds. `'day'` moves to a weekday within the current week, where the week starts on Monday: `0` is Monday and `6` is Sunday. This is not the same numbering `get('day')` returns.

Values outside the range roll over the way `Date` does.

```js
Now.make('2026-01-15 00:00:00').set(3, 'month').format('YYYY-MM-DD');
// => '2026-03-15'

Now.make('2026-01-15 00:00:00').set(0, 'day').format('dddd YYYY-MM-DD');
// => 'Monday 2026-01-12'
```

### now.time

Gets or sets the timestamp in milliseconds. Without an argument it works like `get('time')`, with one like `set(value, 'time')`.

```js
now.time(value = null)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value`  | `number` | `null` | New timestamp. |

**Returns** `number|Now` — the timestamp when getting, the same instance when setting.

### now.second

Returns the seconds, or sets them. Shortcut for [`now.get('second')`](#now-get) and [`now.set(value, 'second')`](#now-set).

```js
now.second(value = null)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value`  | `number` | `null` | New value. `null` returns the current one. |

**Returns** `number|Now` — the second when getting, the same instance when setting.

The value runs from `0` to `59`. Values outside the range roll over the way `Date` does.

```js
let now = Now.make('2026-01-15 10:30:45');

now.second();
// => 45

now.second(0).format();
// => '2026-01-15 10:30:00'
```

### now.minute

Returns the minutes, or sets them. Shortcut for [`now.get('minute')`](#now-get) and [`now.set(value, 'minute')`](#now-set).

```js
now.minute(value = null)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value`  | `number` | `null` | New value. `null` returns the current one. |

**Returns** `number|Now` — the minute when getting, the same instance when setting.

The value runs from `0` to `59`. Values outside the range roll over the way `Date` does.

```js
let now = Now.make('2026-01-15 10:30:45');

now.minute();
// => 30

now.minute(15).format();
// => '2026-01-15 10:15:45'
```

### now.hour

Returns the hour, or sets it. Shortcut for [`now.get('hour')`](#now-get) and [`now.set(value, 'hour')`](#now-set).

```js
now.hour(value = null)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value`  | `number` | `null` | New value. `null` returns the current one. |

**Returns** `number|Now` — the hour when getting, the same instance when setting.

The value runs from `0` to `23`. Values outside the range roll over the way `Date` does, so `hour(25)` moves to 01:00 on the next day.

```js
let now = Now.make('2026-01-15 10:30:45');

now.hour();
// => 10

now.hour(8).format();
// => '2026-01-15 08:30:45'
```

### now.day

Returns the weekday, or moves to another day in the same week. Shortcut for [`now.get('day')`](#now-get) and [`now.set(value, 'day')`](#now-set).

```js
now.day(value = null)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value`  | `number` | `null` | New value. `null` returns the current one. |

**Returns** `number|Now` — the weekday when getting, the same instance when setting.

Getting and setting count differently: `day()` returns `0` (Sunday) to `6` (Saturday), while `day(value)` takes `0` (Monday) to `6` (Sunday), the same as [`now.set`](#now-set).

```js
let now = Now.make('2026-01-15 10:30:45');

now.day();
// => 4

now.day(0).format('dddd YYYY-MM-DD');
// => 'Monday 2026-01-12'
```

### now.date

Returns the day of the month, or sets it. Shortcut for [`now.get('date')`](#now-get) and [`now.set(value, 'date')`](#now-set).

```js
now.date(value = null)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value`  | `number` | `null` | New value. `null` returns the current one. |

**Returns** `number|Now` — the day of the month when getting, the same instance when setting.

The value runs from `1` to `31`. Values outside the range roll over the way `Date` does.

```js
let now = Now.make('2026-01-15 10:30:45');

now.date();
// => 15

now.date(1).format();
// => '2026-01-01 10:30:45'
```

### now.month

Returns the month, or sets it. Shortcut for [`now.get('month')`](#now-get) and [`now.set(value, 'month')`](#now-set).

```js
now.month(value = null)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value`  | `number` | `null` | New value. `null` returns the current one. |

**Returns** `number|Now` — the month when getting, the same instance when setting.

The value runs from `1` to `12`. Values outside the range roll over the way `Date` does.

```js
let now = Now.make('2026-01-15 10:30:45');

now.month();
// => 1

now.month(3).format();
// => '2026-03-15 10:30:45'
```

### now.year

Returns the year, or sets it. Shortcut for [`now.get('year')`](#now-get) and [`now.set(value, 'year')`](#now-set).

```js
now.year(value = null)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value`  | `number` | `null` | New value. `null` returns the current one. |

**Returns** `number|Now` — the year when getting, the same instance when setting.

The value is the full year, such as `2026`.

```js
let now = Now.make('2026-01-15 10:30:45');

now.year();
// => 2026

now.year(2027).format();
// => '2027-01-15 10:30:45'
```

### now.shortyear

Returns the last two digits of the year.

```js
now.shortyear()
```

**Returns** `string` — the short year.

```js
Now.make('2026-01-15').shortyear();
// => '26'
```

### now.reset

Resets the month, the day of the month and the time. By default all three are reset, which gives January 1st at `00:00:00` of the same year. Milliseconds are not reset.

```js
now.reset(config = null)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `config` | `object` | `null` | Flags `month`, `day` and `time`. A flag that is `true` resets that part. `null` resets all three. |

**Returns** `Now` — the same instance.

```js
Now.make('2026-05-15 10:30:45').reset().format();
// => '2026-01-01 00:00:00'

Now.make('2026-05-15 10:30:45').reset({ time: true }).format();
// => '2026-05-15 00:00:00'
```

## Date math

### now.add

Adds an amount to one part of the date. Seconds, minutes, hours and days are added as a fixed number of milliseconds. Months and years are added to the field, and overflow rolls over the way `Date` does.

```js
now.add(value, scope = 'day')
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value`  | `number\|string` | — | Amount to add. |
| `scope`  | `string` | `'day'` | `'second'`, `'minute'`, `'hour'`, `'day'` (or `'date'`), `'month'` or `'year'`. |

**Returns** `Now` — the same instance.

```js
Now.make('2026-01-15 10:30:45').add(2, 'years').format();
// => '2028-01-15 10:30:45'
```

### now.sub

Subtracts an amount from one part of the date. Works like [`now.add`](#now-add) in the other direction.

```js
now.sub(value, scope = 'day')
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value`  | `number\|string` | — | Amount to subtract. |
| `scope`  | `string` | `'day'` | `'second'`, `'minute'`, `'hour'`, `'day'` (or `'date'`), `'month'` or `'year'`. |

**Returns** `Now` — the same instance.

```js
Now.make('2026-01-15 10:30:45').sub(2, 'hours').format();
// => '2026-01-15 08:30:45'
```

### now.modify

Changes the date with a string of signed amounts such as `'+1 day -2 hours'`. Known units are `second`, `minute`, `hour`, `day`, `month` and `year`, singular or plural. Only the first entry per unit is used. The units are applied in the order seconds, minutes, hours, days, months, years, not in the order they appear in the string.

```js
now.modify(value)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value`  | `string` | — | Modify string. An empty value changes nothing. |

**Returns** `Now` — the same instance.

```js
Now.make('2026-01-15 10:00:00').modify('+1 day -2 hours +3 months').format();
// => '2026-04-16 08:00:00'
```

### now.isModifible

Checks if a string is a modify string that [`now.modify`](#now-modify) and `Now.make()` understand.

```js
now.isModifible(value)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value`  | `string` | — | String to test. |

**Returns** `boolean` — `true` if the string has the form `+1 day -2 hours`.

```js
Now.make().isModifible('+1 day -2 hours');
// => true

Now.make().isModifible('tomorrow');
// => false
```

### now.apply

Copies chosen parts from another date onto this one.

```js
now.apply(value, format = 'YYYY-MM-DD HH:mm:ss', keys = [])
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value`  | `any` | — | Source date, passed to `Now.make()`. |
| `format` | `string` | `'YYYY-MM-DD HH:mm:ss'` | Format of `value`. |
| `keys`   | `string[]` | `[]` | Scopes to copy, for example `['year', 'month']`. |

**Returns** `Now` — the same instance.

```js
Now.make('2026-01-15 10:30:45').apply('2030-05-20 00:00:00', 'YYYY-MM-DD HH:mm:ss', ['year']).format();
// => '2030-01-15 10:30:45'
```

### now.applyDate

Copies the year, month and day of the month from another date.

```js
now.applyDate(value, format = 'YYYY-MM-DD HH:mm:ss')
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value`  | `any` | — | Source date. |
| `format` | `string` | `'YYYY-MM-DD HH:mm:ss'` | Format of `value`. |

**Returns** `Now` — the same instance.

```js
Now.make('2026-01-15 10:30:45').applyDate('2027-05-20').format();
// => '2027-05-20 10:30:45'
```

### now.applyTime

Copies the hours, minutes and seconds from another date.

```js
now.applyTime(value, format = 'YYYY-MM-DD HH:mm:ss')
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value`  | `any` | — | Source date. |
| `format` | `string` | `'YYYY-MM-DD HH:mm:ss'` | Format of `value`. |

**Returns** `Now` — the same instance.

```js
Now.make('2026-01-15 10:30:45').applyTime('08:15:00').format();
// => '2026-01-15 08:15:00'
```

## Comparing

All comparison methods pass `value` to `Now.make()`, so it can be a string, a `Date` or an instance. Without a value they compare against the current time. Both dates are turned into numbers with [`now.code`](#now-code) using `format`, so the format decides which parts are compared.

### now.before

Checks if the date is before another date. By default it compares to the second.

```js
now.before(value = null, format = 'x')
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value`  | `any` | `null` | Date to compare with. |
| `format` | `string` | `'x'` | Compare format. |

**Returns** `boolean` — `true` if this date is earlier.

```js
Now.make('2026-01-01').before('2026-02-12');
// => true
```

### now.beforeDate

Like [`now.before`](#now-before), but compares the calendar day only (`'YYYYMMDD'`).

```js
now.beforeDate(value = null, format = 'YYYYMMDD')
```

**Returns** `boolean` — `true` if this day is earlier.

```js
Now.make('2026-01-01 10:00:00').beforeDate('2026-01-01 12:00:00');
// => false
```

### now.beforeTime

Like [`now.before`](#now-before), but compares the time of day only (`'HHmmss'`).

```js
now.beforeTime(value = null, format = 'HHmmss')
```

**Returns** `boolean` — `true` if this time of day is earlier.

```js
Now.make('10:00:00').beforeTime('12:00:00');
// => true
```

### now.after

Checks if the date is after another date. By default it compares to the second.

```js
now.after(value = null, format = 'x')
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value`  | `any` | `null` | Date to compare with. |
| `format` | `string` | `'x'` | Compare format. |

**Returns** `boolean` — `true` if this date is later.

```js
Now.make('2026-02-12').after('2026-01-01');
// => true
```

### now.afterDate

Like [`now.after`](#now-after), but compares the calendar day only (`'YYYYMMDD'`).

```js
now.afterDate(value = null, format = 'YYYYMMDD')
```

**Returns** `boolean` — `true` if this day is later.

### now.afterTime

Like [`now.after`](#now-after), but compares the time of day only (`'HHmmss'`).

```js
now.afterTime(value = null, format = 'HHmmss')
```

**Returns** `boolean` — `true` if this time of day is later.

### now.equal

Checks if the date is the same as another date. By default it compares to the second.

```js
now.equal(value = null, format = 'x')
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value`  | `any` | `null` | Date to compare with. |
| `format` | `string` | `'x'` | Compare format. |

**Returns** `boolean` — `true` if both dates give the same code.

```js
Now.make('2026-01-01 10:00:00').equal('2026-01-01 10:00:00');
// => true
```

### now.equalDate

Like [`now.equal`](#now-equal), but compares the calendar day only (`'YYYYMMDD'`).

```js
now.equalDate(value = null, format = 'YYYYMMDD')
```

**Returns** `boolean` — `true` if both dates are on the same day.

```js
Now.make('2026-01-01 10:00:00').equalDate('2026-01-01 12:00:00');
// => true
```

### now.equalTime

Like [`now.equal`](#now-equal), but compares the time of day only (`'HHmmss'`).

```js
now.equalTime(value = null, format = 'HHmmss')
```

**Returns** `boolean` — `true` if both dates have the same time of day.

### now.between

Checks if the date lies between two dates. Both ends are excluded. The order of `start` and `end` does not matter.

```js
now.between(start = null, end = null, format = 'YYYYMMDD')
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `start`  | `any` | `null` | One end of the range. |
| `end`    | `any` | `null` | Other end of the range. |
| `format` | `string` | `'YYYYMMDD'` | Compare format. |

**Returns** `boolean` — `true` if the date is strictly between both ends.

```js
Now.make('2026-01-15').between('2026-01-01', '2026-01-30');
// => true

Now.make('2026-01-01').between('2026-01-01', '2026-01-30');
// => false
```

## Walking

These methods return a new instance. The original is not changed.

### now.prev

Returns the date one step back.

```js
now.prev(scope = 'date')
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `scope`  | `string` | `'date'` | `'second'`, `'minute'`, `'hour'`, `'day'` (or `'date'`), `'month'`, `'year'` or `'decade'` (10 years). |

**Returns** `Now` — a new instance.

```js
Now.make('2026-01-14 10:30:45').prev('month').format();
// => '2025-12-14 10:30:45'
```

### now.next

Returns the date one step forward.

```js
now.next(scope = 'day')
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `scope`  | `string` | `'day'` | Same scopes as [`now.prev`](#now-prev). |

**Returns** `Now` — a new instance.

```js
Now.make('2026-01-14 10:30:45').next('decade').format();
// => '2036-01-14 10:30:45'
```

### Step shortcuts

Shortcuts for `prev(scope)` and `next(scope)`. Each returns a new instance.

| Method | Same as |
| ------ | ------- |
| `now.prevSecond()` / `now.nextSecond()` | `prev('second')` / `next('second')` |
| `now.prevMinute()` / `now.nextMinute()` | `prev('minute')` / `next('minute')` |
| `now.prevHour()` / `now.nextHour()` | `prev('hour')` / `next('hour')` |
| `now.prevDate()` / `now.nextDate()` | `prev('date')` / `next('date')` |
| `now.prevMonth()` / `now.nextMonth()` | `prev('month')` / `next('month')` |
| `now.prevYear()` / `now.nextYear()` | `prev('year')` / `next('year')` |
| `now.prevDecade()` / `now.nextDecade()` | `prev('decade')` / `next('decade')` |

```js
Now.make('2026-01-14 10:30:45').nextHour().format();
// => '2026-01-14 11:30:45'
```

### now.first

Returns a copy with one part set to its first value inside the next larger unit. Only that part changes; everything else is kept.

```js
now.first(scope = 'date')
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `scope`  | `string` | `'date'` | Part to move, see the table below. |

**Returns** `Now` — a new instance. An unknown scope throws an `Error`.

| Scope | `first` sets | `last` sets |
| ----- | ------------ | ----------- |
| `'second'` | second `0` | second `59` |
| `'minute'` | minute `0` | minute `59` |
| `'hour'`   | hour `0` | hour `23` |
| `'day'`    | Monday of the week | Sunday of the week |
| `'date'`   | 1st of the month | last day of the month |
| `'month'`  | January | December |
| `'year'`   | first year of the decade (`2020`) | last year of the decade (`2029`) |
| `'decade'` | first decade of the century (`2000`) | last decade of the century (`2090`) |

```js
let now = Now.make('2026-01-14 10:30:45');

now.first('date').format();
// => '2026-01-01 10:30:45'

now.first('day').format('dddd YYYY-MM-DD');
// => 'Monday 2026-01-12'

now.first('year').format('YYYY');
// => '2020'
```

### now.last

Returns a copy with one part set to its last value inside the next larger unit. See the table under [`now.first`](#now-first).

```js
now.last(scope = 'date')
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `scope`  | `string` | `'date'` | Part to move. |

**Returns** `Now` — a new instance. An unknown scope throws an `Error`.

```js
Now.make('2026-02-14 10:30:45').last('date').format('YYYY-MM-DD');
// => '2026-02-28'
```

### First and last shortcuts

Shortcuts for `first(scope)` and `last(scope)`. Each returns a new instance.

| Method | Same as |
| ------ | ------- |
| `now.firstSecond()` / `now.lastSecond()` | `first('second')` / `last('second')` |
| `now.firstMinute()` / `now.lastMinute()` | `first('minute')` / `last('minute')` |
| `now.firstHour()` / `now.lastHour()` | `first('hour')` / `last('hour')` |
| `now.firstDay()` / `now.lastDay()` | `first('day')` / `last('day')` |
| `now.firstDate()` / `now.lastDate()` | `first('date')` / `last('date')` |
| `now.firstMonth()` / `now.lastMonth()` | `first('month')` / `last('month')` |
| `now.firstYear()` / `now.lastYear()` | `first('year')` / `last('year')` |
| `now.firstDecade()` / `now.lastDecade()` | `first('decade')` / `last('decade')` |

### now.nthYear

Returns a copy set to the `n`-th year of the current decade.

```js
now.nthYear(n = 0)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `n`      | `number` | `0` | Year index inside the decade, `0` to `9`. |

**Returns** `Now` — a new instance.

```js
Now.make('2026-01-14').nthYear(5).format('YYYY');
// => '2025'
```

### now.nthDecade

Returns a copy set to the first year of the `n`-th decade of the current century.

```js
now.nthDecade(n = 0)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `n`      | `number` | `0` | Decade index inside the century, `0` to `9`. |

**Returns** `Now` — a new instance.

```js
Now.make('2026-01-14').nthDecade(5).format('YYYY');
// => '2050'
```

## Ranges

### now.range

Returns every step from this date to another date, both ends included. If `value` is earlier than this date, the two are swapped, so the list always runs forward. Each entry is a new instance; parts finer than the step are kept from the start date.

```js
now.range(value = null, scope = 'date')
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value`  | `any` | `null` | Other end, passed to `Now.make()`. `null` means the current time. |
| `scope`  | `string` | `'date'` | Step size: `'date'` (or `'day'`), `'month'` or `'year'`. |

**Returns** `Now[]` — the list of dates.

```js
Now.make('2026-01-01 00:00:00').range('2026-01-04 00:00:00').map((item) => item.format('YYYY-MM-DD'));
// => ['2026-01-01', '2026-01-02', '2026-01-03', '2026-01-04']

Now.make('2026-01-15 00:00:00').range('2026-04-01 00:00:00', 'month').map((item) => item.format('YYYY-MM'));
// => ['2026-01', '2026-02', '2026-03', '2026-04']
```

## Grid

Grids are lists of dates for building pickers and calendars. Each entry is a new instance. Only the part being listed changes; the other parts are kept from the instance.

### now.grid

Returns a grid for a scope.

```js
now.grid(scope = 'day')
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `scope`  | `string` | `'day'` | One of the scopes below. |

**Returns** `Now[]` — the list of dates. An unknown scope throws an `Error`.

| Scope | Result |
| ----- | ------ |
| `'second'` | 60 entries, seconds `0` to `59` |
| `'minute'` | 60 entries, minutes `0` to `59` |
| `'hour'`   | 24 entries, hours `0` to `23` |
| `'day'`    | Full weeks for a month calendar: from the Monday on or before the 1st to the Sunday on or after the last day |
| `'date'`   | Every day of the month |
| `'month'`  | The 12 months of the year |
| `'year'`   | The 10 years of the decade |
| `'decade'` | The decades of the century, see [`getDecadesGrid`](#now-getdecadesgrid) |

```js
let grid = Now.make('2026-01-14 10:30:45').grid('day');

grid.length;
// => 35

grid[0].format('dddd YYYY-MM-DD');
// => 'Monday 2025-12-29'
```

### now.getSecondsGrid

Returns the seconds of the minute in steps of `interval`.

```js
now.getSecondsGrid(interval = 1)
```

| Argument   | Type | Default | Description |
| ---------- | ---- | ------- | ----------- |
| `interval` | `number` | `1` | Step size in seconds. |

**Returns** `Now[]` — `60 / interval` entries.

### now.getMinutesGrid

Returns the minutes of the hour in steps of `interval`.

```js
now.getMinutesGrid(interval = 1)
```

| Argument   | Type | Default | Description |
| ---------- | ---- | ------- | ----------- |
| `interval` | `number` | `1` | Step size in minutes. |

**Returns** `Now[]` — `60 / interval` entries.

```js
Now.make('2026-01-14 10:30:45').getMinutesGrid(15).map((item) => item.format('HH:mm'));
// => ['10:00', '10:15', '10:30', '10:45']
```

### now.getHoursGrid

Returns the hours of the day in steps of `interval`.

```js
now.getHoursGrid(interval = 1)
```

| Argument   | Type | Default | Description |
| ---------- | ---- | ------- | ----------- |
| `interval` | `number` | `1` | Step size in hours. |

**Returns** `Now[]` — `24 / interval` entries.

```js
Now.make('2026-01-14 10:30:45').getHoursGrid(6).map((item) => item.format('HH'));
// => ['00', '06', '12', '18']
```

### now.getDaysGrid

Returns full weeks for a month calendar: from the Monday on or before the 1st to the Sunday on or after the last day of the month. The grid behind [`grid('day')`](#now-grid).

```js
now.getDaysGrid()
```

**Returns** `Now[]` — 28 to 42 entries, always whole weeks.

```js
let grid = Now.make('2026-01-14').getDaysGrid();

grid.length;
// => 35

grid[0].format('dddd YYYY-MM-DD');
// => 'Monday 2025-12-29'

grid[34].format('dddd YYYY-MM-DD');
// => 'Sunday 2026-02-01'
```

### now.getDatesGrid

Returns every day of the month, from the 1st to the last day. The grid behind [`grid('date')`](#now-grid).

```js
now.getDatesGrid()
```

**Returns** `Now[]` — 28 to 31 entries.

```js
let grid = Now.make('2026-01-14').getDatesGrid();

grid.length;
// => 31

grid[0].format('YYYY-MM-DD');
// => '2026-01-01'
```

### now.getMonthsGrid

Returns the 12 months of the year. The day and time are kept from the instance. The grid behind [`grid('month')`](#now-grid).

```js
now.getMonthsGrid()
```

**Returns** `Now[]` — 12 entries.

```js
Now.make('2026-01-14').getMonthsGrid().map((item) => item.format('MMM'));
// => ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
```

### now.getYearsGrid

Returns the 10 years of the decade. The grid behind [`grid('year')`](#now-grid).

```js
now.getYearsGrid()
```

**Returns** `Now[]` — 10 entries.

```js
Now.make('2026-01-14').getYearsGrid().map((item) => item.format('YYYY'));
// => ['2020', '2021', '2022', '2023', '2024', '2025', '2026', '2027', '2028', '2029']
```

### now.getDecadesGrid

Returns the decades of the century. The grid behind [`grid('decade')`](#now-grid).

```js
now.getDecadesGrid()
```

**Returns** `Now[]` — the decades from the first one of the century.

::: warning
The last decade of the century is missing: for 2026 the grid ends at 2080 instead of 2090. [`now.range`](#now-range) cannot step by decade, so the end date is never moved past the last entry.
:::

```js
Now.make('2026-01-14').getDecadesGrid().map((item) => item.format('YYYY'));
// => ['2000', '2010', '2020', '2030', '2040', '2050', '2060', '2070', '2080']
```

## Human-readable

### now.human

Returns a part of the date in readable form. For `'day'` and `'month'` this is the translated name; any other scope returns the same as [`now.get`](#now-get).

```js
now.human(scope = 'day', substr = null)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `scope`  | `string` | `'day'` | Part to return. |
| `substr` | `number` | `null` | Cut the name to this many characters. |

**Returns** `string|number` — the name, or the plain value for other scopes.

```js
let now = Now.make('2026-01-14 10:30:45');

now.human();
// => 'Wednesday'

now.human('month', 3);
// => 'Jan'
```

### now.getHumanDay

Returns the weekday name, translated with `Locale.trans`.

```js
now.getHumanDay(substr = null)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `substr` | `number` | `null` | Cut the name to this many characters. |

**Returns** `string` — the weekday name.

```js
Now.make('2026-01-14').getHumanDay(2);
// => 'We'
```

### now.getHumanMonth

Returns the month name, translated with `Locale.trans`.

```js
now.getHumanMonth(substr = null)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `substr` | `number` | `null` | Cut the name to this many characters. |

**Returns** `string` — the month name.

```js
Now.make('2026-01-14').getHumanMonth();
// => 'January'
```

## Duration

### now.duration

Returns the calendar difference from this date to another date, split into parts. Borrowing between parts uses the real length of the month before `value`. If `value` is earlier, the parts are negative.

```js
now.duration(value)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value`  | `any` | — | End date. A number is read as seconds to add to this date. |

**Returns** `object` — `{ years, months, dates, hours, minutes, seconds }`.

```js
Now.make('2026-01-15 10:00:00').duration('2026-03-10 08:30:00');
// => { years: 0, months: 1, dates: 22, hours: 22, minutes: 30, seconds: 0 }

Now.make('2026-01-01 00:00:00').duration(3661);
// => { years: 0, months: 0, dates: 0, hours: 1, minutes: 1, seconds: 1 }
```

### now.safeDuration

Splits a number of seconds into days, hours, minutes and seconds. It does not use the date of the instance.

```js
now.safeDuration(value)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value`  | `number` | — | Number of seconds. |

**Returns** `object` — `{ dates, hours, minutes, seconds }`.

```js
Now.make().safeDuration(90061);
// => { dates: 1, hours: 1, minutes: 1, seconds: 1 }
```

### now.diffrence

Returns the difference to another date in seconds. The name is spelled `diffrence` in the source.

```js
now.diffrence(value = null)
```

| Argument | Type | Default | Description |
| -------- | ---- | ------- | ----------- |
| `value`  | `any` | `null` | Date to subtract. `null` means the current time. |

**Returns** `number` — this date minus `value`, in seconds. Negative if this date is earlier.

```js
Now.make('2026-01-02 00:00:00').diffrence('2026-01-01 00:00:00');
// => 86400
```

## Deprecated

These methods still work but log a warning. Use the replacement instead.

| Deprecated | Use instead |
| ---------- | ----------- |
| `now.resetTime()` | `now.reset({ time: true })` |
| `now.addSecond(v)` / `now.subSecond(v)` | `now.add(v, 'second')` / `now.sub(v, 'second')` |
| `now.addMinute(v)` / `now.subMinute(v)` | `now.add(v, 'minute')` / `now.sub(v, 'minute')` |
| `now.addHour(v)` / `now.subHour(v)` | `now.add(v, 'hour')` / `now.sub(v, 'hour')` |
| `now.addDates(v)` / `now.subDates(v)` | `now.add(v, 'date')` / `now.sub(v, 'date')` |
| `now.addMonths(v)` / `now.subMonths(v)` | `now.add(v, 'month')` / `now.sub(v, 'month')` |
| `now.addYears(v)` / `now.subYears(v)` | `now.add(v, 'year')` / `now.sub(v, 'year')` |
| `now.addDecades(v)` / `now.subDecades(v)` | `now.add(10 * v, 'year')` / `now.sub(10 * v, 'year')` |
| `now.humanDay()` | `now.day()` |
| `now.humanMonth()` | `now.month()` |
| `now.getYears()` | `now.grid('years')` |
| `now.getMonths()` | `now.grid('months')` |
| `now.getDates()` | `now.grid('dates')` |
| `now.getHours()` | `now.grid('hours')` |
| `now.getMinutes()` | `now.grid('minutes')` |
| `now.getSeconds()` | `now.grid('seconds')` |
| `now.getDatesRange(...)` | `now.range(...)` |