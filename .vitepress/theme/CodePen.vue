<script setup lang="ts">
import { computed } from "vue";
import starterHtml from "./playground/starter.html?raw";
import starterCss from "./playground/starter.css?raw";
import starterJs from "./playground/starter.js?raw";

// CodePen only takes a prefilled pen as a POST to /pen/define, so the button
// is a form that opens the new pen in a tab. The library comes from the CDN
// browser build, which puts every module on the global `pi`.
const props = defineProps({
    title: { type: String, default: 'pico-js playground' },
    html: { type: String, default: starterHtml },
    css: { type: String, default: starterCss },
    js: { type: String, default: starterJs },
    label: { type: String, default: 'Open in CodePen' },
});

const script = 'https://cdn.jsdelivr.net/npm/@kizmann/pico-js@2/dist/pico-js.browser.js';

const data = computed(() => {
    return JSON.stringify({
        title: props.title, html: props.html, css: props.css, js: props.js, js_external: script, editors: '001',
    });
});
</script>

<template>
    <form class="codepen" action="https://codepen.io/pen/define" method="POST" target="_blank">
        <input type="hidden" name="data" :value="data">
        <button type="submit">{{ label }}</button>
    </form>
</template>

<style scoped>
.codepen {
    margin: 16px 0;
}

.codepen button {
    padding: 0 20px;
    line-height: 38px;
    border-radius: 20px;
    font-size: 14px;
    font-weight: 600;
    color: var(--vp-button-brand-text);
    background-color: var(--vp-button-brand-bg);
    transition: background-color 0.25s;
}

.codepen button:hover {
    background-color: var(--vp-button-brand-hover-bg);
}
</style>