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

**Entry flow:** `index.html` → `index.tsx` → `App.tsx`

**App.tsx** orchestrates the full page layout:
1. `Preloader` — 3D cube loading animation (blocks scroll until complete)
2. `Navigation` — Fixed top navbar
3. `ThreeScene` — Fixed background 3D scene (rotating rings + particles), loaded via `Suspense`
4. Sections in order: `Hero` → `About` → `SectionTypeB` (Policy + OrigamiScene) → `TechStack` → `SectionTypeB` (Profile + ProfileScene) → `Contact` → `Footer`

**Reusable section layouts:**
- `SectionTypeA` — Simple text section (tag, title, subtitle)
- `SectionTypeB` — Two-column layout (text + visual component, supports `reverse` prop)
- `SectionTypeC` — Grid of cards

**3D visuals** (`components/visuals/`): Each is a React Three Fiber `Canvas` scene.
- `RubiksScene` — Interactive Rubik's cube with OrbitControls (used in About)
- `OrigamiScene` (exports `ConstructionScene`) — LEGO-style falling blocks animation
- `ProfileScene` — Google Maps embed + live weather from Open-Meteo API

**Content:** All text content is centralized in `data/content.ts`. Edit content there, not in components.

**Theme & constants:** `constants.ts` defines `THEME` (colors, fonts, grid) and `SECTION_IDS`.

## Key Technical Details

- **Styling:** Tailwind CSS loaded via CDN in `index.html` (not installed as npm dependency). Fonts also loaded via CDN (Google Fonts, Vara.js).
- **Animations:** Framer Motion for scroll-triggered animations (`whileInView`, `useScroll`). Vara.js for handwriting SVG animations in Hero.
- **3D:** Three.js via `@react-three/fiber` and `@react-three/drei`.
- **Path alias:** `@/*` maps to the project root (configured in both `vite.config.ts` and `tsconfig.json`).
- **Environment variables:** `GEMINI_API_KEY` in `.env.local`, exposed as `process.env.GEMINI_API_KEY` and `process.env.API_KEY` via Vite's `define`.
- **No backend:** Entirely client-side static site.
