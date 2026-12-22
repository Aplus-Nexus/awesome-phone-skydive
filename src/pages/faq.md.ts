import type { APIRoute } from 'astro';
import { faqs } from '../lib/catalog';
export const GET: APIRoute = () => new Response(['# 常见问题', '', ...faqs.flatMap((faq) => ['## ' + faq.question, '', faq.answer, '']), ''].join('\n'), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
