---
layout: ../../layouts/Clanak.astro
naslov: "Zašto je Lighthouse rezultat loš iako je web brz?"
opis: "Otvorite svoju web stranicu. Učita se gotovo odmah. Navigacija radi. Slike se brzo pojavljuju. Sve djeluje potpuno normalno. Zatim otvorite Lighthouse ili…"
kategorija: "Izrada web stranica"
datum: "2026-09-02"
datumPrikaz: "2. rujna 2026."
citanje: "4 min čitanja"
---

Na svom računalu otvorite web i sve je odmah na mjestu. Zatim u mobilnom testu PageSpeed Insightsa vidite ocjenu 62. Ako ste stranicu danas već nekoliko puta otvorili, preglednik možda ima spremljene slike, fontove i skripte. Netko tko prvi put otvara isti URL na starijem mobitelu često ih tek treba preuzeti i obraditi. Mobilni test pokušava dočarati zahtjevnije uvjete simulirajući sporiji uređaj i vezu.

**Lighthouseova ocjena Performance sažima mjerenja jednog testa u određenim uvjetima.** Ako je ocjena niska, otvorite detalje izvještaja. Pojedina mjerenja upućuju na to čeka li se sadržaj, pomiče li se raspored ili skripte dugo zauzimaju preglednik. [Kako Lighthouse računa ocjenu](https://developer.chrome.com/docs/lighthouse/performance/performance-scoring)

## Razlikujte test od podataka stvarnih posjetitelja

PageSpeed Insights u istom izvještaju može prikazati dva skupa podataka.

- **Laboratorijski test** pokreće Lighthouse i pokazuje kako se stranica ponašala u tom testu. Koristan je kada želite ponoviti mjerenje nakon promjene slike, skripte ili načina učitavanja.
- **Podaci stvarnih posjetitelja** dolaze iz Chrome User Experience Reporta (CrUX). Kad ih ima dovoljno, pokazuju iskustvo posjetitelja u posljednjih 28 dana. Provjerite odnose li se na točan URL ili na cijeli web. Ako za stranicu nema dovoljno podataka, PageSpeed može prikazati podatke za cijeli web. Ponekad nedostaje i taj uzorak.

Za iskustvo stvarnih posjetitelja pogledajte **Core Web Vitals**. LCP govori kada se prikaže najveći element sadržaja u početnom prikazu, INP koliko brzo stranica reagira na radnje, a CLS koliko se raspored neočekivano pomiče. Ti se podaci prikupljaju kroz vrijeme, pa ćete učinak današnje izmjene prije moći provjeriti u novom Lighthouse testu. [Što su Core Web Vitals?](/blog/core-web-vitals/) · [Kako PageSpeed Insights prikuplja podatke](https://developers.google.com/speed/docs/insights/v5/about)

## Nađite mjesto na kojem stranica gubi vrijeme

| Što vidite u izvještaju | Što prvo provjeriti |
| --- | --- |
| Visok **LCP** | Pogledajte koji se element mjeri. Ako je to glavna fotografija, provjerite njezinu veličinu i kada se počinje preuzimati. Ako je to naslov, pogledajte čekaju li se font ili stilovi. |
| Visok **TBT** (*Total Blocking Time*) | Pogledajte koje skripte tijekom učitavanja dugo zauzimaju glavnu nit preglednika, koja obrađuje i radnje poput klika. Provjerite teže dodatke, animacije i vanjske skripte kao što je chat. |
| Visok **CLS** | Pronađite element koji se pomakne. Ako slika pri učitavanju gurne tekst ili gumb, rezervirajte joj prostor unaprijed. |

Za preuzimanje datoteka otvorite **Network** u Chrome DevTools i pogledajte koliko je velika pojedina datoteka i kada kreće njezino učitavanje. Ako sumnjate na skripte, **Performance** snimka pokazuje gdje preglednik provodi vrijeme. TBT se mjeri u laboratorijskom testu i može vam pomoći otkriti blokiranje. Za stvarni odziv na klikove, dodire i druge radnje pogledajte INP. [Chromeove upute za Performance snimku](https://developer.chrome.com/docs/devtools/performance/)

Ako izvještaj pokaže da početni odgovor poslužitelja kasni, prije promjene hosting paketa provjerite i predmemoriju te što aplikacija radi prije slanja stranice. Ako odgovor stigne brzo, a glavna slika dolazi kasno, usmjerite se na učitavanje slike ili na resurse koji odgađaju njezin prikaz. [Kako optimizirati slike za web](/blog/optimizacija-slika-za-web/) · [Kako fontovi utječu na brzinu weba](/blog/kako-fontovi-utjecu-na-brzinu-weba/) · [Zašto je dobar hosting važan?](/blog/zasto-je-dobar-hosting-vazan/)

## Usporedite istu stranicu prije i poslije promjene

1. **Odaberite URL na koji kupci stvarno dolaze.** Ako oglasi vode na stranicu usluge, testirajte nju. Ako kupci prijavljuju problem na proizvodu ili pri kupnji, provjerite i taj dio weba. Različite stranice učitavaju različite slike, skripte i obrasce.
2. **Ponovite test više puta uz iste postavke.** Koristite isti alat, URL i profil za testiranje mobitela ili računala. Uspoređujte rezultate s objavljene verzije ili testne kopije koja joj odgovara. Za lokalni test zatvorite zahtjevne aplikacije i koristite profil bez proširenja. Ako test ponovite tri puta, poredajte rezultate i za usporedbu uzmite onaj u sredini.
3. **Promijenite jednu važnu stvar i ponovno izmjerite.** Ako je glavna fotografija velika, pripremite manju verziju i nakon promjene provjerite LCP i izgled stranice. Ako ste odgodili učitavanje chata, na mobitelu provjerite može li ga posjetitelj i dalje otvoriti kad ga zatreba. [Što testirati na različitim ekranima](/blog/responsive-dizajn-sto-testirati/)

## Koji problem vrijedi riješiti prvi?

Krenite od onoga što ljude stvarno usporava. Ako na mobitelu glavni sadržaj kasni ili se gumb pomiče baš kad ga pokušaju dodirnuti, to vrijedi popraviti. Ako kalkulator pomaže kupcima procijeniti cijenu, najprije provjerite može li se učitati tek kad mu se približe. Tako zadržavate funkciju i smanjujete posao koji preglednik mora obaviti na početku. [Zašto korisnici napuštaju web stranicu?](/blog/zasto-korisnici-napustaju-web/)

Ocjenu koristite za usporedbu mjerenja prije i poslije konkretne izmjene. Za SEO gledajte i stvarno iskustvo korisnika te koliko sadržaj odgovara onome što traže. Ako planirate novi web, dogovorite koje ćete stranice i radnje testirati prije objave. [Kako brzina weba utječe na korisnike i SEO](/blog/brzina-web-stranice/) · [Paketi i cijene izrade web stranica](/izrada-web-stranica-cijena/)
