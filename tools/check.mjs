import fs from "node:fs";
import path from "node:path";
import os from "node:os";

import { fileURLToPath, pathToFileURL } from "node:url";
import { citajCmsClanak, provjeriCmsClanak } from "./cms-clanci.mjs";

// Pokreće se iz korijena projekta: `node tools/check.mjs`
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
let fails = 0;
const bad = (m) => { fails++; console.log("FAIL " + m); };
const ok = (m) => console.log("  ok  " + m);

// 1. every data .ts imports cleanly
const dataDir = path.join(root, "src/data");
// Node ESM needs explicit extensions; Vite does not. Import from a rewritten mirror
// so extensionless relative imports in the real sources still load here.
const mirror = path.join(os.tmpdir(), "legatech-check-data");
fs.rmSync(mirror, { recursive: true, force: true });
fs.mkdirSync(mirror, { recursive: true });
const tsFiles = fs.readdirSync(dataDir).filter((f) => f.endsWith(".ts"));
for (const f of tsFiles) {
  const src = fs.readFileSync(path.join(dataDir, f), "utf8")
    .replace(/(from\s+")(\.\.?\/[^"]+?)(")/g, (m, a, spec, z) =>
      /\.(ts|js|json)$/.test(spec) ? m : `${a}${spec}.ts${z}`);
  fs.writeFileSync(path.join(mirror, f), src);
}
const mods = {};
for (const f of tsFiles) {
  try {
    mods[f] = await import(pathToFileURL(path.join(mirror, f)).href);
    ok(`data/${f} imports`);
  } catch (e) { bad(`data/${f}: ${e.message}`); }
}

// 2. routes that exist
const pagesDir = path.join(root, "src/pages");
const routes = new Set(["/"]);
const walkPages = (dir, prefix) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.isDirectory()) { routes.add(prefix + e.name + "/"); walkPages(path.join(dir, e.name), prefix + e.name + "/"); continue; }
    if (e.name.endsWith(".md")) { routes.add(prefix + e.name.replace(/\.md$/, "") + "/"); continue; }
    if (!e.name.endsWith(".astro")) continue;
    if (e.name === "index.astro") { routes.add(prefix); continue; }
    const m = /^\[(\w+)\]\.astro$/.exec(e.name);
    if (m) {
      const src = fs.readFileSync(path.join(dir, e.name), "utf8");
      const dm = /from "(\.\.\/)+data\/([\w-]+)"/.exec(src);
      const mod = dm && mods[dm[2] + ".ts"];
      if (mod) for (const arr of Object.values(mod)) {
        if (Array.isArray(arr)) for (const it of arr) if (it && it.slug) routes.add(prefix + it.slug + "/");
      }
      continue;
    }
    routes.add(prefix + e.name.replace(/\.astro$/, "") + "/");
  }
};
walkPages(pagesDir, "/");
console.log("routes:", [...routes].join(" "));

// 3. every internal href in data points at a real route or anchor
const hrefRe = /href:\s*"([^"]+)"/g;
for (const f of fs.readdirSync(dataDir).filter((f) => f.endsWith(".ts"))) {
  const src = fs.readFileSync(path.join(dataDir, f), "utf8");
  for (const [, h] of src.matchAll(hrefRe)) {
    if (h.startsWith("#") || h.startsWith("mailto:") || h.startsWith("tel:") || h.startsWith("http")) continue;
    const [p] = h.split("#");
    if (p === "" ) continue;
    if (!routes.has(p)) bad(`data/${f}: href "${h}" has no page`);
  }
}
ok("internal hrefs resolve");

// 3b. a dialog must only be displayed when [open], or its content sits in the page
{
  const css = fs.readFileSync(path.join(root, "public/styles.css"), "utf8");
  const dialogs = [...css.matchAll(/^\s*\.([\w-]+)(\[open\])?\s*\{([^}]*)\}/gm)]
    .filter((m) => /display:\s*(block|flex|grid)/.test(m[3]));
  const names = new Set([...css.matchAll(/<?\.(privola|meni)\b/g)].map((m) => m[1]));
  let bad_ = 0;
  for (const m of dialogs) {
    if (!names.has(m[1])) continue;
    if (!m[2]) { bad(`"." + ${JSON.stringify(m[1])} is displayed without [open]; a closed dialog would render inline`); bad_++; }
  }
  if (!bad_) ok("dialog display scoped to [open]");
}

// 3a. links inside blog markdown point at real routes
{
  const blogDir = path.join(pagesDir, "blog");
  let n = 0, checked = 0;
  for (const f of fs.readdirSync(blogDir).filter((f) => f.endsWith(".md"))) {
    const src = fs.readFileSync(path.join(blogDir, f), "utf8");
    checked++;
    const cms = citajCmsClanak(src);
    for (const [, h] of src.matchAll(/\]\((\/[^)]*)\)/g)) {
      const p = cms ? h.split(/[#?\s]/, 1)[0] : h.split("#")[0];
      n++;
      const localAsset = cms && /^\/[\w/.-]+$/.test(p) &&
        !p.split("/").some(part => part === "." || part === "..") &&
        fs.existsSync(path.join(root, "public", p.slice(1)));
      if (p && !routes.has(p) && !localAsset) bad(`blog/${f}: link "${h}" has no page`);
    }
  }
  ok(`${checked} articles, ${n} internal links resolve`);
}

const astroFiles = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
  e.isDirectory() ? astroFiles(path.join(dir, e.name)) : (e.name.endsWith(".astro") ? [path.join(dir, e.name)] : []));

// 3b. sitemap covers exactly the real routes
{
  const rute = mods["rute.ts"]?.rute;
  if (!rute) bad("rute.ts missing");
  else {
    const u = new Set(rute.map((r) => r.put));
    // Pojedini članci dolaze iz src/pages/blog/*.md preko import.meta.glob u sitemap.xml.ts.
    const clanak = (r) => /^\/blog\/[^/]+\/$/.test(r);
    const smTxt = fs.readFileSync(path.join(root, "src/pages/sitemap.xml.ts"), "utf8");
    if (!smTxt.includes('import.meta.glob') || !smTxt.includes("...clanci"))
      bad("sitemap.xml.ts no longer pulls blog posts from markdown");
    for (const r of u) if (!routes.has(r)) bad(`sitemap lists "${r}" which has no page`);
    for (const r of routes)
      if (!u.has(r) && r !== "/404/" && !clanak(r)) bad(`route "${r}" is missing from the sitemap`);
    for (const r of u) if (clanak(r)) bad(`article "${r}" should come from markdown, not rute.ts`);
    if (u.size !== rute.length) bad("sitemap has duplicate entries");
    const n = [...routes].filter(clanak).length;
    ok(`sitemap covers ${u.size} listed routes + ${n} articles from markdown`);
  }
}

// 4. astro pages: imports resolve, braces balanced, icon names exist
const icons = new Set(
  [...fs.readFileSync(path.join(root, "src/components/Ikona.astro"), "utf8").matchAll(/"([a-z-]+)":\s*\[/g)].map((m) => m[1])
);
const compDir = path.join(root, "src/components");
const comps = new Set(fs.readdirSync(compDir).map((f) => f.replace(/\.astro$/, "")));
for (const full of [...astroFiles(pagesDir), ...astroFiles(compDir)]) {
  {
    const f = path.basename(full);
    const src = fs.readFileSync(full, "utf8");
    for (const [, name, from] of src.matchAll(/import\s+(\w+)\s+from\s+"([^"]+)"/g)) {
      if (!from.endsWith(".astro")) continue;
      const base = path.basename(from, ".astro");
      if (!comps.has(base) && base !== "Osnova") bad(`${f}: imports missing component ${base}`);
      if (name !== base) bad(`${f}: import name ${name} != file ${base}`);
    }
    for (const [, from, names] of src.matchAll(/import\s+\{([^}]+)\}\s+from\s+"\.\.\/data\/([\w-]+)"/g)) {}
    for (const [, names, mod] of src.matchAll(/import\s+\{([\s\S]*?)\}\s+from\s+"(?:\.\.\/)+data\/([\w-]+)"/g)) {
      const m = mods[mod + ".ts"];
      if (!m) { bad(`${f}: data module ${mod} missing`); continue; }
      for (let n of names.split(",").map((s) => s.trim()).filter(Boolean)) {
        n = n.split(/\s+as\s+/)[0].trim();
        if (!(n in m)) bad(`${f}: ${mod} has no export "${n}"`);
      }
    }
    for (const [, icon] of src.matchAll(/naziv="([a-z-]+)"/g)) {
      if (!icons.has(icon)) bad(`${f}: unknown icon "${icon}"`);
    }
    // tag nesting on the template part, with arrows and quoted attrs neutralised
    let tpl = src.split(/^---$/m).pop()
      .replace(/=>/g, "=\u00bb")
      .replace(/>=/g, "\u00ab=")
      .replace(/'(?:[^'\\]|\\.)*'/g, "'_'")
      .replace(/"(?:[^"\\]|\\.)*"/g, '"_"');
    const stack = [];
    const void_ = new Set(["br","hr","img","input","meta","link","canvas","path","circle","rect","use","source","area","base","col","embed","track","wbr"]);
    for (const m of tpl.matchAll(/<(\/?)([a-zA-Z][\w-]*)((?:[^<>]|\n)*?)(\/?)>/g)) {
      const [, slash, tag, attrs, selfclose] = m;
      if (void_.has(tag) || selfclose) continue;
      if (slash) {
        const top = stack.pop();
        if (top !== tag) bad(`${f}: </${tag}> closes <${top}>`);
      } else stack.push(tag);
    }
    if (stack.length) bad(`${f}: unclosed ${stack.join(",")}`);
  }
}
ok("astro imports / icons / nesting");

// 5. no hard-coded contacts outside site.ts
for (const full of [...astroFiles(pagesDir), ...astroFiles(compDir),
                    ...fs.readdirSync(dataDir).filter((f) => f.endsWith(".ts")).map((f) => path.join(dataDir, f))]) {
  if (["site.ts", "pravno.ts"].includes(path.basename(full))) continue;
  const src = fs.readFileSync(full, "utf8");
  if (/099\s?735|info@legatech|385997357090|385997357070/.test(src)) bad(`${path.basename(full)}: hard-coded contact detail`);
}
ok("contacts only in site.ts");

// 6. packages: every package has the fields Paketi.astro reads
for (const [name, key] of [["usluga-cijena.ts","paketi"],["usluga-seo.ts","paketiSeo"],["usluga-trgovina.ts","paketiShop"],["usluga-odrzavanje.ts","paketiCare"]]) {
  const list = mods[name]?.[key];
  if (!Array.isArray(list)) { bad(`${name}: ${key} not an array`); continue; }
  list.forEach((p, i) => {
    for (const k of ["ime","cijena","tablicaOpseg","opis","zaKoga","meta","opseg"])
      if (p[k] === undefined) bad(`${name} ${key}[${i}] missing ${k}`);
    if (!Array.isArray(p.meta) || p.meta.some((m) => !m.k || !m.v)) bad(`${name} ${key}[${i}] bad meta`);
    if (!Array.isArray(p.opseg) || !p.opseg.length) bad(`${name} ${key}[${i}] bad opseg`);
  });
  ok(`${name}: ${list.length} packages well formed`);
}

// 7. studije + matrica shapes
for (const [name, key] of [["usluga-cijena.ts","studije"],["usluga-seo.ts","studijeSeo"],["usluga-trgovina.ts","studijeShop"],["usluga-odrzavanje.ts","studijeOdrzavanje"]]) {
  const list = mods[name]?.[key] || [];
  list.forEach((s, i) => {
    for (const k of ["scena","oznaka","klijent","problem","rjesenje","ishod","ishodOpis"])
      if (!s[k]) bad(`${name} ${key}[${i}] missing ${k}`);
  });
}
const scenes = new Set(["rumalu","ducija","barisic","balaz","krie","stranice","shop","prijenos","izlog","seo","odrzavanje","wordmark"]);
for (const [name, key] of [["usluga-cijena.ts","studije"],["usluga-seo.ts","studijeSeo"],["usluga-trgovina.ts","studijeShop"],["usluga-odrzavanje.ts","studijeOdrzavanje"]]) {
  for (const s of mods[name]?.[key] || []) if (!scenes.has(s.scena)) bad(`${name} ${key}: unknown scena "${s.scena}"`);
}
ok("case studies well formed, scenes known");

for (const [name, sk, rk] of [["usluga-trgovina.ts","putStupci","put"],["usluga-odrzavanje.ts","rizikStupci","rizici"]]) {
  const st = mods[name][sk], rows = mods[name][rk];
  rows.forEach((r, i) => {
    if (!r.ime) bad(`${name} ${rk}[${i}] missing ime`);
    if (r.vrijednosti.length !== st.length) bad(`${name} ${rk}[${i}] has ${r.vrijednosti.length} values, ${st.length} columns`);
  });
  ok(`${name}: ${rk} ${rows.length} rows x ${st.length} cols`);
}

// 8. cjenik comparison tables are rectangular
for (const o of mods["cjenik.ts"].odjeljci) {
  o.kriteriji.forEach((k, i) => {
    if (k.v.length !== o.paketi.length) bad(`cjenik ${o.id} kriterij[${i}] "${k.ime}": ${k.v.length} values vs ${o.paketi.length} packages`);
  });
  if (!o.opcije?.length) bad(`cjenik ${o.id}: no opcije`);
  ok(`cjenik ${o.id}: ${o.kriteriji.length} criteria x ${o.paketi.length} packages, ${o.opcije.length} option groups`);
}

// 9. FAQ shape
for (const [name, key] of [["usluga-cijena.ts","pitanjaCijena"],["usluga-seo.ts","pitanjaSeo"],["usluga-trgovina.ts","pitanjaShop"],["usluga-odrzavanje.ts","pitanjaCare"],["pitanja.ts","pitanja"]]) {
  const list = mods[name][key];
  list.forEach((q, i) => { if (!q.pitanje || !q.odgovor) bad(`${name} ${key}[${i}] incomplete`); });
  ok(`${name}: ${list.length} FAQs`);
}

// 9b. Postojeći SEO zapisi i metapodaci novih CMS članaka
{
  const seoMod = mods["seo.ts"];
  const zapisi = seoMod.seo;
  const clanci = seoMod.seoClanci;
  const socialDir = path.join(root, "public/assets/social");
  const imamo = fs.existsSync(socialDir) ? new Set(fs.readdirSync(socialDir)) : new Set();

  for (const r of mods["rute.ts"].rute) {
    if (!zapisi[r.put]) bad(`seo.ts: nema zapisa za rutu ${r.put}`);
  }
  const blogDir = path.join(pagesDir, "blog");
  const slugovi = fs.readdirSync(blogDir).filter((f) => f.endsWith(".md")).map((f) => f.replace(/\.md$/, ""));
  const ids = new Set();
  for (const sl of Object.keys(clanci)) {
    if (!slugovi.includes(sl)) bad(`blog: nedostaje postojeći članak ${sl}`);
  }
  for (const sl of slugovi) {
    const cms = citajCmsClanak(fs.readFileSync(path.join(blogDir, sl + ".md"), "utf8"));
    if (Object.hasOwn(clanci, sl)) {
      if (cms) bad(`blog/${sl}: CMS ne može preuzeti postojeći članak`);
      continue;
    }
    if (!cms) {
      bad(`seo.ts: nema zapisa za članak ${sl}`);
      continue;
    }
    for (const poruka of provjeriCmsClanak(cms, path.join(root, "public"))) bad(`blog/${sl}: ${poruka}`);
    if (ids.has(cms.cmsId)) bad(`blog/${sl}: ponovljeni CMS ID`);
    ids.add(cms.cmsId);
  }

  // Društvene slike moraju postojati; shema koja pokazuje na 404 je šteta.
  for (const [k, z] of [...Object.entries(zapisi), ...Object.entries(clanci)]) {
    if (!z.slika) { bad(`seo.ts ${k}: nema slike`); continue; }
    if (!imamo.has(z.slika)) bad(`seo.ts ${k}: nema public/assets/social/${z.slika}`);
    if (!z.slikaOpis) bad(`seo.ts ${k}: nema slikaOpis`);
  }
  if (!fs.existsSync(path.join(root, "public/assets/legatech-brand/legatech-icon.png")))
    bad("nema public/assets/legatech-brand/legatech-icon.png (Organization.logo u shemi)");

  // U naslovima ide samo crtica "-": nikad okomita crta "|" ni povlaka "–"/"—".
  // Odluka vlasnika; produkcija na stranicama usluga ima povlaku. Vidi CLAUDE.md.
  const naslovKljucevi = ["naslov", "naslovMeta", "ogNaslov"];
  for (const [k, z] of [...Object.entries(zapisi), ...Object.entries(clanci)]) {
    for (const nk of naslovKljucevi) {
      const v = z[nk];
      if (typeof v !== "string") continue;
      if (v.includes("|")) bad(`seo.ts ${k}: ${nk} koristi "|", dopuštena je samo crtica "-"`);
      if (/[\u2013\u2014]/.test(v)) bad(`seo.ts ${k}: ${nk} koristi povlaku, dopuštena je samo crtica "-"`);
    }
  }

  // Stranice ne smiju same postavljati naslov — jedino mjesto istine je seo.ts.
  for (const full of astroFiles(pagesDir)) {
    const src = fs.readFileSync(full, "utf8");
    const rel = path.relative(root, full).replace(/\\/g, "/");
    if (rel === "src/pages/404.astro") continue;
    if (/<Osnova[^>]*\bnaslov=/.test(src)) bad(`${rel}: predaje naslov sloju Osnova; naslov pripada seo.ts`);
  }
  ok(`seo.ts: ${Object.keys(zapisi).length} ruta + ${Object.keys(clanci).length} članaka, sve slike na mjestu`);
}

// 9c. .htaccess mora stajati u public/, jer samo publicDir dolazi u dist/.
// Prava datoteka je jednom bila commitana u korijen, gdje ne radi ništa, dok je
// public/ zadržao staru kraću verziju. Deploy bi pao na smoke testovima.
{
  const pub = path.join(root, "public/.htaccess");
  if (!fs.existsSync(pub)) bad("nema public/.htaccess — bez njega nestaju preusmjeravanja, 410 i zaštitne glave");
  else {
    const src = fs.readFileSync(pub, "utf8");
    const nuzno = [
      ["ErrorDocument 404", "404 stranica"],
      ["ErrorDocument 410", "410 Gone"],
      ["naslovna", "preusmjeravanje /naslovna/"],
      ["o-meni", "preusmjeravanje /o-meni/"],
      ["izrada-web-trgovine", "preusmjeravanje /izrada-web-trgovine/"],
      ["seo-optimizacija/", "preusmjeravanje /seo-optimizacija/"],
      ["robots-xml-sitemap", "410 za /robots-xml-sitemap/"],
      ["Strict-Transport-Security", "HSTS"],
      ["X-Content-Type-Options", "nosniff"],
      ["X-Frame-Options", "X-Frame-Options"],
      ["Referrer-Policy", "Referrer-Policy"],
      ["Permissions-Policy", "Permissions-Policy"],
      ["!^legatech\\.hr$", "kanonsko ime domaćina u jednom skoku"],
    ];
    for (const [igla, ime] of nuzno)
      if (!src.includes(igla)) bad(`public/.htaccess: nema ${ime} (${igla})`);
    ok(`public/.htaccess: svih ${nuzno.length} pravila s produkcije na mjestu`);
  }
  if (fs.existsSync(path.join(root, ".htaccess")))
    bad(".htaccess u korijenu projekta ne dolazi u dist/ — pripada u public/");
}

// Kontaktni obrasci moraju slati na isti PHP endpoint.
for (const full of [...astroFiles(pagesDir), ...astroFiles(compDir)]) {
  const src = fs.readFileSync(full, "utf8");
  for (const [form] of src.matchAll(/<form\b[^>]*\bdata-form\b[^>]*>/g)) {
    if (!form.includes('action="/api/contact.php"'))
      bad(path.basename(full) + ": obrazac mora slati na /api/contact.php");
  }
}

// 10. ZAMIJENITI audit
for (const full of [...astroFiles(pagesDir), ...astroFiles(compDir),
                    ...fs.readdirSync(dataDir).filter((f) => f.endsWith(".ts")).map((f) => path.join(dataDir, f))]) {
  if (fs.readFileSync(full, "utf8").includes("ZAMIJENITI")) console.log("  !!  placeholder in " + path.basename(full));
}

console.log(fails ? `\n${fails} FAILURES` : "\nALL CHECKS PASSED");
process.exit(fails ? 1 : 0);
