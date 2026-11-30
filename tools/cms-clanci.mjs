import fs from "node:fs";
import path from "node:path";

export function citajCmsClanak(src) {
  const zaglavlje = src.match(/^---\r?\n(\{"cmsId":.+\})\r?\n---(?:\r?\n|$)/)?.[1];
  return zaglavlje ? JSON.parse(zaglavlje) : null;
}

export function provjeriCmsClanak(clanak, publicDir) {
  const errors = [];
  if (!/^[1-9]\d*$/.test(clanak.cmsId)) errors.push("neispravan CMS ID");
  if (clanak.layout !== "../../layouts/Clanak.astro") errors.push("neispravan layout");
  for (const key of ["naslov", "kategorija", "datumPrikaz", "citanje", "metaNaslov", "metaOpis"]) {
    if (typeof clanak[key] !== "string" || !clanak[key].trim()) errors.push("nedostaje " + key);
  }
  if (/[|\u2013\u2014]/.test(clanak.metaNaslov)) errors.push("SEO naslov mora koristiti običnu crticu");
  for (const key of ["objavljeno", "izmijenjeno"]) {
    if (typeof clanak[key] !== "string" || !Number.isFinite(Date.parse(clanak[key]))) errors.push("neispravan " + key);
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(clanak.datum)) errors.push("neispravan datum");
  const slika = clanak.slikaDijeljenje;
  if (slika) {
    if (/^\/[\w/-]+\.[\w]+$/.test(slika)) {
      if (!fs.existsSync(path.join(publicDir, slika.slice(1)))) errors.push("slika za dijeljenje ne postoji");
    } else {
      try {
        if (new URL(slika).protocol !== "https:") errors.push("slika za dijeljenje mora koristiti HTTPS");
      } catch {
        errors.push("neispravan URL slike za dijeljenje");
      }
    }
  } else if (!fs.existsSync(path.join(publicDir, "og.png"))) {
    errors.push("nedostaje zadana slika za dijeljenje");
  }
  return errors;
}

export function istiClanci(prije, poslije, dodatni) {
  const urlovi = ({ mainEntity }) => (mainEntity?.itemListElement ?? []).map(i => i.url);
  const ocekujemo = new Set([...urlovi(prije), ...(prije.mainEntity?.itemListElement ? dodatni : [])]);
  const dobiveni = urlovi(poslije);
  return dobiveni.length === ocekujemo.size && new Set(dobiveni).size === ocekujemo.size &&
    dobiveni.every(url => ocekujemo.has(url));
}
