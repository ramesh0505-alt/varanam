# Architectural Decisions — Periyar Website Reconstruction (`.team/decisions.md`)

> Status: **APPROVED BY USER (2026-12-28)**

## Decision Log

| ID | Decision | Rationale | Alternatives Rejected | Status |
|---|---|---|---|---|
| **D1** | **React 19 + Vite 6 + TypeScript + Tailwind CSS v4 + `react-router-dom` v7** | Matches Windows Node `v26.12.1` compatibility, tree-shakes cleanly, supports exact arbitrary token values for `replica` scoring, and avoids heavy SSR/Next.js overhead for a static/client-rendered 5-route site. | Next.js (unnecessary SSR), plain vanilla HTML/JS (harder component reuse across 5 routes). | `NEEDS_APPROVAL` |
| **D2** | **Framer Motion + Native CSS Keyframes (`heroopen`, `navin`, `shade`, `ink`, `upin`) instead of GSAP** | Live reference audit proves all animations are CSS keyframes/transitions + `IntersectionObserver`/scroll-progress; Framer Motion (MIT) handles `AnimatePresence`, `useReducedMotion()`, and route/drawer transitions without GSAP's proprietary licensing constraints. | GSAP + ScrollTrigger (proprietary Standard License, unnecessary for measured reference curves). | `NEEDS_APPROVAL` |
| **D3** | **Self-hosted `@fontsource/geist` (OFL-1.1) + Inline React SVGs for brand marks** | Reference uses open-source `Geist` (`300–700`); self-hosting guarantees zero FOUT/FOIT and deterministic `replica` typography/pixel scoring. | External Google Fonts CDN only (network latency variability in visual regression). | `NEEDS_APPROVAL` |
| **D4** | **Photography Licensing & `data-replica="placeholder"` Strategy** | `kuriwood.com/sites/periyar/photos/*.jpg` belong to their owners. Use dimension-matched `data-replica="placeholder"` containers during `replica` layout/style/motion verification, or user-supplied/licensed photography if provided. | Scraping/hotlinking copyrighted reference photos into production without owner permission. | `NEEDS_APPROVAL` |
| **D5** | **Client-Side Demonstration Boundary for Forms** | Reference `/private-dining` and `/visit` only emit Cloudflare RUM beacons (`POST /cdn-cgi/rum?`) with no booking API. Implement full validation, interactive state, and confirmation/copy UX clearly labelled as a client-side demonstration. | Inventing a fake backend or claiming real table reservations are processed. | `NEEDS_APPROVAL` |
| **D6** | **Initialize `git init` + `.gitignore` before Phase 4** | Workspace is currently empty with no Git repo; initializing Git with `.gitignore` (`node_modules/`, `dist/`, `.replica/`) ensures rollback safety and clean diffs. | Proceeding without version control. | `NEEDS_APPROVAL` |
