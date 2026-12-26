import {
  answer,
  button,
  demo,
  example,
  picture,
  send,
  type Action,
  type Example,
  type Library,
  type Scene,
} from "../demo.ts";

const policy =
  "1. 打开手机 QQ，进入群设置 → 群机器人。\n" +
  "2. 找到王二喵，进入管理页面。\n" +
  "3. 将消息范围设为「获取群内全部消息」，即可免 @ 使用。\n" +
  "4. 若要接收订阅推送，开启「机器人主动在群聊内发言」。";

const authorizationButton: Action = {
  label: "前往授权",
  authorization: true,
  replies: [
    {
      text: "回到 QQ 群，发送「配置引导」开始设置。已有引导时可发送「下一步」继续。",
      links: [send("配置引导", "setup"), send("下一步", "next")],
    },
  ],
};

// 群号仅用于演示。真实 @ 在 QQ 中选择，不写入可复制的命令文本。
function authorizationExample(command: string): Example {
  const withGroup = command.includes(" ");
  return {
    command,
    messages: [
      { user: "owner", text: command },
      {
        heading: "群主授权操作指引",
        text: withGroup ? policy : policy + "\n发送「免艾特 群号」也可获取授权入口，请填本群的数字群号。",
        buttons: withGroup ? [[authorizationButton]] : undefined,
      },
    ],
  };
}

const binding = {
  text: "绑定服务器\n当前服务器：未绑定\n绑定后，服务器相关查询和订阅会使用本群服务器。",
  links: [send("剑胆琴心", "server"), send("梦江南", "server", 1)],
};

const servers = [
  ["长安城", "龙争虎斗", "蝶恋花", "剑胆琴心"],
  ["幽月轮", "乾坤一掷", "斗转星移", "唯我独尊"],
  ["梦江南", "绝代天骄", "天鹅坪", "破阵子"],
  ["飞龙在天", "山海相逢", "眉间雪", "九天"],
];
export function serverDemo(scene: Scene) {
  const personal = scene === "personal";
  return demo(
    "server",
    personal ? "设置个人查询和订阅使用的默认区服。" : "设置群内查询和订阅默认使用的剑三区服。",
    ...["剑胆琴心", "梦江南"].map((name) => example("绑定 " + name, `绑定服务器【${name}】成功！`)),
    example("绑定 服务器", {
      text:
        "绑定服务器\n" +
        (personal
          ? "请选择你的默认服务器，仅本人可绑定，10分钟内有效。"
          : "请选择本群默认服务器，仅群主或管理员可以绑定。"),
      buttons: servers.map((row) => row.map((name) => answer(name, { text: `绑定服务器【${name}】成功！` }))),
    }),
  );
}

const pushMenu = {
  text: "推送管理\n剑三：日常、开服 · 分类未暂停\n微博：剑网3官方微博 · 分类未暂停\n地震：已关闭 · 分类未暂停\n分类暂停不删除订阅，恢复分类不会新增订阅。仅群主或群管理员可修改。",
  links: [
    send("剑三订阅", "subscriptions"),
    send("微博订阅", "weibo"),
    send("默认推送", "default-push"),
    ...["剑三", "微博", "地震"].map((name) =>
      answer(
        "暂停推送 " + name,
        { user: true, text: "暂停推送 " + name },
        { text: "已暂停" + name + "推送。" },
      ),
    ),
  ],
};

// 群状态按钮返回更新后的图片。与渲染脚本一致，低三位分别表示机器人、助手和群搭话已关闭。
const statusPanels = Array.from({ length: 8 }, (_, off) => {
  const blocked = !!(off & 1);
  const control = (action: Action) =>
    blocked ? answer(action.label, { text: "本群已关闭机器人或禁用该管理操作。" }) : action;
  return picture(off ? "group-status-" + off : "group-status", undefined, [
    [button(blocked ? "开启机器人" : "关闭机器人", "status", off ^ 1), control(button("插件列表", "plugins"))],
    [
      control(button(off & 2 ? "开启智能助手" : "关闭智能助手", "status", off ^ 2)),
      control(button(off & 4 ? "开启群搭话" : "关闭群搭话", "status", off ^ 4)),
    ],
    [
      blocked
        ? answer("绑定服务器", { text: "本群已关闭机器人或对应插件。" })
        : button("绑定服务器", "server", 2),
      control(answer("推送管理", pushMenu)),
    ],
  ]);
});

function toggle(id: string, summary: string, name: string, display = name) {
  return demo(
    id,
    summary,
    example("开启" + name, display + "已开启。"),
    example("关闭" + name, display + "已关闭。"),
  );
}

export const management: Library = {
  群配置管理: {
    配置引导: demo(
      "setup",
      "按步骤检查 QQ 权限、绑定区服，再按需设置订阅与授权。",
      example("配置引导", {
        text: "机器人配置引导\n请群主或管理员选择步骤。现有配置会保留，推送订阅和高级授权均可跳过。",
        links: [
          send("授权", "setup", 1),
          send("绑定", "setup", 2),
          send("订阅", "setup", 3),
          send("高级授权", "license"),
          send("状态", "setup", 4),
        ],
      }),
      example("配置引导 授权", {
        heading: "第 1 步 · 开启消息权限",
        text: policy + "\n点「免艾特」，将占位文字换成本群的数字群号再发送。授权后可继续下一步。",
        buttons: [[send("免艾特", "authorize")], [button("完成配置，下一步", "next")]],
      }),
      example("配置引导 绑定", binding),
      example("配置引导 订阅", {
        text: "设置订阅\n剑三消息：开服、维护、新闻、公告、更新、日常。",
        links: [send("剑三订阅", "subscriptions"), send("微博订阅", "weibo")],
      }),
      example("配置引导 状态", {
        text: "王二喵初始化完毕\n当前服务器：剑胆琴心\n已订阅：开服、日常",
        links: [send("群状态", "status"), send("使用说明", "help", 1)],
      }),
    ),
    继续配置: demo("next", "在进行中的配置引导里继续下一步。", example("下一步", binding)),
    启用机器人: demo(
      "enable",
      "恢复本群内的消息处理和命令响应。",
      example("激活", "本群机器人已激活，群消息和命令已恢复响应。"),
    ),
    关闭机器人: demo(
      "disable",
      "暂停本群机器人，管理人员可发「激活」重新开启。",
      example("禁用", "本群机器人已禁用，后续群消息和命令将不再响应。"),
    ),
    查看bot配置: {
      ...demo(
        "status",
        "查看本群配置、推送、订阅时长和 Agent 余额。群主和群管理员可以操作面板。",
        example("群状态", statusPanels[0]),
      ),
      panels: statusPanels,
      title: "群配置",
    },
    查看全部群参数: demo(
      "settings",
      "按类别了解可查询、可修改的群参数和使用权限。",
      example("群参数", {
        text: "群参数\n基础设置 · 群ID、服务器、活动主题、兼容模式\n通知设置 · 入群通知、退群通知\n剑三查询 · 日常显示格式",
        links: [send("日常显示格式", "setting"), send("活动主题", "setting", 2)],
      }),
    ),
    查看群参数: demo(
      "setting",
      "在参数名后查看当前值，名称可从「群参数」查询。",
      example("群参数 日常显示格式", "日常显示格式：图片"),
      example("群参数 群ID", "群ID：DEMO_GROUP"),
      example("群参数 活动主题", "活动主题：关闭"),
    ),
    更新群参数: {
      ...demo(
        "set-option",
        "按参数要求填写名称和值，仅更新这一项。群管理可开启「活动主题」（别名「活动风格」），活动期间为支持的群图片切换活动风格。",
        example("更新群参数 日常显示格式 文本", "已更新本群配置\n日常显示格式：文本"),
        example("更新群配置 日常显示格式 图片", "已更新本群配置\n日常显示格式：图片"),
        example(
          "更新群参数 活动主题 开启",
          "已更新本群配置\n活动主题：开启",
          { user: true, text: "日常 剑胆琴心" },
          {
            ...picture("daily-theme"),
            links: [answer("查看角色属性活动风格", { user: true, text: "属性 剑胆琴心 叶叶" }, picture("equip-theme"))],
          },
        ),
        example("更新群配置 活动风格 关闭", "已更新本群配置\n活动主题：关闭"),
      ),
      parameters:
        "参数名支持别名（如「活动主题」可写「活动风格」）；开关类参数填「开启」或「关闭」，操作权限以「群参数」为准。",
    },
    迁移群配置: demo(
      "migrate",
      "将原群配置和推送订阅复制到当前群。高级订阅时长仍归原群。操作前核对来源群和目标群。",
      example(
        "迁移配置 123456789",
        "已将群 123456789 的配置复制到当前群，源群保持不变。\n群参数 8 项\n剑三订阅 1 份\n微博订阅 1 项\n黑名单/避雷清单 1 项\n定时提醒 1 条\n新提醒编号：#3",
      ),
    ),
    开启兼容模式: demo(
      "compat-on",
      "当 QQ 不能正常显示按钮时，改用精简文字和图片。",
      example("开启兼容模式", "兼容模式已开启。"),
    ),
    关闭兼容模式: demo(
      "compat-off",
      "恢复 QQ 的富文本及按钮显示。",
      example("关闭兼容模式", "兼容模式已关闭。"),
    ),
    功能授权: demo(
      "passphrase",
      "在目标群发送收到的剑三暗号，开通授权功能。示例暗号无效。",
      example("暗号 示例暗号", "暗号兑换成功，本群已可使用全部标有「授权功能」的命令。"),
    ),
    绑定服务器: serverDemo("group"),
  },
  插件与命令管理: {
    查看插件: demo(
      "plugins",
      "查看插件名称和开关状态，管理员可按名称修改。",
      example("插件列表", {
        text: "本群插件\n共 3 个 · 开启 2 · 关闭 1\n● 剑网三　开启 · 游戏查询\n● 群游戏　关闭 · 群内小游戏\n● 定时提醒　开启 · 周期提醒\n使用「启用插件 名称」或「关闭插件 名称」管理。",
        buttons: [[button("启用群游戏", "switch-plugin"), button("关闭定时提醒", "switch-plugin", 1)]],
      }),
    ),
    插件管理: demo(
      "switch-plugin",
      "按「插件列表」中的名称开关整个插件。",
      example("启用插件 群游戏", "已为本群启用插件「群游戏」。"),
      example("关闭插件 定时提醒", "已为本群关闭插件「定时提醒」。"),
    ),
    查看已禁用命令: demo(
      "blocked",
      "不带参数查看当前群的禁用清单。",
      example("禁用命令", "本群已禁用命令\n1. 骰子\n使用「解除禁用命令 命令词」恢复。"),
    ),
    禁用命令: demo(
      "block",
      "限制某个命令，不会关闭同插件里的其他命令。",
      example("禁用命令 骰子", "已在本群禁用命令「骰子」。"),
    ),
    解除禁用命令: demo(
      "unblock",
      "使用禁用清单中的命令词恢复响应。",
      example("解除禁用命令 骰子", "已解除本群命令「骰子」的禁用。"),
    ),
  },
  机器人消息管理: {
    添加机器人为好友: demo(
      "adopt",
      "在 QQ 打开王二喵的机器人名片，可添加好友。想邀请入群，也可以搜索「王二喵」或扫码。",
      example("领养机器人", {
        text: "领养王二喵",
        links: [
          answer("点击领养王二喵", picture("qq-invite", "用手机 QQ 扫码打开王二喵名片，选择添加好友或邀请加入群聊。")),
        ],
      }),
    ),
    官Q机器人授权指引: {
      ...demo(
        "authorize",
        "请群主在手机 QQ 里 @ 王二喵，发送带群号的命令后点「前往授权」。免 @ 用于直接发送命令，主动发言用于接收推送。",
        authorizationExample("免艾特 123456789"),
        authorizationExample("免艾特"),
        authorizationExample("主动授权 123456789"),
      ),
      title: "群聊授权管理",
      parameters: "将 123456789 换成本群的数字群号。省略群号时只显示手动设置步骤。",
    },
    智能助手开关: toggle("assistant", "控制是否由智能助手理解自然语言请求。", "智能助手"),
    机器人搭话: toggle("interject", "独立调整机器人在群聊中的主动搭话。", "群搭话"),
    设置机器人性格: demo(
      "persona",
      "用一句话描述希望王二喵在群聊中的表达方式。",
      example("设置人设 说话简短，喜欢分享江湖趣闻", "机器人性格已提交审核，审核通过后生效。"),
    ),
    恢复默认性格: demo(
      "persona-reset",
      "移除群内自定义人设并恢复默认性格。",
      example("重置人设", "已恢复默认机器人性格。"),
    ),
    入群播报管理: toggle("welcome", "新成员入群时按本群模板发送欢迎消息。", "入群播报", "入群通知"),
    退群播报管理: toggle("leave", "成员离群时按本群模板发送消息。", "退群播报", "退群通知"),
    查看定时提醒: demo(
      "reminders",
      "查看提醒编号、下次触发时间和内容。",
      example("定时提醒", picture("reminders")),
    ),
    新增定时提醒: demo(
      "remind",
      "填写北京时间和提醒正文，也可以附图。支持指定日期或重复周期。",
      example(
        "定时提醒 周六12:25 攻防排队",
        "已创建定时提醒 #1\n每周六 12:25（北京时间）\n提醒内容：\n攻防排队",
      ),
      example(
        "定时提醒 工作日18:00 下班打卡",
        "已创建定时提醒 #2\n工作日 18:00（北京时间）\n提醒内容：\n下班打卡",
      ),
    ),
    删除定时提醒: demo(
      "unremind",
      "先查提醒列表，再按对应序号取消。",
      example("取消定时提醒 1", "已取消定时提醒 #1。"),
    ),
    添加彩蛋: demo(
      "egg",
      "真实 @ 一位成员，指定关键词后附上图片，也可等待提示再补图。",
      example(
        "彩蛋 @叶叶 出发",
        "请发送彩蛋图片。",
        { user: true, image: "pet" },
        "已为叶叶添加彩蛋，触发关键词：出发。",
      ),
    ),
    删除彩蛋: demo(
      "egg-remove",
      "在 QQ 中实际提及目标成员，移除对应的彩蛋。",
      example("删除彩蛋 @叶叶", "已删除叶叶的彩蛋。"),
    ),
    添加彩蛋事件: demo(
      "egg-add-event",
      "给已有彩蛋增加触发条件。",
      example("添加彩蛋事件 @叶叶 集合", "已添加彩蛋事件：集合。"),
    ),
    删除彩蛋事件: demo(
      "egg-remove-event",
      "仅移除指定触发条件，保留其他事件。",
      example("删除彩蛋事件 @叶叶 集合", "已删除彩蛋事件：集合。"),
    ),
  },
  群消息管理: {
    查看违禁词: demo(
      "forbidden",
      "查看本群关键词列表、处理方式和累计禁言设置。",
      example("群违禁词", picture("forbidden")),
    ),
    管理违禁词: demo(
      "set-forbidden",
      "可以一次填写多个关键词，用空格分隔。",
      example("新增违禁词 刷屏广告 虚假招募", "已新增 2 个违禁词：刷屏广告、虚假招募。"),
      example("删除违禁词 刷屏广告", "已删除 1 个违禁词：刷屏广告。"),
    ),
    查看避雷清单: demo(
      "blacklist",
      "查看本群记录的昵称、原因和记录编号。",
      example("避雷清单", picture("blacklist")),
    ),
    添加避雷: demo(
      "blacklist-add",
      "填写待记录的昵称，可补充原因。QQ 官方机器人仅支持昵称匹配。",
      example("避雷 示例昵称 多次刷屏", "已加入本群避雷清单\n#1 示例昵称 · 多次刷屏"),
    ),
    删除避雷: demo(
      "blacklist-remove",
      "按清单序号、昵称或关键词移除记录。",
      example("删除避雷 1", "已删除避雷记录 #1：示例昵称。"),
    ),
    bot自动避雷: {
      ...toggle("auto-reject", "机器人具备相应管理权限时，可拒绝命中避雷清单的入群申请。", "自动拒绝避雷用户"),
      title: "自动避雷",
    },
    查看自动避雷记录: demo(
      "rejections",
      "按页查看近期拒绝的入群申请和匹配原因。",
      example("自动拒绝记录 1", picture("rejections")),
    ),
    重置游戏积分: demo(
      "reset-score",
      "清空本群游戏积分，确认前请核对群聊。",
      example("重置积分", {
        text: "重置本群积分\n确认后，本群所有用户的游戏积分将归零，无法撤销。后续游戏仍可获得积分。\n请由发起管理员在 2 分钟内点击按钮或发送“确认重置积分”。",
        buttons: [[answer("确认重置积分", { text: "本群所有用户的游戏积分已重置为 0。" })]],
      }),
    ),
  },
};
