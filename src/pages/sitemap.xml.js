import { SITE } from '../data/site.js';

// 페이지를 추가하면 여기에도 경로를 추가하세요.
// 이전 버전 약관(/terms/2026-...)은 noindex라 넣지 않습니다.
const PAGES = ['/', '/terms', '/privacy', '/account-deletion', '/legal'];

/** @returns {Response} */
export function GET() {
  const urls = PAGES.map(
    (path) => `  <url><loc>${new URL(path, SITE.url).href}</loc></url>`,
  ).join('\n');
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
