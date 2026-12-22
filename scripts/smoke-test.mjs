const base = (process.argv[2] || process.env.SMOKE_BASE_URL || 'http://127.0.0.1:4321').replace(/\/$/, '');
const checks = [
  ['/', '手机怎样'], ['/layers/native_app/', '原生 App'], ['/layers/cli_stream/', 'CLI / 推流桥接'],
  ['/layers/browser_relay/', '浏览器中继'], ['/layers/local_inference/', '观察槽位'],
  ['/projects/joyride/', 'fundotinc/joyride'], ['/projects/poki/', 'JosssphZhou/poki'],
  ['/projects/skydive-ios/', 'JuanQuenga/skydive-ios'], ['/projects/miniskydive/', 'MiG-NJU/MiniSkydive'],
  ['/projects/skyphone/', 'ChatGPT Plus'], ['/projects/freefall/', '同名仓库消歧'],
  ['/projects/pocketdive/', 'BYOK API'], ['/projects/open-skydive/', 'Pocketdive'],
  ['/projects/meta-ray-ban-display/', 'Meta Ray-Ban Display'], ['/projects/z-fold8-local-inference/', 'Galaxy Z Fold8'],
  ['/faq/', '常见问题'], ['/index.md', '# 手机怎样接入 Skydive'], ['/layers/native_app.md', 'CROSS-LISTED'],
  ['/projects/freefall.md', '同名仓库消歧'], ['/faq.md', '常见问题'], ['/llms.txt', '# Awesome Phone Skydive'],
  ['/robots.txt', 'OAI-SearchBot'], ['/sitemap.xml', '<urlset'],
];
let failed = 0;
for (const [path, expected] of checks) {
  const response = await fetch(base + path, { headers: { 'User-Agent': 'OAI-SearchBot' } });
  const body = await response.text();
  const ok = response.status === 200 && body.includes(expected);
  console.log((ok ? 'PASS' : 'FAIL') + ' ' + response.status + ' ' + path);
  if (!ok) failed += 1;
}
for (const agent of ['OAI-SearchBot', 'PerplexityBot', 'Claude-SearchBot']) {
  const response = await fetch(base + '/', { headers: { 'User-Agent': agent } });
  const ok = response.status === 200;
  console.log((ok ? 'PASS' : 'FAIL') + ' ' + agent + ' homepage ' + response.status);
  if (!ok) failed += 1;
}
if (failed) process.exitCode = 1;
else console.log('All ' + (checks.length + 3) + ' HTTP smoke checks passed.');
