import { Bench } from 'tinybench';
import { Now, Arr, Obj } from "#src/index.esm.ts";
// import { Arr as _Arr } from "#src/index.js";
import _ from "lodash";

const bench = new Bench(BENCH_CFG || {});

let arr1 = [
    { foo: 'bar1', baz: 'v1' },
    { foo: 'bar2', baz: 'v2' },
    { foo: 'bar1', baz: 'v3' },
    { foo: 'bar3', baz: 'v2' },
];

// Arr.each

TASK_CFG.detail && bench.add('_.each', () => {
    _.each(getarr(), () => null);
});

TASK_CFG.detail && bench.add('_.each (obj)', () => {
    _.each(getobj(), () => null);
});


TASK_CFG.legacy && bench.add('Legacy Arr.each', () => {
    // _Arr.each(getarr(), () => null);
});

TASK_CFG.native && bench.add('Array.forEach()', () => {
    getarr().forEach(() => null);
});

bench.add('Arr.each', () => {
    Arr.each(getarr(), () => null);
});

TASK_CFG.native && bench.add('Object.keys().forEach() (obj)', () => {
    Object.keys(getobj()).forEach(() => null);
});

bench.add('Arr.each (obj)', () => {
    Arr.each(getobj(), () => null);
});

// Arr.map

TASK_CFG.detail && bench.add('_.map', () => {
    _.map(getarr(), () => null);
});

TASK_CFG.legacy && bench.add('Legacy Arr.map', () => {
    // _Arr.map(getarr(), () => null);
});

TASK_CFG.native && bench.add('Array.map()', () => {
    getarr().map(() => null);
});

bench.add('Arr.map', () => {
    Arr.map(getarr(), () => null);
});

// Arr.clone

TASK_CFG.detail && bench.add('_.cloneDeep', () => {
    _.cloneDeep(getarr());
});

TASK_CFG.legacy && bench.add('Legacy Arr.clone', () => {
    // _Arr.clone(getarr());
});

TASK_CFG.native && bench.add('structuredClone() (array)', () => {
    structuredClone(getarr());
});

bench.add('Arr.clone', () => {
    Arr.clone(getarr());
});

// Arr.includes

TASK_CFG.legacy && bench.add('Legacy Arr.includes', () => {
    // _Arr.includes([1, 2, 3, 4, 5], [1, 3, 5]);
});

TASK_CFG.native && bench.add('Array.some() + includes()', () => {
    [1, 3, 5].some((val) => [1, 2, 3, 4, 5].includes(val));
});

bench.add('Arr.includes', () => {
    Arr.includes([1, 2, 3, 4, 5], [1, 3, 5]);
});

// Arr.filterIndex

TASK_CFG.legacy && bench.add('Legacy Arr.filterIndex', () => {
    // _Arr.filterIndex(arr1, { foo: 'bar1' });
});

TASK_CFG.native && bench.add('Array.flatMap() (indexes)', () => {
    arr1.flatMap((val, key) => val.foo === 'bar1' ? [key] : []);
});

bench.add('Arr.filterIndex', () => {
    Arr.filterIndex(arr1, { foo: 'bar1' });
});

// Arr.filter

TASK_CFG.legacy && bench.add('Legacy Arr.filter', () => {
    // _Arr.filter(arr1, { foo: 'bar1' });
});

TASK_CFG.native && bench.add('Array.filter()', () => {
    arr1.filter((val) => val.foo === 'bar1');
});

bench.add('Arr.filter', () => {
    Arr.filter(arr1, { foo: 'bar1' });
});

// Arr.findIndex

TASK_CFG.legacy && bench.add('Legacy Arr.findIndex', () => {
    // _Arr.findIndex(arr1, { foo: 'bar3' });
});

TASK_CFG.native && bench.add('Array.findIndex()', () => {
    arr1.findIndex((val) => val.foo === 'bar3');
});

bench.add('Arr.findIndex', () => {
    Arr.findIndex(arr1, { foo: 'bar3' });
});

// Arr.find

TASK_CFG.legacy && bench.add('Legacy Arr.find', () => {
    // _Arr.find(arr1, { foo: 'bar3' });
});

TASK_CFG.native && bench.add('Array.find()', () => {
    arr1.find((val) => val.foo === 'bar3');
});

bench.add('Arr.find', () => {
    Arr.find(arr1, { foo: 'bar3' });
});

// Arr.unique

TASK_CFG.detail && bench.add('_.uniq', () => {
    _.uniq(['a', 'b', 'c', 'd', 'e', 'a', 'c', 'f']);
});

TASK_CFG.native && bench.add('new Set()', () => {
    [...new Set(['a', 'b', 'c', 'd', 'e', 'a', 'c', 'f'])];
});

bench.add('Arr.unique', () => {
    Arr.unique(['a', 'b', 'c', 'd', 'e', 'a', 'c', 'f']);
});

// Arr.has

TASK_CFG.legacy && bench.add('Legacy Arr.has', () => {
    // _Arr.has(['1', 2, '3', 4, '5'], 4);
    // _Arr.has(['1', 2, '3', 4, '5'], '2');
});

TASK_CFG.native && bench.add('Array.includes()', () => {
    ['1', 2, '3', 4, '5'].includes(4);
    ['1', 2, '3', 4, '5'].includes('2');
});

bench.add('Arr.has', () => {
    Arr.has(['1', 2, '3', 4, '5'], 4);
    Arr.has(['1', 2, '3', 4, '5'], '2');
});

// Print start time
console.log(`[${Now.make().format()}]: Running Arr load test ...`);

// Run bench
await bench.run().then(() => output(bench));
