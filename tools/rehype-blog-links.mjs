// Vanjske poveznice u člancima otvaraju se u novoj kartici.
export function rehypeBlogLinks({ site }) {
  const { hostname } = new URL(site);

  return (tree, file) => {
    if (file.data.astro?.frontmatter?.layout !== "../../layouts/Clanak.astro") return;

    function visit(node) {
      if (node.tagName === "a" && typeof node.properties?.href === "string") {
        const { href } = node.properties;
        if (!URL.canParse(href, site)) return;
        const url = new URL(href, site);
        if (["http:", "https:"].includes(url.protocol) &&
            url.hostname !== hostname && url.hostname !== "www." + hostname) {
          const { rel } = node.properties;
          const tokens = Array.isArray(rel) ? rel : (rel ?? "").split(/\s+/).filter(Boolean);
          node.properties.target = "_blank";
          node.properties.rel = [...new Set([...tokens, "noopener"])];
        }
      }

      for (const child of node.children ?? []) visit(child);
    }

    visit(tree);
  };
}
