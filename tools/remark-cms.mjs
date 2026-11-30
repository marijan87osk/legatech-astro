// Za CMS sadržaj HTML ostaje vidljivi tekst, kao u editoru.
export function remarkCms() {
  return (tree, file) => {
    if (!file.data.astro?.frontmatter?.cmsId) return;

    function safeUrl(value, type) {
      try {
        const protocol = new URL(value, "https://legatech.hr").protocol;
        return protocol === "https:" || protocol === "http:" ||
          (type !== "image" && (protocol === "mailto:" || protocol === "tel:"));
      } catch {
        return false;
      }
    }

    function visit(parent) {
      if (!parent.children) return;
      parent.children = parent.children.map(node => {
        if (node.type === "html") {
          const text = { type: "text", value: node.value };
          return ["root", "blockquote", "listItem"].includes(parent.type)
            ? { type: "paragraph", children: [text] }
            : text;
        }
        if (["link", "image", "definition"].includes(node.type) && !safeUrl(node.url, node.type)) {
          node.url = "#";
        }
        visit(node);
        return node;
      });
    }
    visit(tree);
  };
}
