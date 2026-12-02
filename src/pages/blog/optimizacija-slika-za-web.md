---
layout: ../../layouts/Clanak.astro
naslov: "Kako optimizirati slike za web stranicu?"
opis: "Slike su jedan od najčešćih razloga zbog kojih web stranica postane nepotrebno teška. Problem često nije u tome što web ima puno fotografija. Problem je što se…"
kategorija: "Izrada web stranica"
datum: "2026-07-22"
datumPrikaz: "22. srpnja 2026."
citanje: "3 min čitanja"
---

Na popisu proizvoda fotografija keramičke šalice prikazuje se kao mala kartica. Ako se za tu karticu učitava original širok 5.000 piksela, kupac preuzima veliku datoteku prije nego što je uopće otvorio proizvod. Za karticu pripremite manju verziju, a detalj glazure neka bude vidljiv na većoj fotografiji kad kupac otvori proizvod ili ga poveća.

**Optimizacija slika počinje od mjesta na kojem će se prikazati.** Odredite dimenzije, odaberite format i kompresiju pa provjerite što se zaista učitava na mobitelu i računalu.

## 1. Pripremite više veličina slike

Ako je kartica široka oko 400 CSS piksela, verzija od 400 piksela može biti dovoljna na zaslonu standardne gustoće. Za oštriji prikaz na zaslonu dvostruke gustoće ponudite i verziju od 800 piksela. Šira fotografija za stranicu proizvoda može imati vlastite dimenzije. Ako kartica prikazuje samo šalicu u kvadratu, izrežite fotografiju prije izvoza kako kupac ne bi preuzimao i velik dio pozadine koji se ondje ne vidi.

Na webu se više veličina može ponuditi atributom `srcset`, a atribut `sizes` govori pregledniku koliko prostora slika zauzima u rasporedu. Preglednik tada bira datoteku prema veličini prikaza i gustoći zaslona. [Što je mobile-first dizajn?](/blog/mobile-first-dizajn/) · [web.dev o responzivnim slikama](https://web.dev/learn/performance/image-performance)

## 2. Usporedite formate i pogledajte što kompresija mijenja

| Vrsta slike | Što isprobati |
| --- | --- |
| Fotografija proizvoda, prostora ili projekta | WebP ili AVIF. JPEG je također upotrebljiv ako ga već koristite i daje dobar rezultat. |
| Snimka zaslona s tekstom ili prozirna rasterska grafika | PNG ili WebP bez gubitaka. Provjerite jesu li sitna slova i rubovi jasni. |
| Vektorski logotip ili ikona | SVG, ako imate vektorski izvornik. |

Izvezite nekoliko verzija pa ih pogledajte u veličini u kojoj će se prikazivati. Ako se i dalje jasno vidi tekstura glazure i boje izgledaju dobro, možete uzeti manju datoteku. Veličinu procijenite prema ulozi slike. Mala kartica i velika fotografija za povećavanje imaju različite potrebe.

## 3. Odredite koje se slike učitavaju odmah

Ako je velika fotografija glavni vidljivi sadržaj pri otvaranju stranice, omogućite joj da se učita odmah. Za fotografije dalje u galeriji možete koristiti `loading="lazy"` kako bi se učitale kad im se korisnik približi. Atributi `width` i `height` pregledniku daju omjer slike pa može rezervirati prostor prije učitavanja. Tako gumb ili tekst ispod slike ostaju na mjestu. [Što su Core Web Vitals?](/blog/core-web-vitals/)

## 4. Dodajte opis kad slika nešto prenosi

Za fotografiju proizvoda napišite kratak alternativni tekst koji prenosi bitan detalj, primjerice „Plava keramička šalica s bijelim rubom”. Ako je slika u elementu `img` samo ukras, ostavite prazan atribut `alt=""`. U naziv datoteke stavite ono što pomaže pronaći sliku u biblioteci, poput `plava-keramicka-salica.webp`. Cijenu i ostale važne informacije napišite kao tekst na stranici. [Pristupačnost web stranice](/blog/accessibility-web-stranice/) · [W3C vodič za alternativni tekst](https://www.w3.org/WAI/tutorials/images/decision-tree/)

## 5. Provjerite datoteku koju posjetitelj preuzima

Otvorite stranicu na mobitelu. U pregledniku na računalu ponovite mobilni prikaz i u kartici **Network** filtrirajte slike. Ponovno učitajte stranicu s isključenom predmemorijom pa pogledajte koja se datoteka preuzima za karticu, koliko podataka prenosi i učitavaju li se odmah slike koje su daleko ispod prvog ekrana. Ako kartica i dalje preuzima original, krenite od toga. [Kako brzina weba utječe na korisnike i SEO?](/blog/brzina-web-stranice/) · [Zašto je Lighthouse rezultat loš iako je web brz?](/blog/zasto-je-lighthouse-rezultat-los/)

Ako više ljudi dodaje fotografije, dogovorite veličine za kartice, naslovne fotografije i galerije prije nego što se napuni biblioteka. Taj dogovor možete uvrstiti u [proces izrade web stranice](/blog/proces-izrade-web-stranice/). Ako planirate novi web, pogledajte [Legatechove pakete izrade web stranica](/izrada-web-stranica-cijena/).
