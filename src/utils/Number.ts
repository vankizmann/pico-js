import { Mix, Arr, Hash, Str } from "../index.esm.ts";

export class PicoNumber
{
    /**
     * Format number with decimals
     *
     * @example Num.fixed(1.234, 2) // => "1.23"
     * @example Num.fixed("2.4", 0) // => "2"
     *
     * @param {any} value Number value
     * @param {number} decimals Decimals count
     * @returns {string} Fixed string
     */
    static fixed(value : any, decimals : number = 2) : string
    {
        if ( typeof value !== 'number' ) {
            value = Mix.num(value);
        }

        return value.toFixed(decimals);
    }

    /**
     * Parse value as float
     *
     * @example Num.float("2.2") // => 2.2
     * @example Num.float(3) // => 3
     *
     * @param {any} value Numeric value
     * @returns {number} Parsed float
     */
    static float(value : any) : number
    {
        if ( !Mix.isNum(value) ) {
            value = Mix.num(value);
        }

        return parseFloat(value);
    }

    /**
     * Parse value as int
     *
     * @example Num.int("12") // => 12
     * @example Num.int(12.9) // => 12
     *
     * @param {any} value Numeric value
     * @returns {number} Parsed int
     */
    static int(value : any) : number
    {
        if ( !Mix.isNum(value) ) {
            value = Mix.num(value);
        }

        return parseInt(value);
    }

    /**
     * Round up to integer
     *
     * @example Num.ceil(1.1) // => 2
     * @example Num.ceil("2.0") // => 2
     *
     * @param {any} value Numeric value
     * @returns {number} Ceil value
     */
    static ceil(value : any) : number
    {
        if ( !Mix.isNum(value) ) {
            value = Mix.num(value);
        }

        return Math.ceil(value);
    }

    /**
     * Round down to integer
     *
     * @example Num.floor(1.9) // => 1
     * @example Num.floor("2.0") // => 2
     *
     * @param {any} value Numeric value
     * @returns {number} Floor value
     */
    static floor(value : any) : number
    {
        if ( !Mix.isNum(value) ) {
            value = Mix.num(value);
        }

        return Math.floor(value);
    }

    /**
     * Round to nearest integer
     *
     * @example Num.round(1.5) // => 2
     * @example Num.round("2.2") // => 2
     *
     * @param {any} value Numeric value
     * @returns {number} Rounded value
     */
    static round(value : any) : number
    {
        if ( !Mix.isNum(value) ) {
            value = Mix.num(value);
        }

        return Math.round(value);
    }

    /**
     * Keep value within min and max range
     *
     * @example Num.minmax(10, 0, 5) // => 0
     * @example Num.minmax(-1, 0, 5) // => 5
     *
     * @param {any} value Input value
     * @param {number} [min=0] Minimum value
     * @param {number} [max=Number.MAX_SAFE_INTEGER] Maximum value
     * @returns {number} Normalized value
     */
    static minmax(value : any, min : number = 0, max : number = Number.MAX_SAFE_INTEGER) : number
    {
        value = Mix.num(value);

        if ( value < min ) {
            value = max;
        }

        if ( value > max ) {
            value = min;
        }

        return Mix.num(value);
    }

    /**
     * Sum numbers in list
     *
     * @example Num.combine([1, 2]) // => 3
     * @example Num.combine([5, -2]) // => 3
     *
     * @param {number[]} value Number list
     * @returns {number} Sum value
     */
    static combine(value : number[]) : number
    {
        const iter = Arr.slice(...[
            value, 1, value.length
        ]);

        return Arr.reduce(iter, (acc : number, val : any) => {
            return acc + val;
        }, Arr.first(value) ?? 0);
    }

    /**
     * Subtract numbers in list
     *
     * @example Num.subtract([5, 2]) // => 3
     * @example Num.subtract([10, 3]) // => 7
     *
     * @param {number[]} value Number list
     * @returns {number} Result value
     */
    static subtract(value : number[]) : number
    {
        const iter = Arr.slice(...[
            value, 1, value.length
        ]);

        return Arr.reduce(iter, (acc : number, val : any) => {
            return acc - val;
        }, Arr.first(value) ?? 0);
    }

    /**
     * Get decade base (10s)
     *
     * @example Num.decade(27) // => 20
     * @example Num.decade("99") // => 90
     *
     * @param {any} value Numeric value
     * @returns {number} Decade value
     */
    static decade(value : any) : number
    {
        if ( !Mix.isNum(value) ) {
            value = Mix.num(value);
        }

        return Math.floor(value / 10) * 10;
    }

    /**
     * Convert number to power-of-2 list
     *
     * @example Num.matrix(5) // => [4, 1]
     * @example Num.matrix(8) // => [8]
     *
     * @param {any} num Input number
     * @param {number[]} [base] Result base
     * @returns {Array<number>} Power list
     */
    static matrix(num : any, base : number[] = []) : Array<number>
    {
        if ( !Mix.isNum(num) ) {
            num = Mix.num(num);
        }

        let value = 0;

        for ( let i = 20; i >= 0; i-- ) {
            if ( num >= (value = Math.pow(2, i)) ) {
                (base.push(value), num -= value);
            }
        }

        return base;
    }

    /**
     * Calculate distance between coords
     *
     * @example Num.distance({lat:0,lng:0},{lat:0,lng:1}) // => number
     *
     * @param {any} cord1 First coord
     * @param {any} cord2 Second coord
     * @param {boolean} [miles] Return miles if true
     * @returns {number} Distance value
     */
    static distance(cord1 : any, cord2 : any, miles : boolean = false) : number
    {
        let cord = { lat: 0, lng: 0 };

        [cord1, cord2] = [
            { ...cord, ...cord1 }, { ...cord, ...cord2 }
        ];

        let radlat1 = (Math.PI * this.float(cord1.lat)) / 180;
        let radlat2 = (Math.PI * this.float(cord2.lat)) / 180;

        let theta = this.float(cord1.lng) - this.float(cord2.lng);
        let radtheta = (Math.PI * theta) / 180;

        let dist = this.combine([
            Math.sin(radlat1) * Math.sin(radlat2),
            Math.cos(radlat1) * Math.cos(radlat2) * Math.cos(radtheta)
        ]);

        dist = (Math.acos(dist > 1 ? 1 : dist) * 180) /
            Math.PI * 60 * 1.1515;

        return miles ? dist : dist * 1.609344;
    }

}

/**
 * @deprecated use Str.number instead
 */
// @ts-ignore
PicoNumber.format = (value : any, ...args : [any, any, any]) : any => {
    console.warn('Num.format() is deprecated, use Str.number() instead.');
    return Str.number(value, args[2] || null);
};

/**
 * @deprecated use Hash.number instead
 */
// @ts-ignore
PicoNumber.random = (...args : Parameters<typeof Hash.number>) : any => {
    console.warn('Num.random() is deprecated, use Hash.number() instead.');
    return Hash.number(...args);
};

export default PicoNumber;