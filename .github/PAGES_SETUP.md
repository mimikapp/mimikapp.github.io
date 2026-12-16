# GitHub Pages setup (Astro + pnpm)

## Correct Pages source

**Settings → Pages → Build and deployment → Source** must be:

**GitHub Actions**

Do **not** use *Deploy from a branch* with `/ (root)` or `/docs`. That runs **Jekyll** on the repository and fails on `.astro` files with errors like:

```text
Invalid YAML front matter in .../SiteHeader.astro
mapping values are not allowed in this context
```

The Faraday / `faraday-retry` line is Jekyll noise, not an Astro bug.

## Deploy flow

1. Push to `main` (include `pnpm-lock.yaml`).
2. Run workflow **Deploy to GitHub Pages** (`.github/workflows/deploy.yml`).
3. Build job: `pnpm install --frozen-lockfile` → `pnpm build` → upload `dist/`.
4. Deploy job: publishes that artifact (static HTML only).

## After changing Settings

Re-run the workflow from the **Actions** tab → **Deploy to GitHub Pages** → **Run workflow**.

## Checkout: `couldn't find remote ref` + 64-character hash

Some hosts use **Git SHA-256** (`objectFormat = sha256`). Use **`actions/checkout@v6`** (already in this workflow). If checkout still fails, uncomment `GIT_DEFAULT_HASH: sha256` in `.github/workflows/deploy.yml`.

## Org site vs project site

| Pages URL | Repo name | `ASTRO_BASE` |
|-----------|-----------|--------------|
| `https://replcatapp.github.io/` | `replcatapp.github.io` | `/` |
| `https://replcatapp.github.io/my-site/` | any other name | `/my-site/` |

Wrong `ASTRO_BASE` breaks `/_astro/` asset URLs (page loads without JS/CSS).

## Custom domain

Set `ASTRO_SITE` and `ASTRO_BASE=/` in the workflow (or repo variables), add `public/CNAME`, configure DNS.