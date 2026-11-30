// Sadržaj stranice "Kontakt". Preuzeto s legatech.hr/kontakt/.

export const stranica = {
  crumb: "kontakt",
  naslov: "Kontakt | Zatražite ponudu od Legatecha",
  opis:
    "Kontaktirajte Legatech za izradu web stranice, SEO optimizaciju, web trgovinu ili održavanje. Odgovaramo u jednom radnom danu.",
  h1: "Recite mi",
  h1Naglasak: "što želite postići.",
  lede:
    "Opišite poslovanje, trenutni problem i željeni rezultat. Odgovorit ću s jasnim prijedlogom sljedećeg koraka.",
  oznaka: "odgovor u jednom radnom danu",
};

export const radnoVrijeme = "Ponedjeljak – petak, 08:00–16:00";

export const obrazac = {
  naslov: "Dovoljno je nekoliko",
  naglasak: "osnovnih informacija.",
  uvod:
    "Ne morate imati gotovu specifikaciju. Napišite što trenutno ne radi i što želite poboljšati.",
  napomene: [
    "Odgovaram tijekom radnog vremena, najkasnije u jednom radnom danu.",
    "Polja označena s „obavezno” trebate ispuniti. Ako još ne znate uslugu ili budžet, odaberite „Nisam siguran”.",
  ],
  paketNapomena: "Paket je početni okvir. Konačan opseg dogovaramo prema vašim potrebama.",
  opisNapomena:
    "Napišite barem 20 znakova: čime se bavite, što trebate i koji rezultat želite. Najviše 4.000 znakova.",
  privatnost: "Podatke koristim za odgovor i pripremu ponude.",
};

export const paketi = [
  "Želim preporuku paketa",
  "Web Basic", "Web Business", "Web Premium",
  "Shop Start", "Shop Business", "Shop Advanced",
  "SEO Local", "SEO Growth", "SEO Authority",
  "Care Basic", "Care Plus", "Care Business", "Održavanje web shopa",
];

export const usluge = [
  "Odaberite uslugu",
  "Izrada web stranica",
  "SEO optimizacija",
  "Izrada web trgovina",
  "Održavanje web stranica",
  "Nisam siguran",
];

// Vrijednosti moraju doslovno odgovarati popisu u public/api/contact.php,
// inače endpoint odbija upit s 422. Crtica je obična (U+002D), ne en dash.
export const budzeti = [
  "Odaberite raspon",
  "Do 1.000 €",
  "1.000 € - 2.500 €",
  "2.500 € - 5.000 €",
  "Više od 5.000 €",
  "Nisam siguran",
];

export const nakonSlanja = [
  { naslov: "01 Pregledam upit", opis: "Provjeravam cilj, traženu uslugu, okvirni budžet i dostupne materijale." },
  { naslov: "02 Javljam se s pitanjima", opis: "Ako nešto nedostaje, kratkim razgovorom pojašnjavam opseg i prioritete." },
  { naslov: "03 Dobivate prijedlog", opis: "Šaljem preporučeni sljedeći korak, realan okvir cijene i mogući termin početka." },
];
