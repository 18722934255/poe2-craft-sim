# PoE2 做装模拟器（瓦尔克拉斯征服者 1.0）

资料来源：poe2db.tw/tw（ModsView JSON → data/*.json），61 类别 / 8,229 常规词缀。

## 启动

- 双击 `启动做装模拟器.bat`（会启动 server.py 并打开 http://127.0.0.1:8766/）
- 或手动：`python server.py 8766`

## AI 做装顾问（内置）

右下角“🤖 AI 做装顾问”按钮打开面板；或直接问。

- 前端 `app.js` 会把“当前装备状态（稀有度/前后缀数/词缀族/ilvl/已启用预兆）+ 可骰词缀库摘要 + 最近做装纪录”POST 到本机 `/api/ai-advice`
- `server.py` 代理到本机 magpie AI 闸道 `http://127.0.0.1:3425/v1/chat/completions`，模型预设 `auto/deepseek-v4.1-flash`（可用环境变数 `POE2_AI_BASE` / `POE2_AI_MODEL` 改）
- system prompt 内建 1.0 做装规则（前后缀上限、混沌/崇高/无效/富豪/蜕变、精髓、深渊亵渎、鲜血标记、预兆、ilvl 硬上限等）

没有 AI 闸道时，`/api/ai-advice` 回 502，前端显示错误提示，不影响其余做装模拟功能。


## 📈 实时价格监测（poe2scout）

- 页面第 6 个标签「📈 实时」：分类（通货/精髓/符文/碎片）、搜索、排序（价格/涨跌/量）、
  Chaos↔Divine 计价切换、24h 涨跌%。每 60 秒自动刷新，也可点「立即刷新」。
- 数据源：https://api.poe2scout.com/poe2/Leagues/conquerors/Currencies/ByCategory
  （server.py 代理为 `GET /api/live-prices?category=currency|essences|runes|fragments`，服务端缓存 60 秒）
- 赛季：`Conquerors of Wraeclast`（短名 conquerors）；可用环境变量 POE2_SCOUT_LEAGUE 改。
- 实时 summary 会自动覆盖 CURRENCY_COSTS_C（做装成本按当前实时价算，消耗统计会立即反映）。


> 註：預設埠由 8765 改為 8766 —— 8765 被本機 xray.exe（代理）佔用了。若 8766 也被佔，請 python server.py 8767 並打開對應 URL。


## ⑥ 推荐制作装备 · 成本/利润
- 数据：data/recommended_crafts.json（6 个推荐：移速双抗鞋 / 生命双抗戒 / +2 法术等级法杖 / 生命抗性项链 / 攻速生命抗性手套 / 血抗腰带）
- 接口：GET /api/recommended-crafts → 合并当前实时价（currency summary + essences + omen）算成本、利润、利润率
- UI：💰 赚钱 tab 的 ⑥ 区块，点卡片展开步骤与明细

## 🏛 按官网 trade2 挂价推荐「做什么」（official_price.js）
- 💰 赚钱 tab → ⑥ 区块下方「🏛 官方 trade2 价格 → 按官网价重新推荐」→ 点「🏛 查官网价（trade2）」。
- 接口：GET /api/official-prices。server.py 代浏览器请求官方 trade2（无需登录、避开 CORS）：
  对 6 个目标用「成品筛选条件」（部位 + 稀有 + ilvl + 词缀门槛，如 移速 30%+ 且 2 条抗性≥20%）搜索，
  按价格升序取最便宜的 10 条在线挂单 → 最低价 / 样本中位价 → 按 poe2scout 实时汇率折算成 Chaos。
- 推荐逻辑：`按官网价利润 = 官方最便宜10条挂单中位价 − 制作成本`，从高到低排名：
  利润率 ≥30%「✅ 优先做」、>0「🟡 薄利可做」、≤0「⛔ 按官网价亏本」；没有匹配挂单/未取到价单独标注。
- 官方 API 限流严格（5 次/10 秒、15 次/60 秒、30 次/300 秒、600 次/6 小时）：
  服务端每个请求间隔 3.2 秒 + 成功结果缓存 10 分钟；若返回 429 会停止继续请求并在界面提示稍后再试。
- 汇率兜底：poe2scout 偶发超时时 build_live_summary 会从 `_scripts/live_currency.json` 快照补缺失币种；
  未识别币种的挂单会被跳过，不会当成 chaos 误算。

## ✚ 手动添加词条（从词缀库直接加一条）
- 右侧「PoE2DB 简体词缀库」→ 展开某个词缀族 → 词缀行末尾点「＋装备」：把该条词缀**直接加到当前装备**
  （不消耗通货，也不计入累计消耗）；操作前会 pushUndo，可用「↶ 复原」回退。
- 规则同游戏：`m.level <= 当前 ilvl`（不满足的按钮禁用，提示「ilvl 不够：需要 LvXX」）；
  前缀 / 后缀槽位已满（按稀有度：稀有 3+3、魔法 1+1、珠宝 2+2）不能加；
  词缀族（family）已在装备上不能再加（同族只能出现一次）；白装无词缀槽，需先蜕变/点金。
  添加失败只在做装日志里提示原因，不改动装备。
- 代码：`app.js` 的 `canAddModDirect(m)` / `addModDirect(m)`，按钮在 `renderModPool()` 的 tier-row 里生成
  （`.tier-actions .btn-add-now`，样式在 `styles.css`）。

## 🌐 上线部署到公网网站
- 已补充 `Dockerfile`、`render.yaml`、`Procfile`、`requirements.txt`、`.gitignore`、`.dockerignore`、`.env.example`、`nginx.conf.example`。
- 详细步骤见 [DEPLOY.md](./DEPLOY.md)（支持 Render/Railway 免费云平台、Docker 容器、或自有 VPS + Nginx HTTPS）。
