// Sadržaj stranice "Održavanje web stranica".
// Preuzeto s legatech.hr/odrzavanje-web-stranica/.

export const stranica = {
  crumb: "održavanje web stranica",
  naslov: "Održavanje web stranica – od 35 € mjesečno | Legatech",
  opis:
    "Održavanje web stranica: ažuriranja, sigurnosne kopije, tehničke provjere i podrška. Paketi od 35 € mjesečno.",
  h1: "Održavanje web stranica koje ostaju",
  h1Naglasak: "sigurne, ažurne i dostupne.",
  lede:
    "Preuzimam ažuriranja, sigurnosne kopije, tehničke provjere i podršku kako biste znali tko brine o webu kada nešto treba napraviti.",
  cijenaOznaka: "početna cijena",
  cijena: "Od 35 € mjesečno",
  cijenaNapomena: "Opseg i vrijeme reakcije ovise o odabranom paketu.",
};

export const ocekivanja = [
  { naslov: "01 Preventivna briga", opis: "Redovite provjere smanjuju rizik problema i pomažu da web ostane pouzdan." },
  { naslov: "02 Pouzdanije kopije", opis: "Sigurnosne kopije izrađuju se prema paketu i spremaju izvan osnovne instalacije weba." },
  { naslov: "03 Dogovorena reakcija", opis: "Svaki paket jasno navodi koliko brzo započinjem pregled zahtjeva ili tehničkog problema." },
];

export const ocekivanjaNapomena =
  "Učestalost provjera, sigurnosnih kopija i vrijeme reakcije ovise o odabranom paketu održavanja.";

export const zaKoga = [
  { naslov: "01 Nemate internu tehničku osobu", opis: "Trebate jedan jasan kontakt koji razumije web i može preuzeti redovite tehničke obveze." },
  { naslov: "02 Web redovito prima upite", opis: "Kontaktni obrasci, dostupnost i osnovne funkcije moraju ostati pouzdani jer izravno podržavaju prodaju." },
  { naslov: "03 Vodite aktivne kampanje", opis: "Promjene, obrasci i odredišne stranice trebaju provjeru prije nego što na njih šaljete plaćeni promet." },
  { naslov: "04 Povremeno mijenjate sadržaj", opis: "Tekstovi, fotografije i manji tehnički zahvati rješavaju se unutar dogovorenog vremena ili zasebne procjene." },
  { naslov: "05 Imate WooCommerce trgovinu", opis: "Košarica, blagajna, plaćanje, dostava i transakcijske poruke zahtijevaju redovitu provjeru." },
];

export const rizikStupci = ["Kako prepoznajemo", "Kako smanjujemo rizik", "Ako se dogodi"];

export const rizici = [
  {
    ime: "01 Zastarjeli sustav",
    opis: "WordPress, tema ili dodaci dugo nisu ažurirani.",
    vrijednosti: [
      "Pregledom verzija, kompatibilnosti i poznatih sigurnosnih problema.",
      "Kontroliranim ažuriranjem prema ritmu odabranog paketa.",
      "Prvo izrađujem sigurnosnu kopiju, zatim ažuriram i provjeravam ključne funkcije.",
    ],
  },
  {
    ime: "02 Sigurnosni propusti",
    opis: "Web pokazuje sumnjivo ponašanje ili je izložen nepotrebnom riziku.",
    vrijednosti: [
      "Sigurnosnim pregledom, provjerom pristupa i neuobičajenih promjena.",
      "Redovitim nadzorom, ažuriranjima i osnovnim zaštitnim postavkama.",
      "Izoliram uzrok, procjenjujem opseg i dogovaramo čišćenje ili oporavak.",
    ],
  },
  {
    ime: "03 Neispravan obrazac",
    opis: "Posjetitelj pošalje upit, ali poruka ne stigne do poslovanja.",
    vrijednosti: [
      "Periodičnom provjerom kontaktnih obrazaca i slanja e-pošte.",
      "Praćenjem isporuke i pravilnom SMTP konfiguracijom kada je potrebna.",
      "Provjeravam obrazac, pravila slanja i poslužitelj te potvrđujem testnom porukom.",
    ],
  },
  {
    ime: "04 Neuspjelo ažuriranje",
    opis: "Nakon ažuriranja dio stranice više ne radi ili se ne prikazuje pravilno.",
    vrijednosti: [
      "Provjerom ključnih stranica i funkcionalnosti nakon tehničke promjene.",
      "Backupom prije zahvata i testiranjem većih ažuriranja u naprednijim paketima.",
      "Vraćam stabilnu verziju, utvrđujem konflikt i predlažem siguran sljedeći korak.",
    ],
  },
  {
    ime: "05 Sporost",
    opis: "Web se s vremenom usporio zbog baze, slika, dodataka ili hostinga.",
    vrijednosti: [
      "Provjerom osnovnih performansi i promjena u ponašanju stranice.",
      "Redovitom tehničkom higijenom i povremenom optimizacijom baze.",
      "Lociram najveće usko grlo i odvajam manji zahvat od zasebne optimizacije.",
    ],
  },
  {
    ime: "06 Kompatibilnost",
    opis: "Tema, dodatak ili vanjski servis više ne surađuju kako su prije radili.",
    vrijednosti: [
      "Pregledom grešaka, verzija i ponašanja nakon promjena vanjskih sustava.",
      "Kontroliranim redoslijedom ažuriranja i provjerom važnih integracija.",
      "Utvrđujem konflikt i biramo popravak, zamjenu dodatka ili prilagodbu integracije.",
    ],
  },
  {
    ime: "07 Nepouzdan backup",
    opis: "Sigurnosna kopija postoji samo na istom hostingu ili nije dovoljno svježa.",
    vrijednosti: [
      "Provjerom lokacije, učestalosti i dostupnosti postojećih kopija.",
      "Vanjski pohranjenim kopijama prema paketu i jasnim pravilima čuvanja.",
      "Pronalazim zadnju ispravnu kopiju i procjenjujem siguran način vraćanja.",
    ],
  },
];

export const ukljuceno = [
  { naslov: "01 Ažuriranja", opis: "WordPress, tema i dodaci ažuriraju se kontrolirano, uz provjeru glavnih funkcija.", oznaka: "manje rizika od zastarjelih komponenti" },
  { naslov: "02 Sigurnosne kopije", opis: "Backup se sprema izvan osnovne instalacije prema učestalosti odabranog paketa.", oznaka: "pouzdanija osnova za oporavak" },
  { naslov: "03 Sigurnosne provjere", opis: "Pregledavam osnovne znakove problema i pokušaje neovlaštenog pristupa.", oznaka: "ranije prepoznavanje rizika" },
  { naslov: "04 Dostupnost i obrasci", opis: "Provjeravam je li web dostupan i rade li ključni obrasci kako je očekivano.", oznaka: "manje propuštenih poslovnih prilika" },
  { naslov: "05 Performanse", opis: "Pratim osnovno tehničko stanje i prepoznajem kada web treba ciljanu optimizaciju.", oznaka: "stabilnije iskustvo korisnika" },
  { naslov: "06 Baza podataka", opis: "Napredniji paketi uključuju povremenu provjeru i optimizaciju baze.", oznaka: "manje nepotrebnog tehničkog opterećenja" },
  { naslov: "07 Manje izmjene", opis: "Odabrani paketi uključuju dogovoreno vrijeme za sadržajne ili tehničke zahvate.", oznaka: "brže rješavanje svakodnevnih zadataka" },
  { naslov: "08 Tehnička podrška", opis: "Zahtjev šaljete jednom kontaktu, uz vrijeme reakcije definirano paketom.", oznaka: "jasan put kada trebate pomoć" },
];

export const backup = [
  { naslov: "01 Izrada kopije", opis: "Web i baza spremaju se prema učestalosti paketa." },
  { naslov: "02 Vanjska pohrana", opis: "Kopija se ne oslanja samo na isti hosting kao produkcijski web." },
  { naslov: "03 Provjera dostupnosti", opis: "Kopija mora biti dostupna kada je stvarno potrebna." },
  { naslov: "04 Sigurno vraćanje", opis: "Prije povratka procjenjujem što se dogodilo i koju verziju treba vratiti." },
];

export const ritam = [
  { naslov: "Mjesečno", opis: "Ažuriranje i vanjska sigurnosna kopija za jednostavne prezentacijske webove.", oznaka: "Care Basic" },
  { naslov: "Dvaput mjesečno", opis: "Kontrolirana ažuriranja za aktivnije poslovne stranice.", oznaka: "Care Plus" },
  { naslov: "Tjedno", opis: "Provjera ažuriranja ili backup, ovisno o vrsti i važnosti weba.", oznaka: "Care Plus, Care Business i web shop" },
  { naslov: "Dnevno", opis: "Sigurnosne kopije za poslovno važne webove i WooCommerce trgovine.", oznaka: "Care Business i održavanje web shopa" },
];

export const izmjeneZadaci = [
  "Izmjena postojećeg teksta ili kontaktnih podataka",
  "Zamjena dostavljene fotografije",
  "Manja korekcija postojećeg sadržajnog bloka",
  "Provjera ili manji popravak obrasca",
  "Manja tehnička prilagodba unutar postojećeg sustava",
];

export const izmjenePaketi = [
  { ime: "Care Basic", vrijeme: "Nema uključenih izmjena" },
  { ime: "Care Plus", vrijeme: "30 minuta mjesečno" },
  { ime: "Care Business", vrijeme: "60 minuta mjesečno" },
  { ime: "Održavanje web shopa", vrijeme: "90 minuta mjesečno" },
];

export const izmjeneNapomena =
  "Neiskorišteno vrijeme ne prenosi se u sljedeći mjesec. Veći zahvati procjenjuju se prije rada.";

export const putZahtjeva = [
  { naslov: "01 Pošaljete zahtjev", opis: "Kratko opišete što ne radi ili što želite promijeniti." },
  { naslov: "02 Pregledavamo situaciju", opis: "Provjeravam hitnost, uzrok i pripada li zahtjev ugovorenom paketu." },
  { naslov: "03 Potvrđujemo opseg", opis: "Ako zahvat izlazi iz paketa, prije rada dobivate procjenu i objašnjenje." },
  { naslov: "04 Izvršavamo zahvat", opis: "Radim dogovorenu izmjenu, popravak ili tehničku provjeru." },
  { naslov: "05 Šaljemo potvrdu", opis: "Dobivate sažetak napravljenog i preporuku ako je potreban sljedeći korak." },
];

export const studijeOdrzavanje = [
  {
    scena: "balaz",
    oznaka: "seo i održavanje",
    klijent: "Odvjetnički ured Balaž",
    veza: "/projekti/odvjetnicki-ured-balaz/",
    problem: "Opsežan uslužni sadržaj i lokacijske stranice moraju ostati vidljivi, a postojeći web pouzdan za posjetitelje.",
    rjesenje: "SEO i održavanje povezani su u jednu suradnju: praćenje važnih uslužnih i lokalnih stranica, tehničke provjere, redovita ažuriranja i provjera dostupnosti ključnih funkcionalnosti.",
    ishod: "Aktivna suradnja",
    ishodOpis: "kontinuirana tehnička briga nakon objave.",
  },
  {
    scena: "ducija",
    oznaka: "izrada web stranice, seo i održavanje",
    klijent: "Ducija",
    veza: "/projekti/ducija/",
    problem: "Izgraditi digitalnu prisutnost od nule za lokalnu uslugu kojoj trebaju jasna ponuda, bolja vidljivost i jednostavan put do upita.",
    rjesenje: "Novi web, SEO temelji za Osijek i okolicu te nastavak tehničke brige i razvoja nakon objave.",
    ishod: "Kontinuirani rast",
    ishodOpis: "posjeta i upita putem web stranice.",
  },
  {
    scena: "barisic",
    oznaka: "izrada web stranice, seo i početna google ads kampanja",
    klijent: "Barišić Plast",
    veza: "/projekti/barisic-plast/",
    problem: "Izgraditi novi web koji jasno predstavlja industrijsku uslugu, pokreće prve posjete i dugoročno dovodi relevantne organske upite.",
    rjesenje: "Novi web, početna Google Ads kampanja te SEO struktura i sadržaj koji su s vremenom preuzeli glavni dio vidljivosti.",
    ishod: "Organski kanal",
    ishodOpis: "danas donosi snažnu posjetu i redovite upite.",
  },
];

export const paketiCare = [
  {
    ime: "Care Basic",
    cijena: "35 € mjesečno",
    tablicaOpseg: "Ažuriranje WordPress sustava, teme i dodataka",
    opis: "Za jednostavne prezentacijske stranice koje se rijetko mijenjaju.",
    zaKoga: "osnovna preventivna briga",
    meta: [
      { k: "reakcija", v: "do 3 radna dana" },
      { k: "godišnje", v: "350 €" },
      { k: "ažuriranja", v: "jednom mjesečno" },
      { k: "backup", v: "jednom mjesečno, vanjski" },
      { k: "uključene izmjene", v: "nije uključeno" },
    ],
    opseg: [
      "Ažuriranje WordPress sustava, teme i dodataka",
      "Osnovna provjera funkcionalnosti",
      "Mjesečni sigurnosni pregled",
      "Provjera dostupnosti stranice",
      "Provjera kontakt obrasca",
      "Podrška putem e-maila",
    ],
  },
  {
    ime: "Care Plus",
    znacka: "najčešći odabir",
    cijena: "59 € mjesečno",
    tablicaOpseg: "Sve iz Care Basic paketa",
    opis: "Za poslovne webove koji redovito primaju upite i povremeno mijenjaju sadržaj.",
    zaKoga: "najčešći odabir za poslovni web",
    meta: [
      { k: "reakcija", v: "do 2 radna dana" },
      { k: "godišnje", v: "590 €" },
      { k: "ažuriranja", v: "dvaput mjesečno" },
      { k: "backup", v: "najmanje jednom tjedno" },
      { k: "uključene izmjene", v: "30 minuta mjesečno" },
    ],
    opseg: [
      "Sve iz Care Basic paketa",
      "Napredniji sigurnosni nadzor",
      "Zaštita od pokušaja neovlaštenog pristupa",
      "Provjera neispravnih poveznica",
      "Osnovna optimizacija baze podataka",
      "Provjera obrazaca i osnovnih performansi",
    ],
  },
  {
    ime: "Care Business",
    cijena: "99 € mjesečno",
    tablicaOpseg: "Sve iz Care Plus paketa",
    opis: "Za važne poslovne stranice, aktivne kampanje i webove koji se redovito nadograđuju.",
    zaKoga: "aktivan web s važnim konverzijama",
    meta: [
      { k: "reakcija", v: "do 1 radni dan" },
      { k: "godišnje", v: "990 €" },
      { k: "ažuriranja", v: "tjedna provjera" },
      { k: "backup", v: "dnevno" },
      { k: "uključene izmjene", v: "60 minuta mjesečno" },
    ],
    opseg: [
      "Sve iz Care Plus paketa",
      "Testiranje većih ažuriranja prije objave",
      "Napredni sigurnosni monitoring",
      "Provjera performansi",
      "Povremena optimizacija baze",
      "Provjera analitike i konverzija",
      "Mjesečni izvještaj i prioritetna podrška",
    ],
  },
  {
    ime: "Održavanje web shopa",
    cijena: "od 129 € mjesečno",
    tablicaOpseg: "Sigurnosni monitoring",
    opis: "Za WooCommerce trgovine kojima su narudžbe, plaćanje i dostava svakodnevno važni.",
    zaKoga: "aktivna online prodaja",
    meta: [
      { k: "reakcija", v: "do 1 radni dan" },
      { k: "godišnje", v: "od 1.290 €" },
      { k: "ažuriranja", v: "tjedna provjera" },
      { k: "backup", v: "dnevno" },
      { k: "uključene izmjene", v: "90 minuta mjesečno" },
    ],
    opseg: [
      "Sigurnosni monitoring",
      "Provjera košarice i blagajne",
      "Testna narudžba",
      "Provjera plaćanja i dostave",
      "Provjera transakcijskih e-mailova",
      "Provjera i optimizacija baze",
      "Provjera performansi i prioritetna podrška",
    ],
  },
];

export const paketiCareNapomena =
  "Hosting, premium licence, pretplate vanjskih servisa i postojeći tehnički problemi nisu uključeni ako nisu navedeni u pisanoj ponudi.";

export const pojedinacno = [
  {
    ime: "Satnice i prioritet",
    stavke: [
      { ime: "Standardni radni sat", cijena: "40 €" },
      { ime: "Prioritetni radni sat", cijena: "55 €" },
      { ime: "Minimalni pojedinačni zahvat", cijena: "25 €" },
      { ime: "Hitna intervencija izvan radnog vremena", cijena: "od 80 €" },
    ],
  },
  {
    ime: "Sigurnost i oporavak",
    stavke: [
      { ime: "Sigurnosni pregled stranice", cijena: "od 70 €" },
      { ime: "Uklanjanje zlonamjernog koda", cijena: "od 200 €" },
      { ime: "Oporavak hakirane stranice", cijena: "od 300 €" },
      { ime: "Vraćanje iz sigurnosne kopije", cijena: "od 70 €" },
    ],
  },
  {
    ime: "Tehnički popravci",
    stavke: [
      { ime: "Ažuriranje WordPress sustava", cijena: "od 50 €" },
      { ime: "Optimizacija brzine", cijena: "od 150 €" },
      { ime: "Popravak kontakt obrasca", cijena: "od 50 €" },
      { ime: "Problem sa slanjem e-pošte", cijena: "od 70 €" },
    ],
  },
];

export const pojedinacnoNapomena =
  "Postojeći problemi prvo se pregledavaju i procjenjuju. Hitnost ne proširuje automatski opseg mjesečnog paketa.";

export const zasto = [
  { naslov: "01 Izravna komunikacija", opis: "Zahtjev ne prolazi kroz više odjela, nego dolazi osobi koja razumije tehnički kontekst weba." },
  { naslov: "02 Poznat opseg", opis: "Paket, uključeno vrijeme i očekivano vrijeme reakcije jasno su definirani prije početka." },
  { naslov: "03 Razumljive povratne informacije", opis: "Objašnjavam što je napravljeno i kada problem zahtijeva zaseban, veći zahvat." },
  { naslov: "04 Dokumentirane aktivnosti", opis: "Napredniji paket uključuje mjesečni pregled napravljenih provjera i važnih preporuka." },
  { naslov: "05 Šira tehnička perspektiva", opis: "Održavanje povezujem s razvojem, performansama, SEO temeljima i stvarnim poslovnim ciljem weba." },
];

export const pitanjaCare = [
  { pitanje: "Što je uključeno u mjesečno održavanje?", odgovor: "Opseg ovisi o paketu. Svi paketi uključuju ažuriranja, sigurnosne kopije, tehničke provjere i podršku, dok napredniji paketi dodaju češće provjere, sadržajne izmjene, izvještavanje i prioritetnu reakciju." },
  { pitanje: "Koliko brzo reagirate na zahtjev?", odgovor: "Care Basic ima vrijeme reakcije do tri radna dana, Care Plus do dva radna dana, a Care Business i održavanje web shopa do jednog radnog dana." },
  { pitanje: "Znači li vrijeme reakcije da će problem tada biti riješen?", odgovor: "Ne nužno. Vrijeme reakcije označava kada započinjem pregled zahtjeva. Vrijeme rješavanja ovisi o uzroku, opsegu i dostupnosti vanjskih sustava." },
  { pitanje: "Što se smatra hitnim slučajem?", odgovor: "Nedostupan web, neispravna blagajna ili ozbiljan sigurnosni problem mogu zahtijevati prioritetnu intervenciju. Dostupnost i cijena hitnog rada potvrđuju se prije zahvata." },
  { pitanje: "Gdje se čuvaju sigurnosne kopije?", odgovor: "Paketi uključuju vanjske sigurnosne kopije kako se oporavak ne bi oslanjao samo na isti hosting. Točna lokacija i pravila čuvanja definiraju se prema tehničkom okruženju." },
  { pitanje: "Jesu li sadržajne izmjene uključene?", odgovor: "Care Plus uključuje 30 minuta, Care Business 60 minuta, a održavanje web shopa 90 minuta sadržajnih ili tehničkih izmjena mjesečno. Care Basic ne uključuje izmjene." },
  { pitanje: "Prenosi li se neiskorišteno vrijeme u sljedeći mjesec?", odgovor: "Ne. Neiskorišteno vrijeme iz mjesečnog paketa ne prenosi se u sljedeći mjesec." },
  { pitanje: "Jesu li hosting i licence uključeni?", odgovor: "Nisu, osim ako je to izričito navedeno u individualnoj ponudi. Hosting, premium licence i pretplate vanjskih servisa obračunavaju se zasebno." },
  { pitanje: "Možete li preuzeti već hakiranu stranicu?", odgovor: "Mogu prvo napraviti pregled i procjenu. Uklanjanje zlonamjernog koda i oporavak hakirane stranice zasebni su zahvati i nisu automatski uključeni u mjesečni paket." },
  { pitanje: "Što ako web već ima tehničke probleme?", odgovor: "Prije početka održavanja pregledavam postojeće stanje. Problemi koji su postojali prije ugovaranja procjenjuju se i rješavaju kao početni ili zasebni zahvat." },
  { pitanje: "Mogu li otkazati mjesečni paket?", odgovor: "Uvjeti trajanja i otkazivanja navode se u pisanoj ponudi prije početka suradnje. Godišnja cijena vrijedi za unaprijed dogovoreno godišnje plaćanje." },
  { pitanje: "Održavate li WooCommerce trgovine?", odgovor: "Da. Poseban paket od 129 € mjesečno uključuje provjeru košarice, blagajne, testnu narudžbu, plaćanje, dostavu, transakcijske poruke i 90 minuta izmjena." },
  { pitanje: "Je li održavanje web stranice isto što i SEO optimizacija?", odgovor: "Ne. Održavanje obuhvaća tehničke provjere, ažuriranja, sigurnosne kopije i podršku prema paketu. SEO optimizacija bavi se vidljivošću, strukturom i sadržajem za relevantne pretrage. Usluge se mogu nadopunjavati, ali mjesečno održavanje samo po sebi ne uključuje kontinuirani SEO rad." },
];

export const nastavakCare = [
  { href: "/izrada-web-stranica-cijena/", scena: "stranice", naslov: "Izrada web stranica", opis: "Kada postojeći web više nije dovoljno stabilna osnova i treba planski redizajn ili novu izvedbu." },
  { href: "/seo-optimizacija-cijena/", scena: "seo", naslov: "SEO optimizacija", opis: "Tehničku stabilnost povežite sa sadržajem, vidljivošću i kontinuiranim organskim rastom." },
  { href: "/izrada-web-trgovina/", scena: "shop", naslov: "Izrada web trgovina", opis: "Za WooCommerce prodajni sustav koji tek treba planirati, razviti ili ozbiljnije obnoviti." },
];
