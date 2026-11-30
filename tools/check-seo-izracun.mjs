// Provjera izračuna u Osnova.astro bez punog builda (rollup je win32-only, vidi CLAUDE.md).
// Uzima pravi frontmatter iz Osnova.astro, obavija ga u funkciju i pušta kroz sve rute,
// pa rezultat usporedi sa snimkom produkcije u tools/live-seo.json.
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { fileURLToPath, pathToFileURL } from "node:url";
import { citajCmsClanak, istiClanci } from "./cms-clanci.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const live = JSON.parse(fs.readFileSync(path.join(root, "tools/live-seo.json"), "utf8"));

// 1. zrcalo za src/data (Node traži nastavke, Vite ne)
const mirror = path.join(os.tmpdir(), "legatech-seo-harness");
fs.rmSync(mirror, { recursive: true, force: true });
fs.mkdirSync(mirror, { recursive: true });
const dataDir = path.join(root, "src/data");
for (const f of fs.readdirSync(dataDir).filter((f) => f.endsWith(".ts"))) {
  fs.writeFileSync(path.join(mirror, f), fs.readFileSync(path.join(dataDir, f), "utf8")
    .replace(/(from\s+")(\.\.?\/[^"]+?)(")/g, (m, a, s, z) => /\.(ts|js|json)$/.test(s) ? m : `${a}${s}.ts${z}`));
}

// 2. frontmatter iz Osnova.astro -> funkcija
const astro = fs.readFileSync(path.join(root, "src/layouts/Osnova.astro"), "utf8");
// Granica frontmattera je redak koji je točno "---" (komentari unutra mogu sadržavati ---).
const fmMatch = astro.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
const fm = fmMatch?.[1];
if (!fm) { console.error("Osnova.astro: nema frontmattera"); process.exit(1); }
const tijelo = fm
  .split("\n")
  .filter((l) => !/^\s*import\s/.test(l))
  .join("\n");
const modul = `
import { site } from ${JSON.stringify(pathToFileURL(path.join(mirror, "site.ts")).href)};
import { seo, seoClanci } from ${JSON.stringify(pathToFileURL(path.join(mirror, "seo.ts")).href)};
export function izracun(Astro: any) {
${tijelo}
  return { naslov, opis, ogNaslov, ogOpis, kanonski, slika, slikaOpis, graf, robots: zapis?.robots, clanak };
}
`;
const mp = path.join(mirror, "osnova-harness.ts");
fs.writeFileSync(mp, modul);
const { izracun } = await import(pathToFileURL(mp).href);

// 3. popis članaka u redoslijedu prikaza (kao blog/index.astro)
const blogDir = path.join(root, "src/pages/blog");
const clanci = fs.readdirSync(blogDir).filter((f) => f.endsWith(".md")).map((f) => {
  const src = fs.readFileSync(path.join(blogDir, f), "utf8");
  const cms = citajCmsClanak(src);
  if (cms) return { ...cms, slug: f.replace(/\.md$/, "") };
  const g = (k) => (src.match(new RegExp(`^${k}:\\s*"?([^"\\n]+)"?`, "m")) || [])[1];
  return { slug: f.replace(/\.md$/, ""), naslov: g("naslov"), opis: g("opis"), datum: g("datum"), kategorija: g("kategorija") };
}).sort((a, b) => (a.datum < b.datum ? 1 : -1));
const popis = clanci.map((c) => `/blog/${c.slug}/`);

// Popis studija slučaja za ItemList na /projekti/ (kao projekti/index.astro).
const { studije } = await import(pathToFileURL(path.join(mirror, "studije-slucaja.ts")).href);
const popisProjekti = studije.map((s) => `/projekti/${s.slug}/`);

// Namjerno drukčije od produkcije: jedan članak na produkciji ima autora
// "blogger" (WordPress korisničko ime), što je greška. Autor je Marijan Malčić.
const AUTOR_ISPRAVLJEN = new Set(["/blog/sto-je-keyword-difficulty/"]);

// Naslovi: produkcija na stranicama usluga ima povlaku "–", ovdje je crtica "-"
// (odluka vlasnika). Normalizira se samo u naslovnim poljima, ne u opisima slika.
const NASLOVNA_POLJA = ["title", "og:title", "twitter:title"];
const crtica = (v) => (typeof v === "string" ? v.replace(/[\u2013\u2014]/g, "-") : v);

let greske = 0;
const greska = (u, m) => { greske++; console.log(`FAIL ${u}\n     ${m}`); };

// 4. koji meta tagovi se uopće ispisuju u template dijelu
const template = astro.slice(fmMatch[0].length);
const emitirani = new Set([...template.matchAll(/<meta\s+(?:name|property)="([^"]+)"/g)].map((m) => m[1]));
for (const k of ["description", "robots", "og:type", "og:locale", "og:site_name", "og:title", "og:description",
                 "og:url", "og:image", "og:image:secure_url", "og:image:type", "og:image:width", "og:image:height",
                 "og:image:alt", "article:published_time", "article:modified_time", "twitter:card", "twitter:title",
                 "twitter:description", "twitter:image", "twitter:image:alt"])
  if (!emitirani.has(k)) greska("(template)", `Osnova.astro ne ispisuje <meta ${k}>`);

// 5. svaka ruta
const SITE = "https://legatech.hr";
for (const [u, L] of Object.entries(live)) {
  const jeClanak = u.startsWith("/blog/") && u !== "/blog/";
  const slug = u.replace(/^\/blog\/|\/$/g, "");
  const c = jeClanak ? clanci.find((x) => x.slug === slug) : undefined;
  if (jeClanak && !c) { greska(u, "nema .md datoteke"); continue; }
  const Astro = {
    site: new URL(SITE),
    url: new URL(u, SITE),
    props: {
      clanak: c,
      popis: u === "/blog/" ? popis : u === "/projekti/" ? popisProjekti : undefined,
    },
  };
  let r;
  try { r = izracun(Astro); } catch (e) { greska(u, `izračun pukao: ${e.message}`); continue; }

  const Ltitle = crtica(L.title);
  if (r.naslov !== Ltitle) greska(u, `naslov\n       produkcija: ${Ltitle}\n       nova:       ${r.naslov}`);
  const m = { ...L.meta };
  for (const k of NASLOVNA_POLJA) if (k !== "title" && m[k] !== undefined) m[k] = crtica(m[k]);
  const par = [["opis", r.opis, m.description], ["og:title", r.ogNaslov, m["og:title"]],
    ["og:description", r.ogOpis, m["og:description"]], ["og:image", r.slika, m["og:image"]],
    ["og:image:alt", r.slikaOpis, m["og:image:alt"]], ["robots", r.robots, m.robots]];
  for (const [k, a, b] of par)
    if ((a ?? undefined) !== (b ?? undefined)) greska(u, `${k}\n       produkcija: ${b}\n       nova:       ${a}`);
  if (r.kanonski !== SITE + u) greska(u, `canonical: ${r.kanonski}`);

  // shema po čvoru
  const IZUZ = new Set(["primaryImageOfPage"]);
  if (AUTOR_ISPRAVLJEN.has(u)) {
    const a = L.ld.find((n) => n["@type"] === "Article");
    if (a) a.author = { ...a.author, name: "Marijan Malčić" };
  }
  const ocisti = (v) => Array.isArray(v) ? v.map(ocisti)
    : (v && typeof v === "object"
        ? Object.fromEntries(Object.keys(v).sort().filter((k) => !IZUZ.has(k)).map((k) => [k, ocisti(v[k])]))
        : v);
  const kl = (n) => `${n["@type"]}|${n["@id"] ?? ""}`;
  const lm = new Map(L.ld.map((n) => [kl(n), ocisti(n.name ? { ...n, name: crtica(n.name) } : n)]));
  const nm = new Map(r.graf.map((n) => [kl(n), ocisti(n)]));
  for (const k of new Set([...lm.keys(), ...nm.keys()])) {
    const a = lm.get(k), b = nm.get(k);
    if (!a) { greska(u, `shema: čvor kojeg produkcija nema: ${k}`); continue; }
    if (!b) { greska(u, `shema: nedostaje čvor ${k}`); continue; }
    if (u === "/blog/") {
      if (!istiClanci(a, b, clanci.filter(c => c.cmsId).map(c => SITE + "/blog/" + c.slug + "/")))
        greska(u, "ItemList mora sadržavati postojeće i nove CMS članke");
      const bez = (x) => JSON.stringify({ ...x, mainEntity: x.mainEntity ? { ...x.mainEntity, itemListElement: 0 } : undefined });
      if (bez(a) !== bez(b)) greska(u, `shema ${k} se razlikuje`);
      continue;
    }
    if (JSON.stringify(a) !== JSON.stringify(b))
      greska(u, `shema ${k}\n       produkcija: ${JSON.stringify(a)}\n       nova:       ${JSON.stringify(b)}`);
  }
}
console.log(`\n${Object.keys(live).length} adresa provjereno kroz pravi frontmatter Osnova.astro`);
console.log("  namjerna razlika: povlaka \"–\" u naslovima usluga zamijenjena crticom \"-\"");
console.log("  namjerna razlika: autor \"blogger\" na /blog/sto-je-keyword-difficulty/ ispravljen u Marijan Malčić");
console.log("  namjerna razlika: primaryImageOfPage izostavljen (nema tih slika na ovoj stranici)");
console.log("  namjerna razlika: redoslijed ItemLista na /blog/ (istaknuti članak je uklonjen)");
console.log(greske ? `\n${greske} RAZLIKA` : "\nIZRAČUN JEDNAK PRODUKCIJI");
process.exit(greske ? 1 : 0);
