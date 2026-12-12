import { createApp } from "vue";
import "@fontsource/geist/latin-400.css";
import "@fontsource/geist/latin-500.css";
import App from "./App.vue";
import { router } from "./router/index.ts";
import "./styles/site.css";
import "./styles/home.css";
import "./styles/chat.css";

const app = createApp(App);
app.use(router);
router.isReady().then(() => app.mount("#app"));
