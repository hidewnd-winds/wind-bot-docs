import { answer, button, demo, example, send, type Demo, type Message } from "../demo.ts";

const home = button("回小院", "pet");
const profile =
  "团子 · 小落墨 · 初逢\n结缘 2 天 · 江湖阅历 12/20\n羁绊 28/1000（初识） · 所在：家园小院\n饱食 68 · 心情 87 · 精力 65\n今日陪伴：待完成";
const choice = "偏好已记下，按你的选择安排生活。";
const pages: Message[] = [
  {
    text: "驭兽奇缘 · 近况\n" + profile + "\n它正在自在生活，随时愿意与你相伴。",
    image: "pet",
    buttons: [
      [button("看看心愿", "pet-wish"), button("陪伴一会儿", "pet-visit")],
      [button("商店", "pet-shop")],
    ],
  },
  {
    text: "驭兽奇缘 · 照顾与出游\n" + profile,
    buttons: [
      [button("添补给", "pet-food"), button("照顾它", "pet-care")],
      [button("出游", "pet-map"), button("看行程", "pet-trip")],
    ],
  },
  {
    text: "驭兽奇缘 · 朋友与邀约\n" + profile,
    buttons: [
      [button("好友", "pet-friends"), send("邀约", "pet-invite")],
      [button("待赴之约", "pet-pending"), button("小院茶叙", "pet-event")],
    ],
  },
  {
    text: "驭兽奇缘 · 行囊与故事\n" + profile,
    buttons: [
      [button("行囊", "pet-bag"), button("收藏与装扮", "pet-collection")],
      [button("本领", "pet-skills"), button("游记", "pet-diary")],
    ],
  },
  {
    text: "驭兽奇缘 · 个人设置\n" + profile,
    buttons: [
      [button("生活偏好", "pet-preferences"), send("起个名字", "pet-rename")],
      [button("相伴成就", "pet-achievements"), button("更多设置", "pet-settings")],
    ],
  },
];

function page(index: number): Message {
  const entry = pages[index];
  const nav = [];
  if (index > 0) nav.push(button("上一页", "pet", index - 1));
  if (index < pages.length - 1) nav.push(button("下一页", "pet", index + 1));
  return { ...entry, text: entry.text + `\n第 ${index + 1}/5 页`, buttons: [...entry.buttons!, nav] };
}

function pet(id: string, summary: string, command: string, response: Message | string) {
  return demo("pet-" + id, summary, example("宠物 " + command, response));
}

export const pets: Record<string, Demo> = {
  查看宠物菜单: {
    ...demo(
      "pet",
      "查看小院近况，点击菜单下方按钮翻页、照顾伙伴或安排出游。",
      example("宠物 菜单", page(0)),
      example("宠物", {
        text: "稻香初逢\n有一位小伙伴正等着与你结缘。\n随机结缘后长期陪伴，不重抽、不弃养。\n默认允许自主游历和友善相遇，可随时在偏好中调整。",
        buttons: [[button("结缘一只", "pet-adopt"), button("怎么玩", "pet-help")]],
      }),
    ),
    panels: pages.map((_, index) => page(index)),
    title: "云宠物",
    aliases: ["宠物", "宠物菜单", "云宠物", "驭兽奇缘"],
  },
  查看玩法帮助: pet("help", "查看完整玩法和命令长图，点击放大阅读。", "帮助", {
    text: "驭兽奇缘 · 玩法与命令指南",
    image: "pet-help",
    buttons: [[home]],
  }),
  查看游戏规则: demo(
    "pet-rules",
    "通过群游戏规则入口查看养成指南。",
    example("游戏规则 宠物", { text: "驭兽奇缘 · 玩法与命令指南", image: "pet-help", buttons: [[home]] }),
  ),
  结缘宠物: {
    ...pet("adopt", "随机结缘一位长期相伴的跟宠。结缘后不能重抽或弃养。", "结缘", {
      text: "稻香初逢\n你和小落墨结缘了！\n小落墨 · 初逢\n结缘 0 天 · 江湖阅历 0/20",
      image: "pet",
      buttons: [[send("起个名字", "pet-rename"), button("伙伴档案", "pet-profile")]],
    }),
    aliases: ["领养宠物"],
  },
  查看宠物档案: pet("profile", "查看伙伴成长、心情和个性。也可以在群里实际 @ 一位好友。", "档案", {
    text:
      "伙伴档案\n" +
      profile +
      "\n好奇：78\n勇敢：尚未了解\n性别：雌\n清洁 85 · 健康 96 · 压力 5\n个性来自共同经历。",
    image: "pet",
    buttons: [
      [
        answer("原型图鉴", {
          text: "小落墨 · 图鉴\n原型：小落墨\n江湖来处：江湖奇缘\n虽有不同来处，本领与口味还要在相伴中慢慢了解。",
        }),
        home,
      ],
    ],
  }),
  修改宠物名字: pet("rename", "新名字为 2～12 字，每日可修改一次。", "改名 团子", "以后就叫「团子」啦。"),
  查看宠物心愿: pet("wish", "选择一个心愿，陪它一起实现。", "心愿", {
    text: "伙伴心愿\n想和它一起做些什么？",
    buttons: [
      ["把稻香春色带回小院", "再去听一次雨"].map((name) =>
        answer(name, {
          text: `记下了心愿「${name}」。出发前会再让你确认目的地。`,
          buttons: [[button("准备出游", "pet-map")]],
        }),
      ),
      [home],
    ],
  }),
  查看宠物成就: pet("achievements", "查看已经解锁的相伴纪念和称号。", "成就", {
    text: "相伴成就\n稻香初逢 · 已点亮\n竹篮小憩 · 已点亮",
    buttons: [[button("称号", "pet-titles"), button("共同回忆", "pet-memories")]],
  }),
  查看旅行日记: pet("diary", "按页翻看路上发生的故事。", "日记 1", {
    text: "旅行日记\n12月11日 · 听稻香村的雨声\n团子在村口的旧伞下躲了一场雨，带回一枚稻香叶片。",
    buttons: [[button("珍藏回忆", "pet-memories"), home]],
  }),
  查看重要回忆: pet("memories", "按页回顾结缘和共同完成的心愿。", "回忆 1", {
    text: "共同回忆\n12月10日 · 稻香初逢\n那天你给小落墨起名「团子」。",
    buttons: [[button("游记", "pet-diary"), home]],
  }),
  查看照顾菜单: pet("care", "根据伙伴当前需要选择照顾方式，外出时可查看行程。", "照顾", {
    text: "照顾伙伴\n按它的需要照顾就好，不必样样操心。",
    buttons: [
      [button("摸摸", "pet-pat"), button("玩耍", "pet-play")],
      [button("散步", "pet-walk"), button("梳洗", "pet-clean")],
      [
        answer("下一页", {
          text: "照顾伙伴 · 2/2",
          buttons: [[button("照料", "pet-health"), button("歇息", "pet-rest")], [button("上一页", "pet-care")]],
        }),
      ],
    ],
  }),
  查看食物补给: pet("food", "查看偏好及可用补给，免费口粮和行囊物品分别选择。", "补给", {
    text: "添一份补给\n偏爱：渡口鱼脯；不太喜欢：暂未发现。\n基础补给免费。点击特色补给只消耗所选的一份。",
    buttons: [[button("随行口粮", "pet-feed"), button("渡口鱼脯 ×2", "pet-feed", 1)], [home]],
  }),
  陪伴宠物: pet(
    "visit",
    "完成今天的陪伴，让伙伴积累成长。",
    "陪伴",
    "它记住了今天这会儿陪伴。\n心情 +4 · 羁绊 +2",
  ),
  抚摸宠物: pet("pat", "在小院里和伙伴亲近一会儿。", "摸摸", "团子舒服地眯起眼睛，蹭了蹭你的手心。\n心情 +3"),
  喂食宠物: demo(
    "pet-feed",
    "不指定食物时使用基础口粮，也可选择已有的特色补给。",
    example("宠物 喂食", "补给已添好，它露出了满足的样子。\n饱食 +24"),
    example("宠物 喂食 渡口鱼脯", "补给已添好，它露出了满足的样子。\n饱食 +28 · 心情 +3"),
  ),
  陪宠物玩耍: pet(
    "play",
    "指定行囊中的玩具，或留空让伙伴选择。",
    "玩耍 布球",
    "团子追着布球绕了小院一圈。\n心情 +5 · 精力 -4",
  ),
  带宠物散步: pet("walk", "在家园附近短暂散步。", "散步", "沿着院外的小路走了走，团子放松下来。\n压力 -3"),
  清洁宠物: pet("clean", "为伙伴梳洗，提升清洁状态。", "清洁", "梳洗完毕，团子的毛发蓬松起来。\n清洁 +15"),
  照料宠物: pet("health", "查看并照顾伙伴的身体状况。", "照料", "它现在很健康，安心陪它待一会儿吧。"),
  宠物作息: demo(
    "pet-rest",
    "安排伙伴休息一小时，期间可以提前叫醒。",
    example("宠物 休息", {
      text: "安心歇息一个小时，也可随时叫醒。",
      buttons: [[button("叫醒它", "pet-rest", 1)]],
    }),
    example("宠物 起床", "已经醒来，看看想做什么吧。"),
  ),
  查看旅行地图: pet("map", "查看目的地、预计用时和当前能否前往。", "地图", {
    text: "江湖去处\n稻香村 · 15～30分钟\n扬州街巷 · 30～60分钟\n万花谷 · 60～90分钟 · 尚未开放\n七秀坊 · 60～90分钟 · 尚未开放",
    buttons: [[button("稻香村", "pet-travel"), button("扬州街巷", "pet-travel", 1)], [home]],
  }),
  安排宠物旅行: demo(
    "pet-travel",
    "选择目的地并确认，出发后暂时不能喂食或摸摸。",
    ...["稻香村", "扬州街巷"].map((name, i) =>
      example("宠物 旅行 " + name, {
        text: `准备出发 · ${name}\n现实时间约${i ? "30～60" : "15～30"}分钟；安心去忙，它会照顾好自己。\n出发后暂时不能喂食或摸摸，到期安全返家。`,
        buttons: [
          [answer("出发", { text: `出发去${name}，预计 12月12日 ${i ? "15:45" : "15:25"} 返家。` })],
          [home],
        ],
      }),
    ),
  ),
  查看旅行进度: pet("trip", "查看伙伴当前的位置和预计返家时间。", "行程", {
    text: "游历行程\n目的地：稻香村\n预计返家：12月12日 15:25\n提前归家便没有归途收获，沿途见闻仍会记在心里。",
    buttons: [[button("提前归家", "pet-recall"), home]],
  }),
  提前召回宠物: pet(
    "recall",
    "通知旅途中的伙伴提前返家，会放弃归途收获。",
    "召回",
    "已经捎去归家的消息，预计 12月12日 15:12 回来。",
  ),
  自主旅行设置: demo(
    "pet-auto",
    "决定是否允许伙伴自行安排旅行。",
    example("宠物 自主旅行 开启", choice),
    example("宠物 自主旅行 关闭", choice),
  ),
  旅行提醒设置: demo(
    "pet-alert",
    "选择伙伴是否托人捎来旅途见闻。",
    example("宠物 旅行提醒 开启", choice),
    example("宠物 旅行提醒 关闭", choice),
  ),
  社交模式设置: demo(
    "pet-social",
    "选择是否让伙伴在旅途中结识朋友。",
    ...["友善", "开放", "关闭"].map((name) => example("宠物 社交 " + name, choice)),
  ),
  查看生活偏好: pet("preferences", "查看自主游历、提醒和相遇偏好。", "偏好", {
    text: "生活偏好\n自主旅行：开启\n旅行提醒：关闭\n相遇偏好：友善",
    buttons: [
      [button("关闭自主旅行", "pet-auto", 1), button("开启旅行提醒", "pet-alert")],
      [button("相遇偏好", "pet-social"), button("伙伴档案", "pet-profile")],
    ],
  }),
  查看其他设置: pet("settings", "查看小院迁移等更多设置。", "设置", {
    text: "小院设置\n搬家时，会带上你们的共同经历和所有收藏。",
    buttons: [[button("搬家", "pet-move"), home]],
  }),
  查看宠物商店: pet("shop", "在当前群用个人游戏积分兑换补给。", "商店", {
    text: "商店\n你在本群的可用积分：72\n每次购买一份，放入行囊后自行使用。\n饱食补给 · 5积分 · 饱食+25\n养神香囊 · 5积分 · 精力+20\n解闷小包 · 5积分 · 心情+20",
    buttons: [
      ["饱食补给", "养神香囊", "解闷小包"].map((name, i) =>
        answer(name, {
          text: name + "\n售价：5积分／份",
          buttons: [[button("购买一份", "pet-buy", i), button("去行囊", "pet-bag")]],
        }),
      ),
      [home],
    ],
  }),
  购买宠物物品: demo(
    "pet-buy",
    "按商店里的商品名购买一份，购买后放入行囊。",
    ...["饱食补给", "养神香囊", "解闷小包"].map((name) =>
      example("宠物 购买 " + name, `花费5积分买下${name}×1，已放入行囊。`),
    ),
  ),
  使用宠物物品: pet(
    "use",
    "消耗行囊里的补给，状态已满时会保留物品。",
    "使用 养神香囊",
    "为团子用了养神香囊，它看起来舒坦了些。",
  ),
  查看宠物背包: pet("bag", "查看行囊中的补给和游历收获。", "背包", {
    text: "随身行囊\n养神香囊 ×1\n稻香叶片 ×3\n小铃铛 ×1",
    buttons: [
      [button("使用补给", "pet-use"), button("商店", "pet-shop")],
      [button("添补给", "pet-food"), button("收藏与装扮", "pet-collection")],
    ],
  }),
  查看宠物收藏: pet("collection", "查看沿途收集的小物件和装饰。", "收藏", {
    text: "江湖收藏\n稻香叶片 ×3\n小铃铛 ×1",
    buttons: [
      [button("装扮", "pet-decor"), button("称号", "pet-titles")],
      [button("珍藏回忆", "pet-memories")],
    ],
  }),
  查看小院装扮: pet("decor", "选择已有装饰，再选一个摆放位置。", "装扮", {
    text: "装扮小院\n挑两件心爱的小物，布置属于你们的小院。",
    buttons: [
      [
        answer("小铃铛", {
          text: "摆放装扮\n小铃铛",
          buttons: [[1, 2].map((n) => answer(`放在第${n}处`, { text: "小小的装扮已换好。" }))],
        }),
      ],
      [home],
    ],
  }),
  收起小院装饰: pet("undecor", "按摆放位置 1 或 2 收起一件装饰。", "卸下装饰 1", "已收起装扮，物品仍在行囊。"),
  查看宠物称号: pet("titles", "展示已经获得的称号，选择其中一个佩戴。", "称号", {
    text: "伙伴称号\n稻香初逢 · 竹篮小憩",
    buttons: [["稻香初逢", "竹篮小憩"].map((name) => answer(name, { text: `已经戴上「${name}」称号。` }))],
  }),
  查看宠物本领: pet("skills", "查看已学会的本领及其效果。", "技能", {
    text: "伙伴本领\n逐光寻路 · 日间游历时借光认路，缩短原行程5%。",
    buttons: [[button("逐光寻路", "pet-equip"), home]],
  }),
  装备宠物本领: pet(
    "equip",
    "指定已经学会的技能名称和槽位。",
    "装备技能 逐光寻路 1",
    "本领已换好，还需照常歇息后才能再次施展。",
  ),
  卸下宠物本领: pet(
    "unequip",
    "按槽位卸下本领，保留已学技能。",
    "卸下技能 1",
    "本领已换好，还需照常歇息后才能再次施展。",
  ),
  查看宠物朋友: pet("friends", "查看伙伴在本群结识的朋友。", "朋友", {
    text: "伙伴朋友\n折枝家的团团 · 相熟\n一起散步 3 次",
    buttons: [[send("邀约", "pet-invite"), home]],
  }),
  查看伙伴关系: pet(
    "relation",
    "实际 @ 一位群友，查看双方伙伴的关系。",
    "关系 @折枝",
    "伙伴关系\n团子与团团 · 相熟\n熟悉度 38 · 好感 24",
  ),
  拜访群友宠物: pet(
    "visit-friend",
    "实际提及另一位已结缘的群友，查看对方的小院。",
    "拜访 @折枝",
    "团子来到折枝的小院，团团正趴在窗边晒太阳。",
  ),
  邀请伙伴散步: pet(
    "invite",
    "实际 @ 一位群友，对方接受后两只伙伴共同散步。",
    "邀约 @折枝",
    "已向折枝家的团团发出散步邀约，等待对方回应。",
  ),
  查看待赴邀约: pet("pending", "查看收到的邀约并选择是否参加。", "待赴之约", {
    text: "待赴之约\n折枝家的团团邀请团子一起散步。",
    buttons: [
      [
        answer("接受邀约", { text: "团子和团团一起出门散步了。" }),
        answer("暂不赴约", { text: "已婉拒邀约，没有扣除资源。" }),
      ],
    ],
  }),
  查看宠物活动: pet("event", "查看本群小院茶叙，按当前活动提示报名。", "活动", {
    text: "小院茶叙\n已有 2 位伙伴报名，等待开席。",
    buttons: [[answer("报名赴会", { text: "已记下赴会的约定，至少两位报名才开席。" }), home]],
  }),
  迁移宠物家园: pet("move", "在新群发起申请，确认后迁移家园。", "搬家", {
    text: "安顿新的小院\n确认把家园搬到当前群？收藏和阅历保留，旧群关系转为历史关系。\n30天内只能搬家一次，本次确认5分钟内有效。",
    buttons: [
      [answer("确认搬到这里", { text: "已在这里安顿小院，旧日收藏与回忆仍然保留。" }), button("先不搬", "pet")],
    ],
  }),
};
