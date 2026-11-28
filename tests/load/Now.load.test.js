import { Bench } from 'tinybench';
import { Now } from "#src/index.esm.ts";
// import { Now as _Now } from "#src/index.js";
import moment from "moment";

// Make moment global
globalThis.moment = moment;

// Disable dep warnings
moment.suppressDeprecationWarnings = true;

const bench = new Bench(BENCH_CFG || {});

// Native date format, the code you would write without Now

const pad = (value) => {
    return String(value).padStart(2, '0');
};

const datefmt = (date, time = false) => {

    let result = [
        date.getFullYear(), pad(date.getMonth() + 1), pad(date.getDate())
    ].join('-');

    if ( !time ) {
        return result;
    }

    return result + ' ' + [
        pad(date.getHours()), pad(date.getMinutes()), pad(date.getSeconds())
    ].join(':');
};

// Hash.uuid

TASK_CFG.detail && bench.add('moment.format (+1day)', () => {
    moment('+1day').format('YYYY-MM-DD');
});

TASK_CFG.detail && bench.add('moment.format (2023-12-01 00:40:0)', () => {
    moment('2023-12-01 00:40:0').add(1, 'day').format('YYYY-MM-DD HH:mm:ss');
});

TASK_CFG.detail && bench.add('moment.format (2026-02-03T11:00:00+01:00)', () => {
    moment('2026-02-03T11:00:00+01:00').add(1, 'day').format('YYYY-MM-DD HH:mm:ss');
});

TASK_CFG.legacy && bench.add('Legacy Now.format (null)', () => {
    // _Now.make(null).format('YYYY-MM-DD');
});

TASK_CFG.legacy && bench.add('Legacy Now.format (+1day)', () => {
    // _Now.make('+1day').format('YYYY-MM-DD');
});

TASK_CFG.legacy && bench.add('Legacy Now.format (2023-12-01 00:40:0)', () => {
    // _Now.make('2023-12-01 00:40:0').format('YYYY-MM-DD');
});

TASK_CFG.legacy && bench.add('Legacy Now.format (2026-02-03T11:00:00+01:00)', () => {
    // _Now.make('2026-02-03T11:00:00+01:00').format('YYYY-MM-DD');
});

TASK_CFG.native && bench.add('Date (null)', () => {
    datefmt(new Date());
});

bench.add('Now.format (null)', () => {
    Now.make(null).format('YYYY-MM-DD');
});

TASK_CFG.native && bench.add('Date (+1day)', () => {

    let date = new Date();

    date.setDate(date.getDate() + 1);

    datefmt(date);
});

bench.add('Now.format (+1day)', () => {
    Now.make('+1day').format('YYYY-MM-DD');
});

bench.add('Now.format (2023-12-01 00:40:0)', () => {
    Now.make('2023-12-01 00:40:0').add(1, 'day').format('YYYY-MM-DD HH:mm:ss');
});

TASK_CFG.native && bench.add('Date (2026-02-03T11:00:00+01:00)', () => {

    let date = new Date('2026-02-03T11:00:00+01:00');

    date.setDate(date.getDate() + 1);

    datefmt(date, true);
});

bench.add('Now.format (2026-02-03T11:00:00+01:00)', () => {
    Now.make('2026-02-03T11:00:00+01:00').add(1, 'day').format('YYYY-MM-DD HH:mm:ss');
});

bench.add('Now.first (+1day)', () => {
    Now.make().first('day');
});

TASK_CFG.legacy && bench.add('Legacy Now.last', () => {
    // _Now.make().lastDate();
});

bench.add('Now.last (+1day)', () => {
    Now.make().last('day');
});

// Print start time
console.log(`[${Now.make().format()}]: Running Now load test ...`);

// Run bench
await bench.run().then(() => output(bench));