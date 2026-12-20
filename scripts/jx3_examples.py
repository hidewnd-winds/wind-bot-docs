"""与命令示例对应的游戏资料。日期、物价和玩家记录都为演示值。"""

from base64 import b64encode
from datetime import date, timedelta

from bot_source import BOT

SERVER = "剑胆琴心"
ROLE = "叶叶"
TODAY = date(2026, 12, 12)


def money(copper):
    return {"砖": 0, "金": copper // 10000, "银": copper % 10000 // 100, "铜": copper % 100}


def queries():
    yield (
        "open",
        "开服",
        {
            "server": SERVER,
            "status": 1,
            "update_time": "2026-12-12 07:30:00",
            "shut_time": "2026-12-10 07:00:00",
            "saohua": "山水有相逢，江湖再相见。",
        },
    )
    yield (
        "patch",
        "更新公告",
        {
            "content": "<h2>12 月 10 日更新公告</h2><p>全区全服例行维护</p><h3>一、秘境</h3><p>调整团队秘境的首领提示，新增部分成就说明。</p><h3>二、家园</h3><p>修复部分家具在庭院中的摆放问题。</p>"
        },
    )
    yield (
        "week",
        "剑三课程表",
        {
            "current_day_index": 5,
            "current_time_label": "12月12日 周六 12:25",
            "status_kind": "upcoming",
            "status_text": "大攻防即将开始",
            "active_ids": [],
            "upcoming_ids": [],
        },
    )
    rotation = ["云湖天池", "三国古战场", "浮香丘", "九宫棋谷", "丝绸之路", "神农洇", "古战场"]
    yield (
        "projection",
        "日常推演",
        {
            "today": {"date": TODAY.isoformat()},
            "data": [
                {
                    "date": (TODAY + timedelta(days=i)).isoformat(),
                    "week": "一二三四五六日"[(5 + i) % 7],
                    "battle": rotation[i % 7],
                    "war": ["英雄九老洞", "英雄银雾湖", "英雄长安城"][i % 3],
                    "school": ["唐门", "少林", "纯阳", "万花"][i % 4],
                    "rescue": "龙门荒漠",
                    "orecar": "昆仑",
                    "lucky": ["小落墨"],
                    "card": ["青瓷香炉"],
                    "draw": [],
                    "weekly": {"conn": ["茶馆悬赏"], "raid": ["白帝江关"]},
                }
                for i in range(16)
            ],
        },
    )
    first = TODAY - timedelta(days=15)
    calendar = [None] * first.weekday() + [
        {"date": (first + timedelta(days=i)).isoformat(), "battle": rotation[(i - 15) % 7]} for i in range(31)
    ]
    calendar.extend([None] * (-len(calendar) % 7))
    yield (
        "battle-days",
        "战场日历",
        {
            "start_date": first.isoformat(),
            "end_date": (TODAY + timedelta(days=15)).isoformat(),
            "battle_names": [],
            "today_date": TODAY.isoformat(),
            "weeks": [calendar[i : i + 7] for i in range(0, len(calendar), 7)],
        },
    )
    for weekly in [True, False]:
        yield (
            "horse-week" if weekly else "horse",
            "赤兔记录",
            {
                "title": "本周赤兔记录" if weekly else "今日赤兔记录",
                "query": SERVER,
                "weekly": weekly,
                "summary": "已收录 2 条记录" if weekly else "已收录 1 条记录",
                "query_time": "12-12 18:30",
                "notes": [],
                "rows": [
                    {
                        "date_span": 1,
                        "date_label": d,
                        "server": SERVER,
                        "map_name": place,
                        "time": t,
                        "status_class": "done",
                        "status": "已刷新",
                    }
                    for d, place, t in [("12-12", "龙门荒漠", "14:32"), ("12-09", "昆仑", "19:40")][
                        : 2 if weekly else 1
                    ]
                ],
            },
        )
    yield (
        "boss",
        "百战",
        {
            "start": "2026-12-07",
            "end": "2026-12-14",
            "djec_boss": "九色鹿",
            "rows": [
                [
                    {
                        "dwIndex": i + 1,
                        "szBossName": [
                            "九色鹿",
                            "提多罗吒",
                            "沙利亚",
                            "谢云流",
                            "萧沙",
                            "无名",
                            "慕容追风",
                            "源明雅",
                            "安禄山",
                            "李倓",
                        ][i],
                        "extract": "稀有提高" if i == 9 else "",
                    }
                    for i in range(start, start + 5)
                ]
                for start in (0, 5)
            ],
        },
    )
    yield (
        "reputation",
        "行侠查询",
        {
            "xingxiaTitle": "名望活动",
            "xingxiaItems": [
                {"time": "12:00—14:00", "map": "扬州", "site": "再来镇", "stage": "行侠仗义", "icon": ""},
                {"time": "19:00—21:00", "map": "成都", "site": "广都镇", "stage": "行侠仗义", "icon": ""},
            ],
        },
    )
    yield (
        "exam",
        "科举查询",
        {
            "examItems": [
                {"question": "下列哪一句出自《静夜思》？", "answer": "举头望明月，低头思故乡。"},
                {"question": "《静夜思》的作者是谁？", "answer": "李白"},
            ]
        },
    )
    yield (
        "dps",
        "DPS模拟结果",
        {
            "school_icon": "../img/sect/惊羽诀.png",
            "school_color": "#386b79",
            "rotation_title": "惊羽诀 · 常规循环",
            "latency": "50ms",
            "result": {
                "character": {"roleName": ROLE, "server": SERVER, "kungfu": "惊羽诀"},
                "baseline": {"target": "133级木桩", "externalBuffs": False},
                "dps": 184320,
                "totalDamage": 55296000,
                "durationSeconds": 300,
                "haste": 390,
                "matchedVariant": {"hasteTier": 1},
                "skills": [
                    {
                        "name": name,
                        "count": count,
                        "damage": 55296000 * share / 100,
                        "dps": 184320 * share / 100,
                        "sharePct": share,
                    }
                    for name, count, share in [("追命箭", 22, 42), ("夺魄箭", 81, 36), ("化血镖", 12, 22)]
                ],
                "enchantGains": [
                    {"stat": "会心", "amount": 100, "deltaDps": 435, "gainPct": 0.24},
                    {"stat": "破防", "amount": 100, "deltaDps": 410, "gainPct": 0.22},
                ],
            },
        },
    )
    bosses = ["一号首领", "二号首领", "三号首领", "四号首领", "五号首领"]

    def dungeon(name, count):
        return {
            "mapName": name,
            "bossCount": 5,
            "bossFinished": count,
            "bossProgress": [{"name": b, "finished": i < count} for i, b in enumerate(bosses)],
        }

    yield (
        "cd",
        "副本记录",
        {
            "all_data": [
                {
                    "server": SERVER,
                    "name": ROLE,
                    "data": [
                        dungeon("25人普通白帝江关", 3),
                        dungeon("25人英雄白帝江关", 1),
                        dungeon("10人普通狼牙堡", 5),
                    ],
                }
            ]
        },
    )
    yield (
        "matrix",
        "副本矩阵",
        {
            "season": "本赛季",
            "warnings": [],
            "columns": [
                {"map_id": 1, "name": "白帝江关", "mode": "25人普通"},
                {"map_id": 2, "name": "白帝江关", "mode": "25人英雄"},
                {"map_id": 3, "name": "狼牙堡", "mode": "10人普通"},
            ],
            "all_data": [
                {
                    "name": name,
                    "server": SERVER,
                    "school": school,
                    "school_icon": f"{school}.png",
                    "dungeons": {i: dungeon("白帝江关", num) for i, num in enumerate(nums, 1)},
                }
                for name, school, nums in [(ROLE, "唐门", (3, 1, 5)), ("折枝", "七秀", (5, 2, 3))]
            ],
        },
    )
    yield (
        "boss-skills",
        "百战技能",
        {
            "server": SERVER,
            "role_name": ROLE,
            "skillEnergy": 128,
            "skillStamina": 96,
            "level_map": {1: "一", 2: "二", 3: "三"},
            "skills": [
                [
                    {"szSkillName": s, "nLevel": i + 1}
                    for i, s in enumerate(["黑煞落贪狼", "帝骖龙翔", "厄毒爆发"])
                ]
            ],
        },
    )
    yield (
        "luck",
        "角色奇遇",
        {
            "server": SERVER,
            "role_name": ROLE,
            "groups": [
                {
                    "title": "绝世奇遇",
                    "expanded": True,
                    "items": [{"name": "三山四海", "time_text": "2026-12-11 19:30"}],
                },
                {
                    "title": "宠物奇遇",
                    "expanded": True,
                    "items": [{"name": "至尊宝", "time_text": "2026-11-03 14:23"}],
                },
            ],
        },
    )
    yield (
        "seniority",
        "资历分布",
        {
            "role_name": ROLE,
            "view_title": "全局总览",
            "zone_name": "电信五区",
            "server_name": SERVER,
            "force_name": "唐门",
            "camp_name": "浩气盟",
            "score": 74200,
            "total_score": 100000,
            "rows": [
                {
                    "category": name,
                    "scope": "全部",
                    "completed": score // 10,
                    "total": 2500,
                    "seniority": score,
                    "seniority_total": 25000,
                    "percent": score / 250,
                }
                for name, score in [("秘境", 21000), ("江湖", 19200), ("武学", 18000), ("阵营", 16000)]
            ],
        },
    )
    yield (
        "flowers",
        "烟花记录",
        {
            "query": "剑胆琴心 · 叶叶",
            "items": [
                {"time": "2026-12-12 20:18", "detail": "折枝 在扬州为 叶叶 燃放了 真橙之心"},
                {"time": "2026-12-11 19:35", "detail": "叶叶 在成都为 听雨 燃放了 海誓山盟"},
            ],
        },
    )
    yield (
        "speech",
        "聊天记录",
        {
            "name": ROLE,
            "server": SERVER,
            "record_count": 3,
            "groups": [
                {
                    "date": "2026-12-12",
                    "records": [
                        {"time": "20:12", "channel": "世界", "message": "晚一车集合，等大家！"},
                        {"time": "19:30", "channel": "世界", "message": "找个同门一起做日常。"},
                        {"time": "17:00", "channel": "世界", "message": "今天的风景真好。"},
                    ],
                }
            ],
        },
    )
    yield (
        "arena",
        "角色战绩",
        {
            "name": ROLE,
            "server": SERVER,
            "camp": "浩气盟",
            "chart": {
                "hasData": True,
                "series": [
                    {
                        "label": "3V3",
                        "color": "#287ec8",
                        "empty": False,
                        "points": [
                            {"date": f"2026-12-{day:02}", "label": f"12/{day:02}", "value": value}
                            for day, value in enumerate((1891, 1907, 1932, 1916, 1948, 1968, 1980), 6)
                        ],
                    }
                ],
            },
            "indicators": [
                {
                    "type": "3V3",
                    "performance": {
                        "grade": 12,
                        "total_count": 60,
                        "mvp_count": 18,
                        "win_count": 36,
                        "win_rate": "60%",
                        "mmr": 1980,
                        "ranking": 123,
                    },
                }
            ],
            "history": [
                {
                    "kungfu": "惊羽诀",
                    "avg_grade": 12,
                    "pvp_type": "3V3",
                    "total_mmr": 1980,
                    "mmr_change": "+12",
                    "mmr_positive": True,
                    "duration": "04:21",
                    "end_time": "12月12日 20:03",
                    "won": True,
                    "mvp": True,
                },
                {
                    "kungfu": "惊羽诀",
                    "avg_grade": 12,
                    "pvp_type": "3V3",
                    "total_mmr": 1968,
                    "mmr_change": "-9",
                    "mmr_positive": False,
                    "duration": "03:45",
                    "end_time": "12月12日 19:51",
                    "won": False,
                    "mvp": False,
                },
            ],
        },
    )
    sect_icon = lambda icon_id: (
        "data:image/svg+xml;base64,"
        + b64encode((BOT / f"src/assets/templates/img/sect/vector/{icon_id}.svg").read_bytes()).decode("ascii")
    )
    yield (
        "role-stats",
        "角色统计",
        {
            "total": 2,
            "query_time": "2026-12-12 18:30:00",
            "sections": {
                "十人周常": [("10人狼牙堡", 101)],
                "25人主流": [("25人普通白帝江关", 201), ("25人英雄白帝江关", 202)],
            },
            "groups": {
                SERVER: [
                    {
                        "name": ROLE,
                        "is_default": True,
                        "school": "唐门",
                        "body": "成女",
                        "alias": "小唐",
                        "kungfu": "惊羽诀",
                        "equip_type": "秘境挑战",
                        "score": 41720,
                        "grades": {"2v2": 10, "3v3": 12, "5v5": 0},
                        "wins": 5,
                        "progress": {101: "5/5", 201: "3/5", 202: "1/5"},
                        "school_color": "#14267A",
                        "school_text": "#FFFFFF",
                        "online_mark_color": "#FFFFFF",
                        "online_mark_opacity": "0.14",
                        "school_icon": sect_icon(10),
                    },
                    {
                        "name": "折枝",
                        "is_default": False,
                        "school": "七秀",
                        "body": "成女",
                        "alias": "",
                        "kungfu": "云裳心经",
                        "equip_type": "秘境挑战",
                        "score": 40860,
                        "grades": {"2v2": 0, "3v3": 11, "5v5": 9},
                        "wins": 3,
                        "progress": {101: "3/5", 201: "5/5", 202: "2/5"},
                        "school_color": "#F58196",
                        "school_text": "#16131C",
                        "online_mark_color": "#16131C",
                        "online_mark_opacity": "0.12",
                        "school_icon": sect_icon(4),
                    },
                ]
            },
        },
    )
    yield (
        "armor",
        "装备查询",
        {
            "name": "逐云冠",
            "qualityColor": "#9251bb",
            "qualityLevel": 1280,
            "typeLabel": "帽子",
            "school": "唐门",
            "magicType": "外功",
            "strengthLevel": 6,
            "strengthStars": "★★★★★★",
            "requireLevel": 130,
            "attributes": [
                {"label": label, "accent": i > 1}
                for i, label in enumerate(
                    ["体质 +510", "力道 +186", "外功会心等级 +726", "外功破防等级 +512"]
                )
            ],
            "diamonds": [],
            "requirements": [],
            "setName": "逐云",
            "setPieces": ["逐云冠", "逐云衣", "逐云靴"],
            "setBonuses": [{"count": 2, "description": "提升外功攻击"}],
            "getType": "秘境掉落",
            "sources": [{"label": "团队秘境", "items": ["白帝江关"]}],
            "description": "云影随行，长风入怀。",
        },
    )
    yield (
        "food",
        "小药推荐",
        {
            "school": "唐门",
            "profession": "惊羽诀",
            "rows": [
                {
                    "kungfus": [{"kungfu": "惊羽诀", "icon": "惊羽诀.png"}],
                    "qualities": [
                        {
                            "label": "上品",
                            "cells": {
                                key: {"name": name, "boost": boost}
                                for key, name, boost in [
                                    ("辅助食品", "蒸水蛋", "力道"),
                                    ("增强食品", "酱萝卜", "外功会心"),
                                    ("辅助药品", "玉露散", "力道"),
                                    ("增强药品", "破风散", "外功破防"),
                                ]
                            },
                        },
                    ],
                }
            ],
        },
    )
    skills = [
        {"name": name, "kind": "主动", "desc": desc}
        for name, desc in [
            ("阳明指", "运功攻击目标，造成混元内功伤害。"),
            ("商阳指", "使目标受到持续性混元内功伤害。"),
            ("水月无间", "可使下一次需要运功的招式无需运功。"),
        ]
    ]
    yield "skills", "技能查询", {"profession": "花间游", "categories": [{"name": "花间游", "items": skills}]}
    yield (
        "talents",
        "奇穴查询",
        {
            "profession": "花间游",
            "levels": [
                {
                    "level": 1,
                    "items": [
                        {"name": "烟霞", "kind": "被动", "desc": "提高阳明指的会心几率。"},
                        {"name": "少阳指", "kind": "主动", "desc": "攻击目标并降低其移动速度。"},
                    ],
                },
                {
                    "level": 2,
                    "items": [{"name": "寒碧", "kind": "被动", "desc": "阳明指命中时可附带持续伤害。"}],
                },
            ],
        },
    )
    yield (
        "formation",
        "阵眼查询",
        {
            "query": "花间游 · 落星惊鸿阵",
            "items": [
                {"label": "一重", "detail": "阵法范围内小队成员的内功攻击提高。"},
                {"label": "二重", "detail": "提升小队成员内功会心几率。"},
                {"label": "三重", "detail": "阵眼施展阳明指时有机会触发额外效果。"},
            ],
        },
    )
    yield (
        "haste",
        "急速阈值",
        {
            "cooldown": "1.5",
            "rows": [
                {
                    "level": i,
                    "hastePercent": rate,
                    "hastePercentLimit": limit,
                    "nowFrame": 24 - i,
                    "uNowFrame": 24 - i,
                    "surplusNowFrame": i,
                    "duration": f"{(24 - i) / 16:.4f}",
                }
                for i, (rate, limit) in enumerate(
                    [(0, 4.3478), (4.3478, 9.0909), (9.0909, 14.2857), (14.2857, 20), (20, 26.3158)]
                )
            ],
        },
    )
    def _fmt_trial_num(value):
        if value is None:
            return ("—", "")
        if value >= 100_000_000:
            return (f"{value / 100_000_000:.2f}亿", f"{value:,}")
        if value >= 10_000:
            return (f"{value / 10_000:.2f}万", f"{value:,}")
        return (f"{value:,}", "")

    trial_group_meta = {
        "main": ("标准", "5分 / 3分", "main"),
        "short": ("短时", "3分 / 2分", "short"),
        "clone": ("分身", "无秒伤", "clone"),
    }
    for key, floor, growth, boss_rows in (
        (
            "trial-dps",
            10,
            "0.059964",
            [
                ("雷神", "short", 6564702, 36471, 54706, ""),
                ("濯尘", "main", 8835655, 29452, 49087, ""),
                ("藤原樱奈", "main", 9597879, 31993, 53322, ""),
                ("苏髓", "main", 10354635, 34515, 57526, ""),
                ("方鹤影", "main", 8121279, 27071, 45118, "仅计算本体承伤"),
                ("分身", "clone", 428625, None, None, ""),
                ("叶冬辰", "main", 11505151, 38351, 63918, ""),
                ("韦柔丝", "main", 11505151, 38351, 63918, ""),
                ("子", "short", 6090959, 33839, 50758, ""),
                ("寅", "short", 6090959, 33839, 50758, ""),
            ],
        ),
        (
            "trial-dps-20",
            20,
            "0.101242",
            [
                ("雷神", "short", 14230065, 79056, 118584, ""),
                ("濯尘", "main", 19152729, 63842, 106404, ""),
                ("藤原樱奈", "main", 20804975, 69350, 115583, ""),
                ("苏髓", "main", 22445367, 74818, 124696, ""),
                ("方鹤影", "main", 17604202, 58681, 97801, "仅计算本体承伤"),
                ("分身", "clone", 929116, None, None, ""),
                ("叶冬辰", "main", 24939298, 83131, 138552, ""),
                ("韦柔丝", "main", 24939298, 83131, 138552, ""),
                ("子", "short", 13203151, 73351, 110026, ""),
                ("寅", "short", 13203151, 73351, 110026, ""),
            ],
        ),
    ):
        max_clear = max(c for _, _, _, c, _, _ in boss_rows if c is not None)
        max_perfect = max(p for _, _, _, _, p, _ in boss_rows if p is not None)
        max_hp = max(hp for _, _, hp, _, _, _ in boss_rows)
        max_clear_short, max_clear_exact = _fmt_trial_num(max_clear)
        max_perfect_short, max_perfect_exact = _fmt_trial_num(max_perfect)
        max_hp_short, max_hp_exact = _fmt_trial_num(max_hp)
        rows = []
        for idx, (boss_name, grp, hp, clear_dps, perfect_dps, note) in enumerate(boss_rows, 1):
            group_label, group_timing, group_kind = trial_group_meta[grp]
            hp_short, hp_exact = _fmt_trial_num(hp)
            clear_short, clear_exact = _fmt_trial_num(clear_dps)
            perfect_short, perfect_exact = _fmt_trial_num(perfect_dps)
            rows.append(
                {
                    "index": idx,
                    "boss": boss_name,
                    "group_label": group_label,
                    "group_timing": group_timing,
                    "group_kind": group_kind,
                    "hp_short": hp_short,
                    "hp_exact": hp_exact,
                    "clear_dps_short": clear_short,
                    "clear_dps_exact": clear_exact,
                    "is_peak_clear": clear_dps == max_clear,
                    "perfect_dps_short": perfect_short,
                    "perfect_dps_exact": perfect_exact,
                    "is_peak_perfect": perfect_dps == max_perfect,
                    "perfect_pct": round(perfect_dps / max_perfect * 100, 2) if perfect_dps is not None else 0,
                    "note": note,
                }
            )
        yield (
            key,
            "试炼秒伤",
            {
                "season": "苍生铸世50级",
                "floor": floor,
                "boss_count": len(rows),
                "max_clear_short": max_clear_short,
                "max_clear_exact": max_clear_exact,
                "max_perfect_short": max_perfect_short,
                "max_perfect_exact": max_perfect_exact,
                "max_hp_short": max_hp_short,
                "max_hp_exact": max_hp_exact,
                "hp_growth_text": growth,
                "rows": rows,
            },
        )
    yield (
        "achievement",
        "成就百科",
        {
            "name": "稻香村",
            "breadcrumbs": ["成就", "地图", "稻香村"],
            "points": 10,
            "condition": "探索稻香村",
            "content": "<p>前往稻香村，完成地图上的探索点。</p>",
            "scene": "稻香村",
            "layer": "地图探索",
            "role_status": {"server": SERVER, "name": ROLE, "finished": True, "label": "已完成"},
            "updated_label": "最近更新",
            "updated": "2026-12-10",
            "contributors": "小侠客",
            "fetched": "2026-12-12",
            "stale": False,
        },
    )
    yield (
        "fashion",
        "外观价格",
        {
            "appearanceName": "三山四海",
            "appearanceAlias": "山海",
            "appearanceValue": "示例行情",
            "appearanceDate": "2026-12-12",
            "appearanceDesc": "外观价格 · 示例数据",
            "appearanceChart": {"hasData": False},
            "appearanceSections": [
                {
                    "title": "近期记录",
                    "rows": [
                        {"date": "12-12", "server": SERVER, "price": "1,280"},
                        {"date": "12-11", "server": "梦江南", "price": "1,260"},
                    ],
                }
            ],
        },
    )
    stones = [("一", 5800, 396), ("二", 23000, 127), ("三", 92000, 81), ("四", 350000, 26)]
    yield (
        "trade",
        "交易行",
        {
            "server": SERVER,
            "tradeQuery": "五行石",
            "price_list": [
                {
                    "Name": f"五行石（{name}级）",
                    "Quality": i,
                    "item_id": f"1_{100 + i}",
                    "Attributes": [],
                    "LatestPrice": money(price),
                    "TotalQuantity": qty,
                    "CreatedAt": "12-12 18:15",
                }
                for i, (name, price, qty) in enumerate(stones, 1)
            ],
        },
    )
    for i, (name, price, qty) in enumerate(stones, 1):
        title = f"五行石（{name}级）"
        history = [price + ((day * 17 + i * 7) % 23 - 11) * price // 100 for day in range(29)] + [price]
        yield (
            f"trade-{i}",
            "交易行详情",
            {
                "server": SERVER,
                "detail": {
                    "name": title,
                    "typeLabel": "强化材料",
                    "qualityColor": "#725529",
                    "cooldown": None,
                    "descriptionLines": ["可用于装备精炼。"],
                    "sources": [{"label": "获取途径", "items": ["五行石商人"]}],
                },
                "analysis": {"source": "rules", "signals": [], "unavailable": False},
                "item": {
                    "Name": title,
                    "ThirtyDayHighestPrice": money(max(history)),
                    "ThirtyDayLowestPrice": money(min(history)),
                    "ThirtyDayAveragePrice": money(sum(history) // 30),
                    "ThirtyDayHistory": [
                        {"Date": (TODAY - timedelta(days=29 - d)).isoformat(), "PriceCopper": v}
                        for d, v in enumerate(history)
                    ],
                    "PriceLevels": [
                        {
                            "index": n + 1,
                            "Price": money(price + n * 200),
                            "Quantity": qty // 6 + (n < qty % 6),
                            "SellerCount": 1 + n % 3,
                        }
                        for n in range(6)
                    ],
                    "ServerPrices": [
                        {"Server": server, "Price": money(price + change)}
                        for server, change in [
                            (SERVER, 0),
                            ("梦江南", -300),
                            ("蝶恋花", 200),
                            ("唯我独尊", -100),
                        ]
                    ],
                },
            },
        )
    yield (
        "gold",
        "金价查询",
        {
            "server": SERVER,
            "real_gold_unavailable": False,
            "records": [
                {
                    "date": (TODAY - timedelta(days=i)).isoformat(),
                    "wanbaolou": 291 + i * 2,
                    "tieba": 305 + i,
                    "dd373": 289 + i * 3,
                    "real_gold": 610 + i * 2,
                }
                for i in range(7)
            ],
        },
    )
    drops = [
        {
            "index": i,
            "zone": "电信五区",
            "server": s,
            "role_name": n,
            "map_name": "25人英雄白帝江关",
            "item_name": "玄晶",
            "time": f"2026-12-1{3 - i} 21:20",
            "elapsed": f"{i}天前",
        }
        for i, (s, n) in enumerate([(SERVER, ROLE), (SERVER, "折枝"), ("梦江南", "枕月")], 1)
    ]
    yield (
        "drop",
        "掉落查询",
        {
            "title": "剑胆琴心 · 玄晶",
            "records": drops[:2],
            "week_labels": list("一二三四五六日"),
            "current_week": [1, 0, 2, 3, 1, 1, 0],
            "previous_week": [0, 1, 1, 0, 2, 3, 2],
        },
    )
    yield (
        "drop-all",
        "全服掉落查询",
        {
            "title": "全服 · 玄晶",
            "records": drops,
            "week_labels": list("一二三四五六日"),
            "current_week": [15, 25, 19, 30, 42, 45, 0],
            "previous_week": [22, 13, 23, 14, 32, 45, 55],
        },
    )
    yield (
        "sale",
        "万宝楼详情",
        {
            "base": {
                "id": "12345678",
                "role": "示例角色",
                "force": "唐门",
                "body": "成女",
                "level": "130",
                "price": 2680,
                "camp": "浩气盟",
                "server": SERVER,
                "trade_status": "展示中",
                "follow_num": 17,
                "seniority_num": 74200,
                "equip_score": 41720,
                "meeting_num": 5,
                "arena": "十二段",
                "titles": "稻香故人",
            },
            "estimate": None,
            "appearance_panels": {"成衣": "云水间、柳如烟"},
            "appearance_counts": {"成衣": 2},
            "hair_rows": [{"label": "白发", "count": 1, "text": "流云"}],
            "hair_total": 1,
            "collection_rows": [{"label": "背挂", "count": 1, "text": "轻羽"}],
            "adventure_rows": [{"label": "奇遇", "count": 1, "text": "三山四海"}],
            "pet_rows": [{"label": "宠物", "count": 1, "text": "小落墨"}],
            "orange_rows": [],
            "clothing_misc": [],
            "clothing_stats": [],
            "home_text": "江南庭院",
            "companion_text": "江湖同行",
            "home_stats": [],
            "price_changes": [],
        },
    )
    yield (
        "map",
        "阵营沙盘",
        {
            "server": SERVER,
            "update_time": "2026-12-12 18:05",
            "reset_time": "2天后",
            "castles": {
                name: {"camp": side, "tong_name": guild, "ride_piece": 3, "defend_count": 0}
                for side, guild, names in (
                    ("恶", "长风", ["凛风堡", "神池岭", "烈日岗", "扶风郡", "世外坡"]),
                    ("浩", "云水间", ["落雁城", "风华谷", "枫湖寨", "激流坞", "惊风岭"]),
                )
                for name in names
            },
        },
    )
    yield (
        "guild",
        "帮战查询",
        {
            "title": "剑胆琴心 · 帮战记录",
            "rows": [
                {
                    "type": "帮会约战",
                    "declaring_guild": "云水间",
                    "accepting_guild": "长风",
                    "declaring_won": True,
                    "accepting_won": False,
                    "start_time": "12-11 20:00",
                    "end_time": "12-11 21:00",
                    "duration": "60分钟",
                    "active": False,
                }
            ],
        },
    )
    yield (
        "auction",
        "阵营拍卖",
        {
            "server": SERVER,
            "page": 1,
            "total_pages": 1,
            "record_count": 2,
            "width": 1160,
            "columns": 1,
            "groups": [
                {
                    "index": 1,
                    "date": "2026-12-12",
                    "server": SERVER,
                    "panels": [
                        {
                            "style": style,
                            "name": camp,
                            "interval": "14:00—15:00",
                            "rows": [
                                {
                                    "id": i,
                                    "quality": 4,
                                    "item_name": "阵营宝箱",
                                    "role_name": name,
                                    "date": "2026-12-12",
                                    "time": "15:05",
                                    "money": {"砖": i, "金": 820, "银": 0, "铜": 0},
                                }
                            ],
                        }
                        for i, (style, camp, name) in enumerate(
                            [("justice", "浩气盟", "听雨"), ("evil", "恶人谷", "折枝")], 1
                        )
                    ],
                }
            ],
            "skipped_count": 0,
            "missing_icon_count": 0,
        },
    )
    yield (
        "auction-item",
        "阵营拍卖记录",
        {
            "title": f"{SERVER}·阵营宝箱",
            "skipped_count": 0,
            "rows": [
                {
                    "index": i,
                    "role_name": name,
                    "camp_name": camp,
                    "item_name": "阵营宝箱",
                    "item_amount": f"{i}砖820金",
                    "time": "2026-12-12 15:05",
                    "elapsed": "00天03时25分前",
                }
                for i, (camp, name) in enumerate([("浩气盟", "听雨"), ("恶人谷", "折枝")], 1)
            ],
        },
    )
    for key, title in (("steed", "的卢拍卖记录"), ("steed-history", "的卢记录")):
        yield (
            key,
            title,
            {
                "title": f"{SERVER} · {title}",
                "rows": [
                    {
                        "server": SERVER,
                        "refresh_time": f"12-{d} 14:00",
                        "capture_time": f"12-{d} 14:33",
                        "auction_time": f"12-{d} 16:00",
                        "capture_camp_name": "浩气盟",
                        "capture_role_name": ROLE,
                        "auction_camp_name": "恶人谷",
                        "auction_role_name": "折枝",
                        "auction_amount": "128 砖",
                    }
                    for d in (["12"] if key == "steed" else ["12", "05"])
                ],
            },
        )
    ranks = [
        {
            "rank": i,
            "name": name,
            "role_name": name,
            "server": SERVER,
            "school": school,
            "camp": camp,
            "tong": "云水间",
            "score": 2460 - i * 36,
            "win_rate": f"{78 - i * 4}%",
            "rank_change": 3 - i,
            "seniority": 91500 - i * 1120,
            "value": 3000 - i * 175,
            "visibility": "公开",
            "payer": "示例侠士",
            "expires_at": "12-15 12:00",
            "max_level": 135 - i,
            "equip_score": 45000 - 230 * i,
            "total_score": 50000 - 560 * i,
        }
        for i, (name, school, camp) in enumerate(
            [
                ("听雨", "明教", "浩气盟"),
                ("折枝", "七秀", "恶人谷"),
                ("叶叶", "唐门", "浩气盟"),
                ("枕月", "万花", "浩气盟"),
                ("长安客", "天策", "恶人谷"),
            ],
            1,
        )
    ]
    for key, title in (("guards", "捕快榜"), ("wanderer", "浪客榜"), ("duel", "决斗榜")):
        yield (
            key,
            "悬赏榜单",
            {
                "command": title,
                "server": SERVER,
                "global_rank": False,
                "wanted": key == "duel",
                "rows": ranks,
            },
        )
    for key, template, label in (
        ("arena-rank", "名剑排行", "33"),
        ("seniority-rank", "资历排行", SERVER),
        ("battle-rank", "战阶排行", SERVER),
        ("fame", "江湖榜单", "名士排行"),
        ("veteran", "江湖榜单", "老江湖排行"),
        ("collector", "江湖榜单", "兵甲藏家排行"),
        ("teacher", "江湖榜单", "名师排行"),
    ):
        yield (
            key,
            template,
            {
                "query": f"{label} · {SERVER}" if template == "江湖榜单" else label,
                "rows": [
                    {**row, "score": value - row["rank"] * 16}
                    for row in ranks
                    for value in [
                        {"fame": 367, "veteran": 3765, "collector": 16800, "teacher": 509}.get(key, 2460)
                    ]
                ],
            },
        )
    yield "trial-rank", "试炼排行", {"query": "全服 · 惊羽诀", "show_server": True, "rows": ranks}
    for i, key in enumerate(["battle-points", "battle-last", "battle-season"]):
        yield (
            key,
            "战功榜",
            {
                "server": SERVER,
                "period": ["本周", "上周", "赛季"][i],
                "rows": [
                    {
                        "advantage": "浩",
                        "evil": {
                            "rank": 1,
                            "rank_change": 1,
                            "name": "长风",
                            "master": "折枝",
                            "member_count": 80,
                            "castle": "凛风堡",
                            "score": [87000, 91000, 254000][i],
                        },
                        "righteous": {
                            "rank": 1,
                            "rank_change": 0,
                            "name": "云水间",
                            "master": "听雨",
                            "member_count": 82,
                            "castle": "落雁城",
                            "score": [90000, 91500, 267000][i],
                        },
                    }
                ],
            },
        )
    output = [
        {
            "name": name,
            "icon": f"../img/sect/{name}.png",
            "rank": i,
            "win_rate": 0.58 - i * 0.02,
            "appear_rate": 0.2 - i * 0.02,
            "rank_change": None,
        }
        for i, name in enumerate(["惊羽诀", "花间游", "冰心诀", "莫问", "傲血战意"], 1)
    ]
    healers = [
        {
            "name": name,
            "icon": f"../img/sect/{name}.png",
            "rank": i,
            "win_rate": 0.55 - i * 0.01,
            "appear_rate": 0.25 - i * 0.02,
            "rank_change": None,
        }
        for i, name in enumerate(["云裳心经", "离经易道"], 1)
    ]
    stamp = "2026-12-12 19:00"
    yield (
        "arena-stats",
        "名剑统计",
        {
            "mode": 33,
            "period": "本赛季",
            "updated_at": stamp,
            "previous_date": "",
            "teams_updated_at": stamp,
            "trend_granularity": "weekly",
            "trend_labels": ["上周", "本周"],
            "trend_updated_at": stamp,
            "distribution_basis": "school",
            "teams": [
                {
                    "names": ["惊羽诀", "花间游", "云裳心经"],
                    "icons": [output[0]["icon"], output[1]["icon"], healers[0]["icon"]],
                    "count": 22,
                    "win_rate": 0.61,
                }
            ],
            "sections": [
                {
                    "label": f"{start} 分以上",
                    "min_score": start,
                    "max_score": start + 199,
                    "dps": output,
                    "tps": healers,
                }
                for start in (1600, 1800, 2000)
            ],
            "trends": [
                dict(**row, counts=[22, 30], coordinates="0,20 120,5", color="#448480", count=30, rate=0.18)
                for row in output
            ],
            "sample_count": 1000,
            "ranking_period": "本赛季",
            "ranking_updated_at": stamp,
            "chart": {
                "width": 1050,
                "height": 275,
                "left": 55,
                "right": 996,
                "top": 35,
                "bottom": 220,
                "ticks": [],
                "rate_ticks": [],
                "label_size": 14,
                "bar_width": 58,
                "points": [
                    {
                        "x": 120 + i * 145,
                        "count_y": 50 + i * 20,
                        "name": name,
                        "rate_y": 100 + i * 2,
                        "rate_label_y": 86 + i * 2,
                        "win_rate": 0.56 - 0.01 * i,
                        "color": "#4d747d",
                        "count": 185 - 10 * i,
                    }
                    for i, name in enumerate(["唐门", "万花", "七秀", "长歌", "天策", "明教"])
                ],
            },
        },
    )
    yield (
        "recruit",
        "招募查询",
        {
            "recruitTitle": "副本招募",
            "recruitCommand": "招募",
            "recruitQuery": SERVER,
            "recruitPageText": "第 1/1 页",
            "recruitItems": [
                {
                    "index": 1,
                    "activity": "25人普通白帝江关",
                    "level": 130,
                    "leader": "听雨",
                    "count": "20/25",
                    "content": "晚一车，来治疗和输出，欢迎新手。",
                    "time": "19:30",
                }
            ],
        },
    )
    for key, title in (("masters", "师父列表"), ("students", "徒弟列表")):
        yield (
            key,
            "师徒查询",
            {
                "title": title,
                "query": SERVER,
                "records": [
                    {
                        "index": i,
                        "role_name": row["name"],
                        "level": 130,
                        "force_name": row["school"],
                        "body_name": "成女",
                        "camp_name": row["camp"],
                        "tong_name": "云水间",
                        "comment": "日常和副本都可以一起玩。",
                    }
                    for i, row in enumerate(ranks[:3], 1)
                ],
            },
        )
