// Usporedba SEO metapodataka u dist/ s produkcijskom stranicom legatech.hr.
//
// tools/live-seo.json je snimka živih 60 adresa napravljena prije prelaska.
// Pokrenuti nakon `npm run build`:  node tools/verify-seo.mjs
// Izlazi s kodom 1 ako se bilo što razlikuje, osim namjernih razlika niže.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { citajCmsClanak, istiClanci } from "./cms-clanci.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
if (!fs.existsSync(dist)) {
  console.error("Nema dist/. Pokrenite `npm run build` (na Windowsu, vidi CLAUDE.md) pa ponovno ovo.");
  process.exit(1);
}
const live = JSON.parse(fs.readFileSync(path.join(root, "tools/live-seo.json"), "utf8"));
const blogDir = path.join(root, "src/pages/blog");
const cmsClanci = fs.readdirSync(blogDir).filter(f => f.endsWith(".md")).flatMap(f => {
  const cms = citajCmsClanak(fs.readFileSync(path.join(blogDir, f), "utf8"));
  return cms ? [{ ...cms, put: "/blog/" + f.slice(0, -3) + "/" }] : [];
});

// --- Namjerne razlike. Sve ostalo je greška.
const NAMJERNO = {
  "theme-color": "nova paleta (#0E0D0C); produkcija nosi staru ljubičastu (#5e2947)",
  "og:site_name": "zadržan na svim stranicama; produkcija ga izostavlja na tri pravne stranice",
};
// Shema: produkcija nosi primaryImageOfPage s fotografijama projekata kojih ova
// stranica nema (grafike su crtane u canvasu), pa se taj ključ ne uspoređuje.
const SHEMA_IZUZECI = new Set(["primaryImageOfPage"]);
// Redoslijed ItemLista na /blog/ pratio je istaknuti članak, koji je uklonjen.
const ITEMLIST_REDOSLIJED_SLOBODAN = new Set(["/blog/"]);
// Jedan članak na produkciji ima autora "blogger" (WordPress korisničko ime).
// To je greška na produkciji; autor je Marijan Malčić.
const AUTOR_ISPRAVLJEN = new Set(["/blog/sto-je-keyword-difficulty/"]);

// Naslovi: produkcija na stranicama usluga ima povlaku "–", ovdje je crtica "-"
// (odluka vlasnika). Normalizira se samo u naslovnim poljima, ne u opisima slika.
const NASLOVNA_POLJA = ["title", "og:title", "twitter:title"];
const crtica = (v) => (typeof v === "string" ? v.replace(/[\u2013\u2014]/g, "-") : v);

const dekod = (s) => s
  .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&apos;/g, "'")
  .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");

function citaj(file) {
  const h = fs.readFileSync(file, "utf8");
  const meta = {};
  for (const m of h.matchAll(/<meta\s+([^>]*?)\/?>/gi)) {
    const a = m[1];
    const k = (a.match(/\b(?:name|property)=["']([^"']+)["']/) || [])[1];
    const v = (a.match(/\bcontent=["']([^"']*)["']/) || [])[1];
    if (k && v !== undefined) meta[k] = dekod(v);
  }
  const t = h.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const can = h.match(/<link[^>]+rel=["']canonical["'][^>]*href=["']([^"']+)["']/i);
  const ld = [];
  for (const m of h.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)) {
    const j = JSON.parse(dekod(m[1]));
    ld.push(...(Array.isArray(j) ? j : [j]));
  }
  return { title: t ? dekod(t[1]) : null, canonical: can ? dekod(can[1]) : null, meta, ld };
}

const ocisti = (v) => {
  if (Array.isArray(v)) return v.map(ocisti);
  if (v && typeof v === "object") {
    const o = {};
    for (const k of Object.keys(v).sort()) if (!SHEMA_IZUZECI.has(k)) o[k] = ocisti(v[k]);
    return o;
  }
  return v;
};
const tip = (n) => n["@type"] + (n["@id"] ? "" : "");
const kljuc = (n) => `${n["@type"]}|${n["@id"] ?? ""}`;

let greske = 0;
const greska = (u, m) => { greske++; console.log(`FAIL ${u}\n     ${m}`); };
let provjereno = 0;

for (const [u, L] of Object.entries(live)) {
  const file = path.join(dist, u === "/" ? "index.html" : path.join(u.replace(/^\/|\/$/g, ""), "index.html"));
  if (!fs.existsSync(file)) { greska(u, "nema u dist/"); continue; }
  const N = citaj(file);
  provjereno++;

  const Ltitle = crtica(L.title);
  if (N.title !== Ltitle) greska(u, `<title>\n       produkcija: ${Ltitle}\n       nova:       ${N.title}`);
  if (N.canonical !== `https://legatech.hr${u}`) greska(u, `canonical: ${N.canonical}`);

  const Lmeta = { ...L.meta };
  for (const k of NASLOVNA_POLJA) if (Lmeta[k] !== undefined) Lmeta[k] = crtica(Lmeta[k]);
  const kljucevi = new Set([...Object.keys(Lmeta), ...Object.keys(N.meta)]);
  for (const k of kljucevi) {
    if (k === "viewport" || NAMJERNO[k]) continue;
    if (Lmeta[k] !== N.meta[k]) greska(u, `meta ${k}\n       produkcija: ${Lmeta[k]}\n       nova:       ${N.meta[k]}`);
  }

  // Shema: po čvoru (@type + @id), redoslijed nije bitan
  if (AUTOR_ISPRAVLJEN.has(u)) {
    const a = L.ld.find((n) => n["@type"] === "Article");
    if (a) a.author = { ...a.author, name: "Marijan Malčić" };
  }
  const lm = new Map(L.ld.map((n) => [kljuc(n), ocisti(n.name ? { ...n, name: crtica(n.name) } : n)]));
  const nm = new Map(N.ld.map((n) => [kljuc(n), ocisti(n)]));
  for (const k of new Set([...lm.keys(), ...nm.keys()])) {
    const a = lm.get(k), b = nm.get(k);
    if (!a) { greska(u, `shema: nova ima čvor kojeg produkcija nema: ${k}`); continue; }
    if (!b) { greska(u, `shema: nedostaje čvor ${k}`); continue; }
    if (ITEMLIST_REDOSLIJED_SLOBODAN.has(u) && a.mainEntity?.itemListElement) {
      if (!istiClanci(a, b, cmsClanci.map(c => "https://legatech.hr" + c.put)))
        greska(u, "shema: ItemList mora sadržavati postojeće i nove CMS članke");
      const a2 = { ...a, mainEntity: { ...a.mainEntity, itemListElement: null } };
      const b2 = { ...b, mainEntity: { ...b.mainEntity, itemListElement: null } };
      if (JSON.stringify(a2) !== JSON.stringify(b2)) greska(u, `shema ${k} se razlikuje`);
      continue;
    }
    if (JSON.stringify(a) !== JSON.stringify(b))
      greska(u, `shema ${k}\n       produkcija: ${JSON.stringify(a)}\n       nova:       ${JSON.stringify(b)}`);
  }
}

for (const cms of cmsClanci) {
  const u = cms.put;
  const file = path.join(dist, u.slice(1), "index.html");
  if (!fs.existsSync(file)) { greska(u, "nema CMS članka u dist/"); continue; }
  const page = citaj(file);
  const article = page.ld.find(n => n["@type"] === "Article");
  if (page.canonical !== "https://legatech.hr" + u || page.title !== cms.metaNaslov + " - Legatech" ||
      page.meta.description !== cms.metaOpis || article?.datePublished !== cms.objavljeno)
    greska(u, "neispravni SEO metapodaci CMS članka");
}

console.log(`\nprovjereno ${provjereno} postojećih adresa i ${cmsClanci.length} CMS članaka`);
for (const [k, v] of Object.entries(NAMJERNO)) console.log(`  namjerna razlika: ${k} — ${v}`);
console.log(`  namjerna razlika: primaryImageOfPage — izostavljen, nema tih slika na ovoj stranici`);
console.log(`  namjerna razlika: povlaka "–" u naslovima usluga zamijenjena crticom "-"`);
console.log(`  namjerna razlika: autor "blogger" na /blog/sto-je-keyword-difficulty/ ispravljen`);
console.log(`  namjerna razlika: redoslijed ItemLista na /blog/ (istaknuti članak je uklonjen)`);
console.log(greske ? `\n${greske} RAZLIKA` : "\nSEO JEDNAK PRODUKCIJI");
process.exit(greske ? 1 : 0);
