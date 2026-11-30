// Sitemap se gradi iz popisa ruta, pa ne može zaostati za stranicama.
import type { APIRoute } from "astro";
import { rute } from "../data/rute";

type Clanak = { frontmatter?: { datum?: string; izmijenjeno?: string } };
const moduli = import.meta.glob<Clanak>("./blog/*.md", { eager: true });
// Članci se ne upisuju u rute.ts; izvor je sam markdown pa popis ne može zaostati.
const clanci = Object.entries(moduli)
  .map(([put, m]) => ({
    put: `/blog/${put.replace(/^\.\/blog\//, "").replace(/\.md$/, "")}/`,
    datum: m.frontmatter?.izmijenjeno?.slice(0, 10) ?? m.frontmatter?.datum,
    prioritet: "0.6",
    promjena: "yearly",
  }))
  .sort((a, b) => (a.datum! < b.datum! ? 1 : -1));

export const GET: APIRoute = ({ site }) => {
  const baza = (site?.href ?? "https://legatech.hr/").replace(/\/$/, "");
  const danas = new Date().toISOString().slice(0, 10);
  const url = (r: { put: string; prioritet: string; promjena: string; datum?: string }) =>
    `  <url>\n    <loc>${baza}${r.put}</loc>\n    <lastmod>${r.datum ?? danas}</lastmod>\n` +
    `    <changefreq>${r.promjena}</changefreq>\n    <priority>${r.prioritet}</priority>\n  </url>`;

  const xml =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    [...rute, ...clanci].map(url).join("\n") +
    `\n</urlset>\n`;

  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
