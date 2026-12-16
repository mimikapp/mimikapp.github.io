# replcat-website

Marketing site for [Replcat](https://github.com/replcatapp/replcat-mac)—static **Astro** pages with **React** islands and **Framer Motion** for light motion.

Live: **https://replcatapp.github.io/**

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

Gallery and hero poster images load from [replcat-mac](https://github.com/replcatapp/replcat-mac) (`SCREENSHOTS_USE_PLACEHOLDERS` in `src/data/screenshots.ts`). When you add a new screenshot batch, bump `PUBLIC_SCREENSHOT_SET` in `.github/workflows/deploy.yml` and align `file` names in `screenshots.ts`.

### Hero demo video

1. Export your clip as `public/videos/replcat-demo.mp4` (H.264, reasonable width e.g. 1280px).
2. Set build env `PUBLIC_HERO_VIDEO_URL=videos/replcat-demo.mp4` (local `.env` or [deploy workflow](.github/workflows/deploy.yml)).
3. Redeploy—the hero uses the video with the dashboard PNG as `poster` until playback starts.

## Firebase Analytics (GA4)

Page views and DMG download clicks are sent with the [Firebase JS SDK](https://firebase.google.com/docs/analytics/get-started?platform=web) (`client:load` island in `BaseLayout`).

1. In [Firebase console](https://console.firebase.google.com/), create or open a project, add a **Web** app, and enable **Google Analytics**.
2. Copy the web app config into a local `.env` from [`.env.example`](.env.example).
3. For GitHub Pages builds, add the same values as repository **Secrets** (names match the `PUBLIC_FIREBASE_*` vars in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)).

Analytics is **off** during `pnpm dev` unless you set `PUBLIC_FIREBASE_ANALYTICS_IN_DEV=true`. If env vars are missing, the site builds and runs without sending events.

### Troubleshooting: no events / empty Network tab

Config is **baked into the JS bundle at `pnpm build`** (Vite `PUBLIC_*`). GitHub Pages does not inject secrets at runtime—if the last deploy built without secrets, production sends **nothing** (no errors in UI).

1. Copy [`.env.example`](.env.example) → `.env` and fill in Firebase web app config.
2. Local test: `PUBLIC_FIREBASE_ANALYTICS_IN_DEV=true pnpm dev` — open DevTools → Console for `[replcat analytics]` messages; Network filter **`collect`** or host **`google-analytics.com`** (not `firebase.googleapis.com` for every hit).
3. Production: repo **replcatapp.github.io** → Settings → Secrets and variables → Actions → add all seven `PUBLIC_FIREBASE_*` names from `.env.example`, then **re-run Deploy** on `main`.
4. Firebase / GA4 **Realtime** can lag a few minutes; DebugView needs the GA debug extension or `debug_mode` (not enabled by default here).

`pnpm build` runs `scripts/check-firebase-env.mjs` and fails fast if vars are missing. Use `pnpm run build:no-analytics-check` only for local experiments.

Tracked interactions use `data-analytics-event` on links (see `FirebaseAnalytics.tsx`) or `trackEvent` in React (screenshot tabs). Event names include:

| Event | When |
| ----- | ---- |
| `download_dmg` | DMG links (`location`: hero, header, open_replcat, cta_band) |
| `github_star` | Star CTAs |
| `github_link` | Other repo links |
| `github_releases` | Releases page from hero note |
| `github_issues` | Footer issues link |
| `nav_click` | In-page section jumps (`section`, `location`, optional `label`) |
| `x_profile` | @replcatapp / GitHub org links |
| `x_share` | Post on X intent |
| `screenshot_view` | Gallery tab change (`screenshot_id`, `title`) |

## Local dev

Uses [pnpm](https://pnpm.io) (`packageManager` is pinned in `package.json`).

```bash
corepack enable
pnpm install
pnpm dev
```

Open `http://localhost:4321`. Production env (org site):

```bash
ASTRO_SITE=https://replcatapp.github.io ASTRO_BASE=/ pnpm dev
```

## GitHub Pages

1. Push this folder (include **`pnpm-lock.yaml`**).
2. **Settings → Pages → Build and deployment → Source → GitHub Actions** (important: not “Deploy from a branch”).
3. Push to `main` or run **Deploy to GitHub Pages** under Actions.

Workflow: [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml). Troubleshooting Jekyll/YAML errors: [`.github/PAGES_SETUP.md`](.github/PAGES_SETUP.md).

Default URL: **https://replcatapp.github.io/** (org Pages repo `replcatapp.github.io`, `ASTRO_BASE=/` in the workflow).

For a **project** site instead, set `ASTRO_BASE=/<repo-name>/` in the workflow. See [`.github/PAGES_SETUP.md`](.github/PAGES_SETUP.md).

### Custom domain

1. Add `public/CNAME` with your domain.
2. Set repository **Variables** (or edit the workflow env):
   - `ASTRO_SITE=https://your.domain`
   - `ASTRO_BASE=/`
3. Configure DNS for GitHub Pages.

## Cursor: two folders in one window

From `~/work/replcat` and **replcat-website** (site) together in a multi-root workspace if you like—the same idea as `oonology.code-workspace`.