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
            (personal ? "仅本人可修改。" : "仅群主、管理员或超管可修改。"),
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

export const access: Library = {
  群功能授权: {
    查看授权方式: demo(
      "license",
      "了解暗号、自有令牌及高级订阅的使用方式。",
      example("配置引导 高级授权", {
        text: "高级授权（可选）\n在本群兑换暗号，或私聊机器人为本群设置自有剑三高级令牌。令牌请勿发到群里。",
        links: [send("填写暗号", "passphrase"), send("获取本群群ID", "group-id")],
      }),
    ),
    兑换暗号: demo(
      "redeem",
      "将示例内容替换为获得的暗号，直接在目标群发送。",
      example("暗号 示例暗号", "暗号兑换成功，本群已获得高级功能授权。"),
    ),
  },
  自有剑三令牌: {
    "获取本群 ID": demo(
      "group-id",
      "在目标群中获取机器人识别的完整群 ID，不要删减。",
      example("群参数 群ID", "群ID：DEMO_GROUP\n请将此标识提供给机器人管理员，用于私聊配置本群参数。"),
    ),
    配置群令牌: demo(
      "set-token",
      "先获取群 ID，再私聊机器人设置令牌。请勿在群聊中发送真实令牌。",
      example("更新群配置 DEMO_GROUP 剑三高级令牌 示例令牌", "已更新群配置\n剑三高级令牌：已设置（****）"),
    ),
  },
  付费订阅: {
    查看可选方案: demo(
      "plans",
      "列出当前启用的套餐。价格、时长和权益以机器人实际回复为准。",
      example(
        "开启高级订阅",
        "王二喵高级订阅 · 可选套餐\n示例方案：金额和额度以实际展示为准\n在命令后填写方案名，例如「开启高级订阅 示例方案」。",
      ),
    ),
    开通或续费: demo(
      "purchase",
      "本人在目标群内填写实际方案名。演示卡片无法付款。",
      example("开启高级订阅 示例方案", picture("order")),
      example("订阅续费 示例方案", picture("order")),
    ),
    查看剩余时长: demo(
      "remaining",
      "查询当前群的订阅生效状态和剩余天数。",
      example(
        "群订阅状态",
        "本群的王二喵高级订阅生效中，剩余 12.50 天。\n剩余 Agent额度在订阅到期后保留。发送「我的订单」查询本人在本群的订单。",
      ),
    ),
    查看我的订单: demo(
      "orders",
      "查看本人在本群最近的订单，也可以提供订单号精确查询。",
      example("我的订单", "本群暂无你的订阅订单。"),
      example("订阅订单 DEMO-01", "订单号 DEMO-01\n状态 已关闭\n金额和权益以实际订单为准"),
    ),
  },
  群邀请福利: {
    获取本群邀请码: demo(
      "invite",
      "由邀请群领取邀请码，发给符合条件的受邀群。",
      example(
        "群邀请码",
        "本群邀请码 DEMOONLY\n被邀请群满 30 人且完成配置引导后发送「邀请码 DEMOONLY」。每群仅可绑定一次，高级授权可跳过。",
      ),
    ),
    绑定邀请群: demo(
      "invite-bind",
      "受邀群完成区服、订阅和 QQ 授权设置后绑定，奖励以实际方案为准。",
      example("邀请码 DEMOONLY", "邀请码已绑定，本次邀请群的奖励方案以实际配置为准。"),
    ),
  },
};
