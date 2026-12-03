# Legatech — project guide

Static marketing site for **Legatech**, a one-person web practice in Osijek, Croatia
(owner: Marijan Malčić). Astro 5, no framework components, no CSS framework.
It replaces the current site at `https://legatech.hr`, which is a **static export from
[`marijan87osk/legatech-web`](https://github.com/marijan87osk/legatech-web)** (Next.js),
deployed to SiteGround by GitHub Actions. WordPress at `staging2.legatech.hr` is only the
blog *content source* for that pipeline — it is not the live frontend. See
"Existing production setup" below before planning the cutover.

This file records decisions and constraints that are **not obvious from the code**.
Read it before changing anything visual or structural.

---

## Hard content rules

These are not stylistic preferences. Breaking them produces a site that misrepresents
a real business.

1. **Never invent testimonials, client results, statistics, prices or screenshots.**
   Every number and quote on this site came from the owner or from the live
   `legatech.hr`. If copy is needed and does not exist, ask — do not write it.
2. **All visitor-facing copy is Croatian.** Code comments are Croatian too; keep that.
3. **Reuse the owner's exact wording.** When moving content between components,
   move the text verbatim. Do not "improve", shorten or re-voice it.
4. Unresolved placeholders are marked `ZAMIJENITI` (replace) or `PROVJERITI` (verify).
   **There are currently zero of either** — keep it that way, and use these markers
   rather than inventing a value.
5. **Coral (`--flare`) is the only accent colour.** Do not introduce a second accent.

---

## Commands

```bash
npm run dev            # local dev server
npm run build          # -> dist/   locally MUST run on Windows, see Gotchas
                       # (CI builds it fine on ubuntu — npm ci installs Linux rollup)
node tools/check.mjs            # project integrity suite; exits non-zero on failure
node tools/check-seo-izracun.mjs  # SEO metadata vs production, no build needed
node tools/verify-seo.mjs         # same, against a built dist/ (run after npm run build)
```

`tools/check.mjs` is the main safety net. Run it after any change to data, routes,
pages or dialog CSS. It verifies: every `src/data/*.ts` imports; every internal href
resolves to a real route; sitemap/route parity; all 41 blog articles and their 325
internal links; package, case-study and FAQ shapes; that contact details live only in
`site.ts`; that every route and article has a `seo.ts` record with an image that
exists; that titles use only `-`; that `public/.htaccess` still carries all 13
production rules; that no `ZAMIJENITI` markers remain; and that dialog CSS is
`[open]`-scoped (see Decisions).

---

## Architecture

```
src/
  data/        all content as typed TS. Components read these; pages pass props.
  components/  presentational .astro, no data fetching
  layouts/     Osnova.astro (base: head, JSON-LD, consent), Clanak.astro (blog post)
  pages/       routes; blog/*.md are the 41 articles
public/        styles.css, main.js, fonts, .htaccess, robots.txt, og.png
  api/         contact.php (SMTP endpoint; vendor/ installed by CI, gitignored)
server/        contact/ — composer.json + contact-config.example.php
scripts/       deploy-siteground.sh, create-deploy-release.mjs
tools/         check.mjs
.github/       workflows/deploy.yml
```

- **`src/data/seo.ts` is the single source of truth for every title, description,
  social image and structured-data node.** Pages do not pass `naslov`/`opis` to
  `Osnova.astro`; the layout looks the route up by `Astro.url.pathname`. `check.mjs`
  fails if a page passes `naslov` (404 excepted) or if a route has no record.
- **`src/data/site.ts` is the single source of truth** for navigation, contact details,
  company/legal data and the GA4 id. Contact details must not be hardcoded anywhere
  else — `check.mjs` enforces this.
- **Routing**: `build.format: "directory"`, so every page is `dist/<slug>/index.html`
  served at `/<slug>/`. Case studies come from `src/pages/projekti/[slug].astro` via
  `getStaticPaths()` over `src/data/studije-slucaja.ts`.
- **Styling**: one hand-written `public/styles.css` (~64 KB). No preprocessor, no
  utility classes. BEM-ish Croatian class names (`.blok__lista`, `.meni__grupa`).
- **Scripts**: one hand-written `public/main.js` (~86 KB), plain IIFEs, no bundler.
  Includes two canvas renderers (below), the consent dialog, the blog topic filter,
  the mobile menu and the motion toggle.

### Two graphic systems — both intentional

`main.js` has two unrelated canvas renderers. Do not merge them.

- **`data-dots` (dot-matrix 3D)** — hero scenes, homepage tiles, project cards.
- **`data-plate` (line drawing with `// label` callouts)** — the `Blok` figures on
  service pages. Derived from the reference site the service pages were modelled on.

### Blog

41 posts as plain markdown in `src/pages/blog/*.md`, each with a `layout:` frontmatter
pointing at `Clanak.astro`. The index uses `import.meta.glob("./*.md", { eager: true })`.

**Deliberately not Astro Content Collections** — plain `.md` pages avoid a config layer
and a schema that would need maintaining for no gain here. Don't migrate without reason.

Frontmatter keys (all required): `layout, naslov, opis, kategorija, datum` (ISO),
`datumPrikaz` (Croatian display date), `citanje`.

---

## Decisions

Recorded with reasons so they do not get "fixed" later.

### The homepage keeps its own visual language — on purpose

The homepage uses `Usluge` (tile grid), `Radovi` (tabbed code-editor metaphor) and
`Proces` (calendar panel). The service pages use `Blok` / `Brojevi` / `Redovi` / `Paketi`.
Only `Iskustva`, `Pitanja` and `Kontakt` are shared.

This inconsistency was raised with the owner, who **explicitly chose to keep all three
homepage devices**. A `Blok`-based homepage services section was built, reviewed and
rejected. **Do not unify the homepage with the service pages.**

### Canonical host is `legatech.hr`, no `www`

`astro.config.mjs` `site` drives canonical tags, `og:url`, `og:image`, JSON-LD and
`sitemap.xml`. The live site has always canonicalised to non-www, so changing this
would flip the canonical host on 60 indexed URLs.

**Confirmed against production.** Enforcement lives in `.htaccess`, not in SiteGround's
panel, so there is no server-level redirect to fight with:

```apache
RewriteCond %{HTTPS} !=on [OR]
RewriteCond %{HTTP_HOST} !^legatech\.hr$ [NC]
RewriteRule ^ https://legatech.hr%{REQUEST_URI} [R=301,L,NE]
```

One rule covers both HTTPS and non-www in a single hop, and its destination satisfies
both conditions so it cannot loop.

### SEO metadata is copied from production, byte for byte

The old site ranks on 60 indexed URLs. Every `<title>`, meta description, `og:*`,
`twitter:*` tag and JSON-LD node was lifted from the live `legatech.hr` into
`src/data/seo.ts` and is emitted by `Osnova.astro` in production's own node order
(`[Article?] [BreadcrumbList?] [Service?] [page] [Organization] [WebSite?]`).

`tools/live-seo.json` is the snapshot of all 60 live pages taken before cutover.
Two checks compare against it and **both run in CI**:

- `tools/check-seo-izracun.mjs` evaluates the real frontmatter of `Osnova.astro`
  against every route. No build needed, so it works on Linux where rollup can't run.
- `tools/verify-seo.mjs` parses a built `dist/` and compares the actual HTML.

What changed, and why — these are the only intended differences:

- **Titles use `-` only — never `|`, never `–`/`—`.** Production uses ` - ` on all
  60 titles; the Astro site had drifted to ` | `, which would have rewritten every
  search snippet. Production *also* puts an en dash inside the four service titles
  (`Izrada web stranica – cijena od 500 €`); on the owner's instruction those are
  plain hyphens here, so the four service pages read
  `Izrada web stranica - cijena od 500 € - Legatech`. `check.mjs` fails on `|` or
  either dash in `naslov`, `naslovMeta` or `ogNaslov`, and both SEO checks normalise
  the snapshot's title fields before comparing (titles only — `og:image:alt` keeps
  production's em dash).
- **`primaryImageOfPage` is dropped** (12 pages). Production points it at
  `/assets/projects/*.webp` photos this site does not have — the graphics are drawn
  in canvas. Schema pointing at a 404 is a liability, not a gain.
- **`theme-color` stays `#0E0D0C`.** Production still carries the old purple
  `#5e2947`. This is browser chrome, not a search signal.
- **`og:site_name` is kept on all pages.** Production omits it on the three legal
  pages; that is an omission, not a signal worth reproducing.
- **One article's author is corrected.** `/blog/sto-je-keyword-difficulty/` carries
  `author.name: "blogger"` on production — a leaked WordPress account name. The
  author is Marijan Malčić.
- **`/blog/` ItemList order follows the page.** Production put the featured post
  first; that section was removed on the owner's instruction, so the list is in
  display order (`datum` desc). Same 41 articles either way.

Two formatting quirks of production are reproduced on purpose, so don't "fix" them:
`dateModified` is Zulu-with-milliseconds in the schema but `+00:00` in
`article:modified_time` (hence `izmijenjenoLd`), and
`/blog/responsive-dizajn-sto-testirati/` uses a hyphen in `<title>`/`og:title` but
an en dash in its `H1` and schema `headline` (hence `naslovMeta`).

Social images are production's own 61 cards (1200x630) from
`legatech-web`, in `public/assets/social/`, plus the 512x512 `Organization.logo`.
They carry the **old** site's visual design — regenerating them to match the new
look is a worthwhile follow-up, but the filenames must not change: already-shared
links point at them.

### `.htaccess` is inherited from production — don't thin it out

`public/.htaccess` was rebuilt from the live file. It carries things this project never
had and which would be silently lost on deploy:

- **Redirects for the WordPress-era URLs**: `/naslovna/`, `/o-meni/`,
  `/izrada-web-trgovine/`, `/izrada-web-stranica/`, `/seo-optimizacija/`, plus
  `/robots-xml-sitemap/` returning `410 Gone`. These are not in any sitemap; the only
  record of them is this file. Deleting them drops links that still point at the old site.
- `ErrorDocument` for **404 and 410**.
- Trailing-slash redirect, and a rule making an empty leftover directory return the custom
  404 instead of Apache's 403.
- Security headers: `nosniff`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`,
  HSTS for a year.

**It must live in `public/`, not the repo root.** Only `publicDir` is copied into
`dist/`, so a root-level `.htaccess` does nothing. That happened: the file rebuilt
from production was committed to the root in `4b9d63c` while `public/.htaccess` kept
the original short version, and nothing noticed — the build asserts only that
`dist/.htaccess` exists, which the short one satisfied. A deploy would have shipped
a site with no legacy redirects, no 410 and no security headers, and then failed its
own `/o-meni/` and `/robots-xml-sitemap/` smoke tests and rolled back. `check.mjs`
now fails if any of the 13 production rules is missing from `public/.htaccess`, or if
an `.htaccess` appears in the repo root. Both guards were verified by breaking them.

**One rule was deliberately changed.** Production marks `/_next/static/` immutable for a
year, which is safe because Next fingerprints those filenames. This site serves
`/styles.css` and `/main.js` **unfingerprinted**, so the same rule would pin stale CSS and
JS in browsers after every deploy. They now revalidate instead (ETags still give 304s),
and only `/fonts/` keeps the one-year immutable cache. If assets ever gain content hashes,
revisit this.

### Sitemap: articles come from markdown, not `rute.ts`

`src/pages/sitemap.xml.ts` globs `./blog/*.md` and appends each post with its real
`datum` as `lastmod`. `rute.ts` lists only non-article routes. This makes it impossible
for the article list to drift. `check.mjs` fails if an article is added to `rute.ts`.

### Mobile menu

Below 900px there was no navigation at all. The menu is a native `<dialog>` +
`showModal()` — that gives focus trapping, Escape and an inert background from the
browser instead of hand-rolled JS. Matches the existing consent dialog pattern.

- Appears at ≤900px, exactly where `.nav__links` is hidden.
- Group order is `// usluge` → `// stranica` → `// kontakt`, set by the owner.
  `Radovi` is not there either — it is no longer in `site.navigacija` at all
  (see below).
- The header CTA is hidden only at ≤640px, where the contact dock takes over. Between
  641–900px both the CTA and the menu button show, because the dock is not visible there.

### `Radovi` is out of the navigation, but the pages stay

The owner asked for `Radovi` (`/projekti/`) to come out of the header, the mobile
menu and the footer. All three read `site.navigacija`, so the entry was removed
there once rather than filtered per component.

**The pages are untouched.** `/projekti/` and the six case studies still build,
still carry their production SEO records, and still sit in `rute.ts` and the
sitemap, so nothing gets deindexed. What they lost is internal links: the only
remaining paths to `/projekti/` are the 404 page's suggestion tiles and the
"Svi projekti" link at the foot of each case study. The homepage `Radovi` section
links to the clients' own sites, not to `/projekti/`. If those pages should keep
their internal link equity, add a link from the homepage or a service page.

### Dialog CSS must be scoped to `[open]`

A `<dialog>` styled `display: block` without `[open]` renders its contents inline in the
page even when closed. This shipped once as a bug. Both dialogs now use
`.privola[open]` / `.meni[open]`, and `check.mjs` has a guard that fails the build if a
dialog class gets `display: block/flex/grid` without `[open]`.

### Accessibility

- **`--line-ui` (`#6B675E`) is for interactive borders only** — form fields, outline
  buttons, icon buttons, chips. It meets WCAG 1.4.11 (3:1) against all three surfaces.
  Decorative dividers stay on `--line`, which is deliberately below 3:1 and must not be
  used to bound a control.
- **"Smanji animacije"** (footer) can only *reduce* motion relative to the OS setting,
  never force animation back on for someone whose system asks for less. Stored in
  `localStorage` as `legatech_animacije`, applied by an inline script in `<head>` before
  first paint, and documented in the cookie policy. Toggling reloads once so the canvas
  renderers restart in static mode.
- Decorative canvases are `aria-hidden="true"`; the two meaningful ones (Drava bridge,
  Croatia map) have `role="img"` and labels.
- `aria-current="page"` is set in header, submenu and footer, indicated by underline as
  well as colour.

### Consent and analytics

GA4 (`G-956PBX0RC6`, confirmed by the owner) loads **only** after explicit acceptance.
Verified by intercepting Google's domains against the built output: 0 requests before a
choice, 1 after accepting, 0 ever after rejecting. Do not add any script that loads
before consent.

### Orphaned but kept

`Kartice.astro` and `Opseg.astro` are unused components from the earlier
`/izrada-web-stranica-osijek/` page. The current Osijek page uses `usluga-stranice.ts`
and links to the existing price guide for package comparisons.

---

## Contact form and deployment (ported from `legatech-web`)

`legatech.hr` currently runs the static export of
[`marijan87osk/legatech-web`](https://github.com/marijan87osk/legatech-web). Its contact
endpoint and deployment pipeline were ported here rather than rebuilt.

### Contact endpoint

The form posts to **`/api/contact.php`** — a PHPMailer/SMTP endpoint already live and
configured on the server. Its secrets stay in `private/legatech-contact.php` **outside**
`public_html` (SMTP password, `rate_limit_salt`, `allowed_origins`, `recipient_email`);
that file is **not** deployed and must keep existing. `public/kontakt.php`, which used PHP
`mail()`, was removed — it is in git history if ever needed.

The endpoint is strict. All of this is enforced server-side and was verified by running it
locally against the real file:

- **JSON only.** `FormData` is rejected with `415`. `main.js` sends `JSON.stringify`.
- **English keys**: `name, email, company, service, budget, description, website` (honeypot).
  `main.js` maps the Croatian field names. `paket` has no counterpart and is prepended to
  `description` as `[paket: …]`.
- **`formStartedAt`** — epoch ms of when the form appeared. Submissions faster than 1.5 s
  or older than 24 h get `400`. `main.js` captures it on init.
- **`service` and `budget` must match an enum byte-for-byte.** The budget ranges use a
  plain hyphen `-` (U+002D), **not** an en dash. An en dash in `src/data/kontakt.ts`
  silently `422`s two of the five options — this happened and was caught by testing.
  If you edit `budzeti` or `usluge`, re-check them against the arrays in `contact.php`.
- Also enforced: valid email, name 2–100, description 20–4000, `Origin` allowlist,
  5 submissions per 10 minutes per IP.

A `422` returns `errors` keyed by field; `main.js` surfaces the first one rather than a
generic failure, so "description too short" reaches the visitor.

### Deployment

`.github/workflows/deploy.yml` with `scripts/deploy-siteground.sh`:

- **Push to `main` builds and verifies only — it never deploys.** Production runs solely
  from a manual **workflow_dispatch**.
- Build job: `npm ci`, Composer installs PHPMailer into `public/api/vendor/`, `php -l`,
  `node tools/check.mjs`, `npm run build`, then asserts the export has `404.html`,
  `.htaccess`, `sitemap.xml`, `api/contact.php`, `api/vendor/autoload.php`, no `www.legatech`
  anywhere, ≥61 HTML files and exactly 41 blog directories.
- Deploy job: `production` environment, verifies artifact checksums and every SSH setting,
  uploads over verified SSH, installs server-side with a manifest and backup, then smoke-
  tests the release marker, homepage, `/api/contact.php` returning `405` JSON, `/blog/`,
  `/sitemap.xml`, a real `404`, and the Osijek page returning `200` directly. **Any failure rolls back.**

**Smoke tests run on the server, not on the runner.** SiteGround's Anti-Bot answers
GitHub runner IPs with a CAPTCHA challenge — `HTTP 202`, header `sg-captcha: challenge`,
and a redirect stub instead of content, for every URL including static files. The smoke
test therefore could not read the site, failed its first check and rolled back a
perfectly good release twice before this was diagnosed. The same requests issued *from
the server* are not challenged, so the checks go over SSH. `curl --resolve` to
`127.0.0.1` does **not** work here (returns `000`); the public URL from the server does.

Two traps when editing those checks: `curl --location` makes a redirect test report the
final `200` instead of the `301`, so redirect probes use a separate no-follow helper;
and `SSH_AUTH_SOCK` must be written to `$GITHUB_ENV`, or a later step gets
`Permission denied (publickey)` with a perfectly good key.

**`.github/workflows/test-ssh.yml` checks the connection without deploying.** Manual
`workflow_dispatch`, read-only — it never uploads and never writes on the server. It
separates the failure modes that matter: secrets missing or malformed; key unreadable
versus key fine but passphrase wrong (it reads `ssh-keygen`'s stderr for
`incorrect passphrase`, and rejects CRLF line endings); then host-key mismatch versus
auth refusal versus timeout. Reference sizes for an ed25519 key: 387 bytes / 7 lines
unencrypted, 444 / 8 encrypted. Run this before any deploy after a credential change —
it costs 20 seconds and a failed deploy costs a rollback.

Requires a GitHub `production` environment with `SITEGROUND_SSH_HOST`, `_PORT`, `_USER`,
`_PRIVATE_KEY`, `_KEY_PASSPHRASE` (if the key is encrypted), `SITEGROUND_KNOWN_HOSTS`,
`SITEGROUND_DEPLOY_PATH` (absolute, ending `/public_html`), plus repository variable
`SITEGROUND_SITE_URL=https://legatech.hr`. Server-side there must already be
`private/legatech-contact.php` and a `.legatech-environment` file containing `production`,
both next to `public_html`.

### Blog publishing

The local Legatech CMS publishes new blog posts as Markdown under `src/pages/blog/`.
Its **Objavi na legatech.hr** action commits the saved article and dispatches `deploy.yml`
with the article slug and Git blob SHA. CI verifies that exact article version before
building, then checks the new article URL after deployment.

CMS posts carry SEO and publication metadata in their frontmatter and use `Clanak.astro`.
The blog index and sitemap discover them from Markdown. All 41 migrated articles keep
their original routes and snapshot checks. Their slugs are reserved. WordPress is not
part of this workflow.

---

## Gotchas

- **`npm run build` must run on Windows.** `node_modules` holds win32-only rollup
  binaries (`@rollup/rollup-win32-x64-msvc`). On Linux it fails with
  `Cannot find module '@rollup/rollup-linux-x64-gnu'`.
- **Node will not strip TypeScript types under `node_modules`.** `tools/check.mjs`
  rewrites extensionless relative imports into a mirror in the OS temp dir for this
  reason — don't move that mirror inside the repo.
- **`.htaccess` does survive the build** into `dist/` (verified). If Apache config is
  changed, re-verify: without it the 404 page, every legacy redirect and the canonical
  host rule are all gone.
- **The deploy path must be the canonical one.** `SITEGROUND_DEPLOY_PATH` is
  `/home/customer/www/legatech.hr/public_html`. `/home/<account>` is a symlink to
  `/home/customer`, and the deploy script refuses any path containing a symlink, so the
  account-named form fails with "Cilj mora biti postojeći stvarni public_html".
- **Production `public_html` still holds WordPress leftovers** — `wp-content/`,
  `wp-includes/`, plus a stray `homepage-concept/` and `Default.html`. The deploy script
  only removes files listed in its own `.legatech-manifest`, so these survive every
  release. Harmless but worth clearing by hand at cutover.
- `@astrojs/compiler`'s `transform()` can validate `.astro` files without a full build —
  useful when rollup is unavailable.
- **The repo lives in the agent workspace; `E:\claude\legatech1` on the owner's PC is
  the Windows build copy.** Changes made in one must be mirrored to the other. The
  file bridge **injects a 5,758-byte `caBX` (C2PA provenance) chunk into every PNG**
  it carries, so images must be copied from a git checkout rather than pushed through
  it — or the chunk stripped afterwards and the checksum re-compared.
- **The contact endpoint validates far more than the form does** — see above. Test changes
  to `src/data/kontakt.ts` against `public/api/contact.php`, not just in the browser.
- `public/api/vendor/` is gitignored and installed by CI. A local build produces a `dist/`
  whose contact endpoint returns `503` until Composer has run.

---

## Launch checklist

Done: 41 posts migrated; all 61 live URLs preserved or 301'd; canonical host corrected;
GA4 confirmed; mobile menu; accessibility pass; zero placeholder markers; build verified
(61 HTML files, no overflow, no JS errors at 1280px and 390px).

Contact endpoint and deployment pipeline are ported and verified locally.

Remaining:

- [x] GitHub `production` environment created, restricted to the `main` branch, with
      variable `SITEGROUND_SITE_URL=https://legatech.hr`.
- [x] **All seven environment secrets added and verified working.** Confirmed by the
      `Test SSH connection` workflow: key opens, agent accepts it, connection succeeds,
      `public_html` is writable, `private/legatech-contact.php` present and
      `.legatech-environment` reads `production`. The first attempt failed because
      `SITEGROUND_SSH_KEY_PASSPHRASE` did not match the key; the key itself was always
      intact. The key is still an encrypted ed25519 (444 bytes, 8 lines).
- [x] **Non-www confirmed.** Enforced in `.htaccess`, not in SiteGround's panel, so there
      is nothing to conflict with.
- [x] **`private/legatech-contact.php` and `.legatech-environment` both verified present**
      next to the production `public_html`.
- [x] **Deployed to production** (run 46443960689). All smoke tests passed, no rollback.
      Verified from a browser: new `styles.css`, production titles preserved,
      `twitter:*` present, per-page social cards served, JSON-LD matching production,
      canonical non-www, 60 sitemap URLs, every page 200.
- [ ] Optional: remove `wp-content/`, `wp-includes/`, `homepage-concept/` and
      `Default.html` from `public_html` (see Gotchas), plus the leftover
      `~/legatech-deploy/incoming/*` from the failed attempts.
- [ ] Send one real enquiry through the live form and confirm the email arrives.
