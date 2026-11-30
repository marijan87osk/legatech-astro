# Legatech

Web stranica za Legatech, izrađena u [Astru](https://astro.build). Astro gradi obične
statične datoteke (HTML, CSS, JS), pa se stranica objavljuje običnim uploadom na
SiteGround. U produkciji ne radi nikakav Node poslužitelj.

## Pokretanje

Potreban je Node 18 ili noviji.

```bash
npm install     # jednom, preuzima Astro
npm run dev     # lokalni pregled na http://localhost:4321
npm run build   # gradi gotovu stranicu u dist/
```

> `npm run dev` ne izvršava PHP, pa obrazac lokalno neće poslati e-mail.
> Obrazac radi nakon uploada na SiteGround.

## Objava na SiteGround

1. `npm run build`
2. Sadržaj mape `dist/` prekopirati u `public_html/` na hostingu
   (preko File Managera u Site Tools ili FTP-om).
3. Provjeriti da je `kontakt.php` završio u `public_html/` i poslati probni upit.

## Što se gdje mijenja

Sav tekst i podaci su u `src/data/`, tako da za uobičajene izmjene nije potrebno
dirati HTML:

| Datoteka | Sadržaj |
|---|---|
| `src/data/site.ts` | **kontakti (telefon, WhatsApp, e-mail), vaše ime, podaci o tvrtki**, naslov i opis stranice, izbornik |
| `src/data/projekti.ts` | radovi: naslov, opis, poveznica, ime klijenta u traci |
| `src/data/usluge.ts` | kategorije usluga i šest pločica |
| `src/data/koraci.ts` | pet koraka u odjeljku „Kako radim" |
| `src/data/iskustva.ts` | iskustva klijenata |
| `src/data/pitanja.ts` | česta pitanja |

Kontakti se upisuju **samo u `src/data/site.ts`** i vrijede za cijelu stranicu:
hero, obrazac, podnožje i traku na mobitelu.

## Prije objave

Potražite `ZAMIJENITI` i `PROVJERITI` u projektu. Ostalo je:

- `src/data/site.ts`: adresa sjedišta obrta. Naziv, OIB, telefon i e-mail preuzeti su
  s legatech.hr; provjerite je li WhatsApp na istom broju kao telefon.
- `src/data/iskustva.ts`: stvarna iskustva klijenata (sada su oznake mjesta)
- `public/kontakt.php`: provjerite da SiteGround smije slati s adrese pošiljatelja

## Struktura

```
src/
  data/         sadržaj i postavke (jedino što se obično mijenja)
  components/   odjeljci stranice
  layouts/      okvir stranice (<head>, fontovi, skripta)
  pages/        index.astro slaže odjeljke
public/         ide na server nepromijenjeno:
  styles.css    stilovi
  main.js       crtanje kvadratića, kartice, kalendar, obrazac
  kontakt.php   slanje upita e-mailom
  fonts/        Fira Sans i Anonymous Pro (SIL OFL)
```

Grafike nisu slike: `main.js` ih crta u `<canvas>` elementu kao sitne kvadratiće,
pa stranica nema nijednu fotografiju za učitati.
