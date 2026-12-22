import type { APIRoute } from 'astro';
import { entries, groupIds } from '../lib/catalog';
export const GET: APIRoute = ({ site }) => {
  const origin = site?.toString().replace(/\/$/, '') ?? 'http://localhost:4321';
  const urls = [
    { path: '/' },
    ...groupIds.map((id) => ({ path: '/layers/' + id + '/' })),
    ...entries.map((entry) => ({ path: '/projects/' + entry.slug + '/', lastmod: entry.last_verified })),
    { path: '/faq/' },
  ];
  const items = urls.map((item) => '  <url><loc>' + origin + item.path + '</loc>' + (item.lastmod ? '<lastmod>' + item.lastmod + '</lastmod>' : '') + '</url>').join('\n');
  return new Response('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + items + '\n</urlset>\n', { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
