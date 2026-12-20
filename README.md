# adelbke.github.io

Source of my personal site, **[adelbke.github.io](https://adelbke.github.io)**: CV and workbench for my research, web engineering and side projects.

Built with [Astro](https://astro.build), MDX and [Tailwind CSS](https://tailwindcss.com) v4. Deployed to GitHub Pages on every push to `master`.

## Develop

Requires Node (version in `.nvmrc`) and Yarn 4 via Corepack.

```sh
corepack enable
yarn install
yarn dev        # http://localhost:4321
yarn build      # static site in dist/
yarn preview    # serve dist/ locally
```

## Content

Pages are written in Markdown/MDX. Most edits only touch `src/content/`:

| What | Where | Notes |
| --- | --- | --- |
| Home intro | `src/content/home/intro.md` | |
| Page text (research, work, projects) | `src/content/pages/*.mdx` | Frontmatter: `title`, `eyebrow`, `toc: true` for a table of contents built from `##` headings |
| Jobs | `src/content/experience/*.md` | One file per job; body is the description |
| Degrees | `src/content/education/*.md` | Same shape as jobs |
| Projects | `src/content/projects/*.md` | `kind: platform` or `package` picks the section |
| Publications | `src/content/zenodo/data.json` | Generated, see below |

Each collection's fields are validated by the schemas in `src/content.config.ts`, so a missing or mistyped field fails the build. Timeline entries are sorted by their `year` string, newest first; `order` breaks ties.

### Refresh publications

Publications come from Zenodo, looked up by ORCID:

```sh
node src/util/load-zenodo.ts
```

This overwrites `src/content/zenodo/data.json`; commit the result. Duplicate records can be hidden with `EXCLUDED_IDS` in `src/components/PublicationList.astro`.

## Layout

- `src/layouts/MarkdownPage.astro`: template for the MDX pages (`<MarkdownPage page={page} />`), prose styles, table of contents and scroll-spy.
- `src/components/Timeline.astro`: shared list used for jobs, degrees, projects and publications.
- `src/styles/global.css`: colour tokens (light and dark) and fonts, exposed as Tailwind utilities (`text-ink`, `bg-paper`, `text-accent`, …).

## Deploy

`.github/workflows/deploy.yml` builds the site and publishes it with GitHub Pages (Settings → Pages → Source: GitHub Actions). It clones with plain `git` instead of `actions/checkout`, because this repository uses SHA-256 object IDs.
