import { answer, button, demo, example, picture, send, type Library, type Scene } from "../demo.ts";

const weiboAccounts = ["官博", "咸鱼", "副T", "杨林", "同人娘", "明日方舟"];
const events = ["开服", "维护", "新闻", "公告", "更新", "日常"];

export function subscriptions(scene: Scene): Library {
  const personal = scene === "personal";
  const switches = events.map((name) => {
    const enabled = name === "开服" || name === "日常";
    return answer((enabled ? "关闭" : "开启") + name, { text: `已${enabled ? "关闭" : "开启"}订阅：${name}` });
  });
  const weiboButtons = weiboAccounts.map((name, i) =>
    answer((i === 0 ? "关闭" : "开启") + (i === 5 ? "" : "剑网3") + name, {
      text: (i === 0 ? "已关闭微博订阅：" : "已开启微博订阅：") + name,
    }),
  );
  return {
    默认推送: {
      查看默认推送: demo(
        "default-push",
        "检查地震播报开关，无需绑定剑三服务器。",
        example("默认推送", {
          text:
            "默认推送\n地震播报：关闭\n内容订阅，无需绑定剑三服务器。\n" +
            (personal ? "仅本人可修改。" : "仅群主或群管理员可修改。"),
          links: [send("开启地震播报", "quake-on")],
        }),
      ),
      开启地震播报: demo(
        "quake-on",
        "开启地震信息推送，QQ 需要允许机器人主动发消息。",
        example("开启地震播报", "已开启地震播报"),
      ),
      关闭地震播报: demo("quake-off", "停止后续地震信息推送。", example("关闭地震播报", "已关闭地震播报")),
    },
    推送订阅: {
      查看剑三订阅: demo(
        "subscriptions",
        "查看区服及当前可用的推送类型，可在回复下方切换。",
        example("订阅", {
          text:
            (personal ? "我的" : "本群") +
            "剑三订阅\n服务器：剑胆琴心（开服、维护）\n开服：已开启\n维护：未开启\n新闻：未开启\n公告：未开启\n更新：未开启\n日常：已开启（每天 08:00）\n" +
            (personal
              ? "仅本人可操作，10分钟内有效。"
              : "点击开启或关闭订阅 · 仅群主/管理员可用 · 10分钟内有效"),
          links: [
            send("关闭订阅 <类型>", "unsubscribe"),
            send("一键订阅 剑三", "subscribe-all"),
            send("查看订阅模板 <类型>", "template-view"),
          ],
          buttons: [switches.slice(0, 3), switches.slice(3)],
        }),
      ),
      开启剑三订阅: demo(
        "subscribe",
        "开启一项剑三推送。开服和维护通知需要提前绑定服务器。",
        ...events.map((name) => example("订阅 " + name, "已开启订阅：" + name)),
      ),
      关闭剑三订阅: demo(
        "unsubscribe",
        "取消选择的事件，其他订阅保持不变。",
        ...events.map((name) => example("关闭订阅 " + name, "已关闭订阅：" + name)),
      ),
      一键订阅所有: demo(
        "subscribe-all",
        "绑定服务器后，一次补齐所有可用的剑三订阅，不覆盖已有模板。",
        example("一键订阅 剑三", "已开启剑三订阅：维护、新闻、公告、更新\n已订阅，已跳过：开服、日常"),
      ),
      设置个性化模板: demo(
        "template-set",
        "在类型后填写通知正文，花括号中的字段会在实际推送时被替换。",
        example("设置订阅模板 开服 {服务器}在{时分}开服啦", "已设置订阅模板：开服"),
      ),
      日常订阅格式: demo(
        "daily-template",
        "只改变日常推送的格式，不影响手动查询。",
        example("设置订阅模板 日常 图片", "已设置日常订阅模板：图片"),
        example("设置订阅模板 日常 文本", "已设置日常订阅模板：文本"),
      ),
      日常默认格式: demo(
        "daily-format",
        "设置日常查询的返回格式。未单独设置格式的推送也会随之变化。",
        ...["图片", "文本"].map((value) =>
          example(
            (personal ? "更新个人参数" : "更新群参数") + " 日常显示格式 " + value,
            personal
              ? `个人配置已更新。\n个人配置\n日常显示格式（jx3_daily_format）："${value}"`
              : "已更新本群配置\n日常显示格式：" + value,
            { user: true, text: "日常" },
            value === "图片"
              ? picture("daily")
              : {
                  text: "剑胆琴心 · 日常速报\n2026-12-12  星期六\n秘境大战：大战！英雄九老洞\n战场任务：云湖天池\n阵营运镖：昆仑\n驰援任务：驰援·龙门荒漠\n宗门事件：唐门\n福源宠物：小落墨、小叮当\n\n武林通鉴 · 公共任务\n• 茶馆悬赏\n• 瞿塘峡·美人图\n\n武林通鉴 · 团队秘境\n• 九老洞\n• 狼牙堡·战兽山\n\n家园声望 · 加倍道具\n• 红木长桌\n• 青瓷香炉",
                  links: [send("切换图片", "daily-format")],
                },
          ),
        ),
      ),
      重置订阅模板: demo(
        "template-reset",
        "移除自定义内容，恢复该类型的默认模板。",
        example("重置订阅模板 开服", "已恢复默认订阅模板：开服"),
        example("重置订阅模板 日常", "已恢复日常订阅模板：跟随当前默认格式"),
      ),
      查看订阅模板: demo(
        "template-view",
        "查看正在使用的通知正文及可以插入的字段。",
        example(
          "查看订阅模板 开服",
          "开服订阅模板\n{时分} 剑网三开服了！大侠赶紧上线吧！！\n可用字段：{服务器}、{大区}、{时分}、{状态}、{确认时间}",
        ),
      ),
      查看微博订阅: demo(
        "weibo",
        "查看已经订阅的微博博主，按提示开启或关闭。",
        example(
          "微博订阅",
          personal
            ? {
                text: "我的微博订阅\n剑网3官方微博（1761587065）\n仅本人可操作，10分钟内有效。",
                buttons: [[button("关闭剑网3官方微博", "weibo-off")]],
              }
            : picture(
                "weibo",
                "一键订阅 微博（剑三官博、咸鱼、副T）\n开启微博订阅 <UID或别名或全称>\n关闭微博订阅 <UID或别名或全称>\n快速订阅 · 仅群主/管理员可用 · 10分钟内有效",
                [weiboButtons.slice(0, 2), weiboButtons.slice(2, 4), weiboButtons.slice(4)],
              ),
        ),
      ),
      开启微博订阅: demo(
        "weibo-on",
        "填写博主别名、全称或微博 UID。",
        example("开启微博订阅 官博", "已开启微博订阅：剑网3官方微博（1761587065）"),
      ),
      关闭微博订阅: demo(
        "weibo-off",
        "仅停止指定博主的微博推送。",
        example("关闭微博订阅 官博", "已关闭微博订阅：官博"),
      ),
      一键订阅微博: demo(
        "weibo-all",
        "一次订阅剑三官博、咸鱼和副T。",
        example("一键订阅 微博", "已开启微博订阅：咸鱼、副T\n已订阅，已跳过：剑三官博"),
      ),
    },
  };
}

const planList =
  "王二喵高级订阅 · 可选套餐（全群共享）\n示例方案：20.00 元／30 天，Agent额度 5.00 元\n" +
  "本人在目标群发送「开启高级订阅 示例方案」下单。续费在剩余时长上顺延，到期不自动扣款。\n" +
  "使用优惠码可发「开启高级订阅 示例方案 优惠码 <码>」，每单限一个。付款前请核对实付金额。\n" +
  "已有订阅时长码可直接发「兑换 <时长码>」，无需下单。发送「帮助 高级授权」查看会员权益。";

export const access: Library = {
  群功能授权: {
    查看授权方式: demo(
      "license",
      "查看本群可用的高级授权方式。也可以发「帮助 高级授权」查看完整命令。",
      example("配置引导 高级授权", {
        text: "高级授权（可选）\n想开通群会员，先查看套餐。已有订阅时长码可直接兑换。剑三暗号只开通标有「授权功能」的命令。",
        links: [send("查看套餐", "plans"), send("兑换时长码", "duration-code"), send("填写暗号", "passphrase")],
      }),
    ),
    兑换暗号: demo(
      "redeem",
      "在需要使用授权功能的群里发送收到的剑三暗号。它不增加会员时长或 Agent 额度。",
      example("暗号 示例暗号", "暗号兑换成功，本群已可使用全部标有「授权功能」的命令。"),
    ),
  },
  付费订阅: {
    查看可选方案: {
      ...demo(
        "plans",
        "群会员（VIP）只在目标群生效。全群共享授权功能和 Agent 额度，已授权的名片生图免每日次数限制。下方套餐为演示，实际价格和权益以群内回复为准。",
        example("开启高级订阅", planList),
        example("高级订阅", planList.replaceAll("开启高级订阅", "高级订阅")),
        example("订阅续费", planList.replaceAll("开启高级订阅", "订阅续费")),
      ),
      title: "会员权益与高级订阅套餐",
    },
    开通或续费: {
      ...demo(
        "purchase",
        "在要开通的群里发送完整方案名，核对支付卡上的金额和权益后用支付宝扫码。续费接在剩余时长之后，到期不自动扣款。示例卡无法付款。",
        example("开启高级订阅 示例方案", picture("order")),
        example("订阅续费 示例方案", picture("order")),
        example("高级订阅 示例方案", picture("order")),
      ),
      parameters: "把「示例方案」换成「开启高级订阅」列出的方案名。",
    },
    套餐优惠: {
      ...demo(
        "promo-code",
        "立减码和折扣码都在下单时使用，开通和续费每单限一个，也可以在购买页填写。若无法使用，请核对有效期、适用套餐和剩余次数。",
        example("开启高级订阅 示例方案 优惠码 示例码", picture("order-promo")),
        example("订阅续费 示例方案 优惠码 示例码", picture("order-promo")),
      ),
      title: "优惠码怎么用",
      parameters: "把「示例方案」和「示例码」换成实际内容。保留中间的「优惠码」三个字和码内空格。",
    },
    兑换订阅时长: {
      ...demo(
        "duration-code",
        "订阅兑换码（时长码）直接为目标群增加天数，无需付款。若附赠 Agent 额度，回执会显示金额。结果待确认时先查「群订阅状态」，避免重复兑换。",
        example("兑换 示例时长码", "本群高级订阅兑换成功，订阅 +7 天，Agent 额度 +2.00 元。\n剩余订阅时长 12.50 天。"),
        example("暗号 示例时长码", "本群高级订阅兑换成功，订阅 +7 天，Agent 额度 +2.00 元。\n剩余订阅时长 12.50 天。"),
      ),
      title: "兑换码与订阅时长",
      parameters: "换成收到的时长码，保留大小写和码内空格。两种写法任选一种，示例码均无效。",
    },
  },
  群权益查询: {
    查看剩余时长: demo(
      "remaining",
      "在目标群查会员是否生效、还剩多少天。暂停销售期间，已有的剩余时长会冻结，恢复开放后继续计时。",
      example(
        "群订阅状态",
        "本群的王二喵高级订阅生效中，剩余 12.50 天。\n到期后剩余的 Agent 额度保留。发送「群状态」查余额，「我的订单」查本人在本群的订单。",
      ),
    ),
    查看群额度: {
      ...demo(
        "agent-balance",
        "在群状态的「订阅管理」里查看 Agent 剩余额度。额度由群成员共用，按模型调用量扣减。额度用完后，其他不消耗额度的功能仍可用。",
        example("群状态", picture("group-status")),
      ),
      title: "Agent 额度与余额",
    },
    查看我的订单: {
      ...demo(
        "orders",
        "请本人在原群向下单的机器人查询。暂停销售后仍可查历史订单。购买页下的订单请回购买页核对。",
        example("我的订单", "本群暂无你的订阅订单。"),
        example("订阅订单 DEMO-02", "订单号 DEMO-02\n状态 已开通\n原价 20.00 元，优惠 4.00 元，实付 16.00 元，订阅 30 天，Agent额度 5.00 元"),
      ),
      parameters: "「我的订单」不带参数。查单笔时，把 DEMO-02 换成支付卡上的订单号。",
    },
    "获取本群 ID": demo(
      "group-id",
      "使用购买页时，从目标群复制完整群 ID，核对群名和群 ID 后再付款。",
      example("群参数 群ID", "群ID：DEMO_GROUP"),
      example("群配置 群ID", "群ID：DEMO_GROUP"),
    ),
  },
  群邀请福利: {
    获取本群邀请码: demo(
      "invite",
      "邀请群领取邀请码，交给另一个符合条件的公开群。绑定成功后，奖励发给邀请群，具体内容以本次回复为准。",
      example(
        "群邀请码",
        "本群邀请码 DEMOONLY\n被邀请群满 30 人且完成配置引导后发送「邀请码 DEMOONLY」，本群的奖励方案为示例订阅时长和 Agent 额度。每群仅可绑定一次，高级授权可跳过。",
      ),
    ),
    绑定邀请群: demo(
      "invite-bind",
      "在受邀群发送对方的邀请码。每个受邀群只能绑定一次，不能使用本群自己的码。双方都无需购买套餐。",
      example("邀请码 DEMOONLY", "邀请码已绑定，本次邀请群的奖励方案为示例订阅时长和 Agent 额度。"),
    ),
  },
};
