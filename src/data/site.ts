// Osnovni podaci o stranici. Ovdje se mijenjaju kontakti za cijelu stranicu.

export const site = {
  ime: "Legatech",
  naslov: "Izrada web stranica, web shopova i SEO optimizacija | Legatech, Osijek",
  opis:
    "Izrada web stranica i web shopova, SEO optimizacija i održavanje za obrte i tvrtke iz Osijeka i cijele Hrvatske. Cijenu i rok dogovorimo prije početka, bez skrivenih stavki.",
  lokacija: "Osijek, Hrvatska",
  vremenskaZona: "Europe/Zagreb",
  godina: 2026,

  osoba: "Marijan Malčić",

  // Kontakti vrijede za cijelu stranicu: hero, obrazac, podnožje i traku na mobitelu.
  // WhatsApp je potvrđeno na istom broju kao telefon (099 735 7070).
  kontakt: {
    telefonPrikaz: "099 735 7070",
    telefonHref: "tel:+385997357070",
    whatsapp: "https://wa.me/385997357070",
    email: "info@legatech.hr",
  },

  // OIB stoji i u strukturiranim podacima (Organization.taxID), pa je zasebno polje.
  oib: "14184408003",

  // Podaci obrta prema uvjetima korištenja i politici privatnosti na legatech.hr.
  tvrtka: [
    "LEGATECH, obrt za razvoj softvera, vl. Marijan Malčić",
    "Kninska ulica 1 A, 31000 Osijek",
    "OIB: 14184408003 · MBS: 98086464",
    "Obrt nije u sustavu PDV-a.",
  ],

  // Analitika se učitava tek nakon privole. Promjena verzije ponovno traži odabir.
  // GA4 mjerni ID potvrđen.
  analitika: { ga4: "G-956PBX0RC6", verzijaPrivole: "2026-08-13" },

  // Pravne stranice. Prikazuju se u podnožju.
  pravno: [
    { href: "/politika-privatnosti/", tekst: "Politika privatnosti" },
    { href: "/politika-kolacica/", tekst: "Politika kolačića" },
    { href: "/uvjeti-koristenja/", tekst: "Uvjeti korištenja" },
  ],

  // Glavna navigacija. Stavka s poljem "pod" otvara podmeni usluga.
  // Radovi (/projekti/) su izvađeni iz navigacije na zahtjev vlasnika. Stranice i
  // studije slučaja i dalje postoje i stoje u sitemapu; samo ih izbornik ne nosi.
  navigacija: [
    {
      href: "/#usluge",
      tekst: "Usluge",
      pod: [
        { href: "/izrada-web-stranica-cijena/", tekst: "Izrada web stranica" },
        { href: "/izrada-web-trgovina/", tekst: "Izrada web trgovina" },
        { href: "/seo-optimizacija-cijena/", tekst: "SEO optimizacija" },
        { href: "/odrzavanje-web-stranica/", tekst: "Održavanje web stranica" },
      ],
    },
    { href: "/cjenik/", tekst: "Cjenik" },
    { href: "/blog/", tekst: "Blog" },
    { href: "/o-nama/", tekst: "O meni" },
    { href: "/kontakt/", tekst: "Kontakt" },
  ],
};

// Pravne stranice nemaju vlastiti obrazac za upit.
export function hrefZaUpit(put: string) {
  const ruta = put.endsWith("/") ? put : put + "/";
  return site.pravno.some(({ href }) => href === ruta) ? "/kontakt/#kontakt" : "#kontakt";
}
