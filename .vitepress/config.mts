import { defineConfig } from "vitepress";
import { buildLlms } from "./llms.mts";
import { readdirSync } from "node:fs";
import { join } from "node:path";

// GitHub Pages serves the project under /pico-js/; a custom domain serves it
// from the root, so the workflow can override the base without a code change.
const base = process.env.DOCS_BASE || '/pico-js/';

// README.md is included into the docs, so its links must work on GitHub too.
// It links to the published site, and the build turns those back into
// internal links so they stay in the same tab and pass the dead-link check.
// Plain files such as llms.txt or api/arr.md are no pages, so they keep the
// full URL and open as files.
const siteUrl = 'https://vankizmann.github.io/pico-js/';

// Each module as [export name, sidebar label]; the label is the full name.
const modules = [
    ['Arr', 'Array'],
    ['Obj', 'Object'],
    ['Str', 'String'],
    ['Num', 'Number'],
    ['Mix', 'Mixed'],
    ['Now', 'Now'],
    ['Dom', 'DOM'],
    ['For', 'Format'],
    ['Run', 'Runner'],
    ['Hash', 'Hash'],
    ['Signal', 'Signal'],
    ['Locale', 'Locale'],
    ['Cookie', 'Cookie'],
];

// Each version has its own page in docs/changelog, named after the version
// (2.2.0.md); the sidebar lists them newest first, so a release needs no config edit.
const versions = readdirSync(join(import.meta.dirname, '..', 'docs', 'changelog'))
    .filter((file) => /^\d+\.\d+\.\d+.*\.md$/.test(file))
    .map((file) => file.replace(/\.md$/, ''))
    .sort((a, b) => b.localeCompare(a, 'en', { numeric: true }));

const guideItems = [
    {
        text: 'Getting started', link: '/guide/getting-started',
    },
    {
        text: 'AI agents', link: '/guide/ai-agents',
    },
    {
        text: 'Performance', link: '/guide/performance',
    },
];

const nav = [
    {
        text: 'Guide', items: guideItems,
    },
    {
        text: 'API', link: '/api/arr',
    },
    {
        text: 'Changelog', link: '/changelog/' + versions[0],
    },
    {
        text: 'npm', link: 'https://www.npmjs.com/package/@kizmann/pico-js',
    },
];

const apiItems = modules.map(([name, label]) => {
    return {
        text: label, link: '/api/' + name.toLowerCase(),
    };
});

const changelogItems = versions.map((version) => {
    return {
        text: version, link: '/changelog/' + version,
    };
});

const sidebar = [
    {
        text: 'Guide',
        items: guideItems,
    },
    {
        text: 'API',
        items: apiItems,
    },
    {
        text: 'Changelog',
        items: changelogItems,
    },
];

const logo = {
    light: '/logo-light.svg', dark: '/logo-dark.svg'
};

const socialLinks = [
    {
        icon: 'github', link: 'https://github.com/vankizmann/pico-js',
    },
];

const head : any = [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: base + 'favicon.svg' }],
];

const localizeSiteLinks = (md : any) => {
    md.core.ruler.push('localize-site-links', (state : any) => {
        for ( const token of state.tokens ) {
            for ( const child of token.children || [] ) {

                const href = child.attrGet && child.attrGet('href');

                if ( child.type !== 'link_open' || !href || /\.(txt|md)$/.test(href) ) {
                    continue;
                }

                if ( href.startsWith(siteUrl) ) {
                    child.attrSet('href', '/' + href.slice(siteUrl.length));
                }
            }
        }
    });
};

// The repository root is the VitePress root, so config, theme and build output
// live in /.vitepress while the pages stay in /docs.
export default defineConfig({
    base: base,
    srcDir: 'docs',
    title: 'pico-js',
    description: 'A small JavaScript helper library for arrays, objects, strings, dates and the DOM.',
    head: head,
    cleanUrls: true,
    lastUpdated: true,
    markdown: {
        config: localizeSiteLinks,
    },
    buildEnd: (site : any) => {
        buildLlms(site.outDir, modules, siteUrl);
    },
    themeConfig: {
        logo: logo,
        siteTitle: false,
        nav: nav,
        sidebar: sidebar,
        outline: 'deep',
        socialLinks: socialLinks,
        search: {
            provider: 'local',
        },
        editLink: {
            pattern: 'https://github.com/vankizmann/pico-js/edit/master/docs/:path',
        },
    },
});