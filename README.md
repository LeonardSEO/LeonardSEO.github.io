# leonardseo.github.io

The portfolio of Leonard van Hemert, live at [leonardseo.github.io](https://leonardseo.github.io/). Built with Astro and TypeScript, without a UI framework.

## Run it

```sh
npm install
npm run dev
```

`npm run check` checks types and `npm run build` writes the site to `dist/`.

## Change it

- **Projects and papers:** `src/data/projects.ts`. A project with a `detail` entry gets its own page.
- **Featured projects:** follow the repositories pinned on the GitHub profile, except those listed as papers. `fallback` fills any empty places.
- **GitHub data:** `npm run data` refreshes `src/data/github.json` and needs a signed-in `gh` CLI.
- **Portrait:** replace the photo in `public/assets/` and run `python3 scripts/portrait.py`, which needs Pillow.

## Publishing

`.github/workflows/deploy.yml` publishes every push to `main`. Once a day it also refreshes the GitHub data first. GitHub Pages must use **GitHub Actions** as its source.

Keep the `google-site-verification` tag in `src/layouts/Base.astro`; Search Console checks it periodically.
