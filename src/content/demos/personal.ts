import { demo, example, picture, send, type Library, type Message } from "../demo.ts";
import { management, serverDemo } from "./management.ts";

const personalTip = "可直接下一步，设置随时能改。";
const choice = [send("允许主动联系", "contact-on"), send("暂不开启", "contact-off")];
const intro: Message = {
  text:
    "个人伙伴引导 · 1/4\n哼哼，机关小猫已启动！我是智能的动物机关木偶，来陪你聊天啦。\n昵称：二喵；对你的称呼：小侠客\n性格：温和\n主动联系：尚未选择。要让我偶尔找你聊聊吗？不选就保持现状。\n每天最多 2 次，23:00—09:00 不打扰（北京时间）。\n" +
    personalTip,
  buttons: [
    [send("我的称呼", "my-name"), send("昵称", "nickname"), send("设置性格", "personality")],
    choice,
    [send("继续下一步", "intro", 1)],
  ],
};

function change(label: string, field: string, value: boolean | string) {
  return `个人配置已更新。\n个人配置\n${label}（${field}）：${JSON.stringify(value)}`;
}

function setting(id: string, name: string, field: string, summary: string) {
  return demo(
    id,
    summary,
    example(`更新个人参数 ${name} 开启`, change(name, field, true)),
    example(`更新个人参数 ${name} 关闭`, change(name, field, false)),
  );
}

export const personal: Library = {
  个人配置: {
    配置引导: {
      ...demo(
        "intro",
        "按自己的需要设置称呼、聊天记忆、主动联系和剑三工具。",
        example("个人引导", intro),
        example("个人引导 互动", {
          text:
            "个人伙伴引导 · 2/4\n伙伴聊天：开启；长期记忆：开启。\n我可以记住你的喜好。关闭记忆后不再记新内容，也不读取旧记忆。\n随时用「我的记忆」查看，或用「清空我的记忆」删除。\n" +
            personalTip,
          buttons: [
            [send("关闭聊天", "chat", 1), send("关闭记忆", "memory", 1)],
            [send("继续下一步", "intro", 2)],
          ],
        }),
        example("个人引导 联系", {
          text: "个人伙伴引导 · 3/4\n主动联系：尚未选择。只有你允许，我才会主动找你。\n联系频率：适度，23:00—09:00 免打扰。\n两次未回应就暂停，不催你；关闭也不影响聊天、订阅和提醒。\n还需在 QQ 客户端允许机器人主动发消息。",
          buttons: [choice, [send("继续下一步", "intro", 3)]],
        }),
        example("个人引导 工具", {
          text: "个人伙伴引导 · 4/4\n剑三工具，按需设置，也可直接跳过。\n默认服务器：未设置；剑三高级令牌：未设置\n资讯、地震和提醒都由你选择，不会自动开通。",
          buttons: [
            [send("绑定服务器", "server", 2), send("设置令牌", "personal-token"), send("推送管理", "push")],
            [send("完成引导", "intro", 4)],
          ],
        }),
        example("个人引导 完成", {
          text: "个人伙伴引导 · 完成\n齿轮就位，可以开聊啦！跳过的设置保持原样。\n随时用「伙伴设置」调整，或用「个人引导」重看引导。",
          buttons: [[send("伙伴设置", "companion"), send("使用说明", "help", 1)]],
        }),
      ),
      title: "个人引导",
      aliases: ["个人配置引导", "伙伴引导", "配置引导"],
      parameters: "可选填伙伴、互动、联系、工具或完成，直接打开对应步骤。",
    },
    查看个人配置: demo(
      "profile",
      "查看个人配置、伙伴状态和可用插件。",
      example("个人主页", picture("profile")),
    ),
    查看个人参数: demo(
      "options",
      "查找个人参数名称以及当前设置。高级令牌只显示设置状态。",
      example(
        "个人参数",
        '个人配置\n个人服务开关（user_switch）：true\n智能助手（agent_enabled）：true\n昵称（companion_second_name）："二喵"\n剑三高级令牌（jx3_api_token_v2）：未设置',
      ),
    ),
    修改个人参数: demo(
      "set-option",
      "填写一个参数名称和对应的新值，只影响你的个人机器人。",
      example("更新个人参数 伙伴聊天 开启", change("伙伴聊天", "companion_chat_enabled", true)),
    ),
    启停个人服务: demo(
      "personal-switch",
      "暂停个人业务后仍可查看帮助、重新开启服务。",
      example("开启个人服务", change("个人服务开关", "user_switch", true)),
      example("关闭个人服务", change("个人服务开关", "user_switch", false)),
    ),
    绑定服务器: serverDemo("personal"),
    设置高级令牌: demo(
      "personal-token",
      "只在个人机器人私聊里填写本人的高级令牌，请勿把真实令牌贴到网站或群里。",
      example(
        "更新个人参数 剑三高级令牌 示例令牌",
        "个人配置已更新。\n个人配置\n剑三高级令牌（jx3_api_token_v2）：已设置（****）",
      ),
    ),
    启停插件: demo(
      "switch-plugin",
      "填写个人插件的编码，控制这一组功能。",
      example("开启插件 jx3", change("plugin_jx3", "plugin_jx3", true)),
      example("关闭插件 jx3", change("plugin_jx3", "plugin_jx3", false)),
    ),
    查看禁用命令: demo(
      "blocked",
      "列出你在私聊中主动禁用的业务命令。",
      example("禁用命令列表", "已禁用：骰子"),
    ),
    禁用业务命令: demo(
      "block",
      "在个人机器人中停用指定命令。",
      example("禁用命令 骰子", '个人配置已更新。\n个人配置\n禁用命令（disable_command）：["骰子"]'),
    ),
    解除禁用命令: demo(
      "unblock",
      "恢复个人业务命令及对应别名。",
      example("解除禁用命令 骰子", "个人配置已更新。\n个人配置\n禁用命令（disable_command）：[]"),
    ),
  },
  伙伴设置: {
    查看伙伴设置: demo(
      "companion",
      "查看伙伴对你的称呼、性格、联系偏好和记忆开关。",
      example("伙伴设置", picture("profile")),
    ),
    设置伙伴昵称: demo("nickname", "给你的伙伴取一个昵称。", example("设置昵称 小团子", "已更新伙伴设置。")),
    设置对你的称呼: demo(
      "my-name",
      "告诉伙伴平时该怎么称呼你。",
      example("设置我的称呼 小侠客", "已更新伙伴设置。"),
    ),
    设置伙伴性格: demo(
      "personality",
      "用一句话描述喜欢的聊天方式。",
      example("设置性格 温和耐心，回答简短", "已更新伙伴设置。"),
    ),
    恢复默认昵称: demo(
      "nickname-reset",
      "清除自定义昵称，恢复原来的名字。",
      example("重置昵称", "已恢复默认伙伴设置。"),
    ),
    恢复默认称呼: demo(
      "name-reset",
      "让伙伴重新使用最初的称呼。",
      example("重置我的称呼", "已恢复默认伙伴设置。"),
    ),
    恢复默认性格: demo(
      "personality-reset",
      "删除个人设定，恢复伙伴的初始性格。",
      example("重置性格", "已恢复默认伙伴设置。"),
    ),
    伙伴聊天开关: setting("chat", "伙伴聊天", "companion_chat_enabled", "选择是否和伙伴进行日常闲聊。"),
    智能助手开关: setting("assistant", "智能助手", "agent_enabled", "选择是否让助手理解普通话语中的任务请求。"),
  },
  聊天记忆与主动联系: {
    个人记忆开关: setting(
      "memory",
      "个人记忆",
      "agent_memory_enabled",
      "关闭后，伙伴不会读取旧记忆或保存新记忆。",
    ),
    查看记忆: demo(
      "memories",
      "查看已保存的个人偏好，按列表序号管理。",
      example("我的记忆", "我的记忆\n1. 喜好：喜欢安静的风景\n2. 游戏：常玩唐门"),
    ),
    删除指定记忆: demo(
      "forget",
      "先查看「我的记忆」，再发送要忘记的序号。",
      example("遗忘记忆 2", "已遗忘这条记忆。"),
    ),
    删除全部记忆: demo(
      "forget-all",
      "删除伙伴保存的个人记忆，操作前请确认。",
      example("清空我的记忆", "已遗忘 2 条个人记忆。"),
    ),
    开启主动联系: demo(
      "contact-on",
      "只有你亲自允许后，伙伴才会偶尔主动发来消息。",
      example("允许主动联系", {
        text: "个人伙伴引导 · 完成\n齿轮就位，可以开聊啦！跳过的设置保持原样。\n昵称：二喵；主动联系：已开启。",
        buttons: [[send("伙伴设置", "companion"), send("使用说明", "help", 1)]],
      }),
    ),
    关闭主动联系: demo(
      "contact-off",
      "停止伙伴主动聊天，订阅和提醒不受影响。",
      example("暂不开启", {
        text: "个人伙伴引导 · 完成\n齿轮就位，可以开聊啦！跳过的设置保持原样。\n昵称：二喵；主动联系：已关闭。",
        buttons: [[send("伙伴设置", "companion"), send("使用说明", "help", 1)]],
      }),
    ),
    设置联系频率: demo(
      "frequency",
      "在安静、适度、活跃三种频率中任选一种。",
      ...["安静", "适度", "活跃"].map((name) => example("主动联系频率 " + name, `主动联系频率已设为${name}。`)),
    ),
    设置免打扰: demo(
      "quiet",
      "设置主动聊天的免打扰时间段，可以跨过午夜。",
      example("免打扰时间 23:00 09:00", "伙伴主动联系免打扰已设为 23:00—09:00。"),
    ),
  },
  定时提醒: {
    查看定时提醒: demo(
      "reminders",
      "查看本人的提醒编号、下次触发时间和内容。",
      example("定时提醒", picture("personal-reminders")),
    ),
    新增定时提醒: management.机器人消息管理.新增定时提醒,
    删除定时提醒: management.机器人消息管理.删除定时提醒,
  },
  推送管理: {
    查看推送状态: demo(
      "push",
      "分别查看剑三、微博和地震推送的开关及暂停情况。",
      example("推送管理", {
        text: "推送管理\n剑三：日常、开服 · 分类未暂停\n微博：剑网3官方微博 · 分类未暂停\n地震：已关闭 · 分类未暂停\n分类暂停不删除订阅；恢复分类不会新增订阅。仅本人可修改。",
        links: [
          send("剑三订阅", "subscriptions"),
          send("微博订阅", "weibo"),
          send("默认推送", "default-push"),
          send("暂停推送 剑三", "push-pause"),
        ],
      }),
    ),
    暂停分类推送: demo(
      "push-pause",
      "保留订阅内容，只暂停所选分类的投递。",
      ...["剑三", "微博", "地震"].map((name) => example("暂停推送 " + name, "已暂停" + name + "推送。")),
    ),
    恢复分类推送: demo(
      "push-resume",
      "恢复已有订阅的投递，不会增加新的订阅项。",
      ...["剑三", "微博", "地震"].map((name) => example("恢复推送 " + name, "已恢复" + name + "推送。")),
    ),
  },
};
