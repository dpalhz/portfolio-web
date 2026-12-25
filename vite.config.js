import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import { Buffer } from "node:buffer";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import mermaid from "mermaid";

function blogMarkdown() {
  const contentRoot = fileURLToPath(new URL("./content/blog/", import.meta.url));

  mermaid.initialize({
    startOnLoad: false,
    securityLevel: "strict",
    htmlLabels: false,
    theme: "base",
    themeVariables: {
      fontFamily: "system-ui, sans-serif",
      fontSize: "14px",
      background: "#101827",
      primaryColor: "#1e3050",
      primaryTextColor: "#eef4ff",
      primaryBorderColor: "#789ed8",
      secondaryColor: "#203949",
      tertiaryColor: "#18273c",
      lineColor: "#a5badc",
      edgeLabelBackground: "#192944",
      textColor: "#eef4ff",
    },
  });

  return {
    name: "blog-markdown",
    enforce: "pre",
    async load(id) {
      const [path, query = ""] = id.split("?", 2);
      if (!path.startsWith(contentRoot) || !path.endsWith(".md") || !new URLSearchParams(query).has("blog")) {
        return null;
      }

      this.addWatchFile(path);
      const markdown = await readFile(path, "utf8");
      const filename = path.slice(contentRoot.length).replace(/[^a-z0-9]+/gi, "-");
      const diagrams = await Promise.all(Array.from(
        markdown.matchAll(/^```mermaid[ \t]*\r?\n([\s\S]*?)^```[ \t]*\r?$/gm),
        async ([, raw], index) => {
          const source = raw.trim();
          const { svg } = await mermaid.render(`blog-${filename}-${index}`, source);
          const [, , width, height] = svg.match(/viewBox="([^"]+)"/)?.[1].split(/\s+/) ?? [];
          return [source, {
            src: `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`,
            alt: source.match(/^\s*accDescr:\s*(.+)$/m)?.[1],
            width: Math.ceil(Number(width)) || undefined,
            height: Math.ceil(Number(height)) || undefined,
          }];
        },
      ));

      return `export default ${JSON.stringify({ markdown, diagrams: Object.fromEntries(diagrams) })}`;
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), blogMarkdown()],
  appType: "mpa",
  build: {
    rollupOptions: {
      input: [
        fileURLToPath(new URL("./index.html", import.meta.url)),
        fileURLToPath(new URL("./experience/index.html", import.meta.url)),
        fileURLToPath(new URL("./projects/index.html", import.meta.url)),
        fileURLToPath(new URL("./blog/index.html", import.meta.url)),
      ],
    },
  },
});
