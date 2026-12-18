# PoE2 做装模拟器 — 上线部署指南（云平台 / VPS / Docker）

本项目运行期仅依赖 **Python 3 标准库**（无需 `pip install` 任何第三方包），整站需要部署的文件约 **6.5 MB**（`cache/`、`cache_cn/`、`data_tw/` 仅用于本地抓词库，已通过 `.gitignore` 和 `.dockerignore` 排除）。

---

## 方案一：免费云平台一键托管（Render / Railway / Zeabur，推荐）

以 **Render** 为例（已内置 `render.yaml`）：

1. 把 `E:\000\poe2_craft_sim` 推到你的 GitHub 仓库（`.gitignore` 会自动排除 70MB 的抓包缓存）。
2. 登录 [Render](https://render.com) → **New +** → **Blueprint**（或 Web Service）→ 选这个仓库。
3. Render 会自动识别 `render.yaml`（Python 运行时、`python server.py`、健康检查 `/healthz`）。
4. 若要开启公网版 **AI 做装顾问**，在 Render 控制台的 **Environment** 添加环境变量：
   - **用 DeepSeek 官方 API**：只填 `DEEPSEEK_API_KEY`（会自动走 `https://api.deepseek.com` + `deepseek-chat`）。
   - **用 OpenAI 或中转网关**：填 `POE2_AI_API_KEY`、`POE2_AI_BASE`（如 `https://api.openai.com` 或 `https://你的网关/v1`）、`POE2_AI_MODEL`（如 `gpt-4o-mini`）。
   - **不配置 Key 也能上线**：做装模拟、实时价格、官网 trade2 查价均可正常使用，点 AI 顾问时会提示未配置 Key。

> 若用 **Railway** 或 **Zeabur**：直接导入 GitHub 仓库即可，已附带 `Procfile`、`requirements.txt` 与 `Dockerfile`，平台会自动注入 `PORT` 环境变量并监听 `0.0.0.0:$PORT`。

---

## 方案二：自己的 VPS + Docker 部署（推荐用于国内/海外自有服务器）

在服务器上安装好 Docker 后，把代码目录传到服务器执行：

```bash
# 1. 构建镜像（约 6.5 MB 应用文件 + python:3.12-slim）
docker build -t poe2-craft-sim .

# 2. 启动容器（映射 8766 端口，按需传入 DeepSeek/OpenAI Key）
docker run -d --name poe2-craft-sim --restart unless-stopped \
  -p 8766:8766 \
  -e DEEPSEEK_API_KEY="你的Key(可选)" \
  poe2-craft-sim
```

验证容器是否健康：

```bash
curl http://127.0.0.1:8766/healthz
```

---

## 方案三：自己的 Linux VPS 直接用 Python + Nginx 绑域名

1. 把精简后的文件传到服务器（例如 `/opt/poe2_craft_sim`，无需传 `cache/`、`cache_cn/`、`data_tw/`）：
   - `server.py`、`index.html`、`styles.css`、`app.js`、`official_price.js`
   - `data/` 整个目录
   - `_scripts/live_currency.json`、`_scripts/live_essences.json`、`_scripts/scout_items_raw.json`
2. 启动服务（监听 `0.0.0.0:8766`，参考 `.env.example` 设置环境变量）：
   ```bash
   cd /opt/poe2_craft_sim
   export POE2_HOST=0.0.0.0
   export DEEPSEEK_API_KEY="你的Key(可选)"
   nohup python3 server.py 8766 > server.log 2>&1 &
   ```
3. 配 Nginx 反向代理并绑定域名（完整示例见 `nginx.conf.example`），注意给 `/api/official-prices` 留够 `proxy_read_timeout 180s;`（因为官方 trade2 接口限流，单次查询约 40–120 秒）。随后用 Certbot 一键申请 HTTPS 证书即可。

---

## 上线安全与注意事项

- **内部文件隔离**：`server.py` 已内置静态文件白名单，公网访客只能访问首页、`styles.css`、`app.js`、`official_price.js` 与 `data/*.json`，请求 `/server.py`、`_scripts/`、`cache/` 等均返回 `404`。
- **官方 trade2 查价限流**：整个服务端共享 10 分钟缓存（`TRADE2_TTL = 600`）和请求锁，避免多访客同时点查价触发官方 429 限流；若云服务器 IP 在海外且被官方 Cloudflare 拦截，属于官方站点策略限制，不影响其余功能。
- **AI 面板成本提醒**：如果网站面向大量陌生访客公开，建议先不配 `DEEPSEEK_API_KEY` 或在网关侧设好额度上限，防止被刷接口产生费用。
