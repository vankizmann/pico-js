import { Arr, Obj, Str, Now, For, Dom } from "https://cdn.jsdelivr.net/npm/@kizmann/pico-js@2/dist/pico-js.esm.js";

const users = [
    { id: 1, name: 'Ada Lovelace', role: 'admin' },
    { id: 2, name: 'Alan Turing', role: 'editor' },
    { id: 3, name: 'Grace Hopper', role: 'admin' },
];

const lines = [
    ['Arr.find(users, { id: 2 })', Arr.find(users, { id: 2 })],
    ['Arr.filter(users, { role: \'admin\' })', Arr.filter(users, { role: 'admin' })],
    ['Obj.get(users, \'0.name\')', Obj.get(users, '0.name')],
    ['Str.cc(\'hello pico world\')', Str.cc('hello pico world')],
    ['For.slugify(\'Hello Pico World!\')', For.slugify('Hello Pico World!')],
    ['Now.make().format(\'DD.MM.YYYY HH:mm\')', Now.make().format('DD.MM.YYYY HH:mm')],
];

let html = '';

for ( let [code, result] of lines ) {
    html += `<dt>${code}</dt><dd>${JSON.stringify(result)}</dd>`;
}

Dom.find('#output').html(html);