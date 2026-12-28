# Task Board — Periyar Website Reconstruction (`.team/tasks.md`)

> Status: **ALL IMPLEMENTATION TASKS GATED ON `PENDING USER APPROVAL`**

| Task ID | Objective | Owner | Allowed Files | Dependencies | Status |
|---|---|---|---|---|---|
| **T0** | Brief, Discovery, Reference Audit & Architecture Plan | Chief Orchestrator, `scout`, `researcher`, `architect` | `.team/*` only | None | `DONE` (Awaiting Approval) |
| **T1** | Git init + Vite 6 + React 19 + TS + Tailwind v4 scaffold | `logic-builder` | `package.json`, `vite.config.ts`, `tsconfig.json`, `index.html`, `.gitignore`, `src/main.tsx`, `src/App.tsx` | User Approval | `NEEDS_APPROVAL` |
| **T2** | Data models, London clock hook, menu table-order state & form validation | `logic-builder` | `src/data/**`, `src/hooks/**`, `src/utils/**` | `T1` | `NEEDS_APPROVAL` |
| **T3** | Design tokens, `.tex` noise, `0–2000ms` hero choreography, Header, Footer, SVGs | `ui-builder` | `src/styles/**`, `src/components/**` | `T1` | `NEEDS_APPROVAL` |
| **T4** | Pages Batch 1: Home (`/`), Menu (`/menu`), Story (`/story`) | `ui-builder` | `src/pages/HomePage.tsx`, `src/pages/MenuPage.tsx`, `src/pages/StoryPage.tsx` | `T2`, `T3` | `NEEDS_APPROVAL` |
| **T5** | Pages Batch 2: Private Dining (`/private-dining`), Visit (`/visit`) | `ui-builder` | `src/pages/PrivateDiningPage.tsx`, `src/pages/VisitPage.tsx` | `T2`, `T3` | `NEEDS_APPROVAL` |
| **T6** | Multi-viewport Playwright + `replica` (`1920`, `1440`, `768`, `390`, `360`) & a11y/perf QA | `qa` | `.team/qa.md`, `tests/**`, `suites/**` | `T4`, `T5` | `NEEDS_APPROVAL` |
| **T7** | Independent security, license, fidelity & code quality audit (`SHIP`/`FIX`) | `reviewer` | `.team/review.md` | `T6` | `NEEDS_APPROVAL` |
