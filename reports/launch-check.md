# Awesome Phone Skydive 上线检查报告

核验日期：2026-12-22

## 本地构建状态

- npm run validate:data：通过，10 条种子记录、4 个固定分组均通过校验。
- npm run build：通过，Astro 静态构建生成 16 个 HTML 页面，并生成对应 Markdown 镜像、robots.txt、sitemap.xml 与 llms.txt。
- npm run test:smoke：通过，共 26 项 HTTP 检查，包括首页、4 个分组页、10 个项目页、FAQ、Markdown 镜像、robots、sitemap、llms，以及 OAI-SearchBot、PerplexityBot、Claude-SearchBot 首页访问。
- Wrangler 4.176.2 已安装。Cloudflare 线上账号尚未登录。
- Git 本地仓库已初始化，主分支为 main。远程 GitHub 仓库尚未配置。

## 页面清单

- 首页 /
- 分组页 /layers/native_app/、/layers/cli_stream/、/layers/browser_relay/、/layers/local_inference/
- 10 个项目详情页
- /faq/、/sitemap.xml、/robots.txt、/llms.txt
- 首页、分组页、项目页与 FAQ 的 Markdown 镜像

## 数据与自动指标

自动 GitHub API 指标在 data/entries.metrics.json 中单独维护，不修改 data/entries.manual.json 的人工判断字段。当前 8 个 GitHub 仓库均已取得 API 指标。2 个演示观察项没有 GitHub 仓库，因此对应自动指标为空。

## 仍需人工复核

- JuanQuenga/skydive-ios：订阅要求、TestFlight 归属，以及人工字段中的许可证仍待核实。GitHub API 当前返回 Apache-2.0。
- MiG-NJU/MiniSkydive：Android 分发形态、模型后端与订阅依赖。
- qybaihe/skyphone：README 关于 Plus 的声明与 OpenAI 官方排除 Plus 的资格规则冲突，页面明确标记待核实。人工许可证字段仍为空，GitHub API 当前返回 MIT。
- Samraaj/Pocketdive：Android 浏览器兼容性与默认中继链路细节。
- Rikinshah787/open-skydive：手机浏览器控制能力仍待核实。人工许可证字段为空，GitHub API 当前返回 Apache-2.0。
- Meta Ray-Ban Display 演示：没有公开仓库或复现指南。
- Galaxy Z Fold8 本地推理演示：没有公开仓库、端侧模型与硬件门槛资料。

## 部署后待执行

- 验证实际 Cloudflare Workers URL 与站点 canonical、sitemap 一致。
- 线上执行 OAI-SearchBot、PerplexityBot、Claude-SearchBot 三个 User-Agent 的首页 200 检查。
- 核对线上 robots.txt、sitemap.xml、llms.txt 与全部项目页和 Markdown 镜像。
- 检查 Cloudflare Dashboard 的 AI Crawl Control，确认没有无差别阻断允许的搜索机器人。
- 记录 GitHub Actions 首次部署日志与最终线上 URL。
- 完成后创建 v0.1.0 tag.
