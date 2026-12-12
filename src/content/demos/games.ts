import { answer, button, demo, example, picture, send, type Library, type Message } from "../demo.ts";
import { pets } from "./pets.ts";

const idiomRule =
  "猜成语（别名 handle）：直接发送四字成语参与，每局10次有效猜测。青色表示位置正确，橙色表示存在但位置错误，灰色表示未出现；同时展示声母、韵母与声调。300秒无互动结束。";
const wordRule =
  "猜单词（别名 wordle）：直接发送相同长度的英文单词，不区分大小写。每局10次有效猜测，绿色位置正确、黄色位置错误、灰色未出现。-l 指定3～8个字母，-d 指定词典。";
const punRule =
  "谐音梗：看图猜谐音梗，直接发送答案参与。常规赛10题，每题30秒，首位答对者记1题。每题可提示字数和首字一次。跳过后公布答案，3秒后进入下一题。";
const punAnswer = "好久不见";
const punHint = `提示：共${punAnswer.length}字，首字：${punAnswer[0]}。`;
const riddleRule = "歇后语：根据上句猜出下句，直接发送答案。首位答对者得分，可发送「提示 歇后语」查看线索。";
const hint = "提示：仅展示历史猜测中发现的内容。";
const win = "小侠客猜对了！获得5分，当前72分。\n";

function controls(game: string) {
  return [
    [button("提示", game + "-hint"), button("结束游戏", game + "-end")],
    [button("群积分排行榜", "scores"), button("游戏规则", game + "-rules")],
  ];
}

const gameLinks = [
  send("猜成语", "idiom"),
  send("猜单词", "wordle"),
  send("谐音梗", "homophone"),
  send("歇后语", "riddle"),
];
const rockRound: Message = {
  text: "猜拳 · 第1轮\n小侠客 0 : 0 折枝\n请双方在10秒内出拳。",
  buttons: [
    ["石头", "剪刀", "布"].map((name, i) =>
      answer(name, {
        text: `小侠客出${name}，折枝出剪刀。\n${["小侠客获胜 · 1 : 0", "平局 · 0 : 0", "折枝获胜 · 0 : 1"][i]}`,
      }),
    ),
  ],
};
const invitation = {
  text: "猜拳邀请 · @小侠客\n本群任意一位其他成员可应战。\n双方各以10分应战，胜负确定后输家向赢家转移10分，累计三胜立即获胜。",
  buttons: [[answer("应战 · 10积分", rockRound), answer("取消邀请", { text: "猜拳邀请已取消。" })]],
};

export const games: Library = {
  游戏目录与通用操作: {
    群游戏目录: demo(
      "games",
      "查看本群当前开放的玩法与开始命令。",
      example(
        "群游戏",
        "本群可用游戏\n猜成语：根据拼音与声调提示猜四字成语。发送“猜成语”开始。\n猜单词：根据字母提示猜英文单词。发送“猜单词”开始。\n谐音梗：看图抢答谐音谜题。发送“谐音梗”开始。\n歇后语：根据上句抢答下句。发送“歇后语”开始。\n猜拳：QQ 双人回调猜拳。发送“猜拳”开始。\n奇遇碰瓷：点亮自己的江湖群像。发送“奇遇碰瓷”开始。\n驭兽奇缘：与江湖跟宠结缘。发送“宠物菜单”开始。",
      ),
    ),
    查看游戏规则: demo(
      "game-rules",
      "指定游戏查看规则，只有一局进行中时可以省略游戏名。",
      example("游戏规则 猜成语", idiomRule),
      example("游戏规则 猜单词", wordRule),
    ),
    游戏提示: demo(
      "game-hint",
      "根据当前游戏已发现的线索给出提示。",
      example("提示 猜成语", { text: hint, image: "idiom-hint" }),
      example("提示 谐音梗", punHint),
    ),
    结束游戏对局: demo(
      "game-end",
      "结束正在进行的对局。尚未完成的抢答不结算积分。",
      example("结束游戏", "本局已结束。\n【成语】：一心一意\n【释义】：心思专一。"),
    ),
    群游戏积分榜: demo(
      "scores",
      "按当前群游戏积分排序，查看群友的名次。",
      example("积分排行榜", picture("ranking")),
    ),
    查看个人积分: demo(
      "score",
      "只查询自己在当前群可用的游戏积分。",
      example("我的积分", "@小侠客 你在本群的游戏积分为72分。"),
    ),
  },
  猜成语: {
    开始对局: {
      ...demo(
        "idiom",
        "发送四字成语，根据每次反馈调整答案。示例完整演示两次猜测。",
        example(
          "猜成语",
          {
            text: "猜成语开始！共10次机会，300秒无互动结束。猜中获得5分。",
            image: "idiom",
            buttons: controls("idiom"),
          },
          { user: true, text: "一帆风顺" },
          { text: "还剩9次机会。", image: "idiom-first", buttons: controls("idiom") },
          { user: true, text: "一心一意" },
          { text: win + "【成语】：一心一意\n【释义】：心思专一。", image: "idiom-win" },
        ),
      ),
      title: "猜成语",
      aliases: ["handle"],
    },
    结束对局: demo(
      "idiom-end",
      "中止本轮并查看谜底。",
      example("结束猜成语", "猜成语已结束。\n【成语】：一心一意\n【释义】：心思专一。"),
    ),
    查看规则: demo(
      "idiom-rules",
      "了解汉字、声母、韵母和声调的颜色含义。",
      example("游戏规则 猜成语", idiomRule),
    ),
    查看提示: demo(
      "idiom-hint",
      "只展示已猜出的字和拼音，不直接公布答案。",
      example("提示 猜成语", { text: hint, image: "idiom-hint" }),
    ),
    查看帮助: demo(
      "idiom-help",
      "查看开局方式、次数及结束条件。",
      example("猜成语帮助", idiomRule + "\n提示 猜成语：展示已发现的线索。结束猜成语：结束当前局。"),
    ),
  },
  猜单词: {
    开始对局: {
      ...demo(
        "wordle",
        "根据字母颜色猜出目标单词，同一局中的答案长度固定。",
        example(
          "猜单词",
          {
            text: "猜单词开始！共10次机会，300秒无互动结束。猜中获得5分。",
            image: "wordle",
            buttons: controls("wordle"),
          },
          { user: true, text: "wing" },
          { text: "还剩9次机会。", image: "wordle-first", buttons: controls("wordle") },
          { user: true, text: "wind" },
          { text: win + "【单词】：wind\n【释义】：风", image: "wordle-win" },
        ),
      ),
      title: "猜单词",
      aliases: ["wordle"],
    },
    结束对局: demo(
      "wordle-end",
      "提前结束本局，查看目标单词和释义。",
      example("结束猜单词", "猜单词已结束。\n【单词】：wind\n【释义】：风"),
    ),
    查看规则: demo("wordle-rules", "查看字母颜色、长度和有效猜测次数。", example("游戏规则 猜单词", wordRule)),
    查看提示: demo(
      "wordle-hint",
      "查看已经猜出的字母。",
      example("提示 猜单词", { text: hint, image: "wordle-hint" }),
    ),
    查看帮助: demo(
      "wordle-help",
      "查看指定单词长度或词典的用法。",
      example("猜单词帮助", wordRule + "\n示例：猜单词 -l 4 -d CET4"),
    ),
  },
  谐音梗: {
    开始对局: {
      ...demo(
        "homophone",
        "看图猜谐音词语，直接发送答案参与抢答。",
        example(
          "谐音梗",
          {
            text: "谐音梗抢答开始！共10题，每题仅首位答对者得题。\n提示公开字数与首字，每题一次，不延长时限、不减奖励。\n谐音梗 · 第1/10题\n限时30秒，直接发送答案。",
            image: "homophone-1",
            buttons: [
              [
                button("提示", "homophone-hint"),
                answer("本局战况", { text: "谐音梗战况 · 常规赛第1/10题\n暂无答对记录。" }),
                button("结束游戏", "homophone-end"),
              ],
              [button("游戏规则", "homophone-rules"), button("跳过", "skip")],
            ],
          },
          { user: true, text: punAnswer },
          `@小侠客 答对了！答案：${punAnswer}\n本局常规赛已答对1题。`,
        ),
      ),
      title: "谐音梗",
    },
    结束对局: demo(
      "homophone-end",
      "终止当前抢答，不发放本局奖励。",
      example("结束谐音梗", "谐音梗已提前结束，本局不发积分。\n暂无答对记录。"),
    ),
    查看规则: demo("homophone-rules", "查看抢答时限和计分方式。", example("游戏规则 谐音梗", punRule)),
    查看提示: demo(
      "homophone-hint",
      "每题可以查看一次答案字数和首字。",
      example("提示 谐音梗", punHint),
    ),
    跳过本轮: demo(
      "skip",
      "公布当前题目答案并跳到下一题，本题不计分。",
      example("跳过", `已跳过本题！答案：${punAnswer}`),
    ),
    查看成绩: demo(
      "pun-score",
      "查看本局已答对的题数及排名。",
      example("谐音梗战况", "谐音梗战况 · 常规赛第4/10题\n1. 小侠客 · 2题\n2. 折枝 · 1题"),
    ),
    查看帮助: demo(
      "pun-help",
      "了解常规赛、加赛与提示用法。",
      example("谐音梗帮助", punRule + "\n并列第一时最多加赛3题。"),
    ),
  },
  歇后语: {
    开始对局: {
      ...demo(
        "riddle",
        "读题图里的上句，向群里发出下句抢答。",
        example(
          "歇后语",
          { text: "歇后语 · 常规赛第1/10题", image: "riddle", buttons: controls("riddle") },
          { user: true, text: "一清二白" },
          "@小侠客 回答正确！小葱拌豆腐 —— 一清二白。",
        ),
      ),
      title: "歇后语",
    },
    结束对局: demo(
      "riddle-end",
      "中止歇后语抢答并查看当前题目的下句。",
      example("结束歇后语", "歇后语已结束。本题答案：一清二白。"),
    ),
    查看规则: demo("riddle-rules", "查看如何参与歇后语抢答。", example("游戏规则 歇后语", riddleRule)),
    查看提示: demo(
      "riddle-hint",
      "获取当前题目下句的字数与开头。",
      example("提示 歇后语", "答案共4个字，首字是「一」。"),
    ),
    查看成绩: demo(
      "riddle-score",
      "查看当前歇后语对局中的答题排名。",
      example("歇后语战况", "歇后语战况 · 常规赛第3/10题\n1. 小侠客 · 1题\n1. 听雨 · 1题"),
    ),
    查看帮助: demo(
      "riddle-help",
      "了解抢答、查看成绩和提前结束的写法。",
      example("歇后语帮助", riddleRule + "\n发送「歇后语战况」看本局排名，「结束歇后语」结束对局。"),
    ),
  },
  猜拳: {
    公开应战或指定邀请: {
      ...demo(
        "rps",
        "发出公开邀请，或实际 @ 一位群友。对方应战后双方点击按钮出拳。",
        example("猜拳", invitation),
        example("猜拳 10 @折枝", {
          text: "猜拳邀请 · @小侠客\n邀请 @折枝 应战\n双方各以10分应战。",
          buttons: [
            [
              answer("接受 · 10积分", rockRound),
              answer("拒绝", { text: "对方拒绝了本次猜拳邀请。" }),
              answer("取消邀请", { text: "猜拳邀请已取消。" }),
            ],
          ],
        }),
      ),
      title: "猜拳",
    },
    查看比分: demo(
      "rps-status",
      "查看双方当前胜场和每人投入的游戏积分。",
      example("猜拳战况", "猜拳 · 第4轮\n@小侠客 2 : 1 @折枝\n本局对赌：每人10积分"),
    ),
    查看规则: demo(
      "rps-rules",
      "了解每轮时限、胜场和积分结算。",
      example(
        "猜拳规则",
        "猜拳通过 QQ 按钮出拳，每轮10秒。先赢三局获胜，5轮后最多加赛3轮，加赛结束时按总胜场判断。平局不扣分。",
      ),
    ),
    取消或中止: demo(
      "rps-end",
      "取消尚未被接受的邀请。开始后需由群管理中止。",
      example("结束猜拳", "猜拳邀请已取消，未扣除积分。"),
    ),
  },
  奇遇碰瓷: {
    碰一次奇遇: {
      ...demo(
        "adventure-game",
        "试试能否触发一个江湖奇遇，点亮本群个人图鉴。",
        example("奇遇碰瓷", {
          text: "@小侠客 江湖有缘！触发绝世奇遇「三山四海」，第 2 次结缘，图鉴已描金。\n消耗 0 积分，余额 72 分。",
          image: "adventure",
          buttons: [
            [
              answer("再碰一次（0积分）", {
                text: "屏住呼吸在心里默念了三遍这次一定，结果江湖风平浪静，连只路过的野兔都没惊动。\n消耗 0 积分，余额 72 分。",
              }),
              button("我的图鉴", "album"),
            ],
          ],
        }),
      ),
      title: "奇遇碰瓷",
    },
    查看个人群像图鉴: demo(
      "album",
      "查看本群点亮的奇遇立绘，重复收集会显示金边。",
      example(
        "奇遇图鉴",
        picture("album", "本群奇遇图鉴 · 已点亮 5/145 种，累计碰瓷 16 次。", [
          [button("再碰一次（0积分）", "adventure-game")],
        ]),
      ),
    ),
    查看规则: demo(
      "adventure-rules",
      "查看每日免费次数、积分消耗和图鉴规则。",
      example(
        "奇遇碰瓷规则",
        "每人每群每天前三次免费，从第四次起每次消耗本群5游戏积分。按北京时间零点刷新。首次获得点亮立绘，累计第2次起描金。",
      ),
    ),
  },
  驭兽奇缘: pets,
};
