import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// Builds llms.txt (an index that tells agents which function fits a task),
// llms-full.txt (every API page in one file) and a raw markdown copy of each
// API page. Everything is read from docs/api, so it never drifts from the docs.

const docsDir = join(import.meta.dirname, '..', 'docs');

// The same rules VitePress uses for heading ids: "Dom.find(el).attr" becomes
// "dom-find-el-attr".
const slugify = (value : string) : string => {
    return value.normalize('NFKD')
        .replace(/[̀-ͯ]/g, '')
        .replace(/[\s~`!@#$%^&*()\-_+=[\]{}|\\;:"'“”‘’<>,.?/]+/g, '-')
        .replace(/^-+|-+$/g, '')
        .replace(/^(\d)/, '_$1')
        .toLowerCase();
};

// Markdown links and emphasis read as noise in a one-line summary.
const plain = (value : string) : string => {
    return value.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
        .replace(/\*\*([^*]+)\*\*/g, '$1')
        .trim();
};

const firstSentence = (value : string) : string => {

    const match = value.match(/^(.+?\.)(\s|$)/);

    return plain(match ? match[1] : value);
};

type Entry = {
    name : string, signature : string, summary : string, anchor : string,
};

type Page = {
    intro : string, entries : Entry[], deprecated : string[],
};

// A function section is a heading that names a call, such as "## Arr.get" or
// "### Dom.find(el).attr". Other headings only group sections.
export function parsePage(source : string) : Page {

    const lines = source.split('\n');

    const page : Page = {
        intro: '', entries: [], deprecated: [],
    };

    let [entry, section, inCode] = [
        null as Entry | null, '', false
    ];

    for ( let i = 0; i < lines.length; i++ ) {

        const line = lines[i];

        if ( line.startsWith('```') ) {

            if ( !inCode && entry && !entry.signature ) {
                entry.signature = (lines[i + 1] || '').trim();
            }

            inCode = !inCode;
            continue;
        }

        if ( inCode ) {
            continue;
        }

        const heading = line.match(/^(#{2,3}) (.+)$/);

        if ( heading ) {

            section = heading[2];
            entry = null;

            if ( /^[A-Z]\w*\.\w/.test(section) ) {

                entry = {
                    name: section, signature: '', summary: '', anchor: slugify(section),
                };

                page.entries.push(entry);
            }

            continue;
        }

        const text = line.trim();

        if ( !page.intro && !section && text && !text.startsWith('#') ) {
            page.intro = firstSentence(text);
        }

        if ( entry && !entry.summary && text && /^[A-Z`]/.test(text) && !text.startsWith('**') ) {
            entry.summary = firstSentence(text);
        }

        const renamed = text.match(/^\| `([^`]+)` \| (.+?) \|$/);

        if ( /^Deprecated/.test(section) && renamed ) {
            page.deprecated.push(`\`${renamed[1]}\` → ${plain(renamed[2]).replace(/\s*\|\s*/g, ', ')}`);
        }
    }

    return page;
}

const guide = (siteUrl : string) : string => {
    return `# pico-js

> pico-js is a small JavaScript and TypeScript helper library for arrays, objects, strings, numbers, dates, the DOM, timers, events, translations and cookies. Every helper is a static method on a module, such as \`Arr.unique(list)\` or \`Now.make(date).format('YYYY-MM-DD')\`.

Install with \`npm install @kizmann/pico-js\` and import the modules you need:

\`\`\`js
import { Arr, Obj, Str, Num, Mix, Now, Dom, For, Run, Hash, Signal, Locale, Cookie } from "@kizmann/pico-js";
\`\`\`

Without a build step, import the ES module from a CDN: \`import { Arr } from "https://cdn.jsdelivr.net/npm/@kizmann/pico-js@2/dist/pico-js.esm.js"\`. In the browser build (\`dist/pico-js.browser.js\`) the same modules hang off the global \`pi\`, for example \`pi.Arr.unique(list)\`. For \`require()\` use \`dist/pico-js.umd.cjs\`.

## How to find a matching function

1. Pick the module by the kind of value you work with, using the list under "Modules".
2. Scan that module's functions below. Each line has the call signature and what it does.
3. Open the linked section (or the module's markdown file) for arguments, return value, examples and caveats before using it.
4. Use the export names (\`Arr\`, \`Obj\`, ...), not the deprecated ones listed at the end.
5. Helpers accept loose input and do more than the matching native line. For hot loops, check ${siteUrl}guide/performance and prefer native code where it is much faster.

Everything in one file: ${siteUrl}llms-full.txt
`;
};

const purposes : Record<string, string> = {
    Arr: 'arrays and lists: get, find, filter, sort, dedupe, insert, remove, walk nested trees',
    Obj: 'plain objects: read and write by dot path, clone, merge, map, filter, pick or drop keys, flatten',
    Str: 'strings: case conversion, replacing, regex escaping, ranges, display strings for numbers, dates and booleans, JSON',
    Num: 'numbers: parse, round, wrap into a range, sum, distance between coordinates',
    Mix: 'any value: type checks, equality, conversion, keys and values of anything',
    Now: 'dates: parse, format, date math, compare, calendar grids and ranges',
    Dom: 'DOM elements: find, read and set attributes and styles, classes, events, size, position, inview, popovers',
    For: 'parsing and casting: query strings, option strings, slugs, file sizes',
    Run: 'timers: delay, interval, wait, debounce, throttle, animation frames',
    Hash: 'random values: numbers, ids, UUIDs, passwords, a numeric hash of any JSON value',
    Signal: 'a global event bus: bind, fire, pause and remove listeners',
    Locale: 'translations: messages with :tokens, plurals, localized number parsing',
    Cookie: 'browser cookies: get, set, forget',
};

export function buildLlms(outDir : string, modules : string[][], siteUrl : string) : void {

    const pages = modules.map(([name, label]) => {

        const file = name.toLowerCase();

        const source = readFileSync(join(docsDir, 'api', file + '.md'), 'utf8');

        return {
            name, label, file, source, ...parsePage(source),
        };
    });

    let index = guide(siteUrl) + '\n## Modules\n\n';

    for ( const page of pages ) {
        index += `- [${page.name} (${page.label})](${siteUrl}api/${page.file}.md): ${purposes[page.name] || page.intro}\n`;
    }

    for ( const page of pages ) {

        index += `\n## ${page.name} (${page.label})\n\n${page.intro}\n\n`;

        for ( const entry of page.entries ) {

            const call = entry.signature.startsWith(entry.name.replace(/\(.*$/, '')) ?
                entry.signature : entry.name;

            index += `- [\`${call}\`](${siteUrl}api/${page.file}#${entry.anchor}): ${entry.summary}\n`;
        }
    }

    const deprecated = pages.flatMap((page) => page.deprecated);

    index += '\n## Deprecated names\n\nThese still work but log a warning. Use the replacement.\n\n';
    index += '- `Any` → `Mix`\n- `Event` → `Signal`\n- `UUID()` → `Hash.uuid()`\n';
    index += deprecated.map((line) => `- ${line}\n`).join('');

    const full = pages.map((page) => page.source.trim()).join('\n\n---\n\n');

    mkdirSync(join(outDir, 'api'), {
        recursive: true,
    });

    for ( const page of pages ) {
        writeFileSync(join(outDir, 'api', page.file + '.md'), page.source);
    }

    writeFileSync(join(outDir, 'llms.txt'), index.trim() + '\n');
    writeFileSync(join(outDir, 'llms-full.txt'), guide(siteUrl).trim() + '\n\n---\n\n' + full + '\n');
}