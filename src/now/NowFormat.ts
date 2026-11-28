import { Locale, Mix, Obj, Arr, Str } from "../index.esm.ts";
import { PicoNow, PicoNowInterface } from "../utils/Now.ts";
import PicoNowDefault from "./NowDefault.js";
import PicoNowHuman from "./NowHuman.js";

export const NOW_FORMAT : any = {
    'L': 'DD/MM/YYYY',
    'LL': 'MMMM DD, YYYY',
    'LLL': 'MMMM DD, YYYY HH:mm',
    'LLLL': 'dddd, MMMM DD, YYYY HH:mm',
    'LT': 'HH:mm',
    'LTS': 'HH:mm:ss',
    'LTSD': 'DD/MM/YYYY HH:mm:ss',
};

export const NOW_PARSE : any = {
    'second': 'ss',
    'minute': 'mm',
    'hour': 'HH',
    'date': 'DD',
    'month': 'MM',
    'year': 'YYYY'
};

export const NOW_LIVETIME = {
    1: 'just now',
    60: ':s second ago|:s seconds ago',
    3600: ':m minute ago|:m minutes ago',
    10800: ':h hour ago|:h hours ago'
};

export interface PicoNowFormat extends PicoNowInterface,
    PicoNowDefault, PicoNowHuman
{
    //
}

/**
 * @memberof PicoNow
 */
export class PicoNowFormat
{
    /**
     * Check if value matches format
     *
     * @example Now.isParsable("2026-01-01") // => true
     *
     * @param {string} value Test value
     * @param {string} [format] Date format
     * @returns {boolean} Is parsable
     */
    isParsable(value : string, format : string = 'YYYY-MM-DD HH:mm:ss') : boolean
    {
        for ( const key in NOW_PARSE ) {
            value = Str.replace(value, NOW_PARSE[key], format);
        }

        return value === format;
    }

    /**
     * Parse date from string
     *
     * @example Now.parse("2026-01-01") // => Now
     *
     * @param {any} value Input value
     * @param {string} [format] Input format
     * @returns {PicoNow} Current instance
     */
    parse(value : any, format : string = 'YYYY-MM-DD HH:mm:ss') : PicoNow
    {
        if ( Mix.isTime(value) ) {
            format = 'HH:mm:ss';
        }

        if ( Mix.isDate(value) ) {
            format = 'YYYY-MM-DD';
        }


        if ( this.isModifible(value) ) {
            return this.modify(value);
        }

        if ( !Mix.isIsoDate(value) ) {
            return this.parseFormat(value, format);
        }

        this.value = new Date(value);

        return <PicoNow> <unknown> this;
    }

    /**
     * Parse date using format
     *
     * @example Now.parseFormat("01/01/2026", "DD/MM/YYYY")
     *
     * @param {string} value Input value
     * @param {string} format Input format
     * @returns {PicoNow} Current instance
     */
    parseFormat(value : string, format : string) : PicoNow
    {
        if ( !this.isParsable(value, format) ) {
            return <PicoNow> <unknown> (this.value = new Date(NaN), this);
        }

        for ( const key in NOW_PARSE ) {
            this.set(Str.extract(value, NOW_PARSE[key], format), key);
        }

        return <PicoNow> <unknown> this;
    }

    /**
     * Format date to string
     *
     * @example Now.format("YYYY-MM-DD") // => "2026-02-12"
     *
     * @param {string} [format] Output format
     * @returns {string} Formatted string
     */
    format(format : string = 'YYYY-MM-DD HH:mm:ss') : string
    {
        if ( Obj.has(NOW_FORMAT, format) ) {
            format = Locale.$text[format] ?? NOW_FORMAT[format];
        }

        format = format.replace('dddd', () => {
            return this.human('day');
        });

        format = format.replace('ddd', () => {
            return this.human('day', 3);
        });

        format = format.replace('dd', () => {
            return this.human('day', 2);
        });

        format = format.replace('MMMM', () => {
            return this.human('month');
        });

        format = format.replace('MMM', () => {
            return this.human('month', 3);
        });

        format = format.replace('YYYY', () => {
            return Str.integer(this.year(), 4);
        });

        format = format.replace('MM', () => {
            return Str.integer(this.month(), 2);
        });

        format = format.replace('DD', () => {
            return Str.integer(this.date(), 2);
        });

        format = format.replace('HH', () => {
            return Str.integer(this.hour(), 2);
        });

        format = format.replace('mm', () => {
            return Str.integer(this.minute(), 2);
        });

        format = format.replace('ss', () => {
            return Str.integer(this.second(), 2);
        });

        format = format.replace('YY', () => {
            return Str.integer(this.shortyear(), 2);
        });

        format = format.replace('X', () => {
            return Str.integer(this.time());
        });

        format = format.replace('x', () => {
            return Str.integer(this.time() / 1000);
        });

        return format;
    }

    /**
     * Format date relative to now
     *
     * @example Now.make("-30seconds").liveformat() // => "30 seconds ago"
     * @example Now.make("2026-01-01").liveformat("L") // => "01/01/2026"
     *
     * @param {string} [fallback] Output format past the last NOW_LIVETIME step
     * @returns {string} Relative or formatted string
     */
    liveformat(fallback : string = 'LTSD')
    {
        const diff = (Date.now() - this.time()) / 1000;

        let [format, keys] = [
            null, Mix.keys(NOW_LIVETIME)
        ];

        for (let i = 0;  keys[i] && ! format; i++) {
            if (Mix.num(keys[i]) >= diff) format = NOW_LIVETIME[keys[i]];
        }

        if ( format === null ) {
            return this.format(fallback);
        }

        const options = {
            's': Math.floor(diff),
            'm': Math.floor(diff / 60),
            'h': Math.floor(diff / 3600),
            'd': Math.floor(diff / 10800),
        };

        let count = 0;

        if ( /:s/.test(format) ) {
            count = options['s'];
        }

        if ( /:m/.test(format) ) {
            count = options['m'];
        }

        if ( /:h/.test(format) ) {
            count = options['h'];
        }

        if ( /:d/.test(format) ) {
            count = options['d'];
        }

        return Locale.choice(format, count, options)
    }

    /**
     * Format date as integer
     *
     * @example Now.code("YYYYMMDD") // => 20260212
     *
     * @param {string} [format] Output format
     * @returns {number} Formatted integer
     */
    code(format : string = 'X') : number
    {
        return Mix.int(this.format(format));
    }

}

export default PicoNowFormat;