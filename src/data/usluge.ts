// Usluge. "kategorije" je red kartica iznad mreže, "ploce" su pojedine usluge.
// Polje "kat" povezuje pločicu s kategorijom (kategorija osvjetljava svoje pločice).
// Polje "href" je neobavezno: ako postoji, naslov pločice vodi na stranicu usluge.

export const kategorije = [
  { kat: "stranice", ime: "Web stranice", broj: "2 usluge", href: "#u-stranica" },
  { kat: "shop", ime: "Web shopovi", broj: "2 usluge", href: "#u-shop" },
  { kat: "seo", ime: "SEO optimizacija", broj: "1 usluga", href: "#u-seo" },
  { kat: "odrzavanje", ime: "Održavanje", broj: "1 usluga", href: "#u-odrzavanje" },
];

export const ploce = [
  {
    id: "u-stranica",
    kat: "stranice",
    href: "/izrada-web-stranica-cijena/",
    scena: "stranice",
    figura: "fig. 01 · stranica",
    broj: "01",
    oznaka: "// web stranice",
    naslov: "Izrada web stranica",
    opis: "Nova stranica za obrt ili tvrtku, prilagođena mobitelu, s obrascem za upit koji je lako ispuniti.",
  },
  {
    id: "u-prijenos",
    kat: "stranice",
    scena: "prijenos",
    figura: "fig. 02 · prijenos",
    broj: "02",
    oznaka: "// web stranice",
    naslov: "Prijenos na WordPress",
    opis: "Stara ili statična stranica prebačena na WordPress, da sadržaj možete mijenjati sami.",
  },
  {
    id: "u-shop",
    kat: "shop",
    href: "/izrada-web-trgovina/",
    scena: "shop",
    figura: "fig. 03 · košarica",
    broj: "03",
    oznaka: "// web shopovi",
    naslov: "Izrada web shopa",
    opis: "Online trgovina s proizvodima, košaricom i naplatom.",
  },
  {
    id: "u-redizajn",
    kat: "shop",
    scena: "izlog",
    figura: "fig. 04 · izlog",
    broj: "04",
    oznaka: "// web shopovi",
    naslov: "Redizajn web shopa",
    opis: "Postojeća trgovina u novom ruhu, da kupci lakše pronađu proizvod i dođu do kraja narudžbe.",
  },
  {
    id: "u-seo",
    kat: "seo",
    href: "/seo-optimizacija-cijena/",
    scena: "seo",
    figura: "fig. 05 · svjetionik",
    broj: "05",
    oznaka: "// seo",
    naslov: "SEO optimizacija",
    opis: "Da vas ljudi pronađu na Googleu kad traže ono što nudite, u Osijeku ili u cijeloj Hrvatskoj.",
  },
  {
    id: "u-odrzavanje",
    kat: "odrzavanje",
    href: "/odrzavanje-web-stranica/",
    scena: "odrzavanje",
    figura: "fig. 06 · alat",
    broj: "06",
    oznaka: "// održavanje",
    naslov: "Održavanje web stranica",
    opis: "Redovita ažuriranja, sitne izmjene i popravci, da stranica radi, a vi se ne morate brinuti o njoj.",
  },
];
