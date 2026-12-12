import { existsSync, readdirSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { catalogs, images } from "../src/content/catalog.ts";
import type { Message } from "../src/content/demo.ts";
import { followUp } from "../src/content/demo.ts";
import { guides } from "../src/content/guides/index.ts";

const root = fileURLToPath(new URL("../public/", import.meta.url));
const errors: string[] = [];
const usage = new Set<string>();
const files = new Set<string>();
let actions = 0;
let examples = 0;

for (const scene of ["group", "personal"] as const) {
  const { byId, errors: missing, common } = catalogs[scene];
  errors.push(...missing);
  if (process.argv.includes("--report")) {
    console.log(`${scene} 缺失演示 ${missing.filter((error) => error.startsWith("缺少演示")).length} 条`);
  }
  if (common.length !== (scene === "group" ? 5 : 6)) errors.push(`${scene} 缺少常用命令`);
  for (const page of Object.values(guides[scene])) {
    for (const [title, , id] of page.steps) {
      if (!byId.has(id)) errors.push(`${scene} 指南链接无效 ${title} → ${id}`);
    }
  }

  function validateMessage(message: Message, location: string) {
    if (!message.text?.trim() && !message.image) errors.push(`${location} 空消息`);
    if (message.image) {
      usage.add(message.image);
      if (!Object.hasOwn(images, message.image)) errors.push(`${location} 缺少图片 ${message.image}`);
    }
    const rows = message.buttons ?? [];
    if (rows.some((row) => !row.length)) errors.push(`${location} 存在空按钮行`);
    for (const action of [...rows.flat(), ...(message.links ?? [])]) {
      actions++;
      const name = location + " / " + action.label;
      if (!action.label.trim()) errors.push(`${name} 无按钮文字`);
      if ("replies" in action) {
        if (!action.replies.some((m) => !m.user)) errors.push(`${name} 没有对应回复`);
        for (const reply of action.replies) validateMessage(reply, name);
      } else {
        // 引用的例子独立遍历，避免菜单互相跳转时产生递归。
        try {
          followUp(action, byId);
        } catch (error) {
          errors.push(`${name} ${error}`);
        }
      }
    }
  }

  for (const command of byId.values()) {
    const location = scene + "/" + command.id;
    if (!/^[a-z][a-z0-9-]*$/.test(command.id) || !command.summary || !command.examples.length)
      errors.push(`${location} 标识、说明或示例缺失`);
    if (new Set(command.examples.map((item) => item.command)).size !== command.examples.length)
      errors.push(`${location} 有重复的发送示例`);
    for (const item of command.examples) {
      examples++;
      const [first, ...rest] = item.messages;
      if (!item.command.trim() || first?.text !== item.command || !first.user || !rest.length || rest[0].user)
        errors.push(`${location} 必须先发命令再回复`);
      for (const msg of item.messages) validateMessage(msg, location);
    }
    for (const msg of command.panels ?? []) validateMessage(msg, location);
  }
  console.log(`${scene}: ${byId.size - 1} 条公开用法，另含使用说明。`);
}

for (const [key, image] of Object.entries(images)) {
  if (![image.width, image.height].every((n) => Number.isInteger(n) && n > 0)) errors.push(`尺寸无效 ${key}`);
  for (const file of [image.preview, image.file]) {
    files.add(file);
    if (
      !/^[\p{L}\d-]+\.(jpg|webp|png|gif)$/u.test(file) ||
      !existsSync(root + "demos/" + file) ||
      !statSync(root + "demos/" + file).size
    )
      errors.push(`文件无效 ${file}`);
  }
}
for (const file of readdirSync(root + "demos")) {
  if (!file.startsWith(".") && !files.has(file)) errors.push(`未登记的图片 ${file}`);
}
for (const avatar of ["bot", "user"]) {
  if (!existsSync(root + "avatars/" + avatar + ".jpg")) errors.push(`缺少头像 ${avatar}`);
}
const unreferenced = Object.keys(images).filter((key) => !usage.has(key));
if (unreferenced.length) console.warn("未引用的样例图", unreferenced.join("、"));
console.log(`共 ${examples} 个发送示例、${actions} 个按钮及快捷操作、${usage.size} 张演示图。`);
if (errors.length) {
  console.error(errors.join("\n"));
  if (!process.argv.includes("--report")) process.exitCode = 1;
}
