```js
import { Arr, Obj, Str, Now } from "@kizmann/pico-js";

const users = [
    { id: 1, name: 'Anna', team: 'Design' },
    { id: 2, name: 'Ben', team: 'Code' },
    { id: 3, name: 'Cleo', team: 'Code' },
];

Arr.find(users, { id: 2 }).name;          // 'Ben'
Arr.filter(users, { team: 'Code' });      // Ben and Cleo

Obj.set(users, '1.team', 'Design');       // Ben moves to Design
Obj.get(users, '1.team');                 // 'Design'

Str.kc('Hello pico js');                  // 'hello-pico-js'

Now.make('2026-12-03').format('DD.MM.YYYY'); // '03.12.2026'
Now.make('-5minutes').liveformat();       // '5 minutes ago'
```