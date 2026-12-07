# VEXONOVA website

The public site for [VEXONOVA](https://github.com/Vexonova-ai), an open engineering team working on practical AI systems.

## Develop locally

Use Node.js 22 and npm.

```bash
npm ci
npm run dev
npm run typecheck
npm run build
npm run preview
```

React and TypeScript describe the page. Vite builds its styles and small interaction script. The production build renders the complete page into `dist/index.html` so text, links, the mobile menu and the engineering note work without JavaScript. The note uses MDX and KaTeX-generated MathML.

## Update content

Project summaries, technology tags, status labels and organization links live in `src/data/content.ts`. Status labels follow the organization profile or, where the profile does not list a project, its repository README. Recheck both sources before updating an entry. Each project repository defines its own license.

The team section uses public names and roles shared by the organization profile and team directory. The directory is linked for the full roster. The hero uses original generated artwork of a robotics concept. Smaller and larger WebP variants are in `public/`.

## Deploy

The repository is a **project** Pages site. Its current URL is [vexonova-ai.github.io/vexonova.github.io/](https://vexonova-ai.github.io/vexonova.github.io/). In **Settings → Pages**, select **GitHub Actions** as the source. A push to `main` or a manual run of **Deploy to GitHub Pages** builds and publishes `dist/`.

The workflow reads `PAGES_BASE_PATH` and `PAGES_URL` from the Pages configuration. To reproduce the deployed path locally:

```bash
PAGES_BASE_PATH=/vexonova.github.io PAGES_URL=https://vexonova-ai.github.io/vexonova.github.io npm run build
PAGES_BASE_PATH=/vexonova.github.io npm run preview
```
