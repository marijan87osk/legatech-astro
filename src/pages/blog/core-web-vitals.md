---
layout: ../../layouts/Clanak.astro
naslov: "Što su Core Web Vitals?"
opis: "Core Web Vitals su skup metrika kojima se pokušava izmjeriti stvarno korisničko iskustvo web stranice. Umjesto da gledamo samo koliko je vremena potrebno da se…"
kategorija: "Izrada web stranica"
datum: "2026-08-29"
datumPrikaz: "29. kolovoza 2026."
citanje: "4 min čitanja"
---

Na mobitelu otvorite stranicu apartmana. Čekate nekoliko sekundi da se pojavi glavna fotografija. Kad dodirnete kalendar, datumi se pojave sa zakašnjenjem. Dok želite rezervirati, učita se obavijest iznad gumba i pomakne ga. **Core Web Vitals** mjere učitavanje sadržaja, odziv na radnje i stabilnost prikaza.

Svaka metrika upućuje na drugi problem. Kad znate koja je loša, možete provjeriti smeta li posjetiteljima čekanje na sadržaj, spor klik ili pomicanje stranice. [Kako brzina weba utječe na korisnike i SEO](/blog/brzina-web-stranice/)

## Koje su preporučene vrijednosti?

| Metrika | Što mjeri | Dobro | Treba poboljšati | Loše |
| --- | --- | --- | --- | --- |
| **LCP** (*Largest Contentful Paint*) | Vrijeme dok se ne prikaže najveći element sadržaja u vidljivom dijelu stranice | Do **2,5 s** | Više od 2,5 s do 4 s | Više od 4 s |
| **INP** (*Interaction to Next Paint*) | Odziv tijekom posjeta, prema jednoj od najsporijih interakcija | Do **200 ms** | Više od 200 ms do 500 ms | Više od 500 ms |
| **CLS** (*Cumulative Layout Shift*) | Koliko se sadržaj neočekivano pomiče u najnestabilnijem dijelu posjeta | Do **0,1** | Više od 0,1 do 0,25 | Više od 0,25 |

Pragovi se primjenjuju na **75. percentil** mjerenja, zasebno za mobitele i računala. Ako je mobilni LCP na 75. percentilu 3,1 s, otprilike tri četvrtine izmjerenih učitavanja imaju LCP od 3,1 s ili manje. Taj rezultat ulazi u raspon „treba poboljšati”. Za ocjenu „dobro” 75. percentil treba biti 2,5 s ili niži. [Googleov pregled metrika i pragova](https://web.dev/articles/vitals)

## LCP pokazuje koliko se čeka na glavni sadržaj

U izvještaju prvo pronađite koji je element izmjeren. Na stranici apartmana to može biti velika fotografija, a na stranici usluge velik blok teksta. Ako je LCP loš, pogledajte kada je poslužitelj počeo slati stranicu, kada je preglednik počeo preuzimati sliku, koliko je trajalo preuzimanje i kada se element napokon prikazao.

Ako čekanje nastaje prije nego što preglednik dobije stranicu, istražite odgovor poslužitelja i način na koji web priprema sadržaj. Ako preglednik kasno krene po glavnu fotografiju, provjerite može li je ranije pronaći u HTML-u i učitati odmah. Ako preuzimanje dugo traje, pripremite sliku u veličini prikladnoj za prikaz. [Kako optimizirati slike za web](/blog/optimizacija-slika-za-web/) · [Zašto je dobar hosting važan?](/blog/zasto-je-dobar-hosting-vazan/) · [Googleov vodič za LCP](https://web.dev/articles/optimize-lcp)

## INP pokazuje kako web reagira dok ga koristite

INP prati klikove, dodire i pritiske tipki tijekom posjeta. Za svaku interakciju mjeri vrijeme od njezina početka do sljedećeg prikaza u pregledniku. Ako nakon dodira na kalendar čekate, problem može biti u poslu koji preglednik već obavlja ili u količini posla koju pokrene taj dodir.

Za provjeru ponovite radnju koja kasni, poput otvaranja izbornika, odabira datuma ili dodavanja proizvoda u košaricu. Snimka u kartici **Performance** u Chrome DevTools može pokazati koji zadatak zadržava odgovor. Zatim provjerite može li se dio tog posla odgoditi ili podijeliti na manje zadatke. [Googleov vodič za INP](https://web.dev/articles/inp) · [Što je mobile-first dizajn?](/blog/mobile-first-dizajn/)

## CLS pokazuje ostaje li sadržaj na očekivanom mjestu

Ako se obavijest naknadno učita iznad gumba, može pomaknuti cijeli dio stranice koji ste upravo gledali. Slično se događa kad preglednik tek nakon preuzimanja slike sazna koliko joj prostora treba. Unaprijed odredite omjer slike ili prostor za sadržaj koji stiže kasnije. Ako se tekst nakon učitavanja fonta prelomi u novi red, provjerite odgovara li zamjenski font dimenzijama glavnog.

Pogledajte i što se događa poslije početnog učitavanja, primjerice dok se pomičete niz stranicu i otvaraju se novi dijelovi sadržaja. CLS zbraja neočekivane pomake koji se dogode u kratkom razmaku i uzima najviši takav zbroj tijekom posjeta. Rezultat se izražava bez jedinice. [Kako fontovi utječu na brzinu weba](/blog/kako-fontovi-utjecu-na-brzinu-weba/) · [Googleov vodič za CLS](https://web.dev/articles/cls)

## Gdje provjeriti rezultate i odakle krenuti?

1. **Otvorite PageSpeed Insights za važan URL.** U podacima stvarnih posjeta iz Chrome User Experience Reporta (CrUX) pogledajte rezultate za mobitele i računala zasebno. Podaci obuhvaćaju posljednjih 28 dana. Ako za URL nema dovoljno podataka, alat može prikazati rezultate za cijeli web. [Kako PageSpeed Insights prikazuje podatke](https://developers.google.com/speed/docs/insights/v5/about)
2. **U Search Consoleu pogledajte zahvaćene grupe stranica.** Ako više stranica apartmana ili proizvoda dijeli isti problem, provjerite zajednički predložak. Primjer URL-a iz izvještaja može vam poslužiti za ponavljanje problema. [Googleove upute za izvještaj o Core Web Vitals](https://support.google.com/webmasters/answer/9205520?hl=en)
3. **Ponovite problem i izmjerite promjenu.** Lighthouse pomaže istražiti učitavanje, a za spor odziv snimite stvarnu radnju u pregledniku. Kad napravite izmjenu, provjerite isti URL i isti zadatak. Rezultat u laboratoriju možete provjeriti odmah, a podaci stvarnih posjeta mijenjaju se kako pristižu nova mjerenja. [Kako protumačiti Lighthouse rezultat](/blog/zasto-je-lighthouse-rezultat-los/) · [Što testirati na različitim ekranima](/blog/responsive-dizajn-sto-testirati/)

Core Web Vitals Google koristi u svojim sustavima rangiranja, uz druge signale. Za poslovni web odaberite stranice na kojima kupci traže ponudu ili rezerviraju termin i provjerite mogu li to bez zastoja. Ako tek planirate web, dogovorite te provjere prije objave. [Googleovo objašnjenje iskustva na stranici](https://developers.google.com/search/docs/appearance/page-experience) · [Kako izgleda proces izrade web stranice](/blog/proces-izrade-web-stranice/) · [Paketi i cijene izrade web stranica](/izrada-web-stranica-cijena/)
