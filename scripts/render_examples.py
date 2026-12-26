"""在离线 Chromium 中，把 Bot 模板和虚构样例渲染成站内静态资源。"""

import argparse
import asyncio
import json
import re
from io import BytesIO

from bot_source import BOT, ROOT
from example_data import boards, templates
from jinja2 import Environment, FileSystemLoader
from jx3_examples import queries
from PIL import Image
from src.services.command.command_help_service import HELP_TARGETS, PERSONAL_HELP_TARGETS, help_context
from src.services.rendering.browser_renderer import BrowserRenderer

DEST = ROOT / "public/demos"
MANIFEST = ROOT / "src/content/catalog/images.json"


def samples():
    for personal, targets in ((False, HELP_TARGETS), (True, PERSONAL_HELP_TARGETS)):
        for target in targets:
            scene = "personal" if personal else "group"
            # 群聊示例按订阅开放时的公开目录渲染，不读取实际群配置。
            yield (
                f"help-{scene}-{target}",
                "plugin_manager/command_help.html",
                help_context(target, personal=personal, paid_subscription=not personal),
            )
    yield from templates()
    for key, name, payload in queries():
        yield key, f"plugin_jx3/{name}.html", payload


def publish(key, data, thumbnail=None):
    with Image.open(BytesIO(data)) as image:
        width, height = image.size
        suffix = {"JPEG": "jpg", "PNG": "png", "WEBP": "webp", "GIF": "gif"}[image.format]
        image.verify()
    name = f"{key}.{suffix}"
    destination = DEST / name
    if not destination.is_file() or destination.read_bytes() != data:
        destination.write_bytes(data)
    preview = name
    if thumbnail:
        preview = f"{key}-small.jpg"
        (DEST / preview).write_bytes(thumbnail)
    print(f"{key}  {width} × {height}", flush=True)
    return {"file": name, "preview": preview, "width": width, "height": height}


async def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("keys", nargs="*", help="可选，仅刷新指定样例")
    wanted = set(parser.parse_args().keys)
    images = json.loads(MANIFEST.read_text(encoding="utf-8")) if wanted and MANIFEST.exists() else {}
    updated = set()
    DEST.mkdir(parents=True, exist_ok=True)
    loader = Environment(loader=FileSystemLoader(BOT / "src/assets/templates"))
    browser = BrowserRenderer()
    try:
        await browser.init()
        for key, path, payload in samples():
            if wanted and key not in wanted:
                continue
            if key in updated:
                raise ValueError(f"重复的图片编号 {key}")
            html = loader.get_template(path).render(**payload)
            if key == "morning":
                # 使用原模板题图的本地副本，保证离线渲染不请求外站。
                html = re.sub(
                    r'src="https://mmbiz[.]qpic[.]cn/[^"]+"',
                    f'src="{(ROOT / "scripts/assets/morning-title.png").as_uri()}"',
                    html,
                )
            async with browser.lease_page(slow=True, offline=True) as page:
                await browser.load_template(page, path, html)
                await browser.wait_template_ready(page, timeout=15000)
                if path.endswith("command_help.html"):
                    await page.wait_for_function("window.__helpReady === true", timeout=10000)
                broken = await page.evaluate(
                    "Array.from(document.images).filter(i => !i.naturalWidth).map(i => i.getAttribute('src'))"
                )
                if broken:
                    raise ValueError(f"{key} 图片缺失 {str(broken)[:160]}")
                main_element = page.locator("#main")
                box = await main_element.bounding_box()
                if not box or min(box["width"], box["height"]) < 50:
                    raise ValueError(f"{key} 模板为空")
                # 全量群聊总览超过 4500 万像素，部分 Chromium 会解码失败。
                # 直接缩放模板再截图，原图保留全部栏目，缩略图单独渲染。
                scale = """(node, ratio) => {
                    node.style.transformOrigin = 'top left'
                    node.style.transform = 'scale(' + ratio + ')'
                }"""
                full = (16_000_000 / (box["width"] * box["height"])) ** 0.5
                if full < 1:
                    await main_element.evaluate(scale, full)
                data = await main_element.screenshot(type="jpeg", quality=92)
                thumbnail = None
                ratio = min(860 / box["width"], 1150 / box["height"])
                if ratio < 0.8:
                    await main_element.evaluate(scale, ratio)
                    thumbnail = await main_element.screenshot(type="jpeg", quality=86)
                images[key] = publish(key, data, thumbnail)
            updated.add(key)
    finally:
        await browser.shutdown()

    for key, data in boards() if not wanted or wanted - updated else ():
        if not wanted or key in wanted:
            images[key] = publish(key, data)
            updated.add(key)
    # 名片魔术的普通模式在聊天列表看封面，打开原图才显示历史名片。
    if "card-history" in images and "card-current" in images:
        images["card-magic"] = dict(images["card-history"], preview=images["card-current"]["file"])
        updated.add("card-magic")
    if wanted - updated:
        raise ValueError(f"未找到样例 {wanted - updated}")
    MANIFEST.write_text(
        json.dumps(dict(sorted(images.items())), indent=2, ensure_ascii=False) + "\n", encoding="utf-8"
    )


if __name__ == "__main__":
    asyncio.run(main())
