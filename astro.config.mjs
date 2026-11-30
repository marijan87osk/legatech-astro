import { defineConfig } from "astro/config";

export default defineConfig({
  // Kanonska adresa bez www-a, ista kakvu objavljuje postojeća stranica.
  site: "https://legatech.hr",
  // Svaka stranica dobiva svoju mapu, pa su adrese bez .html:
  // dist/izrada-web-stranica-cijena/index.html -> /izrada-web-stranica-cijena/
  build: { format: "directory" },
  compressHTML: true,
});
