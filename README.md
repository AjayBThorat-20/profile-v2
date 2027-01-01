# Ajay Thorat — Portfolio (`ajaythorat.com`)

**Editorial Engineering Portfolio & Grounded AI Super Assistant**

Personal engineering portfolio of **Ajay Bhimrao Thorat**, Software Engineer, Full-Stack Developer, and Open-Source Creator based in Mumbai, India.

Built with **Next.js 16 (App Router + Turbopack)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, and **GSAP (`@gsap/react`)**.

## Highlights

- **Portfolio AI Assistant (`ObservatoryAssistant`)**:
  - Single-column command sheet (`Alt+K` / `Esc`) powered by `thinking-orbs` monochrome status indicators (`listening`, `searching`, `solving`, `composing`, `shaping`) that dismiss cleanly when idle and honor `prefers-reduced-motion`.
  - **Grounded Citation & Escalation Engine** (`/api/assistant`, `src/lib/assistant/engine.ts`) anchored strictly in verified portfolio constants (`experienceData`, `projectsData`, `about.ts`) with topology node focusing, multi-turn continuity, optional `GEMINI_API_KEY`/`OPENAI_API_KEY` synthesis, and honest escalation to `#contact`.
- **Clean 2D Editorial Chapters**:
  - `00 · Signal`: Two-column editorial hero pairing Fraunces display typography, verified impact metrics, primary CTAs, and Ajay's framed portrait.
  - `01 · Architecture`: Two-column About & Experience overview (`Mumbai Biocluster`, `Renewalytics`, `ShypBUDDY` with company logos), Education, Certifications, and Co-Curricular highlights.
  - `02 · Connections`: Interactive system topology filter (`All`, `Work`, `Open Source`, `Platform`), seven engineering disciplines matrix, and verified production stack ledger.
  - `03 · Intelligence`: Interactive DevCompass dependency lab with clearly labeled deterministic simulated demo findings, search filtering, and live inspector sidebar.
  - `04 · Evidence`: Selected project case studies (`/work/[slug]`), GitHub contribution heatmap, and Architecture Notes.
  - `05 · Horizon`: Direct contact form, SMTP contact route, and availability links.
- **Accessible & AI-Search Ready Architecture**:
  - Semantic HTML, JSON-LD (`Person`, `WebSite`, `ProfilePage`, `ItemList`, `SoftwareApplication`, `BreadcrumbList`), persistent chapter navigation (`Work`, `About`, `Notes`, `Contact`), `/llms.txt`, and `robots.txt` AI crawler directives.
  - Reduced-motion compliance across CSS transitions, GSAP reveals, and `thinking-orbs` indicators.
- **Dedicated Routes**:
  - `/` — Six-chapter 2D editorial portfolio with grounded AI Super Assistant
  - `/work/[slug]` — Individual case-study routes (`devcompass`, `crime-predict`, `linkedin-clone`, `study-partner`)
  - `/open-source/devcompass` — Technical architecture & security case study for **DevCompass**
  - `/experience/details/[id]` — In-depth role write-ups with live product captures and team reviews
  - `/sitemap.xml`, `/robots.txt`, `/llms.txt`, `/manifest.webmanifest`

See [ARCHITECTURE.md](./ARCHITECTURE.md) for rendering, state machine, palette, shader, and adaptive quality details.

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Verification Commands

```bash
npx tsc --noEmit   # TypeScript typecheck
npm run lint       # ESLint (Core Web Vitals + TypeScript + React Hooks)
npm test           # Jest unit & component test suite
npm run build      # Production Next.js build (requires network for next/font/google)
npm run start      # Serve production build locally
```

## Environment Variables

Optional configuration in `.env.local`:

- `NEXT_PUBLIC_SITE_URL` — Canonical base URL (defaults to `https://ajaythorat.com`)
- `GITHUB_TOKEN` — Server-only GitHub token for private/org contributions in `/api/github-contributions`
- `FROM_EMAIL_USER` / `FROM_EMAIL_PASS` / `TO_EMAIL_USER` — SMTP credentials for `sendContactEmail`
- `NEXT_PUBLIC_GA_ID` — Google Analytics ID (`lazyOnload`)
- `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` / `NEXT_PUBLIC_BING_SITE_VERIFICATION` — Search console verification tokens

## Deployment

1. Configure environment variables on your host (Vercel or Node.js container).
2. Run `npm ci && npm run build`.
3. Verify `/`, `/open-source/devcompass`, `/experience/details/3`, `/sitemap.xml`, and `/robots.txt`.
4. Start with `npm run start` (or deploy via Vercel Git integration).
