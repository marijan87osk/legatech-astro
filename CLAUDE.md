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
npm run build          # -> dist/   MUST run on Windows, see Gotchas
node tools/check.mjs   # project integrity suite; exits non-zero on failure
```

`tools/check.mjs` is the main safety net. Run it after any change to data, routes,
pages or dialog CSS. It verifies: every `src/data/*.ts` imports; every internal href
resolves to a real route; sitemap/route parity; all 41 blog articles and their 325
internal links; package, case-study and FAQ shapes; that contact details live only in
`site.ts`; that no `ZAMIJENITI` markers remain; and that dialog CSS is `[open]`-scoped
(see Decisions).

---

## Architecture

```
src/
  data/        all content as typed TS. Components read these; pages pass props.
  components/  presentational .astro, no data fetching
  layouts/     Osnova.astro (base: head, JSON-LD, consent), Clanak.astro (blog post)
  pages/       routes; blog/*.md are the 41 articles
public/        styles.css, main.js, fonts, kontakt.php, .htaccess, robots.txt, og.png
tools/         check.mjs
```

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
would flip the canonical host on 60 indexed URLs. `public/.htaccess` also 301s
`www` → non-www. **Requires non-www to be the primary domain in SiteGround**, or the
two redirects fight and loop.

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
  `Radovi` is deliberately **not** in the mobile menu.
- The header CTA is hidden only at ≤640px, where the contact dock takes over. Between
  641–900px both the CTA and the menu button show, because the dock is not visible there.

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

`Kartice.astro`, `Opseg.astro` and `usluga-stranice.ts` served the deleted
`/izrada-web-stranica-osijek/` page. Unused components are not bundled, so they cost
nothing in output and were kept as potentially reusable. Safe to delete if wanted.

---

## Existing production setup (`marijan87osk/legatech-web`)

The site currently serving `legatech.hr` has infrastructure this repo does not. Verified
against the live host, not just read from the repo.

### Contact endpoint — already live and configured

`GET https://legatech.hr/api/contact.php` returns `405` with
`{"ok":false,"message":"Dopušteno je samo slanje obrasca."}` — the running code from that
repo. It is a PHPMailer/SMTP endpoint whose secrets live in `private/legatech-contact.php`,
**outside** `public_html`, holding the SMTP password, `rate_limit_salt`, `allowed_origins`
and `recipient_email`. It enforces POST-only, an `Origin` allowlist, a JSON content type,
a size cap, a `website` honeypot and a 10-minute rate limit.

This repo's `public/kontakt.php` is a simpler PHP `mail()` script sending from
`web@legatech.hr`. **Prefer the live endpoint**: its credentials already work on the
server, which removes the need for a new mailbox and for `mail()` to be deliverable.

To switch, in `public/main.js` the form `fetch` must send **JSON, not `FormData`**
(the endpoint answers `415` otherwise), with English keys:

| form field (`Upit.astro`) | endpoint key |
|---|---|
| `ime` | `name` |
| `kontakt` | `email` |
| `tvrtka` | `company` |
| `usluga` | `service` |
| `budzet` | `budget` |
| `poruka` | `description` |
| `web` (honeypot) | `website` |

`paket` has no counterpart — fold it into `description` or `service`. The response shape
(`{ok, sent, message}`) already matches what `main.js` expects. Deploying it also requires
shipping `public/api/contact.php` and `public/api/vendor/` (Composer, PHPMailer ^6.10).

### Deployment — reusable

`.github/workflows/deploy.yml` plus `scripts/deploy-siteground.sh` build, verify, package a
release, upload over SSH, and install it server-side with a manifest, backup and automatic
rollback on a failed smoke test. The server script is build-tool agnostic — it takes an
archive and a `public_html` path — so it ports to this repo with the output directory
changed from `out/` to `dist/`. Deployment needs a GitHub `production` environment with
`SITEGROUND_SSH_*`, `SITEGROUND_KNOWN_HOSTS` and `SITEGROUND_DEPLOY_PATH`, and a
`.legatech-environment` marker next to `public_html`.

### Blog publishing — this repo drops it

The live pipeline syncs posts from WordPress (`scripts/sync-wordpress-blog.mjs`) and, with
`LEGATECH_AUTO_PUBLISH=true`, publishing a WordPress post triggers a build and deploy.

**This repo has no such pipeline.** The 41 posts are static markdown. After cutover a new
article means adding a `.md` file and rebuilding. That is a deliberate trade — simpler, but
it ends publishing from WordPress. Do not treat it as an oversight.

---

## Gotchas

- **`npm run build` must run on Windows.** `node_modules` holds win32-only rollup
  binaries (`@rollup/rollup-win32-x64-msvc`). On Linux it fails with
  `Cannot find module '@rollup/rollup-linux-x64-gnu'`.
- **Node will not strip TypeScript types under `node_modules`.** `tools/check.mjs`
  rewrites extensionless relative imports into a mirror in the OS temp dir for this
  reason — don't move that mirror inside the repo.
- **`.htaccess` does survive the build** into `dist/` (verified). If Apache config is
  changed, re-verify: without it both the 404 page and the redirects are gone.
- `@astrojs/compiler`'s `transform()` can validate `.astro` files without a full build —
  useful when rollup is unavailable.
- `public/kontakt.php` builds to the domain root and the form posts to `/kontakt.php`.
  It sends from `web@legatech.hr` to `info@legatech.hr`.

---

## Launch checklist

Done: 41 posts migrated; all 61 live URLs preserved or 301'd; canonical host corrected;
GA4 confirmed; mobile menu; accessibility pass; zero placeholder markers; build verified
(61 HTML files, no overflow, no JS errors at 1280px and 390px).

Remaining:

- [ ] **Decide the contact endpoint** (see Existing production setup). Reusing the live
      `/api/contact.php` is preferred over this repo's `public/kontakt.php`.
- [ ] **Decide the blog publishing workflow** — the current site rebuilds from WordPress
      automatically; this repo does not. See Existing production setup.
- [ ] Confirm **non-www** is the primary domain in SiteGround (see Canonical host).
- [ ] Port the deploy workflow and release to SiteGround.
- [ ] After go-live: check `/sitemap.xml`, `/robots.txt`, a 404, and the
      `/izrada-web-stranica-osijek/` redirect on the real host.
