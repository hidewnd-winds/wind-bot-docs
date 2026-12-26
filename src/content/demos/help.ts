import { button, demo, example, picture, type Scene } from "../demo.ts";

export function helpDemo(scene: Scene) {
  const targets =
    scene === "group"
      ? ["总览", "功能", "群管理", "群游戏", "开团", "订阅", "高级授权"]
      : ["总览", "功能", "个人管理", "订阅"];
  const examples = targets.map((target) => {
    const command = target === "功能" ? "使用说明" : `使用说明 ${target}`;
    const image = `help-${scene}-${target}`;
    if (scene === "personal") return example(command, picture(image));
    // 和群帮助菜单一致，去掉当前分类，剩余按钮均分两行。
    const actions = ["群管理", "功能", "开团", "订阅", "高级授权"]
      .filter((name) => name !== target)
      .map((name) => button(name === "订阅" ? "订阅推送" : name, "help", targets.indexOf(name)));
    const half = Math.ceil(actions.length / 2);
    return example(command, picture(image, undefined, [actions.slice(0, half), actions.slice(half)]));
  });
  if (scene === "group") {
    const access = examples[targets.indexOf("高级授权")];
    for (const topic of ["会员", "优惠码", "兑换码"]) {
      examples.push(example("帮助 " + topic, access.messages[1]));
    }
  }
  return demo(
    "help",
    scene === "group"
      ? "查推送发「帮助 订阅」，查套餐和用码方式发「帮助 高级授权」。"
      : "查看个人机器人命令分类和完整用法。",
    ...examples,
  );
}
