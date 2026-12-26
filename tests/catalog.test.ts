import test from "node:test";
import assert from "node:assert/strict";
import source from "../src/content/catalog/commands.json" with { type: "json" };
import { catalogs, images, search } from "../src/content/catalog.ts";
import { followUp } from "../src/content/demo.ts";

const group = catalogs.group.byId;
const personal = catalogs.personal.byId;

test("公开展示目录逐条匹配，不混入超管、私聊专属或仅群聊命令", () => {
  for (const scene of ["group", "personal"] as const) {
    const list = source[scene].flatMap((category) => category.sections.flatMap((section) => section.items));
    const data = catalogs[scene];
    assert.deepEqual(data.errors, []);
    assert.equal(data.byId.size, list.length + 1);
    assert.deepEqual(
      [...data.byId.values()].slice(1).map((cmd) => cmd.usage),
      list.map((item) => item.usage),
    );
    assert.equal(
      data.categories.some((category) => category.name === "超管"),
      false,
    );
    assert.equal(search(scene, "使用说明 超管").length, 0);
  }
  for (const id of ["signup", "share-roles", "pet", "feedback", "plans"])
    assert.ok(group.has(id) && !personal.has(id));
  for (const id of ["intro", "profile", "companion", "memory"]) assert.ok(personal.has(id) && !group.has(id));
  assert.match(group.get("purchase")!.condition, /仅在高级订阅开放时可用/);
  assert.doesNotMatch(group.get("orders")!.condition, /仅在高级订阅开放时可用/);
  assert.match(personal.get("daily-format")!.examples[0].command, /更新个人参数/);
  assert.match(group.get("daily-format")!.examples[0].command, /更新群参数/);
  assert.ok(!personal.get("subscribe")!.condition.includes("群管理"));
});

test("会员、用码和推送各自可查，公开手册只包含用户可操作的内容", () => {
  for (const [term, id] of [
    ["会员", "plans"], ["VIP", "plans"], ["群会员", "plans"], ["高级订阅", "plans"],
    ["优惠码", "promo-code"], ["折扣码", "promo-code"], ["立减码", "promo-code"],
    ["兑换码", "duration-code"], ["时长码", "duration-code"], ["群订阅状态", "remaining"],
    ["我的订单", "orders"], ["群邀请码", "invite"], ["订阅", "subscriptions"],
  ]) {
    assert.equal(search("group", term)[0]?.id, id, term);
    if (term !== "订阅") assert.ok(!personal.has(id));
  }
  assert.deepEqual(group.get("promo-code")!.examples.map((e) => e.command), [
    "开启高级订阅 示例方案 优惠码 示例码", "订阅续费 示例方案 优惠码 示例码",
  ]);
  assert.equal(group.get("duration-code")!.examples[0].command, "兑换 示例时长码");
  for (const text of ["帮助 会员", "帮助 优惠码", "帮助 兑换码"]) {
    assert.equal(group.get("help")!.examples.find((e) => e.command === text)?.messages[1].image, "help-group-高级授权");
  }
  assert.match(group.get("orders")!.summary, /暂停销售后仍可查历史订单/);
  assert.doesNotMatch(JSON.stringify([...group.values(), ...personal.values()]),
    /超管|后台|补发高级订阅|创建兑换码|兑换码列表|更新群配置 <群ID>|更新群配置 DEMO_GROUP/);
});

test("别名、命令和示例搜索能定位对应模块，并保持同名功能按分类分离", () => {
  for (const [term, id] of [
    ["日常查询", "daily"],
    ["装分", "equipment"],
    ["副本统计", "matrix"],
    ["cd", "cd"],
    ["群配置", "status"],
    ["活动日历", "projection"],
    ["dps", "dps"],
    ["奇遇图鉴", "album"],
    ["角色统计", "role-stats"],
    ["试炼秒伤", "trial-dps"],
    ["试炼dps", "trial-dps"],
    ["秒伤", "trial-dps"],
  ]) {
    assert.equal(search("group", term)[0].id, id, term);
  }
  assert.ok(search("group", "活动主题").some((c) => c.id === "set-option"));
  assert.ok(search("group", "活动风格").some((c) => c.id === "set-option"));
  assert.ok(!personal.get("daily")!.summary.includes("活动主题"));
  assert.ok(!personal.get("equipment")!.summary.includes("活动主题"));
  assert.ok(search("group", " 剑胆琴心   叶叶 ").some((c) => c.id === "role"));
  assert.deepEqual(search("group", "无此命令zz"), []);
  assert.ok(search("personal", "主动联系").some((c) => c.id === "contact-on"));
  assert.equal(search("group", "开始对局").length, 4);
  assert.ok(group.get("matrix")!.format.includes("…｜全部"));
  assert.equal(group.get("matrix")!.aliases.length, 2);
});

test("互逆操作有各自的命令与响应，不能仅作为别名", () => {
  for (const id of [
    "assistant",
    "interject",
    "switch-plugin",
    "sheet-toggle",
    "pet-rest",
    "sheet-decide",
    "set-forbidden",
  ]) {
    const command = group.get(id)!;
    assert.equal(command.examples.length, 2);
    assert.deepEqual(command.aliases, []);
    assert.notDeepEqual(command.examples[0].messages[1], command.examples[1].messages[1]);
  }
});

test("帮助总览每行 3+2，分类隐藏自身，个人帮助没有群按钮", () => {
  const examples = group.get("help")!.examples;
  const overview = examples[0].messages[1];
  assert.equal(examples[0].command, "使用说明 总览");
  assert.deepEqual(
    overview.buttons!.map((row) => row.length),
    [3, 2],
  );
  const first = followUp(overview.buttons![0][0], group);
  assert.equal(first.length, 1);
  assert.equal(first[0].image, "help-group-群管理");
  assert.deepEqual(
    first[0].buttons!.map((row) => row.length),
    [2, 2],
  );
  assert.deepEqual(
    examples[1].messages[1].buttons!.flat().map((b) => b.label),
    ["群管理", "开团", "订阅推送", "高级授权"],
  );
  assert.ok(personal.get("help")!.examples.every((e) => !e.messages[1].buttons));
});

test("命令和回调保留不同的发言顺序，按钮可连续触发多步回复", () => {
  const role = group.get("role")!.examples[0].messages[1];
  const equipment = followUp(role.links![1], group);
  assert.equal(equipment[0].text, "属性 剑胆琴心 叶叶");
  assert.ok(equipment[0].user);
  const swapped = followUp(equipment[1].buttons![1][0], group);
  assert.equal(swapped[0].image, "equip-tianluo");
  const result = group.get("team")!.examples[0].messages[1];
  const signup = followUp(result.buttons![0][0], group)[0];
  assert.match(signup.text!, /报名成功/);
  assert.equal(followUp(signup.buttons![0][0], group)[0].image, "team-3");
  const pet = group.get("pet")!.examples[0].messages[1];
  const trip = followUp(pet.buttons!.at(-1)![0], group)[0];
  assert.match(trip.text!, /照顾与出游/);
  assert.equal(followUp(trip.buttons!.at(-1)![0], group)[0].image, "pet");
  assert.notEqual(images["card-magic"].preview, images["card-magic"].file);
  assert.throws(() => followUp({ target: "unknown", label: "无效", index: 0, send: true }, group));
});

test("群配置面板按开关状态刷新，禁用后仅能重新启用机器人", () => {
  const initial = group.get("status")!.examples[0].messages[1];
  const stopAssistant = followUp(initial.buttons![1][0], group)[0];
  assert.equal(stopAssistant.image, "group-status-2");
  assert.equal(stopAssistant.buttons![1][0].label, "开启智能助手");
  const both = followUp(stopAssistant.buttons![1][1], group)[0];
  assert.equal(both.image, "group-status-6");
  const disabled = followUp(both.buttons![0][0], group)[0];
  assert.equal(disabled.buttons![0][0].label, "开启机器人");
  assert.match(followUp(disabled.buttons![2][1], group)[0].text!, /已关闭机器人/);
  const restored = followUp(disabled.buttons![0][0], group)[0];
  assert.equal(restored.image, both.image);
  const servers = followUp(restored.buttons![2][0], group)[0];
  assert.match(followUp(servers.buttons![0][3], group)[0].text!, /剑胆琴心/);
  assert.match(followUp(restored.buttons![2][1], group)[0].text!, /分类未暂停/);
  assert.equal(initial.buttons![1][0].label, "关闭智能助手");
});

test("群号决定授权入口，配置引导可经免艾特进入授权并继续绑定", () => {
  const examples = group.get("authorize")!.examples;
  for (const { command, messages } of examples) {
    const [request, reply] = messages;
    assert.equal(request.user, "owner");
    assert.equal(request.text, command);
    assert.match(reply.text!, /获取群内全部消息/);
    assert.match(reply.text!, /机器人主动在群聊内发言/);
    if (/ \d+$/.test(command)) {
      assert.ok("authorization" in reply.buttons![0][0]);
    } else {
      assert.equal(reply.buttons, undefined);
    }
  }
  const setup = group.get("setup")!.examples[0].messages[1];
  const [, permissions] = followUp(setup.links![0], group);
  const [request, guide] = followUp(permissions.buttons![0][0], group);
  assert.match(request.text!, /^免艾特 \d+$/);
  const [done] = followUp(guide.buttons![0][0], group);
  const [next, binding] = followUp(done.links![1], group);
  assert.equal(next.text, "下一步");
  assert.match(binding.text!, /绑定服务器/);
  assert.equal(personal.has("authorize"), false);
});

test("交易行候选各有明细，日常格式切换沿用所在场景的命令", () => {
  for (const catalog of [group, personal]) {
    const listing = catalog.get("trade")!.examples[0].messages[1];
    const details = listing.links!.map((action) => followUp(action, catalog));
    assert.deepEqual(
      details.map((messages) => messages[1].image),
      ["trade-1", "trade-2", "trade-3", "trade-4"],
    );
    for (const [i, messages] of details.entries()) {
      assert.equal(messages[0].user, true);
      assert.ok(messages[0].text!.endsWith(`1_${101 + i}`));
    }
    const settings = catalog.get("daily-format")!.examples;
    const text = settings[1].messages.at(-1)!;
    assert.match(text.text!, /日常速报/);
    const switched = followUp(text.links![0], catalog);
    assert.equal(switched[0].text, settings[0].command);
    assert.equal(switched.at(-1)!.image, "daily");
  }
});
