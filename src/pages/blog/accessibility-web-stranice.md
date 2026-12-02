---
layout: ../../layouts/Clanak.astro
naslov: "Accessibility web stranice"
opis: "Accessibility, odnosno pristupačnost web stranice, znači da sadržaj i funkcionalnosti weba može koristiti što širi krug ljudi. To uključuje korisnike koji…"
kategorija: "Izrada web stranica"
datum: "2026-09-03"
datumPrikaz: "3. rujna 2026."
citanje: "4 min čitanja"
---

Otvorite stranicu svoje glavne usluge, maknite ruku s miša i pokušajte poslati upit. Vidite li na kojem ste gumbu dok pritišćete Tab? Možete li otvoriti izbornik i doći do obrasca? Ako vas obrazac zaustavi, možete li saznati koje polje treba ispraviti?

**Pristupačnost web stranice** znači da ljudi s invaliditetom mogu čitati sadržaj, kretati se stranicom i obaviti radnje poput slanja upita ili kupnje. Netko pritom koristi čitač zaslona, netko tipkovnicu, a netko povećava prikaz da može pročitati tekst. Dobar početak je provjeriti može li se ista važna radnja obaviti na više načina. [Što treba imati stranica usluge?](/blog/sto-treba-imati-stranica-usluge/)

## Što traže WCAG smjernice?

**WCAG** (*Web Content Accessibility Guidelines*) međunarodne su smjernice za pristupačnost web sadržaja. Grupiraju zahtjeve prema tome može li osoba uočiti sadržaj, upravljati stranicom i razumjeti što se događa te mogu li tehnologije poput čitača zaslona pouzdano protumačiti stranicu. Primijenite ih dok birate boje, planirate sadržaj i izrađujete komponente. Tada možete provjeriti isti obrazac ili izbornik prije nego što ga upotrijebite na više stranica. [WCAG 2.2](https://www.w3.org/TR/WCAG22/) · [Kako izgleda proces izrade web stranice](/blog/proces-izrade-web-stranice/)

## Provjerite može li se sadržaj pročitati

Svijetlosivi tekst na bijeloj pozadini može biti težak za čitanje. Izmjerite kontrast na stvarnim stranicama, uključujući tekst preko fotografija i pomoćne upute u obrascima. Za razinu AA prema WCAG-u 2.2 omjer kontrasta iznosi najmanje **4,5 : 1** za običan tekst i **3 : 1** za veliki tekst, uz iznimke navedene u smjernicama. [WCAG kriterij za kontrast teksta](https://www.w3.org/TR/WCAG22/#contrast-minimum)

Povećajte prikaz u pregledniku na 200 % i pregledajte izbornik, cijene i obrazac. Provjerite ostaju li tekst i kontrole vidljivi i upotrebljivi. Na mobitelu isprobajte možete li povećati sadržaj i dodirnuti dva susjedna gumba bez pogrešnog odabira. Ako bojom označite pogrešku, dodajte poruku koja objašnjava što treba ispraviti. [Što testirati na različitim ekranima](/blog/responsive-dizajn-sto-testirati/)

## Prođite stranicu tipkovnicom

Tipkama **Tab** i **Shift + Tab** prođite kroz poveznice, gumbe i polja. Oznaka fokusa treba jasno pokazati na kojoj ste kontroli, a redoslijed treba pratiti način na koji osoba koristi stranicu. Na webu s dugim izbornikom ponudite poveznicu „Preskoči na sadržaj” kako bi osoba mogla odmah do glavnog dijela stranice.

Poveznica „Pogledajte cijene” treba voditi na cijene. Za „Otvori izbornik” upotrijebite HTML gumb koji se može aktivirati tipkovnicom. Ako gumb otvara dijalog s obrascem, provjerite prelazi li fokus u dijalog, ostaje li u njemu dok je otvoren i možete li ga zatvoriti tipkom **Escape**. Nakon zatvaranja fokus se u pravilu vraća na gumb koji je otvorio dijalog. [W3C smjernice za modalni dijalog](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/)

## Dajte smisao naslovima, slikama i kontrolama

Koristite opisni glavni naslov te podnaslove koji prate strukturu sadržaja. Čitač zaslona može prikazati popis naslova i poveznica, pa „Pogledajte primjere adaptacija” daje više konteksta pri odabiru od „Saznajte više”. U označavanju stranice koristite standardne HTML elemente za navigaciju, glavni sadržaj, poveznice i gumbe. Postavite i jezik stranice kako bi čitač zaslona mogao prilagoditi izgovor. [Kako složiti strukturu weba](/blog/struktura-web-stranice-za-malu-tvrtku/)

Za sliku koja prenosi bitnu informaciju napišite tekstualnu alternativu prema tome što slika govori u tom kontekstu. Ako slika služi samo kao ukras, upotrijebite prazan atribut `alt=""`. Ako je slika jedini sadržaj poveznice, recite kamo poveznica vodi. Za logotip koji vodi na naslovnicu alternativni tekst može biti „Legatech – naslovnica”. [W3C vodič za odabir alternativnog teksta](https://www.w3.org/WAI/tutorials/images/decision-tree/)

U snimljenim videozapisima titlovima prenesite govor i bitne zvukove. Omogućite korisniku da zaustavi sadržaj koji se automatski pomiče i ometa čitanje.

## Napravite obrazac koji se može ispuniti i ispraviti

Svakom polju dajte vidljivu oznaku poput „E-mail adresa” i tehnički je povežite s poljem. Naziv treba ostati vidljiv i dok osoba upisuje odgovor. Prije slanja označite obavezna polja. Ako unos nije prihvaćen, uz polje objasnite što treba ispraviti i sačuvajte već unesene podatke. Nakon uspješnog slanja prikažite jasnu potvrdu i provjerite prenosi li je čitač zaslona. [Kako napraviti dobru kontakt formu?](/blog/kako-napraviti-dobru-kontakt-formu/) · [W3C upute za označavanje polja](https://www.w3.org/WAI/tutorials/forms/labels/)

## Krenite od radnje koja je kupcu najvažnija

1. **Odaberite stvarni zadatak.** Od naslovnice dođite do konkretne usluge, provjerite cijenu ili uvjete i pošaljite probni upit.
2. **Ponovite ga na više načina.** Prođite ga tipkovnicom, pri povećanom prikazu i uz čitač zaslona. Zabilježite URL, što ste pokušali i gdje je zapelo.
3. **Pokrenite automatsku provjeru i ponovite zadatak nakon izmjena.** Lighthouse može pronaći dio problema, poput polja bez dostupnog naziva. Ručno provjerite ima li naziv smisla i može li osoba dovršiti zadatak. [W3C početne provjere pristupačnosti](https://www.w3.org/WAI/test-evaluate/preliminary/)

Ako netko može otvoriti stranicu usluge, ali zapne na gumbu za upit, krenite od tog gumba. Nakon izmjene ponovite provjeru, a kad dodate novi obrazac ili predložak stranice, prođite i njega. Za druge prepreke koje ljudi susreću pogledajte [najčešće UX greške](/blog/najcesce-ux-greske/) i [zašto korisnici napuštaju web stranicu](/blog/zasto-korisnici-napustaju-web/). Ako planirate novi web, uključite te provjere u razgovor o [paketima i cijenama izrade web stranica](/izrada-web-stranica-cijena/).
