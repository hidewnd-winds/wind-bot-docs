# 王二喵使用指南

面向 QQ 群聊机器人和个人机器人的静态帮助站。使用 Vue 3、Vue Router、TypeScript 和 Vite。首页提供命令搜索和文档入口，每条命令下方都有独立的 QQ 对话演示。

所有示例在浏览器内播放。对话使用虚构身份和固定消息，剑网 3 名片使用游戏原图，未展示原玩家信息。日期、游戏资料和行情仅用于讲解。页面不登录 QQ，不请求 Bot 业务接口，不接收自定义聊天内容。点击订阅、授权、报名或群配置按钮只会改变当前演示。支付图没有有效二维码。

## 本地运行

需要 Node.js 22.18+ 和 npm。仓库已包含命令快照和静态图片，日常开发、测试及构建均可独立完成。

```sh
npm ci
npm run dev
```

| 命令 | 说明 |
| --- | --- |
| `npm run check:content` | 校验目录映射、固定示例、图片、按钮、快捷命令和教程链接 |
| `npm test` | 检查目录和场景差异、菜单跳转、播放顺序、暂停续播与重播 |
| `npm run type-check` | 运行 Vue 和 TypeScript 类型检查 |
| `npm run build` | 先检查内容和类型，再输出 `dist/` |
| `npm run preview` | 在本地预览上一次构建 |
| `npm run sync:commands` | 读取本地 Bot 公开帮助目录，更新快照并报告差异 |
| `npm run render:examples` | 从 Bot 模板及固定数据重新生成图片与图片索引 |

## 使用

- 默认打开首页 `/`。点击单行搜索框查询群聊命令，或通过下方快捷入口查看日常、角色、开团和订阅。页头「浏览命令」进入 `/command/help`，从群聊文档点击「王二喵」返回首页。个人机器人文档仍由 `/private` 直接进入，保留独立的搜索、目录和教程。
- 首页空闲时逐字显示示例命令。聚焦后动画消失，示例不会写入搜索词。系统开启「减少动态效果」时显示静态示例。
- 手机端点击「命令目录」查看分类和教程。向下滚动后，点击右下角的圆形箭头可回到当前页面顶部。
- 搜索支持命令、别名、参数、用法和示例。按 `⌘ K` 或 `Ctrl K` 聚焦，方向键选择，回车跳转，`Esc` 收起。
- 多个示例可点击命令行展开列表，用方向键选择并按回车确认，按 `Esc` 收起。切换时只重置本条对话。点击命令行右侧的复制图标复制当前示例，成功后显示对勾。点击「复制链接」分享当前文档中的命令位置。浏览器拒绝剪贴板权限时会列出可手动复制的内容。
- 对话窗口约有 30% 可见时开始计时。约 300 毫秒后用户发言，约 1200 毫秒后机器人回复。滚出视口、切换标签页或查看原图时暂停，返回后续播。最后一条消息显示 2.5 秒后，自动切到下一条示例。最后一个示例播完后从头开始，单示例会重复播放。
- 点击「重播」重新演示本条命令。展开示例菜单时不会自动换例。点击对话里的操作按钮后，从最新回复开始重新计时。
- 系统开启「减少动态效果」时，进入视口即显示本轮全部消息，不自动轮播。长对话可在聊天区内滚动。点图片可查看原图、调整缩放或恢复适应窗口。

## 维护内容

只有同步目录和渲染图片需要本地 `wind-bot`。默认与本站位于同一父目录，两个脚本使用该项目的 `.venv/bin/python`。渲染需要 Bot 环境中已安装的 Playwright Chromium、模板、字体和绘图库。路径不同时可先设置 `WIND_BOT_DIR`。

```sh
export WIND_BOT_DIR=/path/to/wind-bot
npm run sync:commands
npm run render:examples -- daily daily-later help-group-总览
npm run check:content
npm test
npm run build
```

1. `scripts/sync_commands.py` 只导出 `HELP_CATEGORIES` 和 `PERSONAL_HELP_CATEGORIES`，另将 `PAID_SUBSCRIPTION_SECTIONS` 标为有条件开放。保留顺序、小标题、原始用法、提示与标签。同步报告新增、移除、变更和缺失演示，不覆盖人工编写的内容。单独运行 `python3 -B scripts/sync_commands.py --check` 可只读比对。
2. `src/content/catalog/commands.json` 是生成的目录。`src/content/catalog.ts` 按小节和功能名称匹配 `src/content/demos/` 内的手写条目。每条的英文 `id` 用于分享链接、教程和按钮。上游改名时同步修改映射并保留该 `id`。新增或删除命令后检查菜单引用和 `src/content/guides/`。
3. 在 `demo` 中补充简短说明、`example`、参数和必要的别名。`example` 自动生成右侧用户消息。不同开关操作应各有示例，使用全角竖线并列时在 `variants` 中标记，避免出现在别名里。
4. `picture` 表示图片在前的回复。`button` 触发回调，`send` 先显示一条用户命令，`answer` 追加指定的消息。`panels` 用于翻页或状态切换，独立于可复制的发送示例。帮助总览为 3＋2 个按钮，默认功能帮助为 2＋2 个。
5. `scripts/example_data.py` 和 `scripts/jx3_examples.py` 提供样例。`scripts/render_examples.py` 使用离线 Chromium 渲染 Bot 模板，并复用成语、单词、奇遇、拼豆等绘图模块。无参数时刷新全部，传图片标识时仅更新选定条目。大图预生成缩略图，原图按需加载。`src/content/catalog/images.json` 记录原图、预览图和尺寸。
6. 发布前运行内容校验、测试和构建。同步可以报告待补条目，严格校验和构建会在存在缺失演示、无效动作或缺失资源时失败。

### 固定素材

| 路径 | 内容 |
| --- | --- |
| `public/avatars/user.jpg`、`public/avatars/bot.jpg` | 对话右侧使用蓝白小鸟，左侧使用白发角色与蓝鸟。签到、水墨圈圈和避雷清单沿用用户头像。浏览器标签页沿用机器人头像。 |
| `scripts/assets/morning-title.png` | Bot 每日新闻模板原有的日期栏题图，保存在本地供离线渲染。早报封面、群头像和微博博主头像使用 Bot 模板目录中的素材。 |
| `public/demos/card-current.png`、`card-history.png` | 取自角色属性测试和既有展示样例的两张游戏名片原图。「名片魔术」预览当前图，点开显示历史图。 |
| `public/demos/card-pick-male.png`、`card-pick-female.png` | 「擦边秀」接口分别按成男、成女返回的原图。更新时只保存经人工检查、不含玩家信息的图片，站点和渲染脚本均使用本地文件。 |
| `public/demos/homophone-1.jpg` | 项目谐音梗题库第 1 题「好久不见」，原图保留作者署名。换题时同步更新 `games.ts` 中的题图与答案。 |
| `public/demos/sticker-tangmen.jpg`、`sticker-random.jpg` | 剑三魔盒表情接口返回的唐门和不限门派表情。图片鉴定、来源鉴定及拼豆示例复用唐门原图。 |

以上是保留在仓库中的固定输入。重新渲染时请勿清空 `public/demos/`。其余展示图由本地模板、绘图模块或 Bot 自带静态资源提供。

黄历示例对应项目接口返回 `obj: null` 时的真实提示。鉴定示例展示未检出时的固定回复，页面不会把图片发给检测服务。

## Nginx 部署

1. 运行 `npm ci`、`npm test`、`npm run build`，通过后仅发布 `dist/` 中的文件，保留 `assets/`、`avatars/` 和 `demos/` 的相对路径。
2. 参考 [deploy/nginx.conf.example](deploy/nginx.conf.example) 配置独立站点，修改 `server_name` 和 `root`。上层 `http` 配置需包含 `mime.types`。正式域名建议启用 HTTPS，便于浏览器使用剪贴板。
3. 执行 `nginx -t` 确认配置，再按服务器现有方式重载。入口及固定名称的图片可重新验证，带哈希的脚本、样式和字体缓存一年。上线时先发布资源，再切换入口页。
4. 路由使用浏览器历史模式。请将文档路径交给 `index.html`，例如 `/command/daily`、`/private`、`/private/start` 和 `/private/command/companion`，缺失资源应返回 HTTP 404。旧的 `/#/group/...` 和 `/#/personal/...` 链接会在打开时转换成新地址。
5. 默认部署到独立域名根目录。若部署在子目录，请用 `npm run build -- --base /docs/` 指定基础路径，并为示例中的资源和页面路由添加对应前缀。此时个人文档入口为 `/docs/private`。

站点运行不需要 Python、数据库、Bot 令牌、OpenID 或后端代理。
