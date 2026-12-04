# Ahmed Magdy Asker — Developer Portfolio

A responsive portfolio for Ahmed Magdy Asker, Senior Software Engineer, Full Stack, with an original Axevia-informed cinematic design and CV-grounded content. Built with React, TypeScript, Tailwind CSS, and Vinext, with a static export for GitHub Pages.

## Run locally

Requirements: Node.js 22 or newer.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production build

```bash
npm run build
```

The static website is generated in `dist/client/`.

## Deploy to GitHub Pages

1. Create the repository `megzaaat.github.io` on GitHub.
2. Push this project to its `main` branch.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **GitHub Actions** as the source.
5. Open the **Actions** tab and wait for “Deploy portfolio to GitHub Pages” to finish.
6. Visit `https://megzaaat.github.io/`.

Every future push to `main` automatically rebuilds and deploys the site.

**Keep the Pages source set to GitHub Actions.** “Deploy from a branch” publishes the source repository with Jekyll instead of the compiled `dist/client/` application. It can overwrite a successful workflow deployment with a README page. The deployment workflow checks this setting before building.

If the site shows the README instead of the portfolio, select GitHub Actions in **Settings → Pages**, then rerun the latest “Deploy portfolio to GitHub Pages” workflow from the Actions tab. Verify that the homepage shows “FULL STACK.” and that the Download CV link works. A successful workflow alone does not prove the public site is serving the application.


## Update content

- Homepage composition: `app/page.tsx`
- CV-grounded project, experience, and skill data: `lib/portfolio.ts`
- Case-study pages: `app/work/` and `components/case-study.tsx`
- Visual design: `app/globals.css`
- Mobile navigation: `components/mobile-navigation.tsx`
- Downloaded official Figma assets: `public/figma/`
- SEO and social metadata: `app/layout.tsx`
- Downloadable CV: `public/Ahmed_Magdy_Asker_CV.pdf`
- Social sharing image: `public/og-full-stack.png`

## Quality checks

```bash
npm run lint
npm run build
```

The existing user-site deployment (`megzaaat.github.io`) uses the root base path. Existing imagery uses root-relative URLs and is included in the static export; Manrope is bundled by `next/font`. The Pages workflow deploys only pushes to `main`; feature branches do not deploy automatically.

Design research: Axevia’s Particles, CRT, Globe, and Orbit homepages, project index, and Studio Portfolio / Commerce Platform case studies. See [the hands-on audit](docs/redesign/DESIGN-AUDIT.md) and [review notes](REVIEW.md).

The local Barlow Condensed display font is distributed under the SIL Open Font License (see `public/fonts/OFL.txt`). Manrope remains bundled through `next/font`.

Case studies export as `/work/<project>.html`. `trailingSlash: false` avoids a Vinext beta prerender redirect issue that otherwise skips non-root pages. Native document links avoid its static client-navigation error and support browser view transitions where available. GitHub Pages still receives `dist/client/` through the unchanged workflow.
