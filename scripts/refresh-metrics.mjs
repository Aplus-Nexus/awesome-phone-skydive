import fs from 'node:fs';
import crypto from 'node:crypto';

const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;
const headers = { 'User-Agent': 'awesome-phone-skydive-metrics', Accept: 'application/vnd.github+json' };
if (token) headers.Authorization = 'Bearer ' + token;
const manual = JSON.parse(fs.readFileSync('data/entries.manual.json', 'utf8'));
const uniqueRepos = [...new Set(manual.map((entry) => entry.repo_url).filter((url) => url?.startsWith('https://github.com/')).map((url) => url.replace('https://github.com/', '').replace(/\/$/, '')))];
const repos = {};
const hashes = {};

async function getJson(url) {
  const response = await fetch(url, { headers });
  if (!response.ok) throw new Error('HTTP ' + response.status);
  return response.json();
}

for (const name of uniqueRepos) {
  let record = { star: null, pushed_at: null, license: null, latest_release: null, fetched_at: new Date().toISOString(), error: null };
  try {
    const repo = await getJson('https://api.github.com/repos/' + name);
    record = { ...record, star: repo.stargazers_count ?? null, pushed_at: repo.pushed_at ?? null, license: repo.license?.spdx_id && repo.license.spdx_id !== 'NOASSERTION' ? repo.license.spdx_id : null };
    try { record.latest_release = (await getJson('https://api.github.com/repos/' + name + '/releases/latest')).tag_name ?? null; }
    catch (error) { if (!String(error).includes('HTTP 404')) record.error = 'release: ' + String(error); }
    const readme = await fetch('https://api.github.com/repos/' + name + '/readme', { headers: { ...headers, Accept: 'application/vnd.github.raw+json' } });
    if (readme.ok) hashes[name] = crypto.createHash('sha256').update(Buffer.from(await readme.arrayBuffer())).digest('hex');
    else hashes[name] = null;
  } catch (error) { record.error = String(error); }
  repos[name] = record;
}

const payload = { source: token ? 'github_api_authenticated' : 'github_api_unauthenticated', generated_at: new Date().toISOString(), repos };
fs.writeFileSync('data/entries.metrics.json', JSON.stringify(payload, null, 2) + '\n');
fs.writeFileSync('data/readme-hashes.json', JSON.stringify({ generated_at: payload.generated_at, repos: hashes }, null, 2) + '\n');
console.log('GitHub API mode: ' + payload.source);
for (const [name, record] of Object.entries(repos)) console.log(name + ': ' + (record.error ?? (record.star + ' stars, ' + (record.license ?? 'license unknown'))));
