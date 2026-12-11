# mimik-website

Marketing site for [Mimik](https://github.com/mimikapp/mimik-mac)—static **Astro** pages with **React** islands and **Framer Motion** for light motion.

## Stack

| Piece                        | Role                                                                    |
| ---------------------------- | ----------------------------------------------------------------------- |
| [Astro](https://astro.build) | Static HTML output for GitHub Pages                                     |
| `@astrojs/react`             | Interactive gallery / hero only where needed                            |
| `framer-motion`              | Tab transitions and scroll reveals (`prefers-reduced-motion` respected) |

## Screenshots & icon (no copies in this repo)

Product images are loaded from the **app repo** on GitHub (`raw.githubusercontent.com`), under:

`.github/screenshots/<set>/`

Configure the folder in `src/data/assets.ts`, or via env at build time:

- `PUBLIC_SCREENSHOT_SET` (default: `beta-2026-12`)
- `PUBLIC_APP_REPO_BRANCH` (default: `main`)

When you add a new screenshot batch in [mimik-mac](https://github.com/mimikapp/mimik-mac), bump `PUBLIC_SCREENSHOT_SET` in `.github/workflows/deploy.yml` (or change the default in `assets.ts`)—no PNGs to copy into this repo.

## Local dev

Uses [pnpm](https://pnpm.io) (`packageManager` is pinned in `package.json`).

```bash
corepack enable
pnpm install
pnpm dev
```

Open `http://localhost:4321`. For the same path prefix as production:

```bash
ASTRO_BASE=/mimik-website/ pnpm dev
```

## GitHub Pages

1. Push this folder (include **`pnpm-lock.yaml`**).
2. **Settings → Pages → Build and deployment → Source → GitHub Actions** (important: not “Deploy from a branch”).
3. Push to `main` or run **Deploy to GitHub Pages** under Actions.

Workflow: [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml). Troubleshooting Jekyll/YAML errors: [`.github/PAGES_SETUP.md`](.github/PAGES_SETUP.md).

Default URL: **https://fayaz07.github.io/mimik-website/**

If the GitHub repo name is not `mimik-website`, update `ASTRO_BASE` in the workflow to `/<your-repo-name>/`.

### Custom domain (`mimik.dev`)

1. Add `public/CNAME` with your domain.
2. Set repository **Variables** (or edit the workflow env):
   - `ASTRO_SITE=https://mimik.dev`
   - `ASTRO_BASE=/`
3. Configure DNS for GitHub Pages.

## Cursor: two folders in one window

From `~/work/mimik.code-workspace` (optional) you can open **mimik** (app) and **mimik-website** (site) together—same idea as `oonology.code-workspace`.