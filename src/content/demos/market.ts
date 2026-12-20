import { answer, demo, example, picture, send, type Library } from "../demo.ts";

function illustrated(id: string, summary: string, command: string) {
  return demo(id, summary, example(command, picture(id)));
}

const stones = ["一", "二", "三", "四"].map((level, i) => ({
  name: `五行石（${level}级）`,
  id: `1_${101 + i}`,
  image: `trade-${i + 1}`,
}));

const community = "门派群 · 剑胆琴心 · 唐门\n1. 机关小筑（示例群）\n群号：示例群号\n第 1/1 页";

export const market: Library = {
  装备攻略: {
    装备查询: demo(
      "armor",
      "输入装备名查看基础属性、强化、套装和来源。也可用心法、品质、品级等条件筛选。",
      example("装备 逐云冠", picture("armor")),
      example("装备 PVE 破防", {
        text: "装备查询 · 破防\n符合条件的装备\n逐云冠 · 帽子 · 1280 品",
        links: [send("逐云冠", "armor")],
      }),
    ),
    五彩石查询: demo(
      "stone",
      "按一个或多个属性名称组合筛选，可加等级和页码，多个条件用空格隔开。",
      example(
        "五彩石 无双 斩铁 痛击 等级=5",
        "五彩石查询 · 5 级\n无双·斩铁·痛击（伍）\n第一属性：无双\n第二属性：外功破防\n第三属性：外功会心效果\n第 1/1 页",
      ),
    ),
    配装推荐: demo(
      "loadout",
      "根据当前资料片、玩法和心法筛选可参考的配装。",
      example("配装 PVE 花间游", {
        text: "花间游 · PVE 配装\n1. 花间游入门配装\n秘境 · 会心 · 破防\n作者：听雨",
        links: [
          answer("查看配装", {
            text: "花间游入门配装\n定位：秘境输出\n属性方向：会心、破防\n说明：优先搭配已有套装部件。",
          }),
        ],
      }),
    ),
    副本小药: illustrated("food", "按心法查看不同品级的辅助食品、增强食品和药品。", "小药 惊羽诀"),
    宏推荐: demo(
      "macro",
      "查询当前资料片的心法宏，按列表查看具体内容。",
      example("宏 花间游", {
        text: "花间游 · 宏推荐\n1. 花间游常规循环 · PVE\n更新日期：2026-12-10",
        links: [answer("查看详情", { text: "花间游常规循环\n/cast [tnobuff:商阳指] 商阳指\n/cast 阳明指" })],
      }),
    ),
    门派攻略: demo(
      "guide",
      "按玩法和心法查看最新白皮书，区分 PVE 与 PVP。",
      example(
        "白皮书 PVE 花间游",
        "花间游白皮书\n1. 花间游入门指南 · PVE\n作者：折枝\n更新：2026-12-10\n2. 花间游配装与循环\n更新：2026-12-08",
      ),
    ),
    门派奇穴: illustrated("talents", "按层级查看心法的奇穴名称、类型和效果。", "奇穴 花间游"),
    门派技能: illustrated("skills", "按心法列出招式及效果，支持心法别名。", "技能 花间游"),
    门派阵眼: illustrated("formation", "查询指定心法的阵法名称和各重效果。", "阵眼 花间游"),
    技能加速阈值: illustrated("haste", "填入技能原始冷却秒数，比较各加速档位的实际时长。", "急速阈值 1.5"),
    试炼首领秒伤: {
      ...demo(
        "trial-dps",
        "查询当前赛季试炼之地指定层数各首领的血量、通关秒伤与完美秒伤要求。",
        example("试炼秒伤", picture("trial-dps")),
        example("试炼dps 20", picture("trial-dps-20")),
      ),
      parameters: "层数范围 1～120，省略时默认查询第 10 层；也可使用「试炼dps」或「秒伤」。",
    },
    奇遇攻略: demo(
      "adventure-guide",
      "输入奇遇名称或别名，查看前置条件和攻略图。",
      example("奇遇攻略 三山四海", picture("adventure-guide", "魔盒攻略：三山四海奇遇攻略")),
    ),
    成就攻略与完成情况: {
      ...illustrated(
        "achievement",
        "按成就名称或 ID 看攻略及角色完成情况，遇到多个结果时按提示选择。",
        "成就 剑胆琴心 叶叶 稻香村",
      ),
      parameters: "成就名或 ID 必填，放在最后。可在前面补充区服和角色名，留空时查询默认绑定角色。",
    },
  },
  交易物价: {
    外观物价: demo(
      "fashion",
      "输入外观名或别名，查看价格记录及更新时间。",
      example("物价 三山四海", { ...picture("fashion"), links: [send("添加别名", "fashion-alias")] }),
    ),
    添加外观别名: demo(
      "fashion-alias",
      "提交外观标准名称和便于检索的别名，需高级授权并等待审核。",
      example("提交外观别名 三山四海 山海", "外观别名已提交，等待审核：三山四海 → 山海。"),
    ),
    外观分析: demo(
      "fashion-analysis",
      "附上游戏截图，或在发出命令后按提示补图，识别角色穿搭。",
      example(
        "外观分析",
        "请在 30 秒内发送需要分析的图片。",
        { user: true, image: "card-current" },
        "外观分析\n成衣：白色衣裙，袖口饰有金纹\n头饰：金色发饰，嵌有红色宝石\n妆容：额间红色花钿\n识别结果仅供参考。",
      ),
    ),
    游戏物价: demo(
      "trade",
      "按物品名查交易行。同名时补充物品 ID，追加「分析」可以请求进一步解读。",
      example("交易行 剑胆琴心 五行石", {
        ...picture("trade", "点击物品名称快捷查询："),
        links: stones.map((stone, i) => send(`${i + 1}. ${stone.name}（${stone.id}）`, "trade", i + 1)),
      }),
      ...stones.map((stone) => example(`交易行 剑胆琴心 ${stone.name} ${stone.id}`, picture(stone.image))),
    ),
    游戏金价: demo(
      "gold",
      "查看近期金价，或输入金额、砖数估算可兑换的数额。示例数据仅展示格式。",
      example("金价 剑胆琴心", picture("gold")),
      example(
        "金价 剑胆琴心 100元",
        "剑胆琴心 · 金价换算\n100 元约可买入 29,100 金\n示例价格，不代表当前行情。",
      ),
    ),
    币种换算: demo(
      "currency",
      "在支持的币种之间换算。未填目标币种时默认换成人民币。",
      example("换算 美元 日元 100", "美元 → 日元\n100 美元 ≈ 15,000 日元\n汇率为演示值。"),
      example("换算美元 100", "美元 → 人民币\n100 美元 ≈ 700 元人民币\n汇率为演示值。"),
    ),
    稀有掉落: illustrated("drop", "按服务器和物品名查看近期掉落及两周趋势，省略服务器时使用绑定服。", "掉落 剑胆琴心 玄晶"),
    全服稀有掉落: illustrated("drop-all", "跨服务器查看同一种稀有物品的掉落记录。", "全服掉落 玄晶"),
    万宝楼角色概览: illustrated("sale", "输入万宝楼商品编号，查看角色概况和收藏信息。", "万宝楼 12345678"),
    万宝楼角色搜索: {
      ...demo(
        "sale-search",
        "按多个条件组合搜索角色，点击编号查看完整资料。",
        example("万宝楼搜索 区服=剑胆琴心 门派=唐门 价格=3000以内", {
          text: "万宝楼搜索 · 第 1 页\n剑胆琴心 · 唐门 · 成女\n资历 74200 · 装分 41720\n编号 12345678 · 2680 元",
          links: [send("12345678", "sale")],
        }),
      ),
      parameters: "用空格分隔「条件=值」。可填区服、门派、体型、价格、装分和资历等。",
    },
    道具成本预估: demo(
      "cost",
      "估算指定技艺等级下制作一批成品需要的原料成本。",
      example(
        "成本 剑胆琴心 50 竹沥清心露 100",
        "竹沥清心露 成本预测\n目标数量：100个\n本次技艺等级：50\n预计制作次数：100\n主产物期望数量：100\n材料清单\n• 竹沥 × 200（2,000金）\n• 清泉 × 100（1,200金）\n预计消耗精力：600\n成本价：3,200金\n交易行（剑胆琴心）：3,600金\n手续费：180金\n预计净利润（100个）：220金",
      ),
    ),
  },
  阵营竞技: {
    阵营沙盘: illustrated("map", "查看当前区服的据点、占领帮会和阵营分布。", "沙盘 剑胆琴心"),
    阵营帮战: illustrated("guild", "查看帮战的宣战方、应战方、胜负和持续时间。可追加帮会名。", "帮战 剑胆琴心"),
    阵营拍卖: demo(
      "auction",
      "按时间分组查看本服攻防拍卖记录。可以指定页码或物品名，两者不能同时填。",
      example("阵营拍卖 剑胆琴心", picture("auction")),
      example("阵营拍卖 剑胆琴心 阵营宝箱", picture("auction-item")),
    ),
    的卢拍卖: illustrated("steed", "查询的卢的捕获方、竞得方和拍卖金额。", "的卢拍卖 剑胆琴心"),
    的卢记录: illustrated("steed-history", "按服务器查看历史刷新、捕获和拍卖时间。", "的卢记录 剑胆琴心"),
  },
  排行榜单: {
    捕快荣誉榜: illustrated("guards", "按区服或全服查询捕快荣誉积分排名。", "捕快榜 剑胆琴心"),
    江湖浪客榜: illustrated("wanderer", "按区服或全服查看江湖浪客积分。", "浪客榜 剑胆琴心"),
    决斗挑战榜: illustrated("duel", "查看公开和私密决斗的金额及有效期。", "决斗榜 剑胆琴心"),
    名剑大会排行榜: illustrated(
      "arena-rank",
      "输入比赛模式 22、33 或 55，查看选手评分及名次变化。",
      "名剑排行 33",
    ),
    名剑大会统计: illustrated("arena-stats", "查看心法胜率、常见组合与榜单人数分布。", "名剑统计 33"),
    帮会战功排行榜: demo(
      "battle-points",
      "比较两阵营帮会战功，支持本周、上周和赛季统计。",
      example("本周战功榜 剑胆琴心", picture("battle-points")),
      example("上周战功榜 剑胆琴心", picture("battle-last")),
      example("赛季战功榜 剑胆琴心", picture("battle-season")),
    ),
    试炼之地排行榜: illustrated(
      "trial-rank",
      "指定心法或心法别名，查看最高层数、装备分和总分。",
      "试炼 全服 鲸鱼",
    ),
    个人资历排行榜: illustrated("seniority-rank", "按区服和可选的门派筛选角色资历排名。", "资历排行 剑胆琴心"),
    个人战阶排行榜: illustrated("battle-rank", "查询当前区服角色战阶分数和阵营。", "战阶排行 剑胆琴心"),
    个人名士排行榜: illustrated("fame", "查看指定区服的名士排名。", "名士排行 剑胆琴心"),
    个人老江湖排行榜: illustrated("veteran", "查看指定区服的老江湖榜单。", "老江湖排行 剑胆琴心"),
    个人兵甲藏家排行榜: illustrated("collector", "查询本服兵甲藏家的收藏排名。", "兵甲藏家排行 剑胆琴心"),
    个人名师排行榜: illustrated("teacher", "查看本服师徒系统的名师排行。", "名师排行 剑胆琴心"),
  },
  招募社交: {
    副本招募: illustrated("recruit", "按区服查找正在招募的队伍，追加关键词可缩小范围。", "招募 剑胆琴心"),
    师徒列表: demo(
      "masters",
      "选择找师父或找徒弟，在区服后可填筛选关键词。",
      example("师父列表 剑胆琴心", picture("masters")),
      example("徒弟列表 剑胆琴心", picture("students")),
    ),
    门派社群查询: demo(
      "school-group",
      "按区服、门派或门派别名查找已收录的社群。",
      example("门派群 剑胆琴心 唐门", community),
    ),
    交易社群查询: demo(
      "trade-group",
      "按服务器查询已收录的交易群，结果可按页查看。",
      example("交易群 剑胆琴心", "交易群 · 剑胆琴心\n1. 江湖集市（示例群）\n群号：示例群号\n第 1/1 页"),
    ),
    同城社群查询: demo(
      "club",
      "填写省份或城市关键词查找同城 Club，无需绑定服务器。",
      example("club 广州", "剑网3Club · 广州\n1. 广东-广州 · 羊城茶馆（示例群）\n群号：示例群号\n第 1/1 页"),
    ),
    游戏社群通用查询: demo(
      "community",
      "按群类型搜索门派群、交易群或同城 Club。",
      example("剑三社群 门派群 剑胆琴心 唐门", community),
    ),
    游戏社群分享: demo(
      "submit-community",
      "提供群类型、对应资料和群号。缺少资料时按机器人提示补充。",
      example(
        "提交社群 门派群 剑胆琴心 唐门 机关小筑 14141414",
        "门派群资料已提交，等待审核。\n剑胆琴心 · 唐门 · 机关小筑（示例）",
      ),
    ),
  },
};
