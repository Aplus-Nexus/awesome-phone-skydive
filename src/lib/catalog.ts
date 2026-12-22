import { z } from 'zod';
import manualEntries from '../../data/entries.manual.json';
import metricsFile from '../../data/entries.metrics.json';

export const groupIds = ['native_app', 'cli_stream', 'browser_relay', 'local_inference'] as const;
export type GroupId = (typeof groupIds)[number];

export const entrySchema = z.object({
  name: z.string().min(1),
  repo_url: z.string().url().nullable(),
  group: z.enum(groupIds),
  platform: z.array(z.string()).min(1),
  access_mode: z.string().min(1),
  requires_paid_chatgpt: z.enum(['true', 'false', 'partial', 'needs_verification']),
  subscription_note: z.string().min(1),
  distribution: z.string().min(1),
  license: z.string().nullable(),
  star_approx: z.number().int().nonnegative().nullable(),
  star_as_of: z.string().min(1),
  last_verified: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  known_limitations: z.string().min(1),
  evidence_url: z.string().url(),
  status: z.enum(['active', 'prototype', 'demo_only']),
});

export type Entry = z.infer<typeof entrySchema> & {
  slug: string;
  metrics: { star: number | null; pushed_at: string | null; license: string | null; latest_release: string | null; fetched_at: string | null };
};

const slugByName: Record<string, string> = {
  'fundotinc/joyride': 'joyride', 'JosssphZhou/poki': 'poki', 'JuanQuenga/skydive-ios': 'skydive-ios',
  'MiG-NJU/MiniSkydive': 'miniskydive', 'qybaihe/skyphone': 'skyphone', 'colonelpanic8/freefall': 'freefall',
  'Samraaj/Pocketdive': 'pocketdive', 'Rikinshah787/open-skydive': 'open-skydive',
  'Meta Ray-Ban Display 眼镜投屏演示（@TheCreatorAbove）': 'meta-ray-ban-display',
  'Paolo Rosson Galaxy Z Fold8 本地复刻演示': 'z-fold8-local-inference',
};

const metrics = metricsFile as { repos: Record<string, { star: number | null; pushed_at: string | null; license: string | null; latest_release: string | null; fetched_at: string | null }> };
export const entries: Entry[] = z.array(entrySchema).parse(manualEntries).map((entry) => {
  const repo = entry.repo_url?.replace('https://github.com/', '').replace(/\/$/, '') ?? '';
  const current = metrics.repos[repo];
  return { ...entry, slug: slugByName[entry.name], metrics: { star: current?.star ?? null, pushed_at: current?.pushed_at ?? null, license: current?.license ?? null, latest_release: current?.latest_release ?? null, fetched_at: current?.fetched_at ?? null } };
});

export const groups: Record<GroupId, { title: string; eyebrow: string; description: string; question: string; gate: string }> = {
  native_app: { title: '原生 App', eyebrow: '手机自己跑', description: 'App 直接安装到手机上并执行采屏与操控闭环，日常运行无需常驻电脑。推理可能走云端或 BYOK。', question: '我不想一直连着电脑，能否直接在手机上装个 App 跑起来？', gate: 'Android 辅助功能 / iOS 侧载' },
  cli_stream: { title: 'CLI / 推流桥接', eyebrow: '连接云端引擎', description: '跨平台客户端或电脑端 ADB 链路将手机画面送到云端，也可提供本地 MCP 设备工具。', question: '我有开发机或 Agent 工作流，哪条链路更合适？', gate: '常驻宿主 / ADB 权限' },
  browser_relay: { title: '浏览器中继 / 穿戴投影', eyebrow: '远程桌面', description: 'AI 与被控环境在 Mac 等桌面端运行，手机浏览器或智能眼镜作为远端显示、语音或摄像头中继。', question: '我不在电脑前，怎样远程使用桌面上的 Skydive？', gate: 'Apple Silicon Mac / 配对' },
  local_inference: { title: '本地推理', eyebrow: '不依赖云端', description: '视觉理解与动作决策完全在手机本地硬件执行，零云端推流、零账号订阅依赖。', question: '是否已有可部署的开源端侧方案？', gate: '当前为观察槽位' },
};

export const decisions = [
  { scenario: '有 Android 13+（ARM64）且已有 Skydive 资格，不想开电脑、只想快速体验原生语音操控', choice: 'fundotinc/joyride', slug: 'joyride', condition: '需合格付费账号（README 镜像写排除 EU/UK/CH 的 Pro 用户）；装 APK 并授予无障碍；10 分钟自动断连，点 Stop 后需手动关闭无障碍开关。' },
  { scenario: '是 Android 开发者 / Agent 用户，要接 Codex/Claude Code、测模拟器，或免 Root 用 Rust 客户端', choice: 'qybaihe/skyphone（宿主驱动 + 免费 MCP 工具）或 colonelpanic8/freefall（APK + Shizuku）', slug: 'skyphone', condition: 'skyphone 需常驻电脑 + ADB + 国产厂商安全点击开关，无白名单与确认弹窗（Plus 资格声明存冲突，待核实）；freefall 需配 Shizuku/local Portal 且绑 Skydive 额度。' },
  { scenario: '是 iPhone（iOS 18+/27）用户，希望不强绑 ChatGPT Pro（用 Plus 或 Claude/Gemini/DeepSeek API）', choice: 'JosssphZhou/poki', slug: 'poki', condition: '非 App Store 分发；首次需 Mac/Win 通过 USB 跑一次 Poki Setup，开开发者/自动化模式并配 10.7.0.1 回环 VPN，免费 Apple 账号每 7 天续签。' },
  { scenario: '是 iOS 开发者，想体验 Swift 原生直连 OpenAI 官方 Skydive 协议的实验客户端', choice: 'JuanQuenga/skydive-ios', slug: 'skydive-ios', condition: '需自行 Fork 并用 Xcode 27 编译侧载、开开发者模式与配对，许可证、总 star 与本地 VPN 需求待直查核实。' },
  { scenario: '人不在桌前，想用手机浏览器远程操控 Mac 上已运行的官方 Skydive', choice: 'Samraaj/Pocketdive', slug: 'pocketdive', condition: '仅限 Apple Silicon Mac（底层 Skydive 要求 macOS 26+）+ 合格订阅；浏览免构建，但语音控制必须本地构建 Mac 菜单应用。' },
  { scenario: '要求完全本地离线推理、数据零上传手机', choice: '暂无已核实开源可部署方案（可关注 Paolo Rosson 的 Galaxy Z Fold8 演示动态）', slug: 'z-fold8-local-inference', condition: '当前开源端侧方案仍属空白；若仅需在本地无 Skydive 执行点击指令，可改看 skyphone 的 7 个本地 MCP 工具（需自备推理端）。' },
];

export const faqs = [
  { question: 'OpenAI 官方 Skydive 可以在哪些设备和账号上使用？', answer: '截至 2026-12-22 可核验的信息，官方 Skydive 仅在 macOS 26+ 提供，不含 ChatGPT Plus。个人 Pro 仅在 EEA、英国与瑞士以外开放，Business Premium 全球可用。' },
  { question: 'qybaihe/skyphone 是手机 App 吗？', answer: '它是运行在 macOS 或 Windows 宿主机上的 Rust CLI / 桌面工具，通过 ADB 连接手机。仓库没有独立 Android App。本地 MCP 工具与实时 Skydive 控制有不同依赖。' },
  { question: 'skyphone 的 README 是否保证 ChatGPT Plus 可用？', answer: 'README 声称 Plus 可用，但这与 OpenAI 官方排除 Plus 的资格说明冲突。此处将冲突列为待核实，不保证 Plus 可用。' },
  { question: 'Poki 与官方 Skydive 是同一种客户端吗？', answer: '不是。Poki 是可连接多种模型或 API 的 iOS 自动化应用，需要电脑 USB 侧载和本地回环 VPN。它不是 OpenAI 官方 Skydive API 客户端。' },
  { question: 'Freefall 有几个同名仓库？', answer: '这里收录的 colonelpanic8/freefall 是提供 Android APK 与 Shizuku 支持的 Skydive 客户端。walidboulanouar/freefall 是桌面 BYOK 项目，shubs-d/Freefall 是 Windows / Linux 本地优先项目。' },
  { question: 'Pocketdive 与 open-skydive 有什么区别？', answer: 'Pocketdive 远程桥接 Mac 上已开通资格的官方 Skydive。Rikinshah787/open-skydive 使用 BYOK API 并按 API 用量计费，两者底层路线不同。open-skydive 的手机浏览器能力仍待核实。' },
  { question: '现在有手机本地离线推理的开源可部署方案吗？', answer: '截至蓝图核验日期，尚无已核实的开源可部署仓库。Galaxy Z Fold8 的相关报道属于演示线索，仓库、端侧模型与硬件门槛待核实。' },
  { question: '页面里的 star 和最后提交时间从哪里来？', answer: 'GitHub star、pushed_at、SPDX 许可证与最新 Release 来自 GitHub API 指标文件，并标出抓取时间。手工记录与自动指标分文件存储，构建合并时人工判断字段优先。' },
];

export const groupFaqs: Record<GroupId, typeof faqs> = { native_app: [faqs[2], faqs[3]], cli_stream: [faqs[1], faqs[2], faqs[4]], browser_relay: [faqs[5], faqs[0]], local_inference: [faqs[6], faqs[7]] };
export function verificationLabel(entry: Entry) {
  if (entry.status === 'demo_only') return 'DEMO ONLY';
  if (entry.requires_paid_chatgpt === 'needs_verification' || entry.access_mode === 'needs_verification') return 'NEEDS VERIFICATION';
  if (entry.requires_paid_chatgpt === 'partial' || entry.status === 'prototype' || entry.license === null || entry.repo_url === null) return 'PARTIAL';
  return 'VERIFIED';
}
export function entryPath(entry: Entry) { return '/projects/' + entry.slug + '/'; }
