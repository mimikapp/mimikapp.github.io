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

Your repository likely uses **Git SHA-256** (`objectFormat = sha256`). Older `actions/checkout@v4` only initializes SHA-1 and fails with a 64-char ref.

This repo’s workflow uses **`actions/checkout@v6`** and `GIT_DEFAULT_HASH: sha256` on the build job. Re-run the workflow after pulling that change.

## Repo name vs `ASTRO_BASE`

If the GitHub repo is not named `mimik-website`, edit `ASTRO_BASE` in `.github/workflows/deploy.yml` to `/<repo-name>/`.

## Custom domain

Set `ASTRO_SITE` and `ASTRO_BASE=/` in the workflow (or repo variables), add `public/CNAME`, configure DNS.