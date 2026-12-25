import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import { Buffer } from "node:buffer";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import mermaid from "mermaid";

function blogMarkdown() {
  const contentRoot = fileURLToPath(new URL("./blog/", import.meta.url));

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

const SITE_URL = "https://dipaalhaza.netlify.app";

// Adds link-preview tags (Open Graph, Twitter/X) and the favicon to every page,
// reusing each page's own <title> and meta description so they stay in sync.
function socialMeta() {
  // Text read from the HTML is entity-encoded; Vite escapes attributes itself.
  const entities = { amp: "&", quot: '"', lt: "<", gt: ">", "#39": "'" };
  const decode = (value) => value.replace(/&(amp|quot|lt|gt|#39);/g, (_, name) => entities[name]);

  return {
    name: "social-meta",
    transformIndexHtml(html, { path }) {
      const title = decode(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? "");
      const description = decode(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "");
      if (!title || !description) {
        throw new Error(`${path} needs a <title> and a meta description for link previews.`);
      }

      const url = `${SITE_URL}${path.replace(/index\.html$/, "")}`;
      const image = `${SITE_URL}/og-image.png`;
      const tags = [
        ["link", { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" }],
        ["link", { rel: "canonical", href: url }],
        ["meta", { property: "og:type", content: "website" }],
        ["meta", { property: "og:site_name", content: "Dipa Alhaza" }],
        ["meta", { property: "og:title", content: title }],
        ["meta", { property: "og:description", content: description }],
        ["meta", { property: "og:url", content: url }],
        ["meta", { property: "og:image", content: image }],
        ["meta", { property: "og:image:width", content: "1200" }],
        ["meta", { property: "og:image:height", content: "630" }],
        ["meta", { property: "og:image:alt", content: "Dipa Alhaza, Fullstack Engineer" }],
        ["meta", { name: "twitter:card", content: "summary_large_image" }],
        ["meta", { name: "twitter:title", content: title }],
        ["meta", { name: "twitter:description", content: description }],
        ["meta", { name: "twitter:image", content: image }],
      ];

      return tags.map(([tag, attrs]) => ({ tag, attrs, injectTo: "head" }));
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), blogMarkdown(), socialMeta()],
  appType: "mpa",
  build: {
    rollupOptions: {
      input: [
        fileURLToPath(new URL("./index.html", import.meta.url)),
        fileURLToPath(new URL("./experience/index.html", import.meta.url)),
        fileURLToPath(new URL("./projects/index.html", import.meta.url)),
        fileURLToPath(new URL("./blog/index.html", import.meta.url)),
        fileURLToPath(new URL("./terminal/index.html", import.meta.url)),
      ],
    },
  },
});
