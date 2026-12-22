# Awesome Phone Skydive

手机接入 Skydive 的决策索引。按原生 App、CLI / 推流桥接、浏览器中继和本地推理观察项，比较入口、订阅资格、分发与使用限制。

## OpenAI 官方资格基线（核验 2026-12-22）

OpenAI 官方（截至 2026-12-22 可核验）：Skydive 仅 macOS 26+，不含 ChatGPT Plus，Pro 仅 EEA / UK / CH 外，Business Premium 全球可用。

## 接入路线

- 原生 App：手机自己跑 — `/layers/native_app/`
- CLI / 推流桥接 — `/layers/cli_stream/`
- 浏览器中继 / 穿戴投影 — `/layers/browser_relay/`
- 本地推理：当前 0 个可部署开源仓库，观察槽位 — `/layers/local_inference/`

当前保留 10 条记录。colonelpanic8/freefall 主归属 cli_stream，在 native_app 以跨组条目标注。

## 数据口径

data/entries.manual.json 保存分组、资格说明、已知限制与证据等人工判断字段。data/entries.metrics.json 保存从 GitHub API 取得的 stars、pushed_at、SPDX license 与 latest release。构建时两者分开读取，自动指标不会覆盖 manual 字段。未知值保持 null 或 needs_verification，页面显示“待核验”。

指标刷新可能受 GitHub API 未认证额度限制。每次刷新会保存数据来源、抓取时间和各仓库错误。qybaihe/skyphone README 的 Plus 资格声明与官方排除 Plus 的规则冲突，页面保持待核实提示。

## 开发

    npm ci
    npm run validate:data
    npm run dev
    npm run build
    npm run preview

## 部署

Workers Static Assets 直接托管 Astro dist/。GitHub Actions 使用 CLOUDFLARE_API_TOKEN 和 CLOUDFLARE_ACCOUNT_ID 部署。

## 贡献

先开 Issue 描述可核验证据及字段，再提 PR 更新 entries.manual.json 或修正站点。许可证、资格、分发和限制请附一手来源。不要把未核实的推断写成事实。自动指标变更不替代人工复核。
