import type { APIRoute } from 'astro';
import { entries, groups } from '../../lib/catalog';
export function getStaticPaths() { return entries.map((entry) => ({ params: { slug: entry.slug } })); }
export const GET: APIRoute = ({ params }) => {
  const entry = entries.find((item) => item.slug === params.slug)!;
  const disambiguation = entry.slug === 'freefall' ? ['## 同名仓库消歧', '', '本条是 colonelpanic8/freefall，提供 Skydive Android APK 与 Shizuku / local Portal 路线。walidboulanouar/freefall 是桌面 BYOK 项目，不直连 Skydive。shubs-d/Freefall 是 Windows / Linux 本地优先项目。', ''] : [];
  const lines = ['# ' + entry.name, '', '**核验状态**：' + (entry.status === 'demo_only' ? 'DEMO ONLY' : entry.requires_paid_chatgpt === 'needs_verification' || entry.access_mode === 'needs_verification' ? 'NEEDS VERIFICATION' : entry.status === 'prototype' || entry.requires_paid_chatgpt === 'partial' || entry.license === null || entry.repo_url === null ? 'PARTIAL' : 'VERIFIED'), '', '**分组**：' + groups[entry.group].title, '', ...disambiguation, '**平台**：' + entry.platform.join(' · '), '', '**接入方式**：' + entry.access_mode, '', '**ChatGPT 资格**：' + entry.requires_paid_chatgpt, '', entry.subscription_note, '', '**分发方式**：' + entry.distribution, '', '**许可证**：' + (entry.license ?? entry.metrics.license ?? '待核验'), '', '**GitHub stars**：' + (entry.metrics.star ?? entry.star_approx ?? '待核验'), '', '**pushed_at**：' + (entry.metrics.pushed_at?.slice(0, 10) ?? '待核验'), '', '**最后验证**：' + entry.last_verified, '', '## 已知限制', '', entry.known_limitations, '', '## 证据', '', '[' + entry.evidence_url + '](' + entry.evidence_url + ')', entry.repo_url ? '\n[GitHub 仓库](' + entry.repo_url + ')' : '', ''];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
};
