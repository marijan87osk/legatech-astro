// Radovi. Jedan projekt = jedan unos. Redoslijed ovdje je redoslijed na stranici.
// "klijent" je ime koje se vrti u traci klijenata iznad radova.
// "scena" je naziv 3D prizora koji main.js iscrtava sitnim kvadratićima.

export const projekti = [
  {
    id: "rumalu",
    klijent: "Rumalu",
    tab: { ime: "Rumalu", datoteka: "wordpress.md" },
    naslov: "SEO i prijenos na",
    naglasak: "WordPress.",
    meta: "# Rumalu · kozmetički salon, Osijek",
    opis: "Statična stranica salona prebačena je na WordPress, a uz prijenos je odrađen i SEO.",
    kv: [
      { k: "vrsta", v: "prijenos na WordPress, SEO" },
      { k: "mjesto", v: "Osijek" },
    ],
    link: { href: "https://rumalu.hr/", tekst: "rumalu.hr" },
    scena: "rumalu",
  },
  {
    id: "ducija",
    klijent: "Ducija",
    tab: { ime: "Ducija", datoteka: "stranica.md" },
    naslov: "Nova stranica",
    naglasak: "od nule.",
    meta: "# Ducija · najam šatora i opreme za proslave, Antunovac",
    opis: "Stranica za najam šatora i opreme za proslave, izrađena od nule, uz SEO.",
    kv: [
      { k: "vrsta", v: "nova stranica, SEO" },
      { k: "mjesto", v: "Antunovac, okolica Osijeka" },
    ],
    link: { href: "https://ducija.hr/", tekst: "ducija.hr" },
    scena: "ducija",
  },
  {
    id: "barisic",
    klijent: "Barišić",
    tab: { ime: "Barišić", datoteka: "stranica.md" },
    naslov: "Nova stranica",
    naglasak: "i SEO.",
    meta: "# Barišić · plastifikacija metala, Sisak",
    opis: "Stranica za plastifikaciju metala, izrađena od nule, uz SEO.",
    kv: [
      { k: "vrsta", v: "nova stranica, SEO" },
      { k: "mjesto", v: "Sisak" },
    ],
    link: { href: "https://barisic-plast.com/", tekst: "barisic-plast.com" },
    scena: "barisic",
  },
  {
    id: "balaz",
    klijent: "Odvjetnički ured Balaž",
    tab: { ime: "Balaž", datoteka: "seo.md" },
    naslov: "SEO za",
    naglasak: "odvjetnički ured.",
    meta: "# Odvjetnički ured Balaž · Osijek",
    opis: "SEO za postojeću stranicu odvjetničkog ureda.",
    kv: [
      { k: "vrsta", v: "SEO" },
      { k: "mjesto", v: "Osijek" },
    ],
    link: { href: "https://odvjetnicki-ured-balaz.hr/", tekst: "odvjetnicki-ured-balaz.hr" },
    scena: "balaz",
  },
  {
    id: "krie",
    klijent: "Krie Design",
    tab: { ime: "Krie Design", datoteka: "shop.md" },
    naslov: "Redizajn",
    naglasak: "web shopa.",
    meta: "# Krie Design · održiva modna marka",
    opis: "Redizajn web shopa održive modne marke.",
    kv: [
      { k: "vrsta", v: "redizajn web shopa" },
      { k: "trgovina", v: "online" },
    ],
    link: { href: "https://kriedesign.hr/", tekst: "kriedesign.hr" },
    scena: "krie",
  },
];
