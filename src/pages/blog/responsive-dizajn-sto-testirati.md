---
layout: ../../layouts/Clanak.astro
naslov: "Responsive dizajn – što treba testirati?"
opis: "Responsive dizajn znači da se web prilagođava različitim veličinama ekrana. To zvuči jednostavno. Desktop verzija ima tri stupca. Na tabletu dva. Na mobitelu…"
kategorija: "Izrada web stranica"
datum: "2026-09-05"
datumPrikaz: "5. rujna 2026."
citanje: "3 min čitanja"
---

Na webu škole jezika želite pronaći večernji tečaj talijanskog. Na računalu bez problema vidite raspored i cijenu. Na mobitelu je termin desno u tablici pa ga morate potražiti pomicanjem u stranu. Kad otvorite prijavu, tipkovnica prekrije gumb za slanje. Stranica se prilagodila širini zaslona, ali zadatak je tek napola obavljen.

**Responzivni dizajn treba testirati na zadatku koji korisnik doista želi obaviti.** Prije objave prođite od pronalaska informacije do slanja prijave na uskom prozoru, računalu i stvarnom telefonu. [Što je mobile-first dizajn?](/blog/mobile-first-dizajn/)

## Mijenjajte širinu prozora sa stvarnim sadržajem

U alatu za razvojne programere uključite prilagodljivi prikaz i polako sužavajte prozor. Na širini od 1.024 piksela izbornik može stati, a na 900 se logo i gumb mogu preklopiti. Zabilježite širinu na kojoj se to događa. Tu vrijedi isprobati drukčiji raspored ili ranije prebacivanje na sažeti izbornik. [Chromeove upute za simulaciju mobilnog prikaza](https://developer.chrome.com/docs/devtools/device-mode)

Testirajte s najduljim naslovom, stvarnim nazivima izbornika i porukom o pogrešci. Kratki gumb „Prijava” može stati uz drugi gumb, dok će „Prijavite se na večernji tečaj” možda trebati vlastiti redak. Provjerite prijelom i nakon što se učita web font te povećajte prikaz u pregledniku. Na uskom prikazu tekst treba ostati čitljiv bez pomicanja cijele stranice lijevo-desno. Šira tablica može imati vlastito područje pomicanja ako je raspored redaka i stupaca potreban za usporedbu. [Gdje postaviti CTA na web stranici?](/blog/gdje-postaviti-cta/) · [Kako fontovi utječu na brzinu weba?](/blog/kako-fontovi-utjecu-na-brzinu-weba/) · [W3C o prilagodbi sadržaja uskom prikazu](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html)

## Prođite cijelu prijavu na telefonu

| Što testirati | Što provjeriti |
| --- | --- |
| Izbornik i gumbi | Otvorite izbornik, dođite do zadnje stavke i zatvorite ga. Provjerite prekriva li fiksno zaglavlje naslov na koji vodi poveznica. |
| Raspored i cijene | Pronađite večernji termin i njegovu cijenu. U tablici provjerite možete li ih povezati i kad pomaknete sadržaj. |
| Obrazac | Pošaljite ga s praznim obaveznim poljem, ispravite unos i pokušajte ponovno. Uz otvorenu tipkovnicu provjerite možete li doći do gumba. Nakon slanja potražite potvrdu. |
| Obavijesti i skočni prozori | Otvorite stranicu u privatnom prozoru da vidite prikaz za novog posjetitelja. Provjerite prekrivaju li obavijest o kolačićima i chat obrazac ili gumb za zatvaranje. |

Isprobajte zadatak na iPhoneu i Androidu ako su vam dostupni. Okrenite telefon vodoravno i ponovite otvaranje izbornika ili obrasca jer tada imate manje prostora po visini. Na računalu prođite isti put tipkom Tab. Provjerite slijedi li fokus logičan redoslijed i ostaje li vidljiv. [Kako napraviti dobru kontakt formu?](/blog/kako-napraviti-dobru-kontakt-formu/) · [Pristupačnost web stranice](/blog/accessibility-web-stranice/)

## Provjerite slike i učitavanje

Na uskom zaslonu provjerite odsijeca li fotografija lice ili detalj koji je kupcu važan. U kartici **Network** pogledajte koju verziju slike preglednik preuzima. Otvorite stranicu preko mobilne mreže i pogledajte pomiče li se gumb dok se slika ili font učitavaju. [Kako optimizirati slike za web stranicu?](/blog/optimizacija-slika-za-web/) · [Kako brzina weba utječe na korisnike i SEO?](/blog/brzina-web-stranice/)

Kad pronađete problem, zapišite adresu, širinu ili uređaj i radnju kojom ga možete ponoviti. Nakon popravka ponovno prođite cijeli zadatak. Krenite od svega što korisniku onemogućuje da pronađe termin, sazna cijenu ili se prijavi. [Najčešće UX greške na web stranicama](/blog/najcesce-ux-greske/)

Ove provjere uvrstite u završno testiranje prije objave. [Kako izgleda proces izrade web stranice](/blog/proces-izrade-web-stranice/) · [Legatechovi paketi izrade web stranica](/izrada-web-stranica-cijena/)
