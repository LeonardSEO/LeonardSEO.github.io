// Writes src/data/github.json from public GitHub data. Needs an authenticated gh CLI.
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';

const login = 'LeonardSEO';
const query = `query($login: String!) {
  user(login: $login) {
    pinnedItems(first: 6, types: REPOSITORY) { nodes { ... on Repository { ...repo } } }
    contributionsCollection { contributionCalendar { totalContributions weeks { contributionDays { date contributionCount } } } }
    repositories(first: 100, ownerAffiliations: OWNER, privacy: PUBLIC, isFork: false, orderBy: { field: STARGAZERS, direction: DESC }) {
      totalCount nodes { ...repo }
    }
  }
}
fragment repo on Repository {
  name url description stargazerCount forkCount primaryLanguage { name }
  latestRelease { tagName publishedAt url }
}`;

function request(attempt = 1) {
  try {
    const out = execFileSync('gh', ['api', 'graphql', '-f', `query=${query}`, '-F', `login=${login}`], { encoding: 'utf8' });
    const { data, errors } = JSON.parse(out);
    if (errors?.length || !data?.user) throw new Error(JSON.stringify(errors));
    return data.user;
  } catch (error) {
    if (attempt === 3) throw error;
    Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, attempt * 2000);
    return request(attempt + 1);
  }
}

const user = request();
const repo = (r) => ({
  name: r.name, url: r.url, description: r.description ?? '', stars: r.stargazerCount, forks: r.forkCount,
  language: r.primaryLanguage?.name ?? null,
  release: r.latestRelease ? { tag: r.latestRelease.tagName, date: r.latestRelease.publishedAt, url: r.latestRelease.url } : null,
});
const calendar = user.contributionsCollection.contributionCalendar;
const data = {
  pinned: user.pinnedItems.nodes.filter(Boolean).map(repo),
  repoCount: user.repositories.totalCount,
  repos: user.repositories.nodes.map(repo),
  contributions: calendar.totalContributions,
  weeks: calendar.weeks.map((w) => w.contributionDays.map((d) => [d.date, d.contributionCount])),
};
if (!data.pinned.length || !data.repos.length || !data.weeks.length) throw new Error('GitHub returned incomplete data.');
writeFileSync(new URL('../src/data/github.json', import.meta.url), `${JSON.stringify(data, null, 1)}\n`);
console.log(`Saved ${data.repos.length} repositories and ${data.contributions} contributions.`);
