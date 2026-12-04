// Šire tablice mogu se pomicati bez vodoravnog pomicanja cijelog članka.
export function rehypeBlogTables() {
  return (tree, file) => {
    if (file.data.astro?.frontmatter?.layout !== "../../layouts/Clanak.astro") return;

    function wrapTables(node) {
      if (!node.children) return;
      node.children = node.children.map(child => {
        if (child.tagName !== "table") {
          wrapTables(child);
          return child;
        }

        const head = child.children.find(section => section.tagName === "thead");
        const row = head?.children.find(section => section.tagName === "tr");
        const wide = (row?.children.filter(cell => cell.tagName === "th").length ?? 0) > 3;
        const properties = { className: ["clanak__tablica"] };
        if (wide) {
          properties.className.push("clanak__tablica--sira");
          properties.role = "region";
          properties.ariaLabel = "Tablica s vodoravnim pomicanjem";
          properties.tabIndex = 0;
        }
        return { type: "element", tagName: "div", properties, children: [child] };
      });
    }

    wrapTables(tree);
  };
}
