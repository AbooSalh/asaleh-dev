# `personal-os` Public Data Sync & Metrics Hygiene

`personal-os` is the private single source of truth for identity, experience, education, skills, links, and CV outputs. Only sanitized public exports may enter `asaleh-dev`.

## Syncing `src/data/profile.json`

Run the sync script whenever `personal-os/exports/public-data.json` is updated:

```bash
# Default: reads ../personal-os/exports/public-data.json
pnpm sync:profile

# Or specify the personal-os repo root or JSON path explicitly
PERSONAL_OS_PATH=/path/to/personal-os pnpm sync:profile
node scripts/sync-from-personal-os.mjs --source /path/to/personal-os/exports/public-data.json

# Verify src/data/profile.json matches the upstream export without writing
PERSONAL_OS_PATH=/path/to/personal-os node scripts/sync-from-personal-os.mjs --check
```

What the script enforces:

- **Allowlist sanitization:** strips any unknown or disallowed PII keys (`phone`, `privateEmail`, `address`, `salary`, `fees`, `notes`, etc.) before validation.
- **Metrics separation:** omits free-form CV `highlights` arrays from `src/data/profile.json` so `src/data/metrics.json` remains the single source of truth for quantified claims and provenance (`method` + `asOf`).
- **Strict Zod validation:** validates against `src/lib/schemas/profile.ts` and rejects phone-number patterns, non-canonical emails, or the retired `abosaleh.site` domain.
- **Deterministic output:** writes deterministic 2-space JSON to `src/data/profile.json` so repeated runs produce zero diff.

Never copy `personal-os/freelance/`, `personal-os/career/`, private notes, client fees, internal hostnames, or `.env` files into this repository.

## Metrics Registry (`src/data/metrics.json`)

Every displayed engineering metric lives in `src/data/metrics.json` and is validated at build time by `src/lib/metrics.ts`:

- `kind: "benchmark"` — dated point-in-time test results (k6, Lighthouse, algorithm latency). Never triggers staleness warnings.
- `kind: "operational"` — live or snapshot operational counts (MAU, tracked users, community size, codebase inventory). `scripts/check-metrics-freshness.mjs` emits a warning when `asOf` (`YYYY-MM`) is older than **120 days**; CI runs this script as a separate post-build step (not inside `pnpm build`).

Run the freshness check manually:

```bash
pnpm check:metrics
```

When an `operational` metric goes stale, refresh the underlying snapshot in `personal-os`, re-export `public-data.json`, and update the value and `asOf` together. Never bump `asOf` without re-measuring.

## Portraits (`src/assets/images/`)

Approved public portraits are stored in `src/assets/images/`, exported as typed metadata via `src/lib/portraits.ts`, and available for rendering through `src/components/Portrait.astro` using Astro's `<Picture />` component (AVIF/WebP formats, responsive `srcset`, and explicit `width`/`height` for zero CLS):

- `src/assets/images/profile-headshot-1x1.jpg` (from `personal-os/brand/assets/profile-headshot-1x1.jpg`)
- `src/assets/images/hero-portrait-4x5.jpg` (from `personal-os/brand/assets/portfolio-hero-portrait-4x5.jpg`)

## Sanitized `public/resume.pdf` Workflow

`AGENTS.md` forbids committing personal phone numbers or private emails into `asaleh-dev`. Do **not** copy raw job-application PDFs from `personal-os/cv/output/` into `public/resume.pdf` if they contain a phone number.

Before publishing `public/resume.pdf`:

1. Build a public-safe CV variant in `personal-os/cv/` that omits your personal phone number and uses only `a.saleh.dev@gmail.com` and `https://asaleh.dev`.
2. Inspect the generated PDF text (`pdftotext` or PDF viewer) to confirm zero phone numbers or private contact details appear.
3. Copy the verified public PDF to `public/resume.pdf`.
4. Run `~/.gemini/config/skills/github-workflow-hygiene/scripts/check_hygiene.sh --dir .` before committing.
