import DefaultTheme from "vitepress/theme";
import { h } from "vue";
import CodePen from "./CodePen.vue";
import HomeCode from "./HomeCode.vue";
import "../theme.css";

export default {
    extends: DefaultTheme,
    Layout() {

        // The home page shows a code example between the hero and the features.
        return h(DefaultTheme.Layout, null, {
            'home-features-before': () => h(HomeCode),
        });
    },
    enhanceApp({ app } : any) {
        app.component('CodePen', CodePen);
    },
};