# Deployment

`asaleh.dev` is a static Astro site hosted on Cloudflare Pages. The build writes plain HTML, CSS, XML, and assets to `dist/`; no Astro adapter or server runtime is deployed.

## Cloudflare Pages Git integration

Connect the `AbooSalh/asaleh-dev` GitHub repository to a Cloudflare Pages project with these settings:

| Setting | Value |
| :--- | :--- |
| Production branch | `main` |
| Build command | `pnpm build` |
| Build output directory | `dist` |
| Root directory | `/` (repository root) |
| Node.js version | `22.23.4` via `NODE_VERSION` (matches `.nvmrc` and `engines.node` in `package.json`) |
| pnpm version | `11.5.0` via `PNPM_VERSION` (matches `packageManager` in `package.json`) |

- Pushes to `main` trigger production deploys. Pull requests targeting `main` get Cloudflare Pages preview URLs once Git integration is enabled.
- Leave the framework preset unset or use Astro; the explicit build command and output directory above are the contract.
- Do not add an Astro adapter or change the output directory. `astro.config.mjs` keeps `output: 'static'` and `trailingSlash: 'always'`, so routes build as `dist/<route>/index.html` and canonical URLs end in `/`.
- Configure public build-time variables in the Pages project settings when their features land. The tracked keys live in `.env.example` (`PUBLIC_CAL_URL`, `PUBLIC_CONTACT_WEBHOOK_URL`, `PUBLIC_UMAMI_URL`, `PUBLIC_UMAMI_WEBSITE_ID`). Every `PUBLIC_*` value is embedded in the static HTML, so set only data meant to be public. Leave a variable unset to keep that integration disabled. Never commit a real `.env` file or private credentials.

## CI quality gates

GitHub Actions runs these workflows on the repository:

| Workflow | Job | Trigger | Blocking? | What it checks |
| :--- | :--- | :--- | :--- | :--- |
| `.github/workflows/ci-hygiene.yml` | `Hygiene & Secret Scan` | `push` to `main`, `pull_request` to `main` | Required by branch protection | Tracked `.env` guard, Gitleaks, ShellCheck, Hadolint, Compose config |
| `.github/workflows/ci-build.yml` | `Astro Build & Check` | `push` to `main`, `pull_request` to `main` | Required once added to the `main` ruleset | `pnpm install --frozen-lockfile`, `pnpm check`, `pnpm build`, `node scripts/check-internal-links.mjs` |
| `.github/workflows/ci-external-links.yml` | `External URL Check (advisory)` | Weekly schedule and `workflow_dispatch` | Advisory; not a PR check | Builds `dist/` and checks that outbound `http(s)` anchors return HTTP 2xx |

`scripts/check-internal-links.mjs` scans every built HTML file and CSS asset under `dist/`. A missing route, local asset, or stylesheet reference exits non-zero and fails `Astro Build & Check`.

`scripts/check-external-links.mjs` runs outside the pull request path, so a third-party demo or repository outage cannot block unrelated changes. Trigger it manually from the Actions tab with `workflow_dispatch` or run it locally after a build.

## Local pre-push check

Run the same commands before pushing:

```bash
pnpm install --frozen-lockfile
pnpm check
pnpm build
node scripts/check-internal-links.mjs
node scripts/check-external-links.mjs   # advisory; requires network access
```

Also run the repository hygiene script described in [AGENTS.md](../../AGENTS.md).
