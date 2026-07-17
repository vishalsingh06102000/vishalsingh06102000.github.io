# Vishal Singh — Full Stack Developer Portfolio

A modern, animated full-stack developer portfolio built with React and a bespoke
**"Modern Dark Cinema"** design system (glassmorphism, aurora ambience, an
indigo→cyan brand gradient) generated with the
[UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) design
intelligence skill.

Features a flagship **Production Platforms** showcase (Elev8 Performance,
Startup Goa, RentGoa) with real site screenshots, cursor-tracked spotlight
cards, an infinite tech marquee, and a print-ready resume at
[`public/resume.html`](public/resume.html).

## Highlights

- **Dark-first design with a light/dark theme toggle** — persisted to
  `localStorage`, respects the OS `prefers-color-scheme`, no flash on load.
- **Glassmorphism UI** — frosted-glass nav, cards, and panels with a layered
  aurora + grid backdrop.
- **Advanced, dependency-free interactions**
  - Trailing custom cursor (dot + eased ring)
  - Typewriter role rotator in the hero
  - Scroll-reveal animations via `IntersectionObserver`
  - Animated count-up stats
  - Magnetic buttons and 3D-tilt project cards
  - Scroll-progress bar + active-section nav highlighting
- **Filterable project grid** — All / React / MERN / Frontend with live counts.
- **Fully responsive** (375 / 768 / 1024 / 1440) and **accessible** — 44px touch
  targets, visible focus rings, and full `prefers-reduced-motion` support.

## Tech

React 18 (Create React App) · `react-icons` · pure CSS custom-property design
tokens. No animation libraries — all motion is hand-built for a tiny bundle
(~56 kB gzip JS, ~6 kB gzip CSS).

## Structure

```
src/
├── components/
│   ├── nav/ header/ about/ experience/ portfolio/ contact/ footer/
│   └── ui/           # Cursor, ScrollProgress, Magnetic
├── hooks/            # useReveal, useTheme, useActiveSection, useCountUp
├── index.css         # design tokens + theme system + primitives
└── App.js
design-system/        # persisted UI/UX Pro Max design system (source of truth)
```

## Getting started

```bash
npm install
npm start        # dev server (PORT/BROWSER configurable in .env)
npm run build    # production build
npm run deploy   # publish to GitHub Pages
```

The site is configured to deploy at `/My-PortFolio/` (see the `homepage` field
in `package.json`).
