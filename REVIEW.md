# Axevia-informed portfolio redesign

A complete visual redesign of the merged portfolio: charcoal and ice blue, locally bundled condensed display type, a large layered portrait hero, full-width project stages, an indexed work section, four static case-study pages, a technical experience timeline, skills, education, and a bold contact section.

## Design audit

The rendered Axevia demo was accessible on this attempt. Reviewed Particles/Immersive, CRT, Globe, and Orbit; desktop and phone project index; Studio Portfolio and Commerce Platform case-study pages. The [audit](docs/redesign/DESIGN-AUDIT.md) records observations and their implementation. All portfolio code, graphic compositions, and copy are original and use Ahmed’s own existing assets.

## Content

Both CV pages were rechecked. Exact role titles, dates, locations, contract detail, skills, education, languages, email, and phones are retained in `lib/portfolio.ts` and the contact section. The attached CV already matched the repository copy from PR #8; it was recopied and byte-verified rather than changed unnecessarily. Its public download URL is unchanged.

Fashion Frame’s CV entry describes the product but does not document individual technical ownership; its case study is explicitly “Project focus.” No invented responsibilities or metrics. Gold Era screenshots are excluded from Dahab Zaman because they display another brand. Fashion Frame and Dahab use their existing app icons and original CSS visual compositions; Skyloov and Ryalto each use all three existing product screenshots.

## Validation

- `npm run lint`, `npm run build`, `npx tsc --noEmit`, and `git diff --check` passed.
- The build exports the homepage and all four case-study HTML documents to `dist/client/`.
- `scripts/verify-static.mjs` is part of `npm run build`: it fails on a missing page, local asset/link, internal anchor, identity, social preview, CV, or display font. This guards against the beta exporter silently skipping subpages.
- Browser review: 1440px desktop, 820px tablet, and 390px phone. Reviewed heroes, cinematic project stages, case-study facts, gallery, and next/return navigation. No horizontal overflow at tested widths. All four case studies render with the correct titles.
- Keyboard checks: mobile menu opens, Escape closes and returns visible focus to its toggle, skip link focuses `main`, and case-study/back navigation works. Final fresh browser check has no console errors.
- Main text palette ratios: muted text 8.46:1, accent 12.38:1, contact footer text 5.99:1, experience descriptions 9.50:1.
- Reduced-motion CSS disables smooth scrolling, hover transitions, animation, and view-transition animation. All content is in static HTML with no reveal gates. Browser preference emulation was unavailable, so this was checked through CSS and exported-content review rather than claiming an emulated visual run.
- Public product destinations all returned HTTP 200 with matching product titles: `app.fashionframe.ai`, `dahabzaman.eg`, `www.skyloov.com`, `www.ryaltogroup.com`. Email/phone/LinkedIn/GitHub match the CV. LinkedIn previously presented a verification challenge; no claim of independent profile inspection.
- The built PDF is an exact byte match to the attached two-page source. A production HTTP download is also checked against it.
- Metadata/social card refreshed; new case-study metadata and sitemap entries added.
- Before-and-after desktop and phone screenshots, project screenshots, and case-study screenshots are committed under `docs/redesign/` and embedded in the PR.

## Static host compatibility

The React, TypeScript, Tailwind CSS, and Vinext versions are unchanged, as is `.github/workflows/deploy.yml`. The workflow still deploys `dist/client/` when merged to `main`.

Vinext beta returns a 308 redirect while prerendering non-root routes with `trailingSlash: true`. `trailingSlash: false` produces explicit `/work/<project>.html` documents. Native anchors navigate those files and avoid the beta `next/link` static-navigation runtime error observed during testing. Three narrow lint suppressions cover intentional document-navigation links; normal accessibility and other lint checks remain active. Browser view transitions enhance document navigation where supported; other browsers perform ordinary navigation.
