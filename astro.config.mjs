import { defineConfig } from "astro/config";
import { remarkCms } from "./tools/remark-cms.mjs";
import { rehypeBlogLinks } from "./tools/rehype-blog-links.mjs";
import { rehypeBlogTables } from "./tools/rehype-blog-tables.mjs";

const site = "https://legatech.hr";

export default defineConfig({
  // Kanonska adresa bez www-a, ista kakvu objavljuje postojeća stranica.
  site,
  // Svaka stranica dobiva svoju mapu, pa su adrese bez .html:
  // dist/izrada-web-stranica-cijena/index.html -> /izrada-web-stranica-cijena/
  build: { format: "directory" },
  compressHTML: true,
  markdown: {
    remarkPlugins: [remarkCms],
    rehypePlugins: [[rehypeBlogLinks, { site }], rehypeBlogTables],
  },
});
