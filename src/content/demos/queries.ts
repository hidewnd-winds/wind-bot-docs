import { answer, button, demo, example, picture, send, type Library, type Scene } from "../demo.ts";
import { market } from "./market.ts";
import { tools } from "./tools.ts";

const profile = {
  text: "【剑胆琴心 叶叶】\n体型：唐门·成女\n阵营：浩气盟\n帮会：云水间\n标识：1022153\n全局：100000001",
  links: [send("在线", "online"), send("属性", "equipment"), send("发言", "speech"), send("奇遇", "luck")],
};

const outfits = [
  { label: "惊羽诀 · 秘境挑战", name: "equip", command: "属性 剑胆琴心 叶叶" },
  { label: "惊羽诀 · 竞技对抗", name: "equip-arena", command: "属性 剑胆琴心 叶叶 惊羽诀 竞技对抗" },
  { label: "天罗诡道 · 秘境挑战", name: "equip-tianluo", command: "属性 剑胆琴心 叶叶 天罗诡道 秘境挑战" },
];

const information = (scene: Scene): Library => ({
  游戏资讯: {
    游戏开服: demo(
      "open",
      "查看当前服务器是否开放；也可指定体服或体验服。",
      example("开服 剑胆琴心", picture("open")),
    ),
    游戏新闻: demo(
      "news",
      "查看近期剑三官方发布的新闻标题和发布日期。",
      example(
        "剑三新闻",
        "【新闻】冬日江湖主题活动开启\n日期：2026-12-11\n\n【公告】全区全服维护公告\n日期：2026-12-10\n\n【新闻】门派闯关活动预告\n日期：2026-12-09",
      ),
    ),
    更新日志: demo(
      "patch",
      "阅读最近一次版本更新的具体内容，默认查询正式服。",
      example("更新公告", picture("patch")),
    ),
    查看技改: demo(
      "skills-log",
      "查找最近的武学调整记录和公告日期。",
      example(
        "技改记录",
        "【武学调整】唐门·惊羽诀技能调整\n日期：2026-12-10\n\n【武学调整】万花·离经易道调整说明\n日期：2026-12-03",
      ),
    ),
    查看日常: {
      ...demo(
        "daily",
        scene === "group"
          ? "查询今天或未来 15 天的剑三日常活动；群聊开启「活动主题」后，活动期间图片自动切换为活动风格。"
          : "查询今天或未来 15 天的剑三日常活动。",
        example("日常 剑胆琴心", picture("daily")),
        example("日常 剑胆琴心 3", picture("daily-later")),
        example("日常", picture("daily")),
      ),
      parameters:
        "服务器可省略，默认用已绑定的服务器。偏移天数为 0～15，0 表示今天，1 表示明天，省略时查今天。",
    },
    日常推演: demo(
      "projection",
      "把未来日常排成日历，便于安排上线时间和活动计划。",
      example("日常推演", picture("projection")),
    ),
    "每周 PVP 活动时间": demo(
      "week",
      "按星期和时段查看阵营、战场及其他 PVP 活动。",
      example("剑三课程表", picture("week")),
    ),
    战场日历: demo(
      "battle-days",
      "查看过去和未来 15 天的战场轮换。可选填多个战场名称。",
      example("战场日历", picture("battle-days")),
    ),
    马场刷新: demo(
      "ranch",
      "查看区服的马场刷新和抓马消息，省略区服时使用绑定服。",
      example(
        "马场告示 剑胆琴心",
        "剑胆琴心 · 马场告示\n龙门荒漠　14:32　赤兔\n昆仑　13:45　里飞沙\n抓马速递 · 12:16　南屏山",
      ),
    ),
    今日赤兔记录: demo(
      "horse",
      "查看当天已收录的赤兔刷新时间、地图和状态。",
      example("今日赤兔 剑胆琴心", picture("horse")),
    ),
    本周赤兔记录: demo(
      "horse-week",
      "按日期查看本周赤兔记录，按需指定区服。",
      example("本周赤兔 剑胆琴心", picture("horse-week")),
    ),
    百战BOSS: demo("boss", "查看本周百战首领和特殊效果。", example("百战", picture("boss"))),
    名望活动: demo(
      "reputation",
      "查看行侠的时间、地图和地点，可用声望名称筛选。",
      example("行侠", picture("reputation")),
    ),
    科举题目: demo("exam", "用题目中的关键词查找科举参考答案。", example("科举 静夜思", picture("exam"))),
  },
  角色信息: {
    绑定角色: {
      ...demo(
        "bind-role",
        "把游戏角色添加到自己的绑定列表，首次绑定的角色会成为默认角色。",
        example("绑定角色 剑胆琴心 叶叶", "角色绑定成功：剑胆琴心 叶叶\n当前默认角色：剑胆琴心 叶叶"),
        example(
          "绑定角色 剑胆琴心 叶叶 小唐",
          "角色绑定成功：剑胆琴心 叶叶\n角色别名：小唐\n当前默认角色：剑胆琴心 叶叶",
        ),
      ),
      parameters: "角色名必填。已绑定区服时可省略服务器，最后可为角色取一个方便输入的别名。",
    },
    设置角色别名: demo(
      "alias",
      "给已有的绑定角色起个简短别名，之后查询可直接使用它。",
      example("设置角色别名 剑胆琴心 叶叶 小唐", "已设置角色别名：剑胆琴心 叶叶 → 小唐"),
    ),
    清除角色别名: demo(
      "unalias",
      "清除某个角色的别名，保留角色绑定本身。",
      example("清除角色别名 小唐", "已清除角色别名：剑胆琴心 叶叶"),
    ),
    查看绑定角色: demo(
      "roles",
      "查看本人已绑定的区服、角色名、别名和默认标记。",
      example(
        "我的角色",
        "我的角色\n1. 叶叶（默认）（别名：小唐）｜剑胆琴心｜唐门-成女\n2. 折枝｜剑胆琴心｜七秀-成女",
      ),
    ),
    同步绑定角色: demo(
      "share-roles",
      "先获取一次性临时凭证，再由本人在另一个群领取。请保护好凭证，避免他人领取。",
      example(
        "同步绑定角色",
        "绑定角色同步凭证：演示凭证\n请用你自己的账号在另一个群发送：同步绑定角色 演示凭证\n任何拿到凭证的人都可以加入。领取后关联账号都能新增、改别名、切换默认和解绑。",
      ),
    ),
    切换默认绑定角色: demo(
      "default-role",
      "从绑定列表中选择省略角色名时使用的角色。",
      example("切换默认角色 剑胆琴心 折枝", "当前默认角色：剑胆琴心 折枝"),
    ),
    解除绑定角色: demo(
      "unbind",
      "移除指定绑定。如果解绑的是默认角色，机器人会提示新的默认角色。",
      example("解绑角色 小唐", "已解除绑定：剑胆琴心 叶叶\n新的默认角色：剑胆琴心 折枝"),
    ),
    角色信息: {
      ...demo(
        "role",
        "查询角色的门派、体型、阵营和帮会，点击快捷命令继续查看详情。",
        example("角色 剑胆琴心 叶叶", profile),
        example("角色 鲸鱼 叶叶", profile),
        example("角色 剑胆琴心 1022153", profile),
        example("角色 叶叶", {
          text: "角色查询结果\n查询到多个角色，可发送「角色 服务器 角色名」查询详情\n【剑胆琴心 叶叶】\n体型：唐门·成女　阵营：浩气盟\n帮会：云水间\n【梦江南 叶叶】\n体型：七秀·成女　阵营：恶人谷\n帮会：浮生",
          links: [
            send("剑胆琴心 叶叶", "role"),
            answer(
              "梦江南 叶叶",
              { user: true, text: "角色 梦江南 叶叶" },
              {
                text: "【梦江南 叶叶】\n体型：七秀·成女\n阵营：恶人谷\n帮会：浮生\n标识：1022154\n全局：100000002",
              },
            ),
          ],
        }),
      ),
      parameters:
        "可用角色名、绑定别名或角色 ID。指定服务器只查该服，门派或心法可以筛选同名角色。无参数时查默认绑定角色。",
    },
    角色在线: demo(
      "online",
      "查看指定角色的在线状态和基本信息。",
      example(
        "在线 剑胆琴心 叶叶",
        "【剑胆琴心 叶叶】\n体型：唐门·成女\n阵营：浩气盟\n帮会：云水间\n状态：在线\n数据仅供参考，请以游戏内为准。",
      ),
    ),
    绑定角色统计: {
      ...demo(
        "role-stats",
        "按区服汇总本人全部绑定角色的当前装分、名剑三赛制段位、本周五胜及十人周常和 25 人主流本进度。",
        example("角色统计", picture("role-stats")),
      ),
      parameters:
        "仅支持查询本人全部绑定角色，群聊和私聊均可用。五胜按可见战绩合计，每周一北京时间 07:00 重置；绑定超过 3 个角色时会先提示耐心等待。",
    },
    装备属性: {
      ...demo(
        "equipment",
        scene === "group"
          ? "查询装备、属性和装分。点击回复底部的组合切换心法和装备类型；群聊开启「活动主题」后，活动期间自动切换为活动风格。"
          : "查询装备、属性和装分。点击回复底部的组合切换心法和装备类型。",
        ...outfits.map((fit, i) => {
          const actions = outfits.map((item, j) => button((j === i ? "✓ " : "") + item.label, "equipment", j));
          return example(fit.command, picture(fit.name, undefined, [actions.slice(0, 2), actions.slice(2)]));
        }),
      ),
      parameters:
        "可省略已绑定的服务器和默认角色。装备类型可填秘境挑战、竞技对抗、休闲或通用，指定心法时放在类型前。",
    },
    "DPS 模拟": demo(
      "dps",
      "按装备和循环估算输出。没有指定循环时，按提示在限时内选择。",
      example("dps 剑胆琴心 叶叶 鲸鱼pve", {
        text: "请选择模拟循环，10 秒内有效。",
        buttons: [[answer("常规循环", picture("dps"))]],
      }),
    ),
    角色战绩: demo(
      "arena",
      "查看名剑大会表现、近期对局（含 MVP 标识）和评分趋势。模式参数写在角色名前面。",
      example("战绩 剑胆琴心 33 叶叶", picture("arena")),
    ),
    副本记录: demo(
      "cd",
      "查询角色本周各个秘境中的首领击败进度。",
      example("副本 剑胆琴心 叶叶", picture("cd")),
      example("CD 叶叶", picture("cd")),
    ),
    副本记录矩阵: demo(
      "matrix",
      "把多个角色的副本进度排在同一张图里对比。",
      example("副本矩阵 剑胆琴心 叶叶 折枝", picture("matrix")),
      example("副本统计", picture("matrix")),
    ),
    添加个人矩阵副本: demo(
      "matrix-add",
      "把指定副本加入个人矩阵的常用列。",
      example("添加矩阵副本 白帝江关", "已添加矩阵副本：白帝江关"),
    ),
    删除个人矩阵副本: demo(
      "matrix-remove",
      "移除个人追加列，不影响有记录的副本。",
      example(
        "删除矩阵副本 白帝江关",
        "已删除个人矩阵副本：白帝江关；若属于默认列或本次查询有记录，仍会展示。",
      ),
    ),
    重置个人矩阵副本: demo(
      "matrix-reset",
      "清空个人追加的矩阵列，保留主流本和本周十人周常。",
      example(
        "重置矩阵副本",
        "已重置矩阵副本，个人追加列表已清空；主流本与本周十人周常保留，有记录的副本仍会自动展示。",
      ),
    ),
    百战技能: demo(
      "boss-skills",
      "按角色查看百战精耐、已掌握技能和重数。",
      example("百战技能 剑胆琴心 叶叶", picture("boss-skills")),
    ),
    角色奇遇: demo(
      "luck",
      "查询角色已触发或尚未触发的奇遇，可按分类筛选。",
      example("查询 剑胆琴心 叶叶", picture("luck")),
    ),
    角色资历: demo(
      "seniority",
      "查看成就完成情况和资历在各个分类中的分布。",
      example("资历分布 剑胆琴心 叶叶 1", picture("seniority")),
    ),
    烟花记录: demo(
      "flowers",
      "查询某个角色的烟花互动时间和记录。",
      example("烟花 剑胆琴心 叶叶", picture("flowers")),
    ),
    聊天记录: demo(
      "speech",
      "按日期查看角色近期在游戏频道的公开发言。",
      example("发言 剑胆琴心 叶叶", picture("speech")),
    ),
    角色名片: demo(
      "role-card",
      "查看该角色目前的名片展示图。",
      example("名片秀 剑胆琴心 叶叶", picture("card-current")),
    ),
    名片魔术: demo(
      "card-magic",
      "聊天里是当前封面，点开原图会看到一张历史名片。加「动态」可轮播名片。",
      example("名片魔术 剑胆琴心 叶叶", picture("card-magic")),
    ),
    角色全部名片: demo(
      "cards",
      "按顺序浏览角色已收录的多张名片。",
      example("全部名片 剑胆琴心 叶叶", picture("card-current"), picture("card-history")),
    ),
    随机名片: demo(
      "random-card",
      "按服务器、门派或体型条件随机展示一张角色名片。",
      example("随机秀 剑胆琴心 唐门 成女", picture("card-current")),
    ),
    擦边名片: demo(
      "card-pick",
      "随机查看一张名片。可指定成男或成女，省略时随机选择体型。",
      example("擦边秀 成男", picture("card-pick-male")),
      example("擦边秀 成女", picture("card-pick-female")),
    ),
  },
});

export function queries(scene: Scene): Library {
  return { ...information(scene), ...market, ...tools(scene) };
}
