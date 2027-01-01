# Architecture — Ajay Thorat Portfolio (ajaythorat.com)

## 1. High-Level System Design

The portfolio renders a server-rendered Next.js 16 App Router 2D editorial layout paired with a single-column command-sheet AI assistant (`ObservatoryAssistant`) powered by monochrome `thinking-orbs` live status indicators.

```
Server (SSR/SSG)                          Client Boundary
────────────────                          ───────────────
src/app/layout.tsx                        DefaultLayout (theme, Skip link, Navbar, Footer)
  ├─ Person & WebSite JSON-LD               ├─ ScrollProgressBar & ChapterRail
src/app/page.tsx                            ├─ ObservatoryAssistant (Command-sheet AI Assistant)
  ├─ ProfilePage, ItemList,                 │    ├─ ThinkingOrb (Monochrome active phase dots)
  │  SoftwareApplication JSON-LD            │    └─ /api/assistant (Intent engine + optional LLM)
  ├─ 00 SignalChapter       (Hero)          ├─ Section reveals (CSS + RevealObserver)
  ├─ 01 ArchitectureChapter (About & Exp)   └─ Theme switcher (Light default / Dark toggle)
  ├─ 02 ConnectionsChapter  (Topology)
  ├─ 03 IntelligenceChapter (DevCompass Lab)
  ├─ 04 EvidenceChapter     (Work & Notes)
  └─ 05 HorizonChapter      (Contact)
```

## 2. Shared Data & Grounded AI Architecture

Shared deterministic modules under `src/lib/observatory/` (`chapters.ts`, `graph.ts`, `palette.ts`) and `src/lib/assistant/` (`types.ts`, `knowledge.ts`, `engine.ts`) keep chapter navigation, system topology filtering, JSON-LD / `llms.txt` entities, and AI assistant answers anchored in a single verified source of truth.

Dedicated static case-study routes live at `/work/[slug]` (`src/app/work/[slug]/page.tsx`) alongside `/open-source/devcompass` and `/experience/details/[id]`.

## 3. Color Palette & Surface System

- **Ivory Paper** `#F8FAFC` / **Crisp Card** `#FFFFFF`: Light default backdrop and elevated cards
- **Deep Slate Void** `#0A0F1C` / **Elevated Slate** `#111827`: Dark mode surface tokens
- **Slate Ink** `#0F172A` / **Muted Slate** `#475569`: High-contrast typography hierarchy
- **Cobalt Blue** `#2563EB` (Light) / **Sky-Cobalt** `#60A5FA` (Dark): Primary interactive accent
- **Sky Blue** `#0369A1` / `#38BDF8`: Secondary badge and citation highlight
- **Emerald** `#047857` / `#34D399`: Live availability and listening signal

All panels use hairline `1px` borders, clean frosted light/dark contrast tokens (`@layer base` / `@layer components` in `src/app/globals.css`), and direct static image delivery (`images.unoptimized: true` in `next.config.ts`).

## 4. Accessibility & SEO

- **Reduced Motion**: `prefers-reduced-motion` pauses orbital/reveal motion and freezes `thinking-orbs` into a static frame while preserving interactive prompt selection and keyboard navigation.
- **Grounded Honesty**: Portfolio metrics match verified source records (`experienceData`, `projectsData`, `about.ts`). The Chapter 03 DevCompass Lab explicitly labels its sample dependency graph as simulated demo data, and `/api/assistant` escalates repeated unclear queries directly to `#contact`.
- **SEO / GEO / AEO**: Synchronized JSON-LD (`Person`, `WebSite`, `ProfilePage`, `ItemList`, `SoftwareApplication`, `BreadcrumbList`), `robots.txt` AI crawler directives, `/sitemap.xml`, and `/llms.txt`.
