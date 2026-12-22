import { github } from '../data/github';
import { papers } from '../data/projects';

const esc = (s: string) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

export const GET = () => {
  const items = [
    ...papers.map((p) => ({ title: `Paper: ${p.title}`, link: `https://doi.org/${p.doi}`, date: p.date, text: p.summary })),
    ...github.repos.flatMap((r) => (r.release ? [{ title: `${r.name} ${r.release.tag}`, link: r.release.url, date: r.release.date, text: r.description }] : [])),
  ].sort((a, b) => Date.parse(b.date) - Date.parse(a.date)).slice(0, 30);
  const body = items.map((i) => `<item><title>${esc(i.title)}</title><link>${esc(i.link)}</link><guid>${esc(i.link)}</guid><pubDate>${new Date(i.date).toUTCString()}</pubDate><description>${esc(i.text)}</description></item>`);
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>Leonard van Hemert</title><link>https://leonardseo.github.io/</link><description>Releases and papers by Leonard van Hemert</description><language>en</language>\n${body.join('\n')}\n</channel></rss>\n`, { headers: { 'Content-Type': 'application/xml' } });
};
