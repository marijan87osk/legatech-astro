---
layout: ../../layouts/Clanak.astro
naslov: "Zašto je dobar hosting važan za web stranicu?"
opis: "Hosting je infrastruktura na kojoj vaša web stranica živi. Korisnik ga ne vidi. Ne zna koji server koristite, koliko memorije imate ni kako je konfiguriran…"
kategorija: "Izrada web stranica"
datum: "2026-08-30"
datumPrikaz: "30. kolovoza 2026."
citanje: "4 min čitanja"
---

Pošaljete newsletter za akciju u web trgovini. Naslovnica i stranice proizvoda rade, a kupac zapne kad krene platiti. Upravo se tada vidi što hosting treba podnijeti. Stranica proizvoda može biti unaprijed pripremljena, dok naplata od poslužitelja traži da obradi baš tu košaricu i narudžbu.

**Hosting osigurava prostor i računalne resurse potrebne da se web može otvoriti i koristiti.** Utječe na to koliko brzo poslužitelj odgovara, kako web podnosi skok posjeta i koliko se lako može vratiti nakon kvara. Zato pri odabiru gledajte što ljudi na webu stvarno rade, od čitanja i slanja upita do naručivanja i plaćanja. Stabilan web u tim trenucima pomaže [izgraditi povjerenje](/blog/kako-izgraditi-povjerenje-na-webu/).

## Kako hosting utječe na brzinu?

Kad otvorite stranicu, preglednik šalje zahtjev i čeka prvi dio odgovora. To se vrijeme zove **TTFB** (*Time to First Byte*). U njega ulazi i vrijeme potrebno za povezivanje s poslužiteljem. Ako se stranica generira pri svakom posjetu, dio čekanja može nastati i dok aplikacija dohvaća podatke iz baze. Zato dulji TTFB daje razlog za provjeru mreže, poslužitelja i aplikacije. [Dokumentacija za TTFB](https://web.dev/articles/ttfb)

Kad prvi odgovor stigne brzo, a na glavnu sliku i dalje čekate, pogledajte koliko je velika i kada je preglednik počinje učitavati. Tu ćete više saznati pregledom učitavanja stranice nego čitanjem specifikacija hosting paketa. [Kako brzina weba utječe na korisnike i SEO](/blog/brzina-web-stranice/) · [Kako optimizirati slike za web](/blog/optimizacija-slika-za-web/)

## Koji tip hostinga odgovara kojem webu?

| Vrsta | Što dobivate i kada to ima smisla |
| --- | --- |
| Dijeljeni hosting (*shared hosting*) | Više korisnika dijeli isti poslužitelj. Za manji poslovni web ili blog često je dovoljan paket s jasnim ograničenjima i dostupnom podrškom. |
| VPS | Dobivate svoje virtualno okruženje i više izbora u konfiguraciji. Provjerite dodijeljene resurse i tko održava poslužitelj. |
| Namjenski poslužitelj | Fizički poslužitelj rezerviran je za vaš sustav. Ima smisla kad projekt traži veće resurse ili posebnu konfiguraciju. |
| Upravljani hosting (*managed hosting*) | Pružatelj preuzima ugovoreni dio održavanja. Provjerite pokriva li to ažuriranja poslužitelja, sigurnosne kopije, nadzor i pomoć pri vraćanju weba. Takva usluga može se nuditi i uz dijeljeni hosting ili VPS. |

Za WordPress provjerite podržava li pružatelj aktualnu verziju PHP-a koja odgovara vašoj instalaciji i možete li nadogradnje testirati na probnoj kopiji (*staging*). Ako imate trgovinu, pitajte kako paket podnosi više istodobnih zahtjeva tijekom akcije. Broj posjeta daje dio slike. Važno je i koliko ljudi u istom trenutku pretražuje proizvode, mijenja košaricu ili plaća. [Zahtjevi za WordPress hosting](https://wordpress.org/about/requirements/) · [Izrada web trgovina](/izrada-web-trgovina/)

Predmemorija (*cache*) može isporučiti već pripremljenu javnu stranicu bez ponovnog generiranja. CDN može isporučiti slike, fontove i druge datoteke s bliže lokacije. Kod košarice i naplate odgovori ovise o kupcu i njegovoj narudžbi. WooCommerce za te stranice preporučuje izuzeće iz uobičajenog predmemoriranja stranica. [WooCommerce upute za cache](https://developer.woocommerce.com/docs/best-practices/performance/configuring-caching-plugins)

## Što se događa kad nešto stane?

Pitajte kako pružatelj mjeri dostupnost i tko prima obavijest kad web prestane odgovarati. Za trgovinu vrijedi dogovoriti i provjeru kupnje. Naslovnica može raditi dok naplata vraća pogrešku. Ako se greške poslužitelja ponavljaju, mogu usporiti i Googleovo dohvaćanje stranica. [Googleove upute o pogreškama poslužitelja](https://developers.google.com/crawling/docs/troubleshooting/http-status-codes)

Za sigurnosne kopije provjerite koliko se često rade, koliko se dugo čuvaju i pokrivaju li i datoteke i bazu. Pitajte tko može vratiti web i koliko biste novih narudžbi ili izmjena mogli izgubiti vraćanjem posljednje kopije. Za poslovno važan web korisna je i kopija pohranjena izvan usluge na kojoj je web. Dogovorite tko provjerava može li se iz nje vratiti stranica. [Održavanje web stranica](/odrzavanje-web-stranica/)

Prije ugovaranja saznajte tko obnavlja HTTPS certifikat i što podrška preuzima kad nešto prestane raditi. Pružatelj može provjeriti poslužitelj i dostupne resurse. Za grešku u dodatku ili kodu možda ćete trebati osobu koja održava web. Ako selite postojeću stranicu, provjerite kako ćete preuzeti datoteke i bazu te gdje su vam domena i poslovni e-mail. E-mail može biti kod drugog pružatelja, pa ga pri preseljenju weba treba uzeti u obzir.

## Kako provjeriti treba li jači paket?

Izmjerite stranicu na kojoj imate problem. Ako trgovina zapinje pri naplati, test naslovnice daje samo dio odgovora. Zabilježite adresu, vrijeme i radnju nakon koje se greška pojavila. Ponovite provjeru i pitajte podršku jesu li tada bila dosegnuta ograničenja procesora, memorije ili broja istodobnih zahtjeva. Ako prvi odgovor stiže brzo, provjerite slike i skripte koje se učitavaju poslije njega. [Što su Core Web Vitals?](/blog/core-web-vitals/) · [Zašto Lighthouse ocjena može biti loša i kad je web brz](/blog/zasto-je-lighthouse-rezultat-los/)

Ako web redovito doseže granice paketa, pitajte što se dobiva nadogradnjom i može li se napraviti bez preseljenja. Kod novog weba te odluke donesite dok dogovarate funkcije koje trebaju raditi na dan objave. Za malu stranicu može biti dovoljan jednostavan paket. Za trgovinu je važnije unaprijed znati kako će podnijeti akciju i tko će reagirati ako naplata stane. [Kako izgleda proces izrade web stranice](/blog/proces-izrade-web-stranice/) · [Što utječe na cijenu web stranice?](/blog/sto-utjece-na-cijenu-web-stranice/) · [Paketi i cijene izrade web stranica](/izrada-web-stranica-cijena/)
