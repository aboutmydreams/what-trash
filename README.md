# what-trash

为了更好的垃圾分类，编写了一个智能回答小助手，数据来源于上海市垃圾查询爬取 与 福州第一技师学院的生活垃圾分类知识汇总

![trash](https://cdn.nlark.com/yuque/0/2019/png/164272/1562229745215-b636afd3-b1ed-4826-9a11-fa972e22c40f.png)

## Data格式与添加方法
可在 [ansdata/good_data.json](https://github.com/aboutmydreams/what-trash/tree/master/ansdata/good_data.json) 中查看，部分数据截取，已有500+数据，有待整理与添加。开源项目 望提交 pull request 支持。
```json
  {
    "碎陶瓷": "干垃圾",
    "毛毯": "可回收物",
    "口香糖": "干垃圾",
  },
```
项目结构中，get_more_data.py 是我拓展更多数据时
使用的py文件，用于将更多的数据写入 json 当中，在
项目部署中无需求。其中的sort_list函数可传入未知
垃圾列表，自动抓取数据写入txt。run.py是 flask 的
部署py。trash.py 是主函数所在文件，包括爬取函数，
写入txt，返回有趣的答案，您可以在其中添加"你是什么
垃圾"等 的有趣回答，望贡献文案～。


## 本地开发

要求 Node.js 22.12+（22.x）或 24+、Python 3.12+。在仓库根目录分别启动后端和前端：

```bash
python -m venv .venv
source .venv/bin/activate
python -m pip install --require-hashes -r requirements.txt
python run.py
```

```bash
npm ci
npm start
```

打开 Vite 输出的本地地址（默认 http://localhost:5173）。开发服务器将 `/trash` 转发到本机 Flask（127.0.0.1:1028）。后端优先查询随仓库提供的数据；外部 HTTPS 查询不可用时，回退到本地候选或兜底回答。

### url: /trash

#### `method: GET`

#### `param`

```json
{
  "name": "陶瓷"
}
```

### `response`:

```json
{
  "status": 1,
  "content": "陶瓷属于干垃圾哦~"
}
```

#### api 说明

```bash
status = 1, 返回已知解答

status = 0, 返回猜测解答
```

## 构建和部署

- `npm run build` 将静态文件输出到 `build/`。
- 部署时通过同一站点把 `/trash` 反向代理到 Flask 的 WSGI 服务，或在构建前设置 `VITE_TRASH_API_URL=https://你的后端域名/trash`。不要在公网使用 Flask 开发服务器。
- `npm run preview` 在本地预览构建产物；后端仍需单独运行。
- 如果已有本地 `deploy.js`，仍可执行 `npm run deploy`。`deploy.js` 不随仓库发布。
- 前端仅维护 `package-lock.json`；请使用 npm。更新 Python 依赖时，以 `requirements.in` 为输入，运行 `uv pip compile requirements.in --generate-hashes --python-version 3.12 -o requirements.txt --upgrade`。

## 验证

```bash
npm test
npm audit
python -m unittest discover -s tests -p 'test_*.py'
```

### 开源许可

本项目使用 [AGPLv3](https://github.com/aboutmydreams/what-trash/blob/master/LICENSE) 许可证，这意味着你可以使用本项目向你的用户提供服务，但如果你需要对项目的源码进行修改，则必须将你修改后的版本对你的用户开源。

## 地区指南试点

新版首页先选国家或地区，再选收运辖区。可用 `?area=jp-yokohama` 直接分享某个地区。中国大陆原查询可从首页进入「旧版查询」，或访问 `?area=cn-legacy`；它保留历史行为，词库混合来源，不能用来代替当地官方规范。新版地区查询使用前端内置数据，不需要 Flask 或定位权限；旧版查询仍使用原 Flask API。

- 当前 29 个地区：日本 16 个市区，中国大陆上海和北京；另含台北、首尔江南区、柏林、纽约、旧金山、新加坡、香港、巴黎、多伦多、伦敦卡姆登区及悉尼市。新加坡和香港展示回收指南，不标为普通住户普遍强制。
- 每个地区有少量人工核对的家庭物品；横滨另有从市政府开放数据筛选的日文原名精确查询。物品别名允许中、日、英及部分当地用词，但页面说明目前以简体中文显示。找不到时只给所选地区官方入口，不跨地区猜测。不推算具体楼栋的收运日。
- 在 `src/guide/catalogue.mjs` 中为每条规则放入对应辖区、官方出处、核对日及适用条件。优先导入授权明确的官方公开数据；[横滨市垃圾分流 CSV（CC Attribution）](https://data.city.yokohama.lg.jp/dataset/shigen_dashikata)已用于第一批精确查询。原始 CSV 未入库，筛选条件是指定纸类、塑料资源和旧布类别，不含需额外判断的记录。再生成：
  `python scripts/import-yokohama.py 0141_20260209.csv src/guide/data/yokohama-feb2026.json`。[日本数字厅自治体标准数据集](https://www.digital.go.jp/resources/open_data/municipal-standard-data-set-test)可用于规范字段，并非覆盖全国的 API。收运日期和地址匹配应与物品分类分开维护。

## 可部署后端与调试页

不改原 Python 后端和旧词库。托管预览用可独立运行的 ES module Worker，挂载原前端、只读地区查询和国内旧词库兼容接口。旧版在托管预览只用仓库内的历史数据，不调用旧第三方查询。新版用相同的 `catalogue.mjs`、`expansion.mjs`、`lookup.mjs` 和横滨数据文件，不记录位置或搜索词。后端说明页 `/?view=backend` 显示实际响应的 HTTP 状态、匹配步骤、给定地区的官方来源和 JSON。

- `GET /api/regions`：地区、来源、示例和覆盖统计。
- `GET /api/lookup?area=jp-sapporo&q=PET瓶`：本地词条、官方来源和匹配轨迹。
- `GET /api/health`：运行状态。
- `GET /trash?name=碎陶瓷`：旧版兼容，仅作历史参考。

验证及构建：`npm ci && npm test && node scripts/build-edge.mjs && node scripts/smoke-edge.mjs`。输出 `dist/server/index.js` 是不依赖外置静态文件的 Worker。每个辖区的数据范围只到已核实地区；没有覆盖的城市可按独立规则包追加，不以相邻城市替代。
