import raw from './github.json';
import { fallback, more, papers, projects, type Project } from './projects';

export interface Repo {
  name: string; url: string; description: string; stars: number; forks: number;
  language: string | null; release: { tag: string; date: string; url: string } | null;
}
export const github = raw as unknown as {
  pinned: Repo[]; repos: Repo[]; repoCount: number; contributions: number; weeks: [string, number][][];
};

export interface Entry extends Project { live: Repo; href: string; external: boolean }

function entry(live: Repo): Entry {
  const known = projects.find((p) => p.repo === live.name)
    ?? { repo: live.name, title: live.name, accent: 'blue' as const, summary: live.description };
  return { ...known, live, href: known.detail ? `/projects/${known.detail.slug}/` : live.url, external: !known.detail };
}
const byName = (names: string[]) => names.flatMap((n) => github.repos.find((r) => r.name === n) ?? []);
const research = new Set(papers.map((p) => p.repo));

const chosen = [...github.pinned.filter((r) => !research.has(r.name)), ...byName(fallback)];
export const featured = chosen.filter((r, i) => chosen.findIndex((x) => x.name === r.name) === i).slice(0, 6).map(entry);
export const others = byName(more).filter((r) => !featured.some((f) => f.repo === r.name)).map(entry);
export const detailed = [...github.pinned, ...github.repos]
  .filter((r, i, all) => all.findIndex((x) => x.name === r.name) === i).map(entry).filter((e) => e.detail);
export const releases = github.repos.filter((r) => r.release)
  .sort((a, b) => b.release!.date.localeCompare(a.release!.date)).slice(0, 5);

const counts = new Map<string, number>();
for (const { language } of github.repos) if (language) counts.set(language, (counts.get(language) ?? 0) + 1);
export const languages = [...counts].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 5);
export const stars = github.repos.reduce((n, r) => n + r.stars, 0);

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
