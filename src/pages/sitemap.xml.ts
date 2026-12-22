import { detailed } from '../data/github';

export const GET = () => {
  const urls = ['/', ...detailed.map((p) => p.href)].map((path) => `  <url><loc>https://leonardseo.github.io${path}</loc></url>`);
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`, { headers: { 'Content-Type': 'application/xml' } });
};
