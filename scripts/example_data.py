"""只使用固定的演示身份、日期和本地资源，不读取任何聊天或运行配置。"""

import sys
from base64 import b64encode
from types import ModuleType

from bot_source import BOT, ROOT


def boards():
    # 导入纯绘图模块时隔离 NoneBot 插件入口，避免注册 matcher 或初始化服务。
    base = BOT / "src/plugins/plugin_game"
    for name in ("game", "game.guess_idiom", "game.guess_wordle", "game.guess_xiehouyu", "game.adventure"):
        package = ModuleType(name)
        package.__path__ = [str(base.joinpath(*name.split(".")[1:]))]
        sys.modules[name] = package
    from game.adventure.art import render_album, winning_image
    from game.guess_idiom.data_source import Handle
    from game.guess_wordle.data_source import Wordle
    from game.guess_xiehouyu.card import render_question_card

    for key, game, first, last in (
        ("idiom", Handle("一心一意", "心思专一。"), "一帆风顺", "一心一意"),
        ("wordle", Wordle("wind", "风"), "wing", "wind"),
    ):
        yield key, game.draw().getvalue()
        game.guess(first)
        yield key + "-first", game.draw().getvalue()
        yield key + "-hint", game.draw_hint().getvalue()
        game.guess(last)
        yield key + "-win", game.draw().getvalue()
    yield "adventure", winning_image(1)
    yield "album", render_album({"1": 2, "3": 1, "21": 1, "78": 1, "121": 1})
    for key in ("card-current", "card-history", "card-pick-male", "card-pick-female"):
        yield key, (ROOT / f"public/demos/{key}.png").read_bytes()
    for key in ("homophone-1", "qq-invite", "sticker-tangmen", "sticker-random"):
        yield key, (ROOT / f"public/demos/{key}.jpg").read_bytes()
    yield "adventure-guide", (BOT / "src/assets/img/adventure/三山四海.jpg").read_bytes()
    module = ModuleType("perler")
    folder = BOT / "src/plugins/plugin_perler_beads"
    module.__path__ = [str(folder)]
    sys.modules["perler"] = module
    from perler.models import PatternOptions
    from perler.palette import load_palette
    from perler.processor import build_pattern
    from perler.renderer import render_pattern, render_preview

    pattern = build_pattern(
        (ROOT / "public/demos/sticker-tangmen.jpg").read_bytes(),
        PatternOptions(48, 24, "keep", True),
        load_palette(folder / "palettes/mard_221.json"),
    )
    yield "beads", render_pattern(pattern)
    yield "beads-preview", render_preview(pattern)
    yield "fire", (BOT / "src/assets/img/火盆.gif").read_bytes()
    yield "riddle", render_question_card("第 1 题", "小葱拌豆腐")


def fields(pairs):
    return [{"label": k, "value": v} for k, v in pairs]


def templates():
    yield (
        "daily",
        "plugin_jx3/日常查询.html",
        {
            "date": "2026-12-12",
            "week": "六",
            "war": "大战！英雄九老洞",
            "battle": "云湖天池",
            "orecar": "昆仑",
            "rescue": "驰援·龙门荒漠",
            "school": "唐门",
            "lucky": ["小落墨", "小叮当"],
            "weekly": {"conn": ["茶馆悬赏", "瞿塘峡·美人图"], "raid": ["九老洞", "狼牙堡·战兽山"]},
            "card": ["红木长桌", "青瓷香炉"],
            "draw": [],
            "activities": [],
        },
    )
    yield (
        "daily-later",
        "plugin_jx3/日常查询.html",
        {
            "date": "2026-12-15",
            "week": "二",
            "war": "大战！英雄银雾湖",
            "battle": "三国古战场",
            "orecar": "南屏山",
            "rescue": "驰援·昆仑",
            "school": "万花",
            "lucky": ["小野猪", "小螃蟹"],
            "weekly": {"conn": ["阴山大草原", "洛阳·茶馆"], "raid": ["银雾湖", "白帝江关"]},
            "card": ["花梨木凳", "琉璃花瓶"],
            "draw": [],
            "activities": [],
        },
    )
    yield (
        "daily-theme",
        "plugin_jx3/日常查询_dgyx.html",
        {
            "server": "剑胆琴心",
            "date": "2026-12-12",
            "week": "六",
            "war": "大战！英雄九老洞",
            "battle": "云湖天池",
            "orecar": "昆仑",
            "rescue": "驰援·龙门荒漠",
            "school": "唐门",
            "lucky": ["小落墨", "小叮当"],
            "weekly": {"conn": ["茶馆悬赏", "瞿塘峡·美人图"], "raid": ["九老洞", "狼牙堡·战兽山"]},
            "card": ["红木长桌", "青瓷香炉"],
            "draw": [],
            "activities": [
                {
                    "name": "道诡异仙联动",
                    "activity_type": "联动",
                    "remaining_days": 14,
                    "start_at": "2026-12-12 07:00:00",
                    "end_at": "2027-01-09 07:00:00",
                }
            ],
        },
    )
    user_pic = (ROOT / "public/avatars/user.jpg").as_uri()
    plugins = [
        {"managed": True, "enabled": True, "name": name, "depth": 0, "code": code}
        for name, code in (
            ("剑网三", "jx3"),
            ("实用工具", "detail"),
            ("智能助手", "agent"),
            ("定时提醒", "reminder"),
        )
    ]
    forbidden = {
        "forbidden_word_mode": "警告提醒",
        "forbidden_words": ["刷屏广告", "虚假招募"],
        "forbidden_word_mute_enabled": False,
    }
    status = {
        "group_name": "江湖小队",
        "protocol": "qq",
        "avatar_src": "../img/sect/惊羽诀.png",
        "group_enabled": True,
        "activity_theme_enabled": False,
        "qq_no_at_enabled": True,
        "qq_compatibility_mode": False,
        "server_name": "剑胆琴心",
        "chat_config": {
            "agent_persona": None,
            "effective_persona": "温柔耐心的江湖向导",
            "agent_enabled": True,
            "ai_interjection_enabled": True,
            "ai_interjection_window_minutes": 5,
            "ai_interjection_message_count": 20,
            "ai_interjection_probability": 0.1,
        },
        "notice_config": {
            "group_join_notice_enabled": True,
            "group_join_notice_template": "欢迎来到江湖小队！",
            "group_leave_notice_enabled": False,
        },
        "plugins": plugins,
        "forbidden_config": forbidden,
        "disabled_commands": ["骰子"],
        "bot_admin_state": {"is_admin": False},
        "blacklist_auto_reject_enabled": False,
        "push_summary": {
            "events": ["日常", "开服"],
            "bloggers": ["剑网3官方微博"],
            "earthquake_enabled": False,
            "group_enabled": True,
            "proactive_allowed": True,
            "jx3_paused": False,
            "weibo_paused": False,
        },
        "subscription_panel": {
            "enabled": True,
            "remaining_ms": 12 * 86_400_000 + 12 * 3_600_000,
            "balance": "5.00 元",
            "invite_code": "DEMOONLY",
        },
        "donation_hint": "",
    }
    # 和网页状态菜单共用位序，依次记录关闭机器人、智能助手和群搭话。
    for off in range(8):
        enabled = not off & 1
        yield (
            f"group-status-{off}" if off else "group-status",
            "plugin_manager/group_status.html",
            dict(
                status,
                group_enabled=enabled,
                chat_config=dict(
                    status["chat_config"], agent_enabled=not off & 2, ai_interjection_enabled=not off & 4
                ),
                push_summary=dict(status["push_summary"], group_enabled=enabled),
            ),
        )
    yield (
        "forbidden",
        "plugin_manager/group_forbidden_words.html",
        {
            "forbidden_config": forbidden,
            "group_name": "江湖小队",
            "group_enabled": True,
            "bot_admin_state": {"is_admin": False},
        },
    )
    yield (
        "profile",
        "plugin_manager/personal_status.html",
        {
            "nickname": "二喵",
            "plugins": plugins,
            "disabled_commands": [],
            "contact_notes": ["可发送「关闭主动联系」随时关闭。"],
            "sections": [
                (
                    "伙伴偏好",
                    [("机关编号", "机关小猫"), ("昵称", "二喵"), ("对你的称呼", "小侠客"), ("性格", "温和")],
                ),
                (
                    "聊天与记忆",
                    [("个人服务", "开启"), ("智能助手", "开启"), ("伙伴聊天", "开启"), ("个人记忆", "开启")],
                ),
                (
                    "主动联系",
                    [("授权状态", "已开启"), ("联系频率", "适度"), ("免打扰 · 北京时间", "23:00—09:00")],
                ),
                (
                    "个人工具",
                    [
                        ("默认服务器", "剑胆琴心"),
                        ("剑三高级令牌", "未设置"),
                        ("日常显示格式", "图片"),
                        ("生图授权", "关闭"),
                    ],
                ),
            ],
        },
    )
    for number in (0, 1, 2, 3):
        roster = [
            {
                "role_name": name,
                "server": "剑胆琴心",
                "label": job,
                "icon": job + ".png",
                "pve_score": 41500 + index * 110,
                "school_color": color,
                "note": "",
            }
            for index, (name, job, color) in enumerate(
                [
                    ("听雨", "明尊琉璃体", "#d26943"),
                    ("折枝", "云裳心经", "#cb7791"),
                    ("叶叶", "惊羽诀", "#368c8a"),
                ][:number]
            )
        ]
        if number == 1:
            roster = [
                {
                    "role_name": "叶叶",
                    "server": "剑胆琴心",
                    "label": "惊羽诀",
                    "icon": "惊羽诀.png",
                    "pve_score": 41720,
                    "school_color": "#368c8a",
                    "note": "",
                }
            ]
        key = ("team-empty", "team-one", "team-2", "team-3")[number]
        yield (
            key,
            "plugin_jx3/团队信息.html",
            {
                "team": {
                    "_id": 128,
                    "title": "晚一车",
                    "server": "剑胆琴心",
                    "member_limit": 25,
                    "activity_date": "2026-12-18",
                    "session_name": "晚一车",
                },
                "dungeon_label": "25人普通",
                "status_label": "报名中",
                "public_number": None,
                "member_count": number,
                "team_score": sum(m["pve_score"] for m in roster),
                "captain_name": "听雨",
                "deadline_text": "12-18 20:00",
                "column_count": 5,
                "roster": roster + [None] * (25 - number),
            },
        )
    yield (
        "pet",
        "cloud_pet/portrait.html",
        {
            "portrait": {
                "font_size": 38,
                "label": "小落墨",
                "stage": "初逢",
                "marked": False,
                "mood": "欢喜",
                "decorations": [],
                "latex": r"\color{#414c56}{\begin{array}{c}/\!\backslash\qquad/\!\backslash\\(\circ\;\omega\;\circ)\\\sqcup\quad\sqcup\;\sim\end{array}}",
            }
        },
    )
    yield "pet-help", "cloud_pet/help.html", {"onebot": False}
    for key, name in (("reminders", "江湖小队"), ("personal-reminders", "我的提醒")):
        yield (
            key,
            "plugin_reminder/reminder_list.html",
            {
                "group_name": name,
                "reminders": [
                    {
                        "sequence": 1,
                        "label": "每周六 12:25",
                        "status": "有效",
                        "status_key": "active",
                        "last_result": "",
                        "next_time": "2026-12-19 12:25:00",
                        "parts": [{"text": "攻防排队"}],
                    },
                    {
                        "sequence": 2,
                        "label": "工作日 18:00",
                        "status": "有效",
                        "status_key": "active",
                        "last_result": "",
                        "next_time": "2026-12-14 18:00:00",
                        "parts": [{"text": "下班打卡"}],
                    },
                ],
            },
        )
    yield (
        "blacklist",
        "plugin_manager/group_blacklist.html",
        {
            "group_name": "江湖小队",
            "records": [
                {
                    "sequence": 1,
                    "target": "示例昵称",
                    "target_type": "name",
                    "created_at": "2026-12-10 14:21",
                    "updated_at": "2026-12-11 18:35",
                    "reason": "多次刷屏",
                    "authors": [{"name": "小侠客", "avatar_url": user_pic}],
                }
            ],
        },
    )
    yield (
        "rejections",
        "plugin_manager/group_rejections.html",
        {
            "group_name": "江湖小队",
            "total": 1,
            "page": 1,
            "pages": 1,
            "records": [
                {
                    "sequence": 1,
                    "nickname": "示例昵称",
                    "target": "示例昵称",
                    "match_type": "name",
                    "bot_id": "演示机器人",
                    "rejected_at": "2026-12-11 18:35",
                    "reason": "多次刷屏",
                    "avatar_url": "",
                }
            ],
        },
    )
    card = (ROOT / "public/demos/card-current.png").as_uri()
    for key, job, kind, power, template_name in (
        ("equip", "惊羽诀", "秘境挑战", 41720, "plugin_jx3/角色属性.html"),
        ("equip-arena", "惊羽诀", "竞技对抗", 40908, "plugin_jx3/角色属性.html"),
        ("equip-tianluo", "天罗诡道", "秘境挑战", 41437, "plugin_jx3/角色属性.html"),
        ("equip-theme", "惊羽诀", "秘境挑战", 41720, "plugin_jx3/角色属性_dgyx.html"),
    ):
        yield (
            key,
            template_name,
            {
                "kungfu_name": job,
                "title": "剑胆琴心 · 叶叶",
                "subtitle": f"唐门 · {job} · {kind}",
                "loadout_summary": "",
                "score": power,
                "role_card_url": card,
                "role_card_praise": None,
                "role_fields": fields(
                    [("门派", "唐门"), ("体型", "成女"), ("阵营", "浩气盟"), ("帮会", "云水间")]
                ),
                "basic_attributes": fields(
                    [
                        ("气血", "186,720"),
                        ("力道", "2,931"),
                        ("身法", "1,276"),
                        ("元气", "2,152"),
                        ("根骨", "1,241"),
                    ]
                ),
                "detail_attributes": fields(
                    [
                        ("攻击", "13,409"),
                        ("会心", "38.21%"),
                        ("会效", "179.42%"),
                        ("破防", "32.06%"),
                        ("加速", "5.75%"),
                    ]
                ),
                "equipment": [
                    {
                        "icon": f"../img/sect/{job}.png",
                        "name": name,
                        "color": 4,
                        "quality": 1280,
                        "attributes": ["会心", "破防"],
                        "effects": [],
                        "source": kind,
                        "enchants": [],
                        "stones": [],
                        "filled_stars": 6,
                        "empty_stars": 0,
                    }
                    for name in ("浮光·千机匣", "逐云冠", "逐云衣", "逐云护腕", "逐云腰带", "逐云靴")
                ],
            },
        )
    yield (
        "team-practice",
        "plugin_jx3/团队信息.html",
        {
            "team": {"_id": 129, "title": "练习团", "server": "剑胆琴心", "member_limit": 25},
            "dungeon_label": "25人副本待定",
            "status_label": "报名中",
            "member_count": 0,
            "team_score": 0,
            "captain_name": "小侠客",
            "deadline_text": "无截止",
            "column_count": 5,
            "roster": [None] * 25,
        },
    )
    yield (
        "calendar",
        "plugin_jx3/开团日历.html",
        {
            "week_start": "2026-12-14",
            "week_end": "2026-12-20",
            "display_name": "小侠客",
            "summary": {"total": 1, "created_count": 0, "joined_count": 1},
            "days": [
                {
                    "date": f"2026-12-{day}",
                    "month_day": f"12/{day}",
                    "weekday_label": f"周{weekday}",
                    "is_today": day == 16,
                    "teams": [
                        {
                            "team_id": 128,
                            "is_ended": False,
                            "tone": "normal",
                            "shift_label": "晚一车",
                            "count_text": "3/25",
                            "title": "25人普通",
                            "relation_label": "报名",
                            "time_text": "20:00",
                        }
                    ]
                    if day == 18
                    else [],
                }
                for day, weekday in enumerate("一二三四五六日", 14)
            ],
        },
    )
    yield (
        "ranking",
        "plugin_game/ranking.html",
        {
            "rows": [
                {"rank": i, "nickname": name, "points": points, "avatar_src": ""}
                for i, (name, points) in enumerate(
                    [("折枝", 96), ("小侠客", 72), ("听雨", 65), ("叶叶", 28)], 1
                )
            ]
        },
    )
    yield (
        "weibo",
        "plugin_push/微博订阅列表.html",
        {
            "group_id": "江湖小队",
            "subscriptions": [
                {
                    "uid": "1761587065",
                    "screen_name": "剑网3官方微博",
                    "created_at": "2026-12-10 19:00",
                    "render_avatar": "",
                }
            ],
        },
    )
    # 套餐、金额和二维码都不使用真实数据，付款区仅显示说明文字。
    disabled = '<svg xmlns="http://www.w3.org/2000/svg" width="220" height="220"><rect width="220" height="220" fill="#fff"/><text x="110" y="105" font-size="18" text-anchor="middle">仅供演示</text><text x="110" y="135" font-size="16" text-anchor="middle">无法扫码付款</text></svg>'
    order = {
        "product_name": "王二喵高级订阅 · 示例",
        "plan_name": "示例方案",
        "plan_scheme": "",
        "days": 30,
        "amount": "20.00",
        "order_id": "DEMO-01",
        "agent_credit": "5.00",
        "expires_at": "示例时间",
        "qr_size": 220,
        "qr_source": "data:image/svg+xml;base64," + b64encode(disabled.encode("utf-8")).decode(),
    }
    yield "order", "plugin_subscription/payment.html", order
    yield "order-promo", "plugin_subscription/payment.html", dict(
        order, order_id="DEMO-02", original="20.00", discount="4.00", amount="16.00",
    )
    yield (
        "career",
        "plugin_jx3/生涯鉴定.html",
        {
            "role": {
                "name": "叶叶",
                "school": "唐门",
                "kungfu": "惊羽诀",
                "camp": "浩气盟",
                "guild": "云水间",
                "server": "剑胆琴心",
                "card": card,
                "equipment_score": 41720,
                "seniority": 74200,
            },
            "school_color": "#327875",
            "school_icon": "../img/sect/唐门.png",
            "season": "演示赛季",
            "epithet": "行走江湖的探索者",
            "comment": "山河走遍，也别忘记回小院看看。",
            "coverage": 6,
            "score": 78,
            "axes": [
                {"name": n, "score": s}
                for n, s in zip(["装备", "资历", "奇遇", "名片", "名剑", "秘境"], [82, 70, 89, 60, 92, 75])
            ],
            "snapshot": "2026-12-12",
            "issues": [],
            "cards": {"count": 2, "praise": 205, "title": "风华初露"},
            "loadouts": [
                {"name": "秘境挑战", "score": 41720, "kungfu": "惊羽诀", "graduated": 8, "note": ""}
            ],
            "arena": {
                "grade": 12,
                "mode": "33",
                "overall": "共 60 场，获得 36 胜。",
                "week": "本周出战 5 场。",
            },
            "seniority": {
                "tier": "江湖名士",
                "next_tier": "一代宗师",
                "remaining": 5800,
                "progress": 71,
                "floor": 60000,
                "ceiling": 80000,
                "completed": 742,
                "total": 1000,
                "categories": [{"name": "秘境", "done": 210, "total": 250}],
            },
            "adventure": {
                "summary": "江湖机缘 5 项",
                "dates": "最近于 12-11 触发",
                "last_trigger": "三山四海",
                "mean_interval": "近30天触发 2 次",
                "groups": [{"name": "绝世", "done": 1, "total": 18, "frequency": "缘分初至"}],
            },
        },
    )
    yield (
        "sign",
        "plugin_ermaozi/sign.html",
        {
            "avatar_src": user_pic,
            "user_name": "小侠客",
            "sign_num": 12,
            "bengua": "风山渐",
            "biangua": "地风升",
            "guaxiang": "循序渐进，积小成大。",
            "fuxiang": "今日宜与旧友相聚。",
            "lucky_bonus": False,
            "reward_points": 5,
        },
    )
    yield "good", "plugin_detail/announcement.html", {"title": "喜报", "lines": ["今天终于通关了"]}
    yield "bad", "plugin_detail/announcement.html", {"title": "悲报", "lines": ["又忘记清日常了"]}
    yield "award", "plugin_jx3/剑三奖状.html", {"name": "叶叶", "random": 1}
    yield (
        "school",
        "plugin_jx3/录取通知书.html",
        {
            "background_name": "唐门",
            "role_name": "叶叶",
            "name_left": 457,
            "name_top": 336,
            "name_width": 254,
        },
    )
    yield "ink", "plugin_jx3/水墨圈圈.html", {"avatar_url": user_pic, "word": "江湖"}
    yield (
        "loot",
        "plugin_jx3/模拟黑本.html",
        {
            "mode": "25人普通",
            "name": "白帝江关",
            "data": [
                {
                    "name": boss,
                    "drop": [
                        {
                            "name": name,
                            "grade": 1280,
                            "attribute": attribute,
                            "border": 4,
                            "color": 4,
                            "tag": label,
                            "icon": f"../img/sect/{school}.png",
                        }
                        for name, attribute, label, school in items
                    ],
                }
                for boss, items in [
                    (
                        "一号首领",
                        [("逐云冠", "外功会心", "外功", "唐门"), ("折桂衣", "治疗成效", "治疗", "七秀")],
                    ),
                    (
                        "二号首领",
                        [("长风腰带", "根骨", "内功", "万花"), ("流光护腕", "招架", "防御", "明教")],
                    ),
                    ("三号首领", [("云影靴", "身法", "外功", "藏剑"), ("青岚衣", "元气", "内功", "纯阳")]),
                ]
            ],
        },
    )
    yield (
        "trial",
        "plugin_jx3/试炼模拟.html",
        {
            "floors": [1, 2, 3],
            "level": 3,
            "totals": {"flips": 3, "silver": 24, "powder": 15, "stones": 0},
            "rounds": [
                {"floor": floor, "rows": [{"silver": 8, "powder": 5, "extras": []}]} for floor in (1, 2, 3)
            ],
        },
    )
    roles = [
        {
            "name": name,
            "kungfu": skill,
            "id": i,
            "damage": value,
            "total": value,
            "dps": value / 120,
            "deaths": 0,
            "heal": value,
            "hps": value / 120,
            "received": 17532,
        }
        for i, (name, skill, value) in enumerate(
            [("叶叶", "惊羽诀", 2800000), ("折枝", "云裳心经", 810000)], 1
        )
    ]
    yield (
        "jcl",
        "plugin_jx3/JCL分析.html",
        {
            "filename": "团队练习.jcl",
            "kind": "overview",
            "page": 1,
            "pages": 1,
            "records": 12488,
            "encoding": "UTF-8",
            "total_attempts": 1,
            "attempt": {
                "number": 1,
                "start": 0,
                "end": 120000,
                "opener": "叶叶",
                "boss": {"name": "一号首领", "match": "名称匹配", "npc_ids": [1]},
                "summary": ["战斗结束 · 团队存活 2 人"],
                "warnings": [],
                "rows": {"输出": roles[:1], "治疗": roles[1:]},
                "deaths": [],
            },
            "rankings": {"输出": roles[:1], "治疗": roles[1:], "坦克": [], "职责未识别": []},
            "deaths": [],
            "review_events": [],
            "queried_at": "2026-12-12 20:30",
            "format_combat_value": lambda value, digits=0: f"{value:,.{digits}f}",
        },
    )
    yield (
        "morning",
        "plugin_detail/60snew.html",
        {
            "cover": "../img/bg_jx3.webp",
            "oldDate_date": "冬月初四",
            "newDate_year": "2026年",
            "newDate_date": "12月12日",
            "news": [
                "【演示早报】以下均为虚构内容。",
                "江湖书院推出周末读书会。",
                "扬州古桥迎来第一场小雪。",
                "小镇博物馆推出冬季主题展览。",
                "稻香村启动轻徒步路线体验。",
                "手工市集新增非遗体验摊位。",
                "唐门机关展今天开放。",
            ],
        },
    )

    def price(name, memory, value, change):
        return {
            "name": name,
            "memory": memory,
            "price": value,
            "change": change,
            "points": "0,12 20,6 40,10 60,4 80,12 100,7",
        }

    yield (
        "gpu",
        "plugin_detail/gpu_market.html",
        {
            "date": "2026-12-12",
            "updated": "2026-12-12 14:00",
            "index_time": "14:00",
            "unlisted_amd": [],
            "ssd": None,
            "ram": [],
            "stats": {
                "cards": 4,
                "days": 7,
                "records": 28,
                "loser": "RX 7800 XT",
                "loser_change": "-1.2%",
                "winner": "RTX 4060",
                "winner_change": "+1.4%",
            },
            "nvidia": [
                price("RTX 4060", "8 GB", "2,199", "+1.4%"),
                price("RTX 4070", "12 GB", "3,990", "-0.4%"),
            ],
            "amd": [
                price("RX 7800 XT", "16 GB", "3,280", "-1.2%"),
                price("RX 7900 XT", "20 GB", "5,580", "+0.2%"),
            ],
            "indices": [
                {
                    "name": "演示大盘",
                    "value": 1089,
                    "change": "+0.2%",
                    "count": 4,
                    "points": "0,12 20,6 40,10 60,4 80,12 100,7",
                }
            ],
        },
    )
    yield (
        "fraud",
        "plugin_jx3/骗子查询.html",
        {
            "query": "示例关键词",
            "items": [
                {"label": "示例记录", "detail": "本条为虚构演示，不涉及具体账号。"},
                {"label": "查询关键词", "detail": "示例关键词"},
            ],
        },
    )
    yield (
        "sponsors",
        "plugin_manager/sponsors.html",
        {
            "records": [
                {"name": "小侠客", "time": "2026-12-10", "kind": "奶茶", "description": "祝王二喵越来越好"},
                {"name": "听雨", "time": "2026-12-09", "kind": "支持", "description": "感谢陪伴"},
            ]
        },
    )
    yield (
        "notes",
        "plugin_detail/notes.html",
        {
            "title": "近期笔记",
            "total": 2,
            "notes": [
                {
                    "seq": 2,
                    "created_at": "2026-12-12 18:30",
                    "content_lines": ["存一张新换的名片"],
                    "images": [card],
                },
                {
                    "seq": 1,
                    "created_at": "2026-12-10 14:00",
                    "content_lines": ["周五晚八点开团"],
                    "images": [],
                },
            ],
        },
    )
    yield (
        "activities",
        "jx3works/活动记录.html",
        {
            "title": "活动记录",
            "subtitle": "当前未结束的剑三限时活动",
            "page": 1,
            "pages": 1,
            "generated_at": "2026-12-12 18:30",
            "rows": [
                {
                    "number": "261201",
                    "name": "冬日同行",
                    "type": "限时",
                    "period": "12月10日—12月24日",
                    "status": "进行中",
                    "enabled": True,
                    "signin_total": 7,
                }
            ],
        },
    )
    yield (
        "progress",
        "jx3works/打卡统计.html",
        {
            "title": "打卡统计",
            "subtitle": "剑胆琴心 · 叶叶",
            "rows": [],
            "generated_at": "2026-12-12 18:30",
            "overview": {
                "week_range": "12月07日—12月13日",
                "today": 5,
                "weekly_columns": [[], []],
                "events": [
                    {
                        "name": "冬日同行",
                        "number": "261201",
                        "period": "12月10日—12月24日",
                        "progress": "3 / 7",
                        "done": False,
                        "status": "未完成",
                    }
                ],
                "summary": [{"label": "日常", "total": 2, "done": 1, "pending": 1, "unavailable": 0}],
                "daily": [
                    {
                        "name": name,
                        "done": done,
                        "week_days": [
                            {"done": flag} for flag in [True, True, False, False, True, done, False]
                        ],
                    }
                    for name, done in [("大战", True), ("茶馆", False)]
                ],
            },
        },
    )
    post_text = "换上了新名片，来晒晒你的江湖装扮吧！"
    yield (
        "weibo-post",
        "plugin_weibo/微博推送.html",
        {
            "preview": True,
            "post": {
                "screenName": "江湖小报（演示）",
                "publishedAt": "2026-12-12 09:15",
                "source": "微博",
                "regionName": "扬州",
                "render_avatar": "../img/auction/title-logo.png",
                "inline_content": [(post_text, None)],
                "content": post_text,
                "render_images": [(ROOT / "public/demos/card-history.png").as_uri()],
            },
        },
    )
