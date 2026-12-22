import type { APIRoute } from 'astro';
import { entries, groupIds, groups } from '../lib/catalog';
export const GET: APIRoute = ({ site }) => {
  const origin = site?.toString().replace(/\/$/, '') ?? 'http://localhost:4321';
  const lines = [
    '# Awesome Phone Skydive',
    '',
    '> 手机接入 Skydive 的决策索引。按接入模式呈现项目、资格、分发、证据与限制。',
    '',
    '## 导航',
    '',
    '- 首页：' + origin + '/',
    '- 常见问题：' + origin + '/faq/',
    '- 站点地图：' + origin + '/sitemap.xml',
    ...groupIds.map((id) => '- ' + groups[id].title + '：' + origin + '/layers/' + id + '/'),
    '',
    '## 方法',
    '',
    '- 内容核验基线日期为 2026-12-22，页面逐条显示 last_verified。',
    '- 手工判断字段在 data/entries.manual.json，GitHub 指标在 data/entries.metrics.json。指标不覆盖手工字段。',
    '- 未确认值显示为待核验。stars、license、pushed_at 与 Release 字段来自 GitHub API，并带抓取时间。',
    '- 目录包括演示观察项。local_inference 当前为 0 个可部署开源仓库。',
    '',
    '## 条目',
    '',
    ...entries.map((entry) => '- [' + entry.name + '](' + origin + '/projects/' + entry.slug + '/) — ' + entry.subscription_note),
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
