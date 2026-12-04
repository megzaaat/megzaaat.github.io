# Axevia hands-on design audit

Inspected the rendered public demo on 4 December 2026, before implementing this redesign. Unlike the previous attempt, the demo was accessible. Entered with audio off; explored the navigation and followed its project and variant links. No theme source, artwork, shaders, or copy were incorporated into the portfolio.

## Pages inspected

- [Immersive / Particles](https://softivus.com/wp/axevia/): desktop and 390px phone.
- [CRT](https://softivus.com/wp/axevia/home-crt/): desktop.
- [Globe](https://softivus.com/wp/axevia/home-globe/): desktop.
- [Orbit](https://softivus.com/wp/axevia/home-orbit/): desktop and 390px phone.
- [Project index](https://softivus.com/wp/axevia/projects/): desktop and phone.
- [Studio Portfolio](https://softivus.com/wp/axevia/projects/studio-portfolio/): desktop hero, metadata, chapter navigation; phone hero.
- [Commerce Platform](https://softivus.com/wp/axevia/projects/commerce-platform/): phone hero, project facts, chapter structure.

## Observations and implementation decisions

| Aspect | Rendered reference | Portfolio translation |
| --- | --- | --- |
| Immersive hero | Dark full-screen composition; outlined first line and solid condensed second line; central particle portrait; side stats; small technical labels and fine rules. | Oversized FULL / STACK typography with Ahmed’s own portrait in a tall architectural frame. Ice-blue accent, readable identity, experience figure, and immediate recruiter actions. |
| CRT variant | Same left-type / central-portrait / right-stats balance, with a recognizable portrait, scanline texture, and top social/contact actions. | A normal image with CSS grayscale and subtle scanlines; no WebGL dependency. All information is static. |
| Globe variant | Three vertical zones: portrait left, stacked headline and CTA centrally, globe-like field of technical labels right. | Deliberate three-part desktop grid for role, portrait, and scope. No decorative technology claims. |
| Orbit variant | Particle figure as the visual anchor; small role/stack/focus labels distributed around it; contact top right and compact navigation bottom right. | Clear product/leadership labels beside the portrait; conventional sticky navigation instead of floating controls over content. |
| Hierarchy | Condensed display titles; lighter sans-serif paragraphs; small monospaced metadata. Outline and fill provide contrast within the headline. | Locally licensed Barlow Condensed, existing Manrope, monospace labels. Larger and more legible body copy than the demo’s smallest labels. |
| Spacing | Extensive negative space in the hero. Fine borders define the grid; content pages use broad margins and substantial separation between chapters. | Wide project stages, consistent section rules, spacious captions and contribution blocks; denser but readable experience entries. |
| Navigation | Compact numbered menu expands into a dark panel with navigation, four variants, and social links. It visibly animates and scrambles labels during transitions. | Four focused destinations and a mobile menu with keyboard Escape/focus return. Native links support the static host. No label scrambling. |
| Project index | Desktop thumbnail/title/description/tag rows, numbered side index and current-project counter; phone entries become wide images above stacked copy. | Four-link index followed by full-width cinematic showcases; app icons, existing product screenshots, concise product and contribution summaries. |
| Case studies | Split title/image introduction, role/timeline/stack facts, chapter navigation, overview and contribution chapters, image gallery, and next-project route. | Dedicated pages for all four projects with product/role/focus facts, documented contributions, screenshot galleries where assets exist, and a next-project cycle. No invented metrics, timelines, or outcomes. |
| Interaction | Active numbered index, fine border changes and case links; index link computed transition includes opacity (0.5s cubic-bezier) and border color (0.5s). Navigation and page entry have visible staged fades and scrambled type. | Hover/focus image movement and arrow translation; short cross-document view transitions where supported. Content is never behind an entry animation. |
| Phone | Hero text overlaps/repositions around the portrait; sidebar stats collapse; persistent bottom menu uses substantial screen space. Project images become full width; case-study hero stacks above facts. | Layered hero with dedicated text contrast and a compact sticky top header. Stacked project captions, facts in two columns, and galleries that fit without horizontal scrolling. |
| Motion | Animated loader/entry gate, portrait effects, changing labels and staged reveals are central to the demo. | CSS-only enhancement with no autoplay sound, loader, scroll hijacking, or reveal gates. Reduced motion disables smooth scrolling, animation, transitions, and view-transition animation. |

## Own assets and content

Both CV pages were rechecked. Historical titles, dates, employment locations, contract detail, technical skills, education, languages, email, and phone numbers come from that document. The download remains byte-identical to it at `/Ahmed_Magdy_Asker_CV.pdf`.

Skyloov and Ryalto use all three existing screenshots each, plus their existing icons. Fashion Frame and Dahab Zaman use their existing icons with original CSS typography and graphic compositions. The repository's `gold-era` screenshots visibly identify another brand and are excluded. Fashion Frame’s CV entry documents product features but not individual implementation responsibilities; it is labeled “Project focus.”

## Review images

Screenshots were captured from the deployed pre-redesign portfolio and the local production export. They are real browser captures; no screenshot colors or contents were edited.

| View | Before | After |
| --- | --- | --- |
| Desktop, 1440px | ![Before desktop](before-desktop.jpg) | ![After desktop](after-desktop.jpg) |
| Phone, 390px | ![Before phone](before-mobile.jpg) | ![After phone](after-mobile.jpg) |

![Desktop project showcase](project-desktop.jpg)

![Desktop case study](case-study-desktop.jpg)

![Phone case study](case-study-mobile.jpg)
