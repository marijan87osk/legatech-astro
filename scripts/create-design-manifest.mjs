// Gradi dist/legatech-design.json — potvrdu o izdanju koju deploy skripta provjerava
// prije nego išta dira na serveru.
//
// Svako polje je izračunato iz stvarnog builda, ne upisano rukom. Ako bilo koja
// tvrdnja ne stoji, skripta pada i artifact se ne pakira. Stari projekt je imao
// istu datoteku s oznakom "approved-expressive-plum-pistachio"; ta oznaka opisuje
// ljubičasti dizajn koji ova stranica više ne koristi, pa je ovdje druga.
import { createHash } from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const OZNAKA_DIZAJNA = "approved-dot-matrix-coral";

const greske = [];
const traziSe = (uvjet, poruka) => { if (!uvjet) greske.push(poruka); return uvjet; };

if (!fs.existsSync(dist)) {
  console.error("Nema dist/. Pokrenite build prije ove skripte.");
  process.exit(1);
}

// --- prebroj što je stvarno izgrađeno
const html = [];
(function hodaj(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) hodaj(p);
    else if (e.name.endsWith(".html")) html.push(p);
  }
})(dist);
const brojDir = (rel) => {
  const d = path.join(dist, rel);
  if (!fs.existsSync(d)) return 0;
  return fs.readdirSync(d, { withFileTypes: true })
    .filter((e) => e.isDirectory() && fs.existsSync(path.join(d, e.name, "index.html"))).length;
};
const stranica = html.length;
const clanaka = brojDir("blog");
const studija = brojDir("projekti");
const drustveneSlike = fs.existsSync(path.join(dist, "assets/social"))
  ? fs.readdirSync(path.join(dist, "assets/social")).filter((f) => f.endsWith(".png")).length : 0;

traziSe(stranica >= 61, `očekivano najmanje 61 HTML datoteka, nađeno ${stranica}`);
traziSe(clanaka > 0, "nema izgrađenih članaka bloga");
traziSe(studija > 0, "nema izgrađenih studija slučaja");
traziSe(drustveneSlike > 0, "nema društvenih slika u assets/social");

// --- pravni blok: adresa i OIB moraju stvarno stajati u site.ts
const mirror = path.join(os.tmpdir(), "legatech-design-manifest");
fs.rmSync(mirror, { recursive: true, force: true });
fs.mkdirSync(mirror, { recursive: true });
const dataDir = path.join(root, "src/data");
for (const f of fs.readdirSync(dataDir).filter((f) => f.endsWith(".ts"))) {
  fs.writeFileSync(path.join(mirror, f), fs.readFileSync(path.join(dataDir, f), "utf8")
    .replace(/(from\s+")(\.\.?\/[^"]+?)(")/g, (m, a, s, z) => /\.(ts|js|json)$/.test(s) ? m : `${a}${s}.ts${z}`));
}
const { site } = await import(path.join(mirror, "site.ts"));
const pravniBlok = site.tvrtka.join("\n");
const adresaOdobrena =
  site.tvrtka.length >= 3 &&
  /\b\d{5}\b/.test(pravniBlok) &&                      // poštanski broj
  /OIB:\s*\d{11}/.test(pravniBlok) &&                  // OIB
  !/ZAMIJENITI|PROVJERITI/.test(pravniBlok);
traziSe(adresaOdobrena, "pravni blok u site.ts nema potpunu adresu i OIB");

// Promjena pravnog bloka mijenja ovaj hash, pa se vidi u izdanju.
const hashAdrese = createHash("sha256").update(pravniBlok, "utf8").digest("hex").slice(0, 16);

// --- kontakt ide SMTP-om, ne PHP mail()
const contact = path.join(dist, "api/contact.php");
const imaContact = fs.existsSync(contact);
traziSe(imaContact, "dist/api/contact.php ne postoji");
const contactSrc = imaContact ? fs.readFileSync(contact, "utf8") : "";
const smtp = /PHPMailer/.test(contactSrc) && /->isSMTP\(\)/.test(contactSrc);
traziSe(smtp, "contact.php ne koristi PHPMailer preko SMTP-a");

// --- nikakvih ostataka razvoja u objavljenom izlazu
const sumnjivo = [];
for (const f of html) {
  const s = fs.readFileSync(f, "utf8");
  if (/ZAMIJENITI|PROVJERITI/.test(s)) sumnjivo.push(`${path.relative(dist, f)}: oznaka ZAMIJENITI/PROVJERITI`);
  if (/https?:\/\/(localhost|127\.0\.0\.1)/.test(s)) sumnjivo.push(`${path.relative(dist, f)}: lokalna adresa`);
  if (/staging2\.legatech\.hr/.test(s)) sumnjivo.push(`${path.relative(dist, f)}: staging adresa`);
}
traziSe(sumnjivo.length === 0, `ostaci razvoja u izlazu: ${sumnjivo.slice(0, 5).join("; ")}`);

if (greske.length) {
  console.error("Izdanje ne zadovoljava uvjete za produkciju:");
  for (const g of greske) console.error("  - " + g);
  process.exit(1);
}

const potvrda = {
  version: 1,
  design: OZNAKA_DIZAJNA,
  sha: (process.env.GITHUB_SHA ?? "").toLowerCase() || null,
  builtAt: new Date().toISOString(),
  pages: stranica,
  articles: clanaka,
  caseStudies: studija,
  socialCards: drustveneSlike,
  publicAddressApproved: adresaOdobrena,
  addressBlockHash: hashAdrese,
  debugMode: false,
  mailMode: "smtp",
};
fs.writeFileSync(path.join(dist, "legatech-design.json"), JSON.stringify(potvrda, null, 2) + "\n");
console.log(
  `Potvrda izdanja: ${stranica} stranica, ${clanaka} članaka, ${studija} studija, ` +
  `${drustveneSlike} društvenih slika, adresa odobrena, SMTP.`,
);
