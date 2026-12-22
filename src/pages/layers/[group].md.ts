import type { APIRoute } from 'astro';
import { entries, groupIds, groups, type GroupId } from '../../lib/catalog';
export function getStaticPaths() { return groupIds.map((id) => ({ params: { group: id } })); }
export const GET: APIRoute = ({ params, site }) => {
  const id = params.group as GroupId;
  const group = groups[id];
  const origin = site?.toString().replace(/\/$/, '') ?? 'http://localhost:4321';
  const rows = entries.filter((entry) => entry.group === id || (id === 'native_app' && entry.slug === 'freefall'));
  const lines = ['# ' + group.title + ' / ' + group.eyebrow, '', group.description, '', '**本组回答**：' + group.question, '', '**最高门槛**：' + group.gate, '', id === 'native_app' ? '跨组条目：colonelpanic8/freefall，在此组以 CROSS-LISTED 标记。' : '', id === 'local_inference' ? '当前 0 个可部署开源仓库，观察槽位。' : '', '', '| 项目 | 平台 | 接入方式 | ChatGPT 资格 | 分发 | 状态 |', '| --- | --- | --- | --- | --- | --- |', ...rows.map((entry) => '| [' + entry.name + '](' + origin + '/projects/' + entry.slug + '/)' + (id === 'native_app' && entry.slug === 'freefall' ? ' · CROSS-LISTED' : '') + ' | ' + entry.platform.join(', ') + ' | ' + entry.access_mode + ' | ' + entry.requires_paid_chatgpt + ' — ' + entry.subscription_note + ' | ' + entry.distribution + ' | ' + entry.status + ' |'), '', '## 证据与限制', '', ...rows.map((entry) => '### ' + entry.name + '\n\n' + entry.known_limitations + '\n\n[证据](' + entry.evidence_url + ')'), ''];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
};
