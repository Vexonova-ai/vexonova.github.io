import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import mdx from "@mdx-js/rollup";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";

// Repository name (for a project-level GitHub Pages site, base must match the repo name).
// If deploying to the org's root site at ai-builders-iran.github.io, set this to "/".
const REPO_NAME = "AI-Builders-Iran.github.io"

export default defineConfig({
  base: `/${REPO_NAME}/`,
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
