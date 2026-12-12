"""仅本地内容维护依赖同级 Bot 工程，静态站构建不加载 Python。"""

import os
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
BOT = Path(os.environ.get("WIND_BOT_DIR", ROOT.parent / "wind-bot")).resolve()
if not (BOT / "src/services/command/command_help_groups.py").is_file():
    raise SystemExit("找不到 wind-bot，请设置 WIND_BOT_DIR 指向 Bot 项目根目录。")

venv = BOT / ".venv"
if Path(sys.prefix) != venv and (venv / "bin/python").is_file():
    python = str(venv / "bin/python")
    os.execv(python, [python, "-B", *sys.argv])
sys.path.insert(0, str(BOT))
