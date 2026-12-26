import { answer, demo, example, picture, type Demo, type Library, type Message, type Scene } from "../demo.ts";

function attached(command: string, ...responses: (Message | string)[]) {
  const result = example(command, ...responses);
  result.messages[0].image = "sticker-tangmen";
  return result;
}

const fun: Record<string, Demo> = {
  生涯鉴定: demo(
    "career",
    "结合角色装备、资历、战绩和奇遇生成生涯报告。",
    example("生涯鉴定 剑胆琴心 叶叶", picture("career")),
  ),
  签到: demo("sign", "完成每日签到，查看今日卦象和获得的积分。", example("签到", picture("sign"))),
  解卦: demo(
    "oracle",
    "签到后查看本次卦象的解读，仅供娱乐。",
    example("解卦", "本卦 · 风山渐\n渐进而行，积小成大。今天不妨约上旧友，从一件小事开始。"),
  ),
  算卦: demo(
    "fortune",
    "把想问的问题写在算卦后，获得一段娱乐性解读。",
    example(
      "算卦 今天组队顺利吗",
      "风山渐 · 循序而进\n先问问常来的队友，再补齐缺少的心法，或许比临时喊人更顺利。",
    ),
  ),
  AI同人文: demo(
    "story",
    "用空格分隔角色名称，让助手为他们写一段江湖故事。",
    example(
      "同人文 叶叶 听雨",
      "《桥边的约定》\n扬州落雨时，叶叶把折扇收进袖中。听雨撑着一把旧伞从桥那头走来，伞下还藏着他们走散了三天的小猫。",
    ),
  ),
  跨火盆: demo("fire", "发一张跨火盆动图，和群友一起讨个好彩头。", example("跨火盆", picture("fire"))),
  随机骰子: {
    ...demo(
      "dice",
      "可以在数字区间内掷骰子，也可以从几个选项中随机挑一个。",
      example("骰子 1-100", "68"),
      example("骰子 日常 战场 茶馆", "茶馆"),
    ),
    parameters: "数字区间支持「-」或「~」连接（也支持带空格写法，如 1 ~ 100），候选项可包含负数。",
  },
  吃喝玩乐: demo(
    "choose",
    "分别为吃、喝和玩随机挑一个选项。",
    example("吃什么", "今天吃番茄牛腩饭吧！"),
    example("喝什么", "桂花乌龙茶"),
    example("玩什么", "去稻香村逛逛吧。"),
  ),
  剑三黄历: demo(
    "almanac",
    "查看当天的江湖黄历，填写角色名时附带五行分析。示例展示当日黄历尚未更新时的回复。",
    example("剑三黄历", "今日黄历尚未更新，快让我老大出来干活！"),
  ),
  模拟黑本: demo(
    "loot",
    "选择副本和难度，模拟每个首领的掉落，不影响游戏进度。",
    example("黑本 25人普通 白帝江关", picture("loot")),
  ),
  试炼模拟: demo(
    "trial",
    "按给定的层数顺序模拟翻牌，并汇总各轮奖励。",
    example("试炼模拟 123", picture("trial")),
  ),
  剑三骚话: demo(
    "say",
    "按分类或关键词抽取一条有趣的句子。",
    example("骚话 彩虹屁", "别人的轻功是赶路，你的轻功是给整个扬州添风景。"),
  ),
  悲喜报: demo(
    "news-card",
    "把文字写在喜报或悲报图片上，正文可以分行。",
    example("喜报 今天终于通关了", picture("good")),
    example("悲报 又忘记清日常了", picture("bad")),
  ),
  剑三奖状: demo("award", "填写角色名，制作一张江湖奖状。", example("奖状 叶叶", picture("award"))),
  水墨圈圈: demo(
    "ink",
    "给自己的头像加上水墨装饰和题词，也可以实际 @ 一位群友。",
    example("水墨圈圈 江湖", picture("ink")),
  ),
  门派表情包: demo(
    "sticker",
    "随机获得一张表情图。指定门派或心法时使用「门派表情」。",
    example("门派表情 唐门", picture("sticker-tangmen")),
    example("表情包", picture("sticker-random")),
  ),
  门派通知书: demo(
    "school",
    "输入门派和角色名生成录取通知书。省略门派时根据角色资料识别。",
    example("通知书 唐门 叶叶", picture("school")),
  ),
  名片生图列表: demo(
    "card-styles",
    "查看可选的名片生图效果，以及发送命令的方式。",
    example(
      "名片生图",
      "名片生图\n名片特写 · 放大角色面部细节\n名片手办 · 生成手办风格图片\n破屏而出 · 创作立体视觉效果\n发送：名片生图 <功能名> [服务器] [角色名]",
    ),
  ),
};

export function tools(scene: Scene): Library {
  const personal = scene === "personal";
  return {
    娱乐功能: {
      ...fun,
      授权名片生成: demo(
        "card-permission",
        personal ? "阅读说明后由本人确认开启生图功能。" : "阅读说明后由群主或群管理员确认，授权适用于本群。",
        example(
          "名片生图授权",
          personal
            ? {
                text: "个人名片生图授权\n请本人阅读功能说明后确认开启，不确认则保持关闭。",
                buttons: [
                  [
                    answer(
                      "确认开启名片生图",
                      { user: true, text: "确认开启名片生图" },
                      { text: "个人名片生图授权已开启。" },
                    ),
                  ],
                ],
              }
            : {
                text: "名片生图授权\n授权仅开启本群名片生图，禁用命令仍需单独解禁。\n确认后请点击下方“允许群名片生成”按钮。",
                buttons: [[answer("允许群名片生成", { text: "本群名片生图授权已开启。" })]],
              },
        ),
      ),
    },
    实用工具: {
      剑三数据分析: demo(
        "jcl",
        "引用或附上 JCL 战斗日志，按首领获取战斗概览与各职责的统计图片。",
        example("jcl分析 团队练习.jcl", picture("jcl")),
      ),
      查询微博: demo(
        "weibo-query",
        "填写微博博主名称、别名或 UID 查询近期微博。",
        example("微博查询 江湖小报", picture("weibo-post")),
      ),
      每日新闻: demo("morning", "通过一张图快速浏览当天新闻摘要。", example("每日新闻", picture("morning"))),
      显卡行情: demo(
        "gpu",
        "以图片查看显卡价格、近期变化和各系列报价。图中为虚构行情。",
        example("显卡日报", picture("gpu")),
      ),
      免费游戏: demo(
        "epic",
        "查看本期可免费领取的游戏和领取期限。",
        example(
          "EPIC白嫖",
          "Epic 本周免费游戏\n《云间行记》（演示）\n领取截止：12月17日 23:59\n请以商店页面实际信息为准。",
        ),
      ),
      AI图片鉴定: demo(
        "ai-check",
        "检查图片中的 OpenAI 来源信号。示例使用项目测试数据，不会上传图片。",
        attached(
          "ai鉴定",
          "🔍 未检出\n检测方式：Content Provenance\nC2PA 内容凭证：未检出\n凭证状态：无凭证\nSynthID 水印：未检出\n未检出不代表绝对非 AI，也无法排除其他厂商生成。\n压缩、截图、裁剪或移除元数据都可能影响结果，请尽量提交原图。",
        ),
      ),
      来源鉴定: demo(
        "source",
        "发送原图或引用图片消息，检查是否包含有效的机器人隐藏水印。示例展示未检出时的回复。",
        attached("来源鉴定", "未检出有效隐藏水印"),
      ),
      拼豆图纸: {
        ...demo(
          "beads",
          "用图片生成拼豆预览、色号和施工图。放大图纸查看格子与用量。",
          attached("拼豆 48 24 保留 预览图", picture("beads-preview"), picture("beads")),
        ),
        parameters:
        "长边 24～128 格，颜色上限 16～64。背景可选自动或保留。需要成品效果时追加「预览图」。生成冷却 30 秒，图片校验失败不计入冷却。",
      },
      吃瓜总结: demo(
        "post-summary",
        "输入贴吧帖子 ID 或链接，查看主题和讨论概要。",
        example(
          "吃瓜 123456789",
          "帖子摘要 · 江湖夜游\n发帖人分享了三条适合轻功游览的路线。回复中讨论最多的是扬州夜景，以及适合结伴拍照的桥头位置。",
        ),
      ),
      骗子检查: demo(
        "fraud",
        "按关键词或 QQ 号检索公开收录信息。图中没有真实账号或指控。",
        example("骗子查询 示例关键词", picture("fraud")),
      ),
      剑三工具: demo(
        "toolbox",
        "查找已收录的剑三工具和资料入口。",
        example(
          "剑三工具",
          "剑三工具\n剑网3魔盒 · 攻略、配装与成就\n推栏 · 角色信息和活动\n万宝楼 · 角色与外观查询",
        ),
      ),
      剑三活动记录: demo(
        "activities",
        "列出未结束的限时活动、日期和打卡编号。",
        example("活动记录", picture("activities")),
      ),
      活动打卡: demo(
        "check-in",
        "为自己的绑定角色记录当前周期的任务。省略角色时使用默认角色。",
        example("打卡 大战 剑胆琴心 叶叶", "剑胆琴心 · 叶叶\n成功：大战"),
        example("打卡 大战", "剑胆琴心 · 叶叶\n成功：大战"),
      ),
      取消活动打卡: demo(
        "check-undo",
        "取消当前周期已记录的打卡。",
        example("取消打卡 大战", "剑胆琴心 · 叶叶\n已取消：大战"),
      ),
      活动补卡: demo(
        "check-late",
        "按星期、星期范围或次数补记已完成的任务。",
        example("补卡 叶叶 大战 周三", "剑胆琴心 · 叶叶\n成功：大战（2026-12-09）"),
      ),
      打卡统计: demo(
        "progress",
        "查看当天、当周和限时活动的完成情况。",
        example("打卡统计 剑胆琴心 叶叶", picture("progress")),
      ),
      [personal ? "添加个人笔记" : "添加群个人笔记"]: demo(
        "note-add",
        personal ? "保存一条个人笔记，可附图片。" : "在当前群保存一条自己的笔记，支持附图。",
        example("笔记 周五晚八点开团", "已保存笔记 #1"),
      ),
      查看个人笔记: demo(
        "notes",
        "查看最近保存的笔记和固定序号，有图片时合并成一张列表图。",
        example("查询笔记", picture("notes")),
        example("我的笔记", "近期笔记\n#1 | 2026-12-10 14:00\n周五晚八点开团"),
      ),
      查看笔记详情: demo(
        "note",
        "按固定序号查看完整内容和保存的原图。",
        example("笔记详情 2", {
          text: "笔记 #2\n保存时间：2026-12-12 18:30\n内容：存一张新换的名片",
          image: "card-current",
        }),
      ),
      删除笔记: demo(
        "note-delete",
        "按序号发起删除，15 秒内回复「确认」。",
        example(
          "删除笔记 1",
          "确认删除笔记 #1？请在15秒内发送“确认”完成删除。",
          { user: true, text: "确认" },
          "已删除笔记 #1",
        ),
      ),
      查看反馈群: demo(
        "support",
        "查看当前可用的交流群或反馈群信息。",
        example("反馈群", "反馈群：王二喵交流群（示例群号）"),
      ),
      命令智能解析: demo(
        "assistant-command",
        personal
          ? "直接描述想查询的内容，助手会理解并调用相应功能。"
          : "在 QQ 里实际 @ 王二喵，再用自然语言说明想查询的内容。",
        example((personal ? "" : "@王二喵 ") + "帮我查一下剑胆琴心今天的日常", picture("daily")),
      ),
      感谢名单: demo(
        "sponsors",
        "查看自愿支持过王二喵的用户和留言。示例使用虚构昵称。",
        example("感谢名单", picture("sponsors")),
      ),
      ...(!personal
        ? {
            机器人反馈: demo(
              "feedback",
              "说明遇到的问题和当时发送的命令，可附图。请遮住真实码和付款信息。",
              example("群反馈 查询日常时图片无法加载", "反馈已发送，感谢你的反馈。"),
            ),
            支持开发者: demo(
              "support-bot",
              "自愿支持开发者。捐款不会开通高级订阅或增加模型额度。",
              example("请喝奶茶", "谢谢你请我喝奶茶～\n扫码随意支持，心意最重要。如需开通群会员，请在目标群发送「开启高级订阅」。"),
            ),
          }
        : {}),
    },
  };
}
