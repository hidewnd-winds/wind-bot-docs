import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { catalogs } from "../src/content/catalog.ts";
import { guides } from "../src/content/guides/index.ts";
import { docsPath } from "../src/router/paths.ts";

// Pages 不提供 Nginx 的路由回退。仅为已知页面生成入口，缺失资源仍返回 404。
for (const scene of ["group", "personal"] as const) {
  const routes = [
    docsPath(scene),
    ...Object.keys(guides[scene]).map((page) => docsPath(scene, "/" + page)),
    ...Array.from(catalogs[scene].byId.keys(), (id) => docsPath(scene, "/command/" + id)),
  ];
  for (const route of routes) {
    if (route === "/") continue;
    const directory = join("dist", route);
    mkdirSync(directory, { recursive: true });
    copyFileSync("dist/index.html", join(directory, "index.html"));
  }
  console.log(`${scene} 已生成 ${routes.length} 个页面入口`);
}
