---
layout: ../../layouts/Clanak.astro
naslov: "Kako brzina weba utječe na korisnike i SEO?"
opis: "Brzina web stranice nije samo tehnička tema. Ona direktno utječe na to kako korisnik doživljava web, koliko dugo ostaje, hoće li kliknuti dalje i hoće li na…"
kategorija: "Izrada web stranica"
datum: "2026-07-22"
datumPrikaz: "22. srpnja 2026."
citanje: "4 min čitanja"
---

Na mobitelu otvorite stranicu s radnim cipelama. Naslov je tu, ali fotografija još stiže. Kad odaberete veličinu, stranica na trenutak zastane. Zatim se gumb za kupnju pomakne pod prstom. Za kupca se brzina weba vidi u tome koliko brzo može pregledati cipele, odabrati veličinu i dodati ih u košaricu.

**Brzina weba utječe na to koliko lako ljudi dolaze do sadržaja i mogu ga koristiti.** Kupac koji predugo čeka da vidi cijenu ili pokrene filter može nastaviti potragu drugdje. Kad šalje upit, korisno je odmah pokazati da je slanje u tijeku, a nakon toga potvrditi je li poruka stigla. [Zašto korisnici napuštaju web stranicu?](/blog/zasto-korisnici-napustaju-web/) · [Kako izgraditi povjerenje na webu](/blog/kako-izgraditi-povjerenje-na-webu/)

## Kako brzina utječe na SEO?

Google koristi **Core Web Vitals** u svojim sustavima rangiranja. Te metrike opisuju učitavanje, odziv na radnje i stabilnost prikaza. Pri odabiru rezultata Google uzima u obzir i koliko je sadržaj relevantan za upit. Ako netko traži cijenu određene usluge, stavite cijenu ili objašnjenje kako se formira ponuda na mjesto do kojeg na mobitelu može brzo doći. [Googleovo objašnjenje iskustva na stranici](https://developers.google.com/search/docs/appearance/page-experience)

## Koje tri metrike vrijedi pratiti?

| Metrika | Što korisnik osjeti | Dobra vrijednost |
| --- | --- | --- |
| **LCP** (*Largest Contentful Paint*) | Koliko čeka da se pojavi najveći element sadržaja u početnom prikazu, primjerice fotografija proizvoda | Do **2,5 s** |
| **INP** (*Interaction to Next Paint*) | Koliko čeka da stranica vizualno reagira na dodir, klik ili pritisak tipke | Do **200 ms** |
| **CLS** (*Cumulative Layout Shift*) | Koliko se sadržaj neočekivano pomiče, primjerice kad slika gurne gumb za kupnju | Do **0,1** |

Te se vrijednosti kod stvarnih posjeta ocjenjuju na 75. percentilu, zasebno za mobitele i računala. To znači da bi približno tri četvrtine mjerenja trebale biti na toj razini ili bolje. [Što su Core Web Vitals?](/blog/core-web-vitals/) · [Googleove preporučene vrijednosti](https://web.dev/articles/vitals)

## Počnite od stranice na kojoj čekanje najviše smeta

Ako većina kupaca ulazi na stranice proizvoda preko oglasa, otvorite baš jedan od tih URL-ova. Provjerite i rade li filteri, košarica i naplata. Za uslužni web probajte pronaći cijenu i poslati upit. Testirajte i preko mobilne mreže. Na sporijem telefonu ista skripta ili galerija može izazvati čekanje koje na računalu lako promakne. [Što je mobile-first dizajn?](/blog/mobile-first-dizajn/) · [Najčešće UX greške na web stranicama](/blog/najcesce-ux-greske/)

U PageSpeed Insightsu prvo pogledajte podatke stvarnih posjeta, kad su dostupni. Provjerite odnose li se na odabranu stranicu ili na cijeli web. Laboratorijski test zatim vam može pomoći da ponovite problem i usporedite rezultate prije i poslije izmjene. [Kako PageSpeed Insights prikazuje podatke](https://developers.google.com/speed/docs/insights/v5/about) · [Kako protumačiti nizak Lighthouse rezultat](/blog/zasto-je-lighthouse-rezultat-los/)

## Što prvo popraviti?

**Ako glavni sadržaj kasno stiže**, provjerite koliko se čeka na početni odgovor poslužitelja i što se učitava nakon njega. Fotografiju proizvoda pripremite u veličinama koje odgovaraju prikazu. Slike niže na stranici mogu se učitati kad im se posjetitelj približi. Glavna slika u prvom prikazu treba početi stizati odmah. Ako naslov čeka font, provjerite koliko datoteka fontova šaljete. [Optimizacija slika za web](/blog/optimizacija-slika-za-web/) · [Kako fontovi utječu na brzinu weba](/blog/kako-fontovi-utjecu-na-brzinu-weba/) · [Zašto je dobar hosting važan?](/blog/zasto-je-dobar-hosting-vazan/)

**Ako gumb ili filter sporo reagira**, pogledajte koje skripte rade u tom trenutku. Primjerice, chat se može učitati tek kad ga korisnik otvori, a video može pričekati klik na reprodukciju. Ako dodatak stvarno treba kupcu, provjerite možete li ga učitati kasnije i zatim isprobajte cijeli postupak.

**Ako se sadržaj pomiče**, unaprijed odredite prostor za slike, videozapise i obavijesti koje pristižu tijekom učitavanja. Tako sadržaj iznad gumba zadržava istu visinu i kupac može dovršiti radnju koju je započeo.

## Kako znati da je izmjena pomogla?

Zapišite što ste mjerili prije izmjene. Nakon nje otvorite isti URL na istom uređaju ili s istim postavkama testa. Ako ste smanjili fotografiju proizvoda, usporedite kada se prikaže i provjerite može li kupac i dalje jasno vidjeti detalje. Ako ste ubrzali naplatu, nakon objave pratite i udio kupaca koji dovrše kupnju nakon što započnu plaćanje.

Dogovorite takve provjere dok planirate web. Ponovite ih nakon većih izmjena, poput nove galerije ili dodatka za rezervacije. Tako možete primijetiti kad se uspori dio stranice koji kupci svakodnevno koriste. [Kako izgleda proces izrade web stranice](/blog/proces-izrade-web-stranice/) · [Što čini dobar poslovni web?](/blog/sto-cini-dobar-poslovni-web/) · [Paketi i cijene izrade web stranica](/izrada-web-stranica-cijena/)
