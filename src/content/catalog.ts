import source from "./catalog/commands.json" with { type: "json" };
import media from "./catalog/images.json" with { type: "json" };
import { helpDemo } from "./demos/help.ts";
import { management } from "./demos/management.ts";
import { teams } from "./demos/team.ts";
import { subscriptions, access } from "./demos/subscriptions.ts";
import { personal } from "./demos/personal.ts";
import { games } from "./demos/games.ts";
import { queries } from "./demos/queries.ts";
import type { Demo, Library, Scene } from "./demo.ts";

export const images: Record<string, { file: string; preview: string; width: number; height: number }> = media;
export interface Command extends Demo {
  title: string;
  category: string;
  section: string;
  heading: string;
  description: string;
  usage: string;
  format: string;
  aliases: string[];
  condition: string;
  note: string;
  introduction: string;
}
export interface Section {
  name: string;
  commands: Command[];
}
export interface Category {
  name: string;
  sections: Section[];
}

const categoryTitles: Record<string, string> = { 功能: "功能查询", 开团: "副本开团", 订阅: "推送订阅" };
const commonIds = {
  group: ["help", "role", "daily", "create", "subscriptions"],
  personal: ["help", "profile", "companion", "role", "daily", "push"],
};

// 全角竖线既有同义写法，也有开关、不同操作和参数取值。只对同义命令提取别名。
const variants = new Set([
  "switch-plugin",
  "assistant",
  "interject",
  "welcome",
  "leave",
  "set-forbidden",
  "auto-reject",
  "personal-switch",
  "sheet-toggle",
  "sheet-generate",
  "sheet-auto-sync",
  "sheet-decide",
  "battle-points",
  "masters",
  "choose",
  "news-card",
  "purchase",
  "promo-code",
  "orders",
  "pet-rest",
]);

export function syntax(usage: string, demo: Demo) {
  const split = usage.search(/ [\[<]|（/);
  const head = split < 0 ? usage : usage.slice(0, split);
  const tail = split < 0 ? "" : usage.slice(split);
  const [primary, ...alternatives] = head.split("｜");
  const different = variants.has(demo.id);
  return {
    format: different ? usage : primary + tail,
    aliases: demo.aliases ?? (different ? [] : alternatives),
  };
}

export function buildCatalog(scene: Scene) {
  const library: Library = {
    ...queries(scene),
    ...subscriptions(scene),
    ...(scene === "group" ? { ...management, ...teams, ...games, ...access } : personal),
  };
  const byId = new Map<string, Command>();
  const errors: string[] = [];
  const categories: Category[] = [];
  const help: Command = {
    ...helpDemo(scene),
    title: "使用说明",
    description: "使用说明",
    section: "常用命令",
    category: "常用命令",
    heading: "",
    format: "使用说明 [分类]",
    usage: "使用说明 [分类]",
    condition: "",
    note: "",
    introduction: "",
    aliases: scene === "group" ? ["帮助", "功能"] : ["帮助", "功能", "命令帮助", "菜单"],
  };
  byId.set(help.id, help);
  for (const category of source[scene]) {
    for (const section of category.sections) {
      let name = categoryTitles[category.key] ?? category.title;
      if (category.key === "个人管理" && ["伙伴设置", "聊天记忆与主动联系"].includes(section.title))
        name = "伙伴设置与记忆";
      let group = categories.find((value) => value.name === name);
      if (!group) {
        group = { name, sections: [] };
        categories.push(group);
      }
      const commands: Command[] = [];
      let heading = "";
      for (const item of section.items) {
        if (item.subheading) heading = item.subheading;
        const detail = library[section.title]?.[item.description];
        if (!detail) {
          errors.push(`缺少演示 ${scene}/${section.title}/${item.description}`);
          continue;
        }
        if (byId.has(detail.id)) errors.push(`重复命令标识 ${scene}/${detail.id}`);
        const command: Command = {
          ...detail,
          ...syntax(item.usage, detail),
          title: detail.title ?? item.description,
          description: item.description,
          category: name,
          section: section.title,
          heading,
          usage: item.usage,
          condition: [section.paid ? "仅在高级订阅开放时可用" : "", item.tag].filter(Boolean).join(" · "),
          note: section.note,
          introduction: section.introduction,
        };
        byId.set(command.id, command);
        commands.push(command);
      }
      group.sections.push({ name: section.title, commands });
    }
  }
  const common = commonIds[scene].map((id) => byId.get(id)).filter((c): c is Command => !!c);
  return { byId, categories, common, errors };
}

export const catalogs = { group: buildCatalog("group"), personal: buildCatalog("personal") };

export function search(scene: Scene, query: string) {
  const terms = query.toLowerCase().trim().split(/\s+/);
  if (!terms[0]) return [];
  const hits: { command: Command; priority: number }[] = [];
  for (const command of catalogs[scene].byId.values()) {
    const primary = command.format.split(/[ ｜]/)[0];
    const labels = [primary, command.title, ...command.aliases].map((value) => value.toLowerCase());
    const content = [
      ...labels,
      command.category,
      command.section,
      command.heading,
      command.description,
      command.usage,
      command.summary,
      ...command.examples.map((v) => v.command),
    ]
      .join(" ")
      .toLowerCase();
    if (!terms.every((word) => content.includes(word))) continue;
    const priority = labels.includes(terms.join(" ")) ? 0 : labels.some((v) => v.startsWith(terms[0])) ? 1 : 2;
    hits.push({ command, priority });
  }
  return hits.sort((a, b) => a.priority - b.priority).map((hit) => hit.command);
}
