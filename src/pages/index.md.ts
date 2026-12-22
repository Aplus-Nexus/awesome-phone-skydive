import type { APIRoute } from 'astro';
import { decisions, entries, groups, groupIds } from '../lib/catalog';
export const GET: APIRoute = ({ site }) => {
  const origin = site?.toString().replace(/\/$/, '') ?? 'http://localhost:4321';
  const decisionRows = decisions.map((row, index) => {
    const choice = index === 1
      ? '[qybaihe/skyphone（宿主驱动 + 免费 MCP 工具）](' + origin + '/projects/skyphone/) 或 [colonelpanic8/freefall（APK + Shizuku）](' + origin + '/projects/freefall/)'
      : '[' + row.choice + '](' + origin + '/projects/' + row.slug + '/)';
    return '| ' + row.scenario + ' | ' + choice + ' | ' + row.condition + ' |';
  });
  const lines = ['# 手机怎样接入 Skydive', '', '手机接入 Skydive 的决策索引。按接入方式比较手机端项目，先看门槛、账号资格与数据流向，再决定从哪里开始。', '', '## OpenAI 官方资格基线（核验 2026-12-22）', '', 'OpenAI 官方（截至 2026-12-22 可核验）：Skydive 仅 macOS 26+，不含 ChatGPT Plus，Pro 仅 EEA/UK/CH 外，Business Premium 全球可用。', '', '## 决策表', '', '| 你的场景 | 建议入口 | 前提与必须接受的代价 |', '| --- | --- | --- |', ...decisionRows, '', '## 四个接入层', '', ...groupIds.map((id) => '- [' + groups[id].title + '](' + origin + '/layers/' + id + '/)：' + groups[id].description + (id === 'local_inference' ? ' 当前 0 个可部署开源仓库，观察槽位。' : '')), '', '## 最近仓库活动', '', ...entries.filter((entry) => entry.metrics.pushed_at).sort((a, b) => (b.metrics.pushed_at ?? '').localeCompare(a.metrics.pushed_at ?? '')).slice(0, 4).map((entry) => '- [' + entry.name + '](' + origin + '/projects/' + entry.slug + '/) — pushed_at ' + entry.metrics.pushed_at + (entry.metrics.latest_release ? '，Release ' + entry.metrics.latest_release : '')), '', 'SkyPhone AI beta（TestFlight，iOS 27 线索）与 qybaihe/skyphone（Android CLI / 宿主端工具）不是同一项目。TestFlight 归属仍待核实。', ''];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
};
