# Little Learners

> **100% Hand-Crafted Architecture - Zero Vibe-Coding.** Designed, structured, and built manually by the author without CSS frameworks or blind copy-paste generation. Every layout, Sass helper, and JavaScript module was written with full understanding of how it works under the hood.

A responsive, 6-page website for a children's educational center.

- **Live Demo:** https://kavaakari.github.io/little-learners/
- **Design by:** [@praha on Figma](https://www.figma.com/@praha)

## Tech Stack
- HTML5
- Sass (.sass indented syntax, 7-1 architecture)
- Vanilla JS (ES6+)
- Swiper.js
- Vite

## Implementation Details
- **Build & Structure:** 6 separate HTML pages configured for a multi-page production build in Vite.
- **Styling & Responsive Layout:** 7-1 Sass architecture and flat BEM without deep nesting. Custom `fluid()`, `rem()`, and `em()` functions (with `sass:math` unit validation) in `_function.sass` along with fluid spacing mixins handle smooth scaling between 390px and 1920px, with extra adjustments down to 320px. Breakpoints are written in `em` so the layout respects browser font-size scaling.
- **Accessibility & Cross-Device UX:** Full keyboard navigation, respect for `prefers-reduced-motion` (disabling scroll-reveal animations and non-essential transitions when reduced motion is enabled in the OS), and touch-friendly hover handling so `:hover` styles only apply to pointer devices while mobile taps trigger a brief active state without sticking.
- **Interactive Features (Vanilla JS & Native HTML):**
  - Responsive burger menu managing `aria-expanded`, closing on `Escape` (with focus returning to the toggle button) or outside clicks, and auto-closing via `matchMedia` when switching to desktop width.
  - Footer contact modal built with native `<dialog>` and an exclusive FAQ accordion using `<details name="faq">` with zero JS overhead.
  - Scroll-reveal animations via `IntersectionObserver`, category filtering, form handling with `FormData`, and carousels powered by Swiper.js.

## Local Setup
```bash
npm install
npm run dev
npm run build
