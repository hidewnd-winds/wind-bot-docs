"""导出公开帮助白名单，手写示例、字段解释和交互流程独立维护。"""

import json
import sys
from dataclasses import asdict

from bot_source import ROOT
from src.services.command.command_help_groups import HELP_CATEGORIES, PAID_SUBSCRIPTION_SECTIONS
from src.services.command.personal_help_groups import PERSONAL_HELP_CATEGORIES


def flatten(catalog):
    items = {}
    for scene, categories in catalog.items():
        for category in categories:
            for section in category["sections"]:
                for item in section["items"]:
                    key = "/".join((scene, category["key"], section["title"], item["description"]))
                    if key in items:
                        raise ValueError(f"重复的公开用法 {key}")
                    items[key] = (item, section["note"], section["introduction"], section["paid"])
    return items


def main():
    output = ROOT / "src/content/catalog/commands.json"
    old = json.loads(output.read_text(encoding="utf-8")) if output.exists() else {}
    data = {}
    for scene, groups in (("group", HELP_CATEGORIES), ("personal", PERSONAL_HELP_CATEGORIES)):
        data[scene] = []
        for category in groups:
            sections = list(category.sections)
            if scene == "group" and category.key == "高级授权":
                sections = [*PAID_SUBSCRIPTION_SECTIONS, *sections]
            data[scene].append(
                {
                    "key": category.key,
                    "title": category.title,
                    "sections": [dict(asdict(s), paid=s in PAID_SUBSCRIPTION_SECTIONS) for s in sections],
                }
            )
    data = json.loads(json.dumps(data, ensure_ascii=False))
    before, after = flatten(old), flatten(data)
    for action, keys in (
        ("新增", after.keys() - before.keys()),
        ("移除", before.keys() - after.keys()),
        ("变更", {k for k in before.keys() & after.keys() if before[k] != after[k]}),
    ):
        print(f"{action} {len(keys)} 条")
        if old:
            for key in sorted(keys):
                print(f"  {key}")
    for scene in data:
        print(scene, sum(k.startswith(scene + "/") for k in after))
    if "--check" in sys.argv:
        if old != data:
            raise SystemExit("公开目录已变化，请运行 npm run sync:commands。")
    elif old != data:
        output.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
