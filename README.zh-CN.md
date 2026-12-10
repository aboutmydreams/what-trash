# What Trash? 地区垃圾分类指南

[English](README.md) · **简体中文** · [日本語](README.ja.md)

[打开正式版](https://what-trash-guide.agentic-soci-0677.chatgpt.site/) · [后端调试](https://what-trash-guide.agentic-soci-0677.chatgpt.site/?view=backend)

![正式站简体中文截图：横滨空饮料罐的分类结果](docs/screenshots/zh-CN.jpg)

先选**实际要投放垃圾的市、区或辖区**，再查家庭物品怎么扔。例如同一个空 PET 饮料瓶，札幌要求不要压扁，仙台则要求压扁。两种做法都不能推广到整个日本。

## 本地试用

使用 Node.js 22.x（至少 22.12）或 24 及以上版本，以及 npm。在仓库根目录运行：

```sh
npm ci
npm run dev
```

打开 **http://localhost:3000**。这条命令会构建并运行完整网页和 API，无须启动 Flask。选定辖区后，输入物品名称或点击示例。`/?area=jp-yokohama` 可直达横滨；在 `/?view=backend` 输入同一物品，可查看真实的 HTTP 状态、匹配步骤、来源和 JSON。

界面支持英文、简体中文和日文。首次打开时按浏览器语言偏好匹配；未匹配到时使用英文。手动切换后，本浏览器会记住选择。界面语言不会决定投放地区，也不会改变当地规定。官方来源和导入的自治体词条保留原文。

## 覆盖范围与数据来源

目前覆盖 29 个辖区，其中日本 16 个。含 62 条人工核对的家庭物品示例，另有横滨 339 条按日文原名精确查询的词条。最新清单和统计见 `/api/regions`。这些是精选数据，不是完整分类辞典。不查询住址、不推算收运日期；未收录的物品会指向所选辖区的官方指南，不会借用邻近城市的规则。

- [地区目录](src/guide/catalogue.mjs)和[扩展地区](src/guide/expansion.mjs)：维护物品别名、投放方法、当地例外和官方出处。新增示例时，请附自治体来源，并加上验证地区边界的测试。
- [匹配逻辑](src/guide/lookup.mjs)和 [HTTP 接口](src/guide/api.mjs)：Worker 和自动化测试共用。物品分类与收运日历应分开维护。
- [横滨数据快照](src/guide/data/yokohama-feb2026.json)：选自[横滨市资源循环局官方数据](https://data.city.yokohama.lg.jp/dataset/shigen_dashikata)的 2026 年 2 月快照，依 Creative Commons Attribution 许可署名使用。JSON 保留来源、快照日期、许可和输入文件校验值。使用对应的官方 CSV 重新生成时，输入和输出路径必须不同：

```sh
python scripts/import-yokohama.py 0141_20260209.csv src/guide/data/yokohama-feb2026.json
```

## 只读 API

| 请求 | 返回内容 |
| --- | --- |
| `GET /api/regions` | 支持的辖区、示例、官方指南链接及覆盖统计 |
| `GET /api/lookup?area=jp-yokohama&q=厚紙` | 当地匹配结果或查询指引、官方出处和匹配过程 |
| `GET /api/health` | 服务状态 |
| `GET /trash?name=碎陶瓷` | 沿用旧版 `{status, content}` 格式的大陆历史词库回答 |

请求中的用户输入需经过 URL 编码，例如：

```sh
curl -G http://localhost:3000/api/lookup --data-urlencode area=jp-yokohama --data-urlencode 'q=厚紙'
```

合法查询没有命中不属于服务错误。参数无效返回 400，未支持的辖区返回 404。

只输入 `can`、`缶` 等泛称时，接口返回 `needs_clarification`，不会在确认种类前给出投放规则。后端预览的界面随语言切换，原始 JSON 不翻译。

## 构建与验证

```sh
npm test
npm run build:edge
node scripts/smoke-edge.mjs
```

完整构建产物 `dist/server/index.js` 是包含前端资源的独立 ES module Worker。可运行 `node scripts/serve-edge.mjs` 在本地验证生产构建。如果 3000 端口已占用，请设置 `PORT`。单独运行 `npm run build` 只会将前端产物写入 `build/`，不会生成独立 API。

### 保留的大陆旧版查询

`/?area=cn-legacy` 进入原有中文查询。[旧词库](ansdata/good_data.json)来自多个历史来源，仅作参考，不能当作全国现行规则。Worker 上的旧接口只查随项目提供的词库。如需单独运行原 Flask 服务及测试，请使用 Python 3.12 或更高版本：

```sh
python -m venv .venv
. .venv/bin/activate
python -m pip install --require-hashes -r requirements.txt
python -m unittest discover -s tests -p 'test_*.py'
python run.py
```

在另一个终端运行 `npm start` 启动 Vite（通常为 5173 端口），`/trash` 会转发到本地 1028 端口的 Flask。请勿将 Flask 开发服务器直接暴露到公网。

## 许可

仓库内的 [LICENSE](LICENSE) 为 GNU General Public License v3。自治体数据保留各自的署名要求和许可。
