# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Personal portfolio website for Aiichiro Oga (web engineer, Fukuoka, Japan). Single-page application built with React + TypeScript + Vite. Content is bilingual (Japanese/English).

## Commands

- `npm run dev` — Start dev server on port 3000
- `npm run build` — Production build
- `npm run preview` — Preview production build

No test framework, linter, or formatter is configured.

## Architecture

**Entry flow:** `index.html` → `src/main.tsx` → `src/App.tsx`

**App.tsx** orchestrates the full page layout:
1. `Preloader` — 3D cube loading animation (blocks scroll until complete)
2. `Navigation` — Fixed top navbar
3. `BackgroundScene` — Fixed background 3D scene (rotating rings + particles), loaded via `Suspense` + `ErrorBoundary`
4. Sections in order: `Hero` → `About` → `TwoColumnSection` (Policy + BuildingBlocksScene) → `TechStack` → `TwoColumnSection` (Profile + ProfileScene) → `Contact` → `Footer`

**Directory structure:**
```
src/
  main.tsx                    ← Entry point
  App.tsx                     ← Root layout
  constants.ts                ← SECTION_IDS, COLORS
  types/global.d.ts           ← Vara.js & R3F type declarations
  styles/
    globals.css               ← Tailwind v4 + custom CSS
    preloader.css              ← Preloader 3D CSS animations
  data/content.ts             ← All text content
  hooks/useScrollProgress.ts  ← Scroll progress for ThreeScene
  components/
    layout/                   ← Navigation, Footer, TwoColumnSection
    sections/                 ← Hero, About, TechStack, Contact
    ui/                       ← Preloader, ErrorBoundary
    scenes/                   ← BackgroundScene, RubiksScene, BuildingBlocksScene, ProfileScene
```

**Content:** All text content is centralized in `src/data/content.ts`. Edit content there, not in components.

**Theme:** Tailwind CSS v4 with `@theme` block in `src/styles/globals.css`. Custom colors: `primary`, `secondary`, `accent`, `accent-light`, `surface`, `white`. Three.js materials use `COLORS` from `src/constants.ts`.

## Key Technical Details

- **Styling:** Tailwind CSS v4 via `@tailwindcss/vite` plugin (build-time, not CDN). Fonts loaded via CDN (Google Fonts, Vara.js).
- **Animations:** `motion` package (`motion/react`) for scroll-triggered animations (`whileInView`, `useScroll`). Vara.js for handwriting SVG animations.
- **3D:** Three.js via `@react-three/fiber` and `@react-three/drei`. All 3D scenes wrapped with `ErrorBoundary`.
- **TypeScript:** Strict mode enabled. R3F JSX types extended via `declare module 'react'` in `global.d.ts`.
- **Path alias:** `@/*` maps to `src/` (configured in both `vite.config.ts` and `tsconfig.json`).
- **Environment variables:** `GEMINI_API_KEY` in `.env.local`, exposed as `process.env.GEMINI_API_KEY` and `process.env.API_KEY` via Vite's `define`.
- **No backend:** Entirely client-side static site.
