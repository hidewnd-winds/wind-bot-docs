import type { Scene } from "../content/demo.ts";

export function docsPath(scene: Scene, suffix = "") {
  return (scene === "personal" ? "/private" : "") + suffix || "/";
}

// 兼容已分享的哈希地址，仅识别旧站的入口、教程和命令，不转发额外参数。
export function legacyPath(hash: string) {
  const old = /^#\/(group|personal)(\/(?:start|faq|command\/[a-z0-9-]+))?\/?$/.exec(hash);
  if (old) return docsPath(old[1] === "personal" ? "personal" : "group", old[2]);
}
