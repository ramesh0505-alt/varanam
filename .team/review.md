# Independent Review — Periyar Website Reconstruction (`.team/review.md`)

**Reviewer:** Independent Reviewer (`T7`, read-only)  
**Final Verdict:** **`SHIP`** *(with noted caveats)*

---

## 1. Plan & Decision Conformance
- **`D1` Core Stack**: `react@^19.0.0`, `vite@^6.0.0`, `typescript@~5.7.2`, `tailwindcss@^4.0.0`, `@tailwindcss/vite@^4.0.0`, `react-router-dom@^7.1.0` — **PASS**.
- **`D2` Motion & No GSAP**: `framer-motion@^12.0.0` + CSS keyframes (`heroopen`, `navin`, `shade`, `ink`, `upin`, `bmk`) in `src/styles/periyar.css`, `MotionConfig reducedMotion="user"` in `src/App.tsx`, zero `gsap` — **PASS**.
- **`D3` Typography**: Self-hosted `@fontsource/geist@^5.2.5` (`300–700`, OFL-1.1) — **PASS**.
- **`D4` Photography Licensing**: `PlaceholderPhoto` (`<div data-replica="placeholder" role="img">`) with aspect-matched ratios; no copyrighted external images hotlinked — **PASS**.
- **`D5` Client-Side Demo Boundary**: Clear demonstration notices on `/private-dining` and `/visit` — **PASS**.
- **Routes**: `/`, `/menu`, `/story`, `/private-dining`, `/visit` + catch-all & hash scroll — **PASS**.

## 2. Security, Secrets & Accessibility
- **XSS / Unsafe DOM**: `0` occurrences of `dangerouslySetInnerHTML`, `innerHTML`, or `eval(`.
- **Secrets**: `0` hardcoded keys or tokens.
- **`localStorage` Sanitization**: `sanitizeOrderMap()` in `src/hooks/useTableOrder.ts` validates types, IDs, and positive finite integers inside `try/catch`.
- **Accessibility**: Global `:focus-visible`, `prefers-reduced-motion`, `aria-label`, `aria-pressed`, `aria-live`, `role="alert"`, and disabled Monday slots.

## 3. Caveats & Unverified Scope
- **Caveat 1 (`replica` gate)**: `replica` `structure` score (`17.6`) reflects `PlaceholderPhoto` `<div>` containers vs reference `<img>` tags (`D4`) and continuous scroll-parallax differences.
- **Caveat 2 (Demo forms)**: `/private-dining` and `/visit` are client-side demonstrations (`D5`).
- **Not individually read in T7**: `StoryPage.tsx`, `useLondonTime.ts`, `dates.ts`, `validation.ts`, `PeriyarHeader.tsx`, `PeriyarFooter.tsx` (covered by `tsc -b && vite build` and Playwright QA).

**Final Decision: `SHIP`**
