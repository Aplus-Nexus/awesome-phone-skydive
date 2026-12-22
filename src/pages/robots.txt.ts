import type { APIRoute } from 'astro';
export const GET: APIRoute = ({ site }) => {
  const origin = site?.toString().replace(/\/$/, '') ?? 'http://localhost:4321';
  return new Response([
    'User-agent: ClaudeBot', 'Disallow: /', '',
    'User-agent: GPTBot', 'Disallow: /', '',
    'User-agent: Google-Extended', 'Disallow: /', '',
    'User-agent: OAI-SearchBot', 'Allow: /', '',
    'User-agent: PerplexityBot', 'Allow: /', '',
    'User-agent: Googlebot', 'Allow: /', '',
    'User-agent: Claude-SearchBot', 'Allow: /', '',
    'User-agent: *', 'Allow: /', '',
    'Sitemap: ' + origin + '/sitemap.xml', '',
  ].join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
