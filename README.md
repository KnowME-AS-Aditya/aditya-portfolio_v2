# Aditya Ranjan Sahoo — Portfolio (React + TypeScript + GSAP)

Welcome to the source for "Aditya's Portfolio" — a production-grade, scroll-driven, single-page portfolio crafted with React 18, TypeScript and GSAP. This repository demonstrates advanced animation choreography, performant parallax effects, and accessible, responsive UI patterns suitable for professional portfolios and showreels.

> Tip: This README is designed to help maintainers, contributors, and other developers quickly understand the architecture, run the project locally, reuse components or assets, and extend the site for their own portfolios.

---

## Table of Contents

- [Live Preview & Screenshots](#live-preview--screenshots)
- [Tech Stack](#tech-stack)
- [Highlights & Signature Features](#highlights--signature-features)
- [Project Structure (overview)](#project-structure-overview)
- [Getting Started (local development)](#getting-started-local-development)
- [Build & Deployment](#build--deployment)
- [Key Components & How to Reuse Them](#key-components--how-to-reuse-them)
- [Accessibility & Performance Notes](#accessibility--performance-notes)
- [Recommended Next Steps & Future Scope](#recommended-next-steps--future-scope)
- [Contributing](#contributing)
- [Credits & Acknowledgements](#credits--acknowledgements)
- [Contact](#contact)
- [License](#license)

---

## Live Preview & Screenshots

Add a hosted demo link here (Vercel / Netlify / GitHub Pages):
- Demo: https://your-deployment-url.example

Screenshots (place your images in `./screenshots/` and replace paths below):

- Hero / Landing
  ![Hero preview](./screenshots/hero.png)
- About / Jackpot title
  ![About jackpot preview](./screenshots/about.png)
- Projects / Carousel
  ![Projects carousel preview](./screenshots/projects.png)
- Experience / Timeline
  ![Experience timeline preview](./screenshots/experience.png)
- Contact / Form + Visitor counter
  ![Contact preview](./screenshots/contact.png)

Suggested screenshot sizes:
- Hero: 1200×700
- Section details: 1000×600
- Thumbnails: 560×315

---

## Tech Stack

- Framework: React 18 + TypeScript 5.4.5
- Build Tooling: Vite 5.2.10
- Animation Engine: GSAP 3.12.5 (+ ScrollTrigger)
- Styling: styled-components 6 + CSS modules (global styles in `src/styles/index.css`)
- Package Manager: npm
- Dev tooling: @vitejs/plugin-react, TypeScript

(See `package.json` for exact dependency versions.)

---

## Highlights & Signature Features

- Distinct choreography per section:
  - Hero: Typewriter + staggered reveal
  - About & Skills: Card entrance + "jackpot" per-letter shuffle title
  - Projects: Carousel + constrained wallpaper parallax + card stagger
  - Experience: Timeline with parallax title reveal and item stagger
  - Contact: Form with localStorage visitor counter and mailto workflow
- Global parallax engine implemented as `useParallaxSections` hook, opt-out via `.no-parallax` class
- Accessibility-first: respects `prefers-reduced-motion`, semantic markup, ARIA attributes
- Performance-minded: GPU-accelerated transforms, debounced resize refresh, minimal DOM writes for shuffle animations
- Modular data-driven components: data files for skills, projects, experience

---

## Project Structure (overview)

High-level layout (see `PROJECT_BRIEFING.md` for a full description):

- src/
  - main.tsx — app entry (GSAP.registerPlugin + React mount)
  - App.tsx — root container (LoadingSplash + Header + parallax root)
  - components/
    - Layout/ (Header, Footer, ScrollProgress)
    - Hero/, About/, Skills/, Projects/, Experience/, Contact/
    - Sidebars/ (SocialBar, EmailBar)
    - LoadingSplash/
    - parallax_hook/parallax_impl.tsx — global parallax hook
  - utils/
    - gsap.ts — GSAP wrapper + helpers
    - jackpot.ts — per-letter shuffle animator (returns GSAP timeline)
  - data/ (skills.ts, projects.ts, experience.ts)
  - styles/ (index.css)

Refer to `ARCHITECTURE.json` for a machine-readable overview of architecture, constants, and testing checklist.

---

## Getting Started (local development)

Prerequisites:
- Node.js (recommended: LTS)
- npm

Install and run:

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
# Opens on http://localhost:5173 by default
```

Build for production:

```bash
npm run build

# Preview the production build locally
npm run preview
```

Notes:
- GSAP ScrollTrigger is registered at app entry (`src/main.tsx`), and `ScrollTrigger.refresh()` is called on `window.load`.
- For best results when developing animation, open DevTools with throttling disabled; use `prefers-reduced-motion` to test reduced-motion flows.

---

## Build & Deployment

This repo builds a static site (Vite → `/dist`). Deploy using any static-hosting provider:

- Vercel / Netlify / GitHub Pages / AWS S3 + CloudFront / Static server

Recommended Vite build optimizations are already configured, including manual chunking for GSAP (see `vite.config.ts`).

Deployment checklist:
- Ensure critical images are optimized and use `fetchpriority="high"` for the hero portrait to improve LCP
- Run Lighthouse and WebPageTest for mobile performance checks before publishing

---

## Key Components & How to Reuse Them

This project contains a few reusable animation utilities and patterns that are useful across web projects:

1. animateJackpotTitle (src/utils/jackpot.ts)
   - What it does: Per-letter shuffle animation (scramble → lock → sparkle)
   - Returns: a GSAP timeline so you can compose it with other timelines
   - How to reuse:
     - Import `animateJackpotTitle(containerEl, opts)` in any component
     - Provide final text as data-attributes or span-wrapped characters
     - Respect `prefers-reduced-motion` fallback to instantly reveal text

2. gsap wrapper & helpers (src/utils/gsap.ts)
   - Provides `withGsapContext` helper to scope animations and cleanup
   - Reuse pattern:
     - Use `gsap.context()` in React components to avoid memory leaks
     - Return/revert contexts on cleanup

3. useParallaxSections hook (src/components/parallax_hook/parallax_impl.tsx)
   - Orchestrates global parallax for `.wallpaper-section` elements
   - Opt-out with `.no-parallax` on sections that need independent choreography
   - How to adapt:
     - Consume `useParallaxSections(active)` inside your `App` or layout
     - Tune constants (MOBILE_BREAK, SCRUB, durations) as needed per design

4. Data assets (src/data/)
   - `skills.ts`, `projects.ts`, `experience.ts` are type-driven and signpost how to structure content for easy re-use and theming

Tips for reuse:
- Extract `jackpot.ts` + `gsap.ts` into a shared utility package if reusing across multiple projects
- Keep the "wallpaper" DOM structure consistent for the parallax hook to pick up sections automatically

---

## Accessibility & Performance Notes

- Reduced Motion: All major motion flows respect `prefers-reduced-motion` and skip complex animations.
- Keyboard & ARIA: Forms, nav links, and carousel navigation support keyboard interactions and ARIA hints.
- GPU Acceleration: Animations use `transform` + `opacity` with `will-change` to ensure smooth 60fps motion where possible.
- DOM Minimization: Jackpot letter scrambling limits DOM writes to controlled update callbacks, not every frame.
- Resize Handling: ScrollTrigger refresh is debounced (150ms) to limit refresh thrashing on rapid resizes.

Testing checklist is included in `ARCHITECTURE.json` (animation correctness, accessibility, responsive and performance tests).

---

## Recommended Next Steps & Future Scope

High Priority
- Tune the Experience wallpaper to use the Projects-style constrained wallpaper (height: 140px, xPercent: -70, scale: 0.98)
- Run mobile device testing with CPU/network throttling (iOS/Android) and optimize jackpot animation for mid-range devices
- Verify contact form email flow and visitor counter persistence across browsers

Medium Priority
- Review ScrollTrigger refresh strategy (consider `invalidateOnRefresh: true`)
- Refine star-shine sparkle timing and blur for punchier visuals
- Add analytics to guide progressive enhancement choices

Longer-term / Ideas for others reusing this project
- Convert reusable animation utilities into a small NPM package (jackpot + gsap context helpers)
- Replace hero placeholder with an interactive animated SVG or Canvas driven by GSAP
- Add CMS-driven content so non-developers can manage projects and experience entries
- Provide a theme system (light/dark + accessible palettes) and pre-built templates for other portfolios

How others can make use of assets
- Extract `src/utils/jackpot.ts` and `src/utils/gsap.ts` into a utilities folder in their own project for quick, accessible animations
- Reuse `projects.ts` data structure as a blueprint for project card metadata (title, type, accent color)
- Use the parallax hook pattern for any site that requires unified parallax behavior with per-section opt-outs
- Images and SVGs: ensure you add proper attribution and licensing in your fork — if you plan to reuse, include source and license metadata

---

## Contributing

Contributions are welcome! Suggested workflow:
1. Fork the repo
2. Create a feature branch: `git checkout -b feat/my-feature`
3. Make changes and add tests (where applicable)
4. Open a Pull Request with a clear description of changes and motivation

Please add or update documentation for significant changes (README / ARCHITECTURE / inline comments).

---

## Credits & Acknowledgements

- Built with React, TypeScript, Vite and GSAP
- Inspiration and design patterns drawn from modern portfolio UIs and motion design best practices
- Geolocation integration reference: ipapi.co (geolocation fallback pattern)

---

## Contact

-LinkedIn: [Aditya Ranjan Sahoo](https://www.linkedin.com/in/aditya-ranjan-sahoo-277722259/)
- Project maintainer: Aditya Ranjan Sahoo

---

## License

No license file detected in the repository. If you intend to make this project reusable by others, consider adding an OSI-approved license (for example MIT) or specify allowed usage of assets and attribution requirements.

---

Last updated: January 1, 2026

Notes:
- For a production README, replace the screenshot placeholders above with actual images from `./screenshots/`, add a demo URL, and add a LICENSE file if you want to permit reuse.
- For tailored packaging of utilities (jackpot + gsap helpers), I can provide guidance or an initial extraction into a small library—ask and I'll draft it.
