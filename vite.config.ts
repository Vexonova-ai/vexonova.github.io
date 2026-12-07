import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import mdx from "@mdx-js/rollup";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";

const defaultPagesUrl = "https://vexonova-ai.github.io/vexonova.github.io/";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, ".", "PAGES_");
  const siteUrl = new URL(env.PAGES_URL || defaultPagesUrl);

  return {
    base: env.PAGES_BASE_PATH ? env.PAGES_BASE_PATH.replace(/\/?$/, "/") : "/",
    plugins: [
      {
        enforce: "pre",
        ...mdx({ remarkPlugins: [remarkMath], rehypePlugins: [[rehypeKatex, { output: "mathml" }]] }),
      },
      react(),
      {
        name: "site-metadata",
        transformIndexHtml() {
          const baseUrl = siteUrl.href.replace(/\/?$/, "/");
          return [
            { tag: "link", attrs: { rel: "canonical", href: baseUrl } },
            { tag: "meta", attrs: { property: "og:url", content: baseUrl } },
            { tag: "meta", attrs: { property: "og:image", content: new URL("robotics-concept.webp", baseUrl).href } },
            { tag: "meta", attrs: { property: "og:image:alt", content: "Industrial robotic arm concept for VEXONOVA" } },
          ];
        },
      },
    ],
  };
});
