// Popis adresa za sitemap. Prioritet i učestalost su okvirni.
// Nove stranice treba dodati ovdje; provjera u testu javlja ako nedostaju.
// Iznimka: pojedini blog članci dolaze iz src/pages/blog/*.md (vidi sitemap.xml.ts).
import { studije } from "./studije-slucaja";

export const rute = [
  { put: "/", prioritet: "1.0", promjena: "weekly" },
  { put: "/izrada-web-stranica-cijena/", prioritet: "0.9", promjena: "monthly" },
  { put: "/izrada-web-stranica-osijek/", prioritet: "0.8", promjena: "monthly" },
  { put: "/izrada-web-trgovina/", prioritet: "0.9", promjena: "monthly" },
  { put: "/izrada-web-shopa-osijek/", prioritet: "0.8", promjena: "monthly" },
  { put: "/seo-optimizacija-cijena/", prioritet: "0.9", promjena: "monthly" },
  { put: "/seo-optimizacija-osijek/", prioritet: "0.8", promjena: "monthly" },
  { put: "/odrzavanje-web-stranica/", prioritet: "0.9", promjena: "monthly" },
  { put: "/cjenik/", prioritet: "0.8", promjena: "monthly" },
  { put: "/projekti/", prioritet: "0.8", promjena: "monthly" },
  { put: "/blog/", prioritet: "0.8", promjena: "weekly" },
  ...studije.map((s) => ({ put: `/projekti/${s.slug}/`, prioritet: "0.7", promjena: "yearly" })),
  { put: "/o-nama/", prioritet: "0.6", promjena: "yearly" },
  { put: "/kontakt/", prioritet: "0.7", promjena: "yearly" },
  { put: "/politika-privatnosti/", prioritet: "0.3", promjena: "yearly" },
  { put: "/politika-kolacica/", prioritet: "0.3", promjena: "yearly" },
  { put: "/uvjeti-koristenja/", prioritet: "0.3", promjena: "yearly" },
];
