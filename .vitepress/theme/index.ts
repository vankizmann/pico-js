import DefaultTheme from "vitepress/theme";
import CodePen from "./CodePen.vue";
import "../theme.css";

export default {
    extends: DefaultTheme,
    enhanceApp({ app } : any) {
        app.component('CodePen', CodePen);
    },
};