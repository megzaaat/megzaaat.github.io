# Portfolio redesign review

Positions Ahmed Magdy Asker as Senior Software Engineer — Full Stack using both pages of the supplied CV. Original ivory, ink, and teal editorial design, responsive project stories, exact employment timeline, skills, education, languages, and contact details. React/TypeScript/Tailwind/Vinext and the GitHub Pages workflow remain unchanged.

## Validation

- `npm ci`, `npm run lint`, `npm run build`, `npx tsc --noEmit`, and `git diff --check` passed.
- Production static export confirmed in `dist/client/`.
- Downloaded the CV from the local production HTTP server: exact byte match to the attached source, two pages. Public URL remains `/Ahmed_Magdy_Asker_CV.pdf`.
- Browser review at 1440px desktop, 820px tablet, and 390px phone; no horizontal overflow at phone/tablet widths. Reviewed full-page layouts and visible keyboard focus. Mobile menu opens, closes with Escape, and returns focus to its toggle. Internal navigation targets resolve.
- Reduced-motion CSS audited: smooth scrolling, transitions, and animation disabled. All content renders statically with no reveal gates. OS preference emulation was not available in the browser tool.
- Main text palette contrast ratios: muted text 5.73:1; teal on ivory 5.61:1; experience text 9.18:1; contact text 11.36:1.
- Product websites returned HTTP 200 and matching page titles: Fashion Frame (`app.fashionframe.ai`, from the CV), Dahab Zaman, Skyloov, and Ryalto. GitHub profile matched Ahmed Magdy. Email and both phone numbers match the CV; mail/tel delivery was not initiated.
- Metadata, social image (1200 × 630), and current site copy updated. Accurate historical React Native title retained.

## Evidence limits

- Axevia direct demo and ThemeForest preview remained behind browser verification; desktop/mobile design research could not be completed. No theme code or assets were used.
- LinkedIn returned a verification challenge. Its URL matches the CV, but the profile could not be independently inspected.
- Existing `public/apps/gold-era/` screenshots visibly identify Gold Era; excluded from Dahab Zaman presentation. Dahab uses its existing official icon with original typographic artwork. No Fashion Frame screenshots existed; its existing icon and original artwork are used.
- The CV lists Fashion Frame and describes features, but does not identify Ahmed's individual technical contribution. The case study uses “Project focus” instead of inventing responsibilities.
- Existing App Store links were omitted rather than publishing unverified store listings. Project websites provide verified destinations.
