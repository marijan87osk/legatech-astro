// Sadržaj stranice "Izrada web trgovina".
// Preuzeto s legatech.hr/izrada-web-trgovina/.

export const stranica = {
  crumb: "izrada web trgovina",
  naslov: "Izrada web trgovina – WooCommerce od 1.500 € | Legatech",
  opis:
    "Izrada web trgovina u WooCommerceu: pregledan katalog, jednostavna kupnja, plaćanje i dostava. Paketi od 1.500 €.",
  h1: "Izrada web trgovina koje",
  h1Naglasak: "kupcima olakšavaju kupnju.",
  lede:
    "Planiram i izrađujem WooCommerce trgovine s preglednim katalogom, jednostavnom kupnjom i administracijom koju možete koristiti.",
  cijenaOznaka: "početna cijena",
  cijena: "Od 1.500 €",
  cijenaNapomena: "Konačna cijena ovisi o katalogu, integracijama i funkcionalnostima.",
};

export const ocekivanja = [
  { naslov: "01 Pouzdana kupnja", opis: "Katalog, košarica i blagajna testiraju se kao jedan povezan prodajni proces." },
  { naslov: "02 Jasna administracija", opis: "Proizvodi, zalihe i narudžbe strukturirani su za svakodnevno upravljanje." },
  { naslov: "03 Edukacija i podrška", opis: "Svaki paket uključuje edukaciju i početno razdoblje tehničke podrške nakon objave." },
];

export const ocekivanjaNapomena =
  "Naknade pružatelja plaćanja, licence, pretplate i drugi vanjski troškovi nisu uključeni ako nisu izričito navedeni.";

export const zaKoga = [
  { naslov: "01 Prvi put pokrećete online prodaju", opis: "Trebate jasan put od pripreme proizvoda do prve uspješne narudžbe." },
  { naslov: "02 Narudžbe još primate ručno", opis: "Poruke, tablice i telefonske narudžbe oduzimaju vrijeme i povećavaju mogućnost pogreške." },
  { naslov: "03 Postojeći shop izgleda zastarjelo", opis: "Trgovina više ne predstavlja kvalitetu ponude niti ostavlja dovoljno povjerenja prije plaćanja." },
  { naslov: "04 Kupnja na mobitelu je naporna", opis: "Kategorije, proizvodi, košarica ili blagajna otežavaju kupnju na uređaju koji kupci najčešće koriste." },
  { naslov: "05 Administracija je prekomplicirana", opis: "Upravljanje proizvodima, zalihama i narudžbama stvara nepotrebno operativno opterećenje." },
  { naslov: "06 Trebate naprednije integracije", opis: "Plaćanje, dostava, računi ili vanjski poslovni sustavi trebaju raditi kao povezana cjelina." },
];

export const problemi = [
  { naslov: "Kupci se gube u katalogu", opis: "Kategorije, filtre i pretraživanje organiziram prema načinu na koji kupci uspoređuju i biraju proizvode.", oznaka: "01 · katalog i navigacija" },
  { naslov: "Mobilna kupnja traži previše truda", opis: "Prioritet dajem čitljivim informacijama, velikim dodirnim zonama i kratkom putu od proizvoda do dovršene narudžbe.", oznaka: "02 · mobilna kupnja" },
  { naslov: "Spore stranice proizvoda prekidaju kupnju", opis: "Optimiziram fotografije, kod i učitavanje ključnog sadržaja kako bi pregledavanje trgovine ostalo brzo i stabilno.", oznaka: "03 · brzina" },
  { naslov: "Košarica skriva važne informacije", opis: "Jasno prikazujem proizvode, količine, popuste i očekivani trošak prije nego što kupac prijeđe na blagajnu.", oznaka: "04 · košarica" },
  { naslov: "Blagajna ima previše koraka i nejasnoća", opis: "Uklanjam nepotrebna polja i jasno objašnjavam plaćanje, dostavu, privatnost i završnu potvrdu narudžbe.", oznaka: "05 · blagajna" },
  { naslov: "Plaćanje i dostava ne prate način poslovanja", opis: "Postavljam dogovorene metode i pravila, a složenije pružatelje i dostavne sustave povezujem kao dodatne integracije.", oznaka: "06 · plaćanje i dostava" },
  { naslov: "Svaka izmjena proizvoda postaje tehnički zadatak", opis: "Strukturu proizvoda i varijacija postavljam dosljedno te kroz edukaciju prolazimo svakodnevne administrativne zadatke.", oznaka: "07 · administracija" },
];

export const dobivate = [
  { naslov: "01 Plan i struktura trgovine", opis: "Ponudu, kupce i prodajni proces pretvaramo u jasan opseg, kategorije i funkcionalnosti.", oznaka: "odluke prije razvoja" },
  { naslov: "02 Katalog i proizvodi", opis: "Kategorije, varijacije, filteri i podaci o proizvodima dobivaju dosljednu strukturu.", oznaka: "lakše pronalaženje i upravljanje" },
  { naslov: "03 Responzivna kupnja", opis: "Ključne radnje prilagođavam mobitelu, tabletu i računalu bez skrivenih prepreka.", oznaka: "kupnja na svakom uređaju" },
  { naslov: "04 Košarica i blagajna", opis: "Proces kupnje jasno prikazuje proizvode, cijenu, dostavu, plaćanje i potvrdu narudžbe.", oznaka: "manje nejasnoća prije plaćanja" },
  { naslov: "05 Analitika, SEO i sigurnost", opis: "Mjerenje prodaje, tehnički SEO, performanse i osnovna zaštita ulaze u temelj trgovine.", oznaka: "spremno za mjerenje i rast" },
  { naslov: "06 Objava, edukacija i podrška", opis: "Provodimo testnu kupnju, objavljujemo trgovinu i prolazimo upravljanje narudžbama i sadržajem.", oznaka: "predaja bez nagađanja" },
];

export const katalog = [
  {
    naslov: "Kategorije",
    lista: ["Glavne kategorije", "Potkategorije", "Istaknute kolekcije"],
    ishod: "Grupe proizvoda prate način pretraživanja i usporedbe, a ne samo internu organizaciju skladišta.",
    oznaka: "01 / struktura",
  },
  {
    naslov: "Proizvod",
    lista: ["Jednostavni proizvodi", "Varijacije", "Povezani proizvodi"],
    ishod: "Naziv, fotografije, opis, cijena, dostupnost i dostava odgovaraju na pitanja prije kupnje.",
    oznaka: "02 / podaci",
  },
  {
    naslov: "Pronalaženje",
    lista: ["Filteri", "Pretraživanje", "Sortiranje"],
    ishod: "Filteri i tražilica smanjuju broj koraka kada katalog postane veći ili složeniji.",
    oznaka: "03 / snalaženje",
  },
  {
    naslov: "Operativa",
    lista: ["Zalihe", "Narudžbe", "Statusi i e-mailovi"],
    ishod: "Zalihe, statusi i narudžbe postavljaju se tako da svakodnevni rad ostane razumljiv.",
    oznaka: "04 / svakodnevni rad",
  },
];

export const putStupci = ["Kupac treba", "Trgovina odgovara", "Poslovna vrijednost"];

export const put = [
  {
    ime: "01 Kategorija · pronalazak",
    vrijednosti: [
      "Kupac želi brzo suziti izbor bez otvaranja desetaka proizvoda.",
      "Jasna navigacija, relevantni filtri i čitljiv pregled proizvoda.",
      "Veća mogućnost da pravi proizvod uđe u uži izbor.",
    ],
  },
  {
    ime: "02 Proizvod · odluka",
    vrijednosti: [
      "Prije dodavanja u košaricu kupac treba razumjeti vrijednost, cijenu, dostupnost i dostavu.",
      "Snažne fotografije, korisne informacije, jasne varijacije i vidljiva akcija kupnje.",
      "Manje pitanja i sigurnija odluka o kupnji.",
    ],
  },
  {
    ime: "03 Košarica · provjera",
    vrijednosti: [
      "Kupac želi potvrditi proizvode, količine, popuste i očekivani trošak.",
      "Pregledna košarica s mogućnošću jednostavne izmjene prije blagajne.",
      "Manje iznenađenja i prekida prije završnog koraka.",
    ],
  },
  {
    ime: "04 Blagajna · plaćanje",
    vrijednosti: [
      "Kupac želi sigurno završiti narudžbu bez nepotrebnih polja i nejasnih uvjeta.",
      "Kratak obrazac, jasna dostava, dostupna plaćanja i razumljiv sažetak narudžbe.",
      "Veća vjerojatnost dovršene kupnje.",
    ],
  },
  {
    ime: "05 Potvrda · povjerenje",
    vrijednosti: [
      "Nakon plaćanja kupac mora znati je li narudžba zaprimljena i što slijedi.",
      "Jasna potvrda, status narudžbe i pouzdane transakcijske e-mail poruke.",
      "Manje upita podršci i bolji dojam nakon kupnje.",
    ],
  },
];

export const sustavi = [
  {
    naslov: "Plaćanje",
    lista: ["Kartično plaćanje", "Stripe", "PayPal", "KEKS Pay ili slični sustavi"],
    ishod: "Pouzeće, bankovna uplata i dogovoreni sustavi online plaćanja.",
    oznaka: "osnovno uključeno prema paketu",
  },
  {
    naslov: "Dostava",
    lista: ["Lokalno preuzimanje", "Dostavne službe", "Paketomati", "Automatske naljepnice"],
    ishod: "Načini dostave, prag besplatne dostave i naprednija pravila prema lokaciji, težini ili vrijednosti.",
    oznaka: "pravila uključena, vanjske integracije dodatno",
  },
  {
    naslov: "Računi i poslovni sustavi",
    lista: ["Računi", "Fiskalizacija i eRačun", "Računovodstveni program", "ERP"],
    ishod: "Povezivanje trgovine s procesima koji se nastavljaju nakon narudžbe.",
    oznaka: "dodatno ugovorene integracije",
  },
  {
    naslov: "Prodaja i automatizacija",
    lista: ["Kuponi", "Napuštena košarica", "Newsletter i CRM", "B2B cijene"],
    ishod: "Funkcionalnosti koje podržavaju ponovnu kupnju, promocije i segmentirane ponude.",
    oznaka: "prema potrebama i paketu",
  },
];

export const seoShop = [
  { naslov: "01 Struktura kategorija", opis: "Kategorije ciljaju jasne skupine proizvoda i povezuju se s relevantnim dijelovima kataloga." },
  { naslov: "02 SEO proizvoda", opis: "Naslovi, opisi, fotografije i strukturirani podaci pomažu razumijevanju pojedinog proizvoda." },
  { naslov: "03 Tehnički SEO", opis: "Indeksiranje, kanonske adrese, filteri i duplicirani sadržaj planiraju se prije nego katalog naraste." },
  { naslov: "04 Performanse", opis: "Brže učitavanje podržava iskustvo kupnje i tehničku kvalitetu trgovine." },
  { naslov: "05 Interno povezivanje", opis: "Kategorije, proizvodi, vodiči i povezane stavke grade razumljivu tematsku cjelinu." },
  { naslov: "06 Merchant Center", opis: "Shop Business uključuje povezivanje s Google Merchant Centerom prema dostupnim podacima o proizvodima." },
];

export const studijeShop = [
  {
    scena: "krie",
    oznaka: "custom dvojezična web trgovina",
    klijent: "KRIÉ",
    veza: "/projekti/krie-design/",
    problem: "Zamijeniti postojeći shop novom trgovinom koja bolje predstavlja brend, kolekcije i međunarodnu prodaju.",
    rjesenje: "Custom dizajn, migracija i unos proizvoda, hrvatska i engleska verzija, Monri WSPay te domaća i međunarodna dostava.",
    ishod: "Cjelovit shop",
    ishodOpis: "na hrvatskom i engleskom jeziku.",
  },
];

export const proces = [
  { naslov: "01 Ciljevi i katalog", opis: "Upoznajemo ponudu, kupce, način prodaje i opseg proizvoda." },
  { naslov: "02 Struktura trgovine", opis: "Dogovaramo kategorije, podatke, funkcionalnosti i potrebne materijale." },
  { naslov: "03 UX i dizajn", opis: "Oblikujemo ključne točke kupovnog puta i vizualni smjer trgovine." },
  { naslov: "04 Razvoj", opis: "Izrađujem responzivan WooCommerce shop i dogovorene predloške." },
  { naslov: "05 Proizvodi i integracije", opis: "Postavljam uključene proizvode, varijacije i dogovorena povezivanja." },
  { naslov: "06 Plaćanje i dostava", opis: "Konfiguriram metode, pravila i transakcijske poruke." },
  { naslov: "07 Testna kupnja", opis: "Provjeravamo katalog, košaricu, blagajnu, e-mailove, plaćanje i dostavu." },
  { naslov: "08 Objava i edukacija", opis: "Objavljujemo trgovinu, prolazimo upravljanje i ostajem dostupan za podršku." },
];

export const paketiShop = [
  {
    ime: "Shop Start",
    cijena: "Od 1.500 €",
    tablicaOpseg: "WooCommerce trgovina s do 20 jednostavnih proizvoda i 5 kategorija",
    opis: "Za manje trgovine koje žele započeti online prodaju s jednostavnim katalogom proizvoda.",
    zaKoga: "prvi web shop s jasnim osnovnim prodajnim procesom",
    meta: [
      { k: "korekcije", v: "1 runda" },
      { k: "edukacija", v: "90 minuta" },
      { k: "podrška", v: "30 dana" },
    ],
    opseg: [
      "WooCommerce trgovina s do 20 jednostavnih proizvoda i 5 kategorija",
      "Početna stranica, kategorije, proizvodi, košarica, blagajna i korisnički račun",
      "Upravljanje zalihama, narudžbama, cijenama i poreznim pravilima",
      "Pouzeće, bankovna uplata i jedna osnovna integracija online plaćanja",
      "Do dva načina dostave i osnovni kuponi",
      "Automatske e-mail poruke kupcima i responzivan dizajn",
      "Osnovni SEO kategorija i proizvoda te Google Analytics",
      "Osnovno e-commerce mjerenje, brzina i sigurnosne postavke",
    ],
  },
  {
    ime: "Shop Business",
    znacka: "najčešći odabir",
    cijena: "Od 2.200 €",
    tablicaOpseg: "Sve iz paketa Shop Start, do 75 proizvoda i 12 kategorija",
    opis: "Za trgovine s većim brojem proizvoda, varijacijama i naprednijim mogućnostima prodaje.",
    zaKoga: "aktivna trgovina kojoj trebaju bolji katalog, promocije i mjerenje",
    meta: [
      { k: "korekcije", v: "2 runde" },
      { k: "edukacija", v: "2 sata" },
      { k: "podrška", v: "30 dana prioritetno" },
    ],
    opseg: [
      "Sve iz paketa Shop Start, do 75 proizvoda i 12 kategorija",
      "Proizvodi s varijacijama, napredniji filteri i tražilica",
      "Do dva sustava plaćanja i tri načina dostave",
      "Besplatna dostava prema vrijednosti košarice i napredni kuponi",
      "Povezani proizvodi, liste želja i recenzije",
      "Prilagodba transakcijskih e-mailova i osnovni uvoz iz tablice",
      "Napredno e-commerce mjerenje i Google Merchant Center",
      "SEO glavnih kategorija i naprednija optimizacija brzine",
    ],
  },
  {
    ime: "Shop Advanced",
    cijena: "Od 3.300 €",
    tablicaOpseg: "Sve iz paketa Shop Business i do 250 proizvoda putem pripremljenog uvoza",
    opis: "Za ozbiljnije trgovine koje trebaju veći katalog, napredne integracije i prilagođen prodajni proces.",
    zaKoga: "veći katalog, složenija pravila i povezivanje poslovnih sustava",
    meta: [
      { k: "korekcije", v: "3 runde" },
      { k: "edukacija", v: "3 sata" },
      { k: "podrška", v: "60 dana prioritetno" },
    ],
    opseg: [
      "Sve iz paketa Shop Business i do 250 proizvoda putem pripremljenog uvoza",
      "Napredni proizvodi, varijacije i prilagođen prikaz kategorija i proizvoda",
      "Optimizirana košarica, blagajna, filtriranje i pretraživanje",
      "Automatizacija napuštene košarice i segmentirani popusti",
      "Napredna pravila dostave",
      "Priprema za višejezičnost i B2B prodaju",
      "Integracija jednog vanjskog sustava u opsegu do 8 radnih sati",
      "Napredna analitika, optimizacija konverzija i tehnički SEO",
    ],
  },
];

export const paketiShopNapomena =
  "Troškovi kartičnog plaćanja, provizije, licence i naknade vanjskih pružatelja nisu uključeni. Konačna ponuda definira stvarni opseg.";

export const faktori = [
  { naslov: "01 Broj proizvoda", opis: "Veći katalog traži pripremu podataka, dosljednu strukturu i često automatiziran uvoz." },
  { naslov: "02 Složenost proizvoda", opis: "Varijacije, personalizacija, pretplate i B2B cijene povećavaju opseg planiranja i testiranja." },
  { naslov: "03 Sadržaj i fotografije", opis: "Unos, obrada fotografija i pisanje opisa ugovaraju se prema količini i pripremljenosti materijala." },
  { naslov: "04 Plaćanje i računi", opis: "Svaki pružatelj ima vlastite tehničke uvjete, naknade, certifikate i licence." },
  { naslov: "05 Dostava", opis: "Paketomati, kurirske službe i složena pravila dostave zahtijevaju dodatnu konfiguraciju ili integraciju." },
  { naslov: "06 Integracije", opis: "Računovodstvo, ERP, skladište i drugi sustavi ovise o dostupnom API-ju i stvarnom opsegu povezivanja." },
  { naslov: "07 Migracija", opis: "Prijenos proizvoda, kupaca i narudžbi ovisi o kvaliteti i strukturi postojećih podataka." },
  { naslov: "08 Jezici i funkcionalnosti", opis: "Višejezičnost i funkcionalnosti po mjeri definiraju se kao zaseban dio ponude." },
];

export const zasto = [
  { naslov: "01 Izravna suradnja", opis: "Razgovarate s osobom koja razumije i dizajn kupovnog puta i tehničku izvedbu trgovine." },
  { naslov: "02 Jasan opseg", opis: "Prije početka znate broj proizvoda, uključene metode, integracije, korekcije, edukaciju i podršku." },
  { naslov: "03 Mobilna kupnja kao prioritet", opis: "Katalog, proizvod, košarica i blagajna planiraju se za uređaj koji kupci najčešće koriste." },
  { naslov: "04 SEO ugrađen u strukturu", opis: "Kategorije, proizvodi, performanse i tehnički temelji nisu naknadni dodatak." },
  { naslov: "05 Edukacija i podrška", opis: "Dobivate vrijeme za edukaciju i dogovoreno razdoblje podrške nakon objave." },
];

export const pitanjaShop = [
  { pitanje: "Koliko košta izrada web trgovine?", odgovor: "Shop Start počinje od 1.500 €, Shop Business od 2.200 €, a Shop Advanced od 3.300 €. Konačna cijena ovisi o proizvodima, plaćanju, dostavi, sadržaju, integracijama i funkcionalnostima." },
  { pitanje: "Koliko traje izrada web trgovine?", odgovor: "Rok se određuje individualnom ponudom nakon pregleda kataloga, materijala, načina plaćanja, dostave i integracija. Rok počinje nakon predujma, dostave potrebnih materijala i potvrde strukture." },
  { pitanje: "Zašto koristite WooCommerce?", odgovor: "WooCommerce je fleksibilan sustav za WordPress trgovine koji podržava proizvode, narudžbe, kupone, plaćanje, dostavu i velik broj poslovnih integracija. Konačna arhitektura uvijek ovisi o stvarnim potrebama trgovine." },
  { pitanje: "Tko unosi proizvode?", odgovor: "Svaki paket uključuje dogovoreni broj proizvoda. Dodatni unos, priprema tablice, migracija, fotografije i SEO opisi obračunavaju se prema detaljnom cjeniku." },
  { pitanje: "Moram li imati pripremljene fotografije i opise?", odgovor: "Klijent dostavlja podatke, opise i fotografije. Mogu dodatno ponuditi obradu fotografija, pisanje opisa i pripremu podataka za uvoz." },
  { pitanje: "Koje načine plaćanja mogu ponuditi?", odgovor: "Paketi mogu uključivati pouzeće, bankovnu uplatu i dogovoreni broj online sustava plaćanja. Naknade, licence i uvjeti vanjskih pružatelja nisu uključeni u cijenu izrade." },
  { pitanje: "Možete li povezati dostavnu službu ili paketomate?", odgovor: "Da, kada odabrani pružatelj omogućuje odgovarajuću integraciju. Povezivanje dostavne službe, paketomata i automatskih naljepnica obračunava se kao dodatna opcija." },
  { pitanje: "Uključujete li fiskalizaciju, eRačun ili računovodstvo?", odgovor: "Takva povezivanja nisu dio osnovnog paketa. Mogu se ugovoriti zasebno nakon provjere sustava, dostupnih integracija i stvarnog opsega." },
  { pitanje: "Hoće li trgovina biti optimizirana za Google?", odgovor: "Svi paketi uključuju osnovne SEO temelje, a viši paketi proširuju optimizaciju kategorija, mjerenje i tehnički SEO. Kontinuirani rast dostupan je kroz zasebnu SEO uslugu." },
  { pitanje: "Što se događa nakon objave?", odgovor: "Paketi uključuju 30 ili 60 dana tehničke podrške. Za redovita ažuriranja, sigurnosne kopije, testne narudžbe i izmjene dostupan je paket održavanja web shopa." },
  { pitanje: "Tko je vlasnik trgovine?", odgovor: "Nakon podmirenja ugovorenog iznosa dobivate dogovorene pristupe i vlasništvo nad isporučenom trgovinom u okviru pisane ponude." },
  { pitanje: "Koji vanjski troškovi nisu uključeni?", odgovor: "Nisu uključene naknade za kartično plaćanje, licence, pretplate, domena, hosting, premium dodaci, profesionalne fotografije, prijevodi i drugi troškovi vanjskih pružatelja." },
  { pitanje: "Trebam li web trgovinu ili poslovnu web stranicu?", odgovor: "Web trgovina ima smisla kada kupac treba birati proizvode, dodati ih u košaricu i dovršiti narudžbu kroz blagajnu. Ako predstavljate usluge i želite da posjetitelj pošalje upit, često je dovoljna poslovna web stranica s kontaktnim obrascem. Odabir ovisi o načinu prodaje i potrebnim funkcionalnostima." },
];

export const nastavakShop = [
  { href: "/seo-optimizacija-cijena/", scena: "seo", naslov: "SEO optimizacija", opis: "Kontinuirano gradite organsku vidljivost kategorija, proizvoda i korisnog sadržaja." },
  { href: "/odrzavanje-web-stranica/", scena: "odrzavanje", naslov: "Održavanje web stranica", opis: "Redovite sigurnosne kopije, testne narudžbe, ažuriranja i tehnička podrška za WooCommerce." },
  { href: "/izrada-web-stranica-cijena/", scena: "stranice", naslov: "Izrada web stranica", opis: "Kada poslovna prezentacija i usluge trebaju biti odvojene od kataloga i online kupnje." },
];
