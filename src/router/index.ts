import { createRouter, createWebHistory } from "vue-router";
import { catalogs } from "../content/catalog.ts";
import type { Scene } from "../content/demo.ts";
import CommandList from "../views/CommandList.vue";
import GuidePage from "../views/GuidePage.vue";
import HomePage from "../views/HomePage.vue";
import { docsPath, legacyPath } from "./paths.ts";

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: docsPath("group"), name: "home", component: HomePage, meta: { scene: "group" } },
    { path: docsPath("personal"), component: CommandList, meta: { scene: "personal" } },
    ...(["group", "personal"] as const).flatMap((scene) => [
      { path: docsPath(scene, "/command/:id"), component: CommandList, meta: { scene } },
      { path: docsPath(scene, "/:page(start|faq)"), component: GuidePage, meta: { scene } },
      { path: docsPath(scene, "/:pathMatch(.*)*"), redirect: docsPath(scene) },
    ]),
  ],
  scrollBehavior(to, _from, saved) {
    // 命令链接始终对准标题；历史像素位置在手机旋转和收起目录后已不再可靠。
    if (to.params.id) {
      if (to.params.id === "help") return { top: 0 };
      // 首次打开分享链接时 Vue 可能还未挂载导航，偏移量直接取根元素的响应式样式。
      const top = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop);
      return { el: "#" + to.params.id, top };
    }
    return saved ?? { top: 0 };
  },
});

router.beforeEach((to) => {
  const previous = to.path === "/" && legacyPath(to.hash);
  if (previous) return { path: previous, replace: true };
  const scene = to.meta.scene as Scene;
  if (to.params.id && !catalogs[scene].byId.has(String(to.params.id))) {
    return docsPath(scene);
  }
});
