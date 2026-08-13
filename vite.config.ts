import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import mdx from "@mdx-js/rollup";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";

// This repo is AI-Builders-Iran.github.io — a root-level org Pages site,
// so assets must be served from "/", not a project subpath.
export default defineConfig({
  base: "/AI-Builders-Iran.github.io/",
  plugins: [
    {
      enforce: "pre",
      ...mdx({
        remarkPlugins: [remarkMath],
        rehypePlugins: [rehypeKatex],
        providerImportSource: "@mdx-js/react",
      }),
    },
    react(),
  ],
});
