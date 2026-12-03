<script setup lang="ts">
import { withBase } from "vitepress";
import HomeCode from "./HomeCode.md";

// The code example on the home page, between the hero and the features. A home
// page has no markdown body above the features, so the snippet lives in its own
// markdown file, which VitePress highlights like any code block.
</script>

<template>
    <div class="home-code">
        <div class="home-code__frame">
            <div class="home-code__body vp-doc">
                <HomeCode />
            </div>
            <div class="home-code__footer">
                <span>One import, plain functions, no dependencies.</span>
                <a :href="withBase('/guide/getting-started')">Get started</a>
            </div>
        </div>
    </div>
</template>

<style scoped>
.home-code {
    padding: 0 24px;
    margin-bottom: 48px;
}

@media (min-width: 640px) {
    .home-code {
        padding: 0 48px;
    }
}

@media (min-width: 960px) {
    .home-code {
        padding: 0 64px;
    }
}

.home-code__frame {
    max-width: 1152px;
    margin: 0 auto;
    overflow: hidden;
    border-radius: 12px;
    background: var(--vp-c-bg-soft);
}

.home-code__body :deep(div[class*='language-']) {
    margin: 0;
    border-radius: 0;
}

.home-code__footer {
    display: flex;
    flex-wrap: wrap;
    gap: 8px 16px;
    align-items: center;
    justify-content: space-between;
    padding: 14px 24px;
    font-size: 14px;
    color: var(--vp-c-text-2);
    border-top: 1px solid var(--vp-c-divider);
}

.home-code__footer a {
    font-weight: 500;
    color: var(--vp-c-brand-1);
}
</style>