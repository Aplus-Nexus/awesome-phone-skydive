# Awesome Phone Skydive 上线检查报告

核验日期：2026-12-22

## 本地构建状态

- npm run validate:data：通过，10 条种子记录、4 个固定分组均通过校验。
- npm run build：通过，Astro 静态构建生成 16 个 HTML 页面，并生成对应 Markdown 镜像、robots.txt、sitemap.xml 与 llms.txt。
- npm run test:smoke：通过，共 26 项 HTTP 检查，包括首页、4 个分组页、10 个项目页、FAQ、Markdown 镜像、robots、sitemap、llms，以及 OAI-SearchBot、PerplexityBot、Claude-SearchBot 首页访问。
- 本地预览：Astro 开发服务器可访问 `http://127.0.0.1:4321/`；首页已在 Edge 打开检查，首页、分组、条目、Markdown 与 sitemap 端点均返回 HTTP 200。
- Node.js v26.11.1、npm 11.20.0、Git 2.50.1、GitHub CLI 2.108.0、Wrangler 4.176.2 已安装。项目 taste-skill 已安装并应用视觉产物。
- Wrangler 4.176.2 已安装。Cloudflare 线上账号尚未登录。
- Git 本地仓库已初始化，主分支为 main。远程 GitHub 仓库尚未配置。

## 页面清单

- 首页 /
- 分组页 /layers/native_app/、/layers/cli_stream/、/layers/browser_relay/、/layers/local_inference/
- 10 个项目详情页
- /faq/、/sitemap.xml、/robots.txt、/llms.txt
- 首页、分组页、项目页与 FAQ 的 Markdown 镜像

## 数据与自动指标

自动 GitHub API 指标在 data/entries.metrics.json 中单独维护，不修改 data/entries.manual.json 的人工判断字段。当前 8 个 GitHub 仓库均已取得 API 指标，数据来源为未认证 GitHub API，8 条均无 API error。2 个演示观察项没有 GitHub 仓库，因此对应自动指标为空。

必填字段缺失 0 项。人工数据中 repo_url 为 null 的记录有 2 条演示观察项，license 为 null 的记录有 5 条，star_approx 为 null 的记录有 7 条。null 项按蓝图保留为待核验。

## 仍需人工复核

- JuanQuenga/skydive-ios：订阅要求、TestFlight 归属，以及人工字段中的许可证仍待核实。GitHub API 当前返回 Apache-2.0。
- JosssphZhou/poki：GitHub LICENSE 文件已核对为 GNU Affero General Public License Version 3，GitHub API 返回 AGPL-3.0；README 提及的局域网 Ollama 支持仍待核实。
- MiG-NJU/MiniSkydive：本轮 GitHub README SHA-256 已变化，需人工复核 Android 分发形态、模型后端与订阅依赖。
- qybaihe/skyphone：README 关于 Plus 的声明与 OpenAI 官方排除 Plus 的资格规则冲突，页面明确标记待核实。GitHub LICENSE 文件与 API 均确认 MIT，自动指标单独记录，不覆盖人工字段。
- Samraaj/Pocketdive：Android 浏览器兼容性与默认中继链路细节。
- Rikinshah787/open-skydive：GitHub API 返回规范仓库地址 `https://github.com/Rikinshah787/open-skydive`，并返回 Apache-2.0；根目录没有 `LICENSE` 文件。手机浏览器控制能力仍待核实。
- Meta Ray-Ban Display 演示：没有公开仓库或复现指南。
- Galaxy Z Fold8 本地推理演示：没有公开仓库、端侧模型与硬件门槛资料。

## 外部发布与部署状态

- GitHub CLI 登录尚未完成，`gh auth status` 显示未登录；公开 GitHub API 返回 `Aplus-Nexus/awesome-phone-skydive` 不存在，且本地尚无 Git remote。
- Cloudflare Wrangler 登录尚未完成。Cloudflare GitHub OAuth 页面停在 `Aplus-Nexus` 账号会话验证，Wrangler 尚未取得 authorization code。
- GitHub 仓库发布、Cloudflare Secrets 与 SITE_URL 配置、Actions 首次部署、线上 URL、线上 smoke test、AI Crawl Control 检查与 v0.1.0 tag 均待账号登录完成后执行。
- 用户在 Edge 完成 GitHub 账号验证，并完成 Cloudflare 的 GitHub OAuth 授权后即可继续。不要将 Cloudflare API token 写入仓库或聊天。
