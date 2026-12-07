import { readFile, writeFile } from "node:fs/promises";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createServer } from "vite";

const server = await createServer({
  mode: "production",
  appType: "custom",
  server: { middlewareMode: true, hmr: false, watch: null },
});

try {
  const { default: App } = await server.ssrLoadModule("/src/App.tsx");
  const filename = new URL("../dist/index.html", import.meta.url);
  const template = await readFile(filename, "utf8");
  const root = '<div id="root"></div>';
  if (!template.includes(root)) throw new Error("Missing prerender mount point");
  await writeFile(filename, template.replace(root, () => `<div id="root">${renderToStaticMarkup(createElement(App))}</div>`));
} finally {
  await server.close();
}
