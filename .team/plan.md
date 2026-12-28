# Architecture & Implementation Plan — Periyar Website Reconstruction

> **Status**: `PENDING USER APPROVAL` (Planning-only phase; no application code or dependencies installed)  
> **Target Reference**: `https://kuriwood.com/sites/periyar/`  
> **Routes**: `/`, `/menu`, `/story`, `/private-dining`, `/visit`  
> **Target Viewports**: `1920px`, `1440px`, `768px`, `390px`, `360px`

---

## 1. Requirements, Assumptions & Non-Goals

### Verified Requirements
- **Visual & Layout Fidelity**: Exact proportions, typography (`Geist`), spacing, color palette, borders, radii, and surface textures matching `blueprint.md` and `routes-audit.json`.
- **Multi-Page Routing**: Full client-side navigation across `/`, `/menu`, `/story`, `/private-dining`, and `/visit` (supporting clean URLs and `#book`, `#enquire`, `#small`, `#backwaters`, `#malabar`, `#sadya`, `#rice`, `#sweet`, `#drinks` hash anchors).
- **Choreography & Motion**:
  - Measured 0–2000ms+ hero opening choreography (`heroopen` clip-path + scale, `navin` header, `shade` scrim, `ink` SVG mask reveal, `upin` intro & live London clock).
  - Scroll-triggered word-split `.spl` reveals, staggered 4-card `.oc` grid, `70` / `19` live counters, top scroll progress bar, and rolling-link `.rl` hover micro-interactions.
  - Full `prefers-reduced-motion` support.
- **Interactive Parity**:
  - **Live London Clock**: Real-time `Europe/London` time, open/closed status (`Mon` closed, `Tue–Thu` 5.30–10.30, `Fri–Sat` 12–2.30 & 5.30–11, `Sun` Sadya 12–4), and timeline indicator bar (`11am` – `5pm` – `Midnight`).
  - **Menu (`/menu`)**: Dish search, category anchor rail, dietary/highlight filters (`All`, `Veg`, `Popular`, `Hot`), empty-state `show everything` reset, `+`/`−` quantity controls, floating table summary bar/drawer, live total calculation, `Copy list` to clipboard, and `Clear` list.
  - **Story (`/story`)**: Multi-chapter narrative (`The hills` → `Muziris` → `Kochi` → `Kozhikode` → `London`), animated number counters, kitchen & room showcase, pronunciation guide (`peh-ree-yaar`).
  - **Private Dining (`/private-dining`)**: Format selection (`Sadya`, `Feast`, `Whole room` + radio group), date strip picker, guest count selector, name/email validation, client-side enquiry submission feedback, and copyable summary.
  - **Visit / Booking (`/visit`)**: Date strip picker (with `Closed` Monday states), guest count selector, time slot selector, name/notes fields, validation, and client-side booking confirmation.
- **Accessibility & Performance**: Semantic HTML5 landmarks, keyboard-navigable controls, accessible form labels and `aria-live` status regions, `loading="lazy"` on below-the-fold media, zero CLS, and `replica` + Playwright verification across all 5 viewports.

### Explicit Assumptions
- **Client-Side Demo Forms**: `routes-audit.json` confirms the reference only emits Cloudflare RUM beacons (`POST /cdn-cgi/rum?`) and has no booking/enquiry backend API. Private Dining enquiry and Table Booking submissions will be implemented as **client-side demonstrations** with realistic validation, state transitions, and clear demo labeling.
- **Greenfield Setup**: Workspace `c:\Users\ramesh\OneDrive\Desktop\varnam kitchen` is currently empty (only `.team/` exists) and will be initialized with `git init` and Vite + React + TypeScript + Tailwind CSS v4 upon approval.
- **Windows Tooling**: Because PowerShell `Restricted` execution policy blocks bare `npm`/`npx`, all build/test commands will use `npm.cmd` / `npx.cmd` or `node`.

### Non-Goals
- No backend server, database, payment gateway, or real email/SMS reservation dispatch.
- No GSAP / Club GreenSock dependency unless a specific scroll-scrubbed effect cannot be achieved with CSS + Framer Motion (currently all measured animations are CSS keyframes/transitions + IntersectionObserver/Framer Motion).

---

## 2. Proposed System Architecture

### Stack Overview
- **Runtime**: React 19 + TypeScript (Apache-2.0)
- **Bundler**: Vite 6 (MIT)
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`, MIT) + custom CSS `@theme` & design-token stylesheet for exact `--paper`, `--sand`, `--night`, `--pep`, `--ink`, `--mute`, `--cream`, `--rule`, and noise texture `.tex` rules.
- **Routing**: `react-router-dom` v7 (MIT) with `BrowserRouter` + `ScrollToTopAndHash` helper.
- **Animation**: `framer-motion` (MIT) for `AnimatePresence`, `whileInView` reveals, animated counters, and `useReducedMotion()`, paired with exact CSS `@keyframes` (`heroopen`, `navin`, `shade`, `ink`, `upin`, `bmk`) for the 0–2000ms+ opening choreography.
- **Icons**: `lucide-react` (ISC) for UI icons (search, plus, minus, copy, check, arrow, calendar, clock, close).

### Directory & Module Structure (Proposed)
```text
src/
├── main.tsx                  # App entry, Geist font import, BrowserRouter
├── App.tsx                   # Route definitions + MotionConfig (reducedMotion="user")
├── styles/
│   ├── tokens.css            # Exact CSS variables, type scale, radii, shadows, noise SVG
│   └── animations.css        # Exact @keyframes (heroopen, navin, shade, ink, upin, bmk, .rl)
├── data/
│   ├── menuData.ts           # All 7 menu categories, dishes, prices, tags (Veg/Popular/Hot)
│   ├── hoursData.ts          # Opening hours & Europe/London live status calculator
│   ├── privateDiningData.ts  # 3 formats, room stats, 30-day date generator
│   └── storyData.ts          # River chapters, stats, kitchen/room copy
├── hooks/
│   ├── useLondonTime.ts      # Live London clock & service window progress
│   ├── useScrollProgress.ts  # Top 2px terracotta scroll progress bar
│   └── useTableOrder.ts      # Menu cart state, totals, clipboard copy, localStorage sync
├── components/
│   ├── layout/
│   │   ├── Header.tsx        # Fixed glassmorphic .nv header + mobile drawer
│   │   ├── Footer.tsx        # .ft3 CTA card + .fbody textured red footer + live widget
│   │   └── PageTransition.tsx
│   └── ui/
│       ├── LiveClockCard.tsx # Reusable .live / .live.lt London service status widget
│       ├── SplitHeading.tsx  # .spl word-by-word animated heading
│       ├── RollingLink.tsx   # .rl dual-span vertical roll hover link
│       ├── CountUpStat.tsx   # Animated 70 / 19 stat counter
│       └── DateStripPicker.tsx # 30-day horizontal date selector for Visit & Private Dining
└── pages/
    ├── HomePage.tsx          # /
    ├── MenuPage.tsx          # /menu
    ├── StoryPage.tsx         # /story
    ├── PrivateDiningPage.tsx # /private-dining
    └── VisitPage.tsx         # /visit
```

### Asset & Licensing Strategy
- **Typography**: `Geist` (`300`, `400`, `500`, `600`, `700`) via `@fontsource/geist` (OFL-1.1) or Google Fonts `<link>`.
- **Photography**: Images at `https://kuriwood.com/sites/periyar/photos/*.jpg` belong to their respective owners. During `replica` layout/box verification, use `data-replica="placeholder"` or clean aspect-matched placeholders (`1450×1800`, `1800×1344`, `1800×1207`); for production delivery, swap in user-approved/licensed photography in `public/photos/` (see `PENDING USER APPROVAL`).
- **SVGs**: Recreate the `40×42` header brand mark, `1354×421` `Periyar` hero/footer script wordmark, and `467×480` footer emblem cleanly as inline React SVG components.

---

## 3. Exact Design Tokens & CSS Variables

Extracted directly from `blueprint.md` (`1440×900`):

```css
:root {
  /* Core Palette */
  --paper: #f5f0e8;
  --sand: #e7dfd2;
  --night: #15100e;
  --pep: #a81c12;
  --ink: #1b1512;
  --mute: #6c6157;
  --cream: #f3ece0;
  --rule: #1b151220;

  /* Extended Surface & Accent Tokens */
  --red-surface: #931810;       /* Textured pepper red (.ab, .fbody) */
  --warm-white: #fbf8f3;        /* .how section */
  --terracotta: #c2603a;        /* .oc cards & .prog bar */
  --card-cream: #fbf3ea;        /* Card text & badges */
  --card-ink-sub: #7a3218;      /* Card badge number */
  --header-glass: #a91c12bd;    /* Fixed .nv glassmorphic red */
  --header-border: #ffd6c438;
  --live-glass: #15100d61;
  --live-border: #f5ebe133;

  /* Radii & Spacing */
  --r: clamp(14px, 1.6vw, 24px);
  --r2: clamp(10px, 1.1vw, 16px);
  --gap: clamp(6px, 0.8vw, 12px);

  /* Motion */
  --ease: cubic-bezier(0.2, 0.7, 0.2, 1);
  --ease-reveal: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-clip: cubic-bezier(0.76, 0, 0.24, 1);
  --ease-ink: cubic-bezier(0.55, 0.05, 0.25, 1);
}
```

- **Typography**: `Geist, "Helvetica Neue", Arial, sans-serif`. Key desktop sizes: Hero SVG `149.8px`, Page H1 `144px–158.4px`, Section H2 `49px–57.6px` (letter-spacing `-2.2px` to `-3.2px`), Card H3 `31.7px`, Body `17px–18.7px`, Meta/Nav `13px–15px`, Micro labels `11px` uppercase (`ls 0.4px–0.7px`).
- **Noise Texture (`.tex`)**: Inline SVG `feTurbulence` data URI (`width="240" height="240"`) layered over `--red-surface` (`#931810`).
- **Responsive Breakpoints**:
  - Desktop Wide: `1920px`
  - Desktop Standard: `1440px` (reference baseline)
  - Tablet: `768px` (header padding `0 8px 0 14px`, hero H1 `79.9px`, 2-col/stacked grids)
  - Mobile: `390px` & `360px` (hero H1 `56px`, `.hxi` padding `104px 16px 20px`, 1-col `.ocs` & `.hg` grids, H2 `30px–34px`, mobile nav drawer)

---

## 4. Page-by-Page & Animation/Interaction Breakdown

### Global Chrome
- **Fixed Header (`.nv`)**: `1400×64px` (at `1440px`), `border-radius: 20px`, `backdrop-filter: blur(18px) saturate(1.6)`, `40×42` logo SVG, rolling-link nav items (`Menu`, `Story`, `Private dining`), cream CTA button (`Book a table` → `/visit#book`), and mobile menu drawer at `<=768px`.
- **Top Scroll Progress Bar (`.prog`)**: Fixed `2px` bar in `#c2603a` tracking window scroll percentage.
- **Footer (`.ft3`)**:
  - Upper white card (`.fcta`, `radius: 28px 28px 0 0`) with dark left panel (`.fcd`, `#15100e`, animated `467×480` SVG emblem, `"Come hungry. Bring people."`, `Book a table` & `See the menu` pill buttons) and shopfront photo on the right.
  - Lower textured red body (`.fbody.tex`, `#931810`, `radius: 0 0 28px 28px`) with 3-column info grid (`TALK TO US`, `PAGES` rolling pills, `FIND US` Lamb's Conduit Street, `HOURS` cream card with embedded `.live.lt` widget), giant `Periyar` SVG (`1313×408`), and legal/demo notice (`SAMPLE SITE: ADDRESS, PHONE, PRICES AND DISHES ARE PLACEHOLDERS.`).

### Route 1: `/` (Home)
- **0–2000ms+ Hero Opening Choreography**:
  1. `0ms–2000ms` (`heroopen`): Dining room image starts at `scale(1.3)` + `clip-path: inset(22% 30% 30% round 32px)`, unclips to `inset(0px)` by `60%` (`1200ms`) and settles to `scale(1)` by `2000ms` (`cubic-bezier(0.76, 0, 0.24, 1)`).
  2. `100ms–1000ms` (`navin`): Header `.nv` slides down from `translateY(-24px), opacity: 0` (`900ms`, `var(--ease)`).
  3. `200ms–1600ms` (`bmk`): Footer emblem SVG rotates `-16deg → -8deg` and fades in (`1400ms`).
  4. `1000ms–2400ms` (`shade`): Hero dark gradient scrim fades `opacity: 0 → 1` (`1400ms`, `ease`).
  5. `1000ms–3800ms` (`ink`): `Periyar` SVG wordmark (`1354×421`) reveals left-to-right via `mask-position: 100% → 0px`, `translateX(-2%) skewX(-4deg) → none`, `blur(8px) → blur(0px)` (`2800ms`, `var(--ease-ink)`).
  6. `1200ms–2300ms` (`upin`): Address paragraph + `See the menu` underlined link rise `translateY(26px) → 0`, `opacity: 0 → 1` (`1100ms`, `var(--ease-reveal)`).
  7. `1350ms–2450ms` (`upin`): Bottom hero row (`Since 2027`, `"Kerala coastal cooking, at full volume."`, and `.live` London clock widget) rises into place.
- **Sections**:
  1. **About (`.ab.tex`, `#931810`)**: 12-column editorial statement.
  2. **How to eat here (`.how`, `#fbf8f3`)**: Word-split H2 `"Order to share, and keep ordering."` + 3-column guide (`Order a few`, `Share everything`, `Finish slowly`).
  3. **What is Periyar (`.wp2`, `#ffffff`)**: Animated `70` covers counter + quote H2 + kitchen/curry photos + `Read our story` dark pill button.
  4. **What's on (`.wo5`, `#f5f0e8`)**: Word-split H2 + 4 staggered terracotta cards (`.ocs`, `80ms` delay stagger, `blur(6px) translateY(36px) → none`, `.oci` image `clip-path` wipe): `01 Dinner`, `02 Lunch` (offset `+48px` top), `03 The feast`, `04 Private dining` (offset `+48px` top) + white walk-in bar strip (`.obar`) with pulsing terracotta dot.

### Route 2: `/menu` (Menu)
- **Header & Feast Banner**: `"The menu"` H1 (`158.4px`), `"The feast"` callout.
- **Interactive Controls**:
  - Sticky/top search input (`placeholder="Search dishes"`), filter pills (`All`, `Veg`, `Popular`, `Hot`), and 7 category jump links (`To start 05`, `From the backwaters 04`, `From Malabar 04`, `Sunday sadya 20`, `Rice and bread 04`, `Sweet 02`, `Drinks 04`).
  - Dish rows across all 7 sections (including dark `#15100e` `#sadya` spotlight section) with `−` / `+` quantity buttons.
  - Empty search state with `"show everything"` reset button.
  - Floating table order summary bar/drawer showing item count, running `£` total, `Copy list` (copies formatted order to clipboard with confirmation state), and `Clear` button.

### Route 3: `/story` (Story)
- **Hero**: Textured red `#931810` header `"Our story"` (`144px`).
- **Dark River Timeline (`#15100e`)**: `"Down the river, to London."` with 5 chapters (`The hills`, `Muziris`, `Kochi`, `Kozhikode`, `London`) and scroll-triggered photography.
- **Numbers (`#fbf8f3`)**: `"What we cook, in numbers."` with animated count-up stats (including `70` and `19`).
- **Spaces (`#f5f0e8`) & Pronunciation (`#ffffff`)**: `"The kitchen and the room."` + `"Say it peh-ree-yaar."`.

### Route 4: `/private-dining` (Private Dining)
- **Hero**: Textured red `#931810` header `"Private dining"` (`144px`).
- **Formats (`#fbf8f3`)**: `"Three ways to take a table."` (`Sadya`, `Feast`, `Whole room`).
- **Room Stats (`#931810`)**: `"The rooms, in numbers."`
- **Enquiry Form (`#enquire`, `#f5f0e8`)**: `"Tell us about your evening."` — format radio selector, 30-day date strip, guest count selector, name/email/notes inputs with validation, client-side demo submission state, and copy-summary button.

### Route 5: `/visit` (Visit & Book a Table)
- **Hero**: Textured red `#931810` header `"Book a table"` (`144px`).
- **Booking Form (`#book`, `#f5f0e8`)**: `"Pick a day, a time and who's coming."` — 30-day date strip (marking Mondays / closed days disabled), guest count selector, available time slots, name/notes inputs, validation, and client-side demo confirmation state.
- **Hours (`#fbf8f3`) & Directions (`#ffffff`)**: `"Opening hours."` + `"Two minutes from Holborn."` (14 Lamb's Conduit Street, London WC1N 3LE).

---

## 5. Recommended Dependencies

| Package | License | Justification |
|---|---|---|
| `react` & `react-dom` (`^19.0.0`) | MIT | Component UI runtime |
| `vite` (`^6.0.0`) + `@vitejs/plugin-react` | MIT | Fast dev server & ESBuild/Rollup bundler |
| `typescript` (`^5.7.0`) | Apache-2.0 | Type safety across data models, hooks, and components |
| `tailwindcss` (`^4.0.0`) + `@tailwindcss/vite` | MIT | Utility styling & CSS-first design token integration |
| `react-router-dom` (`^7.1.0`) | MIT | Multi-page routing (`/`, `/menu`, `/story`, `/private-dining`, `/visit`) |
| `framer-motion` (`^12.0.0`) | MIT | `whileInView` reveals, counters, `AnimatePresence`, `useReducedMotion()` |
| `lucide-react` (`^0.475.0`) | ISC | Crisp tree-shakeable icons |
| `@fontsource/geist` | OFL-1.1 | Self-hosted Geist font (`300–700`) with zero external font flicker |
| `playwright` (devDependency) | Apache-2.0 | Automated multi-viewport visual & interactive QA |

---

## 6. Task Breakdown (Non-Overlapping File Ownership)

> **Conflict Analysis**:
> - `logic-builder` owns `src/data/*`, `src/hooks/*`, and pure validation/formatting utilities.
> - `ui-builder` owns `src/styles/*`, `src/components/*`, and `src/pages/*`.
> - `T1` (Scaffold) runs first so `package.json`, `tsconfig.json`, and `vite.config.ts` are locked before parallel work.
> - `T2` (`logic-builder`) and `T3` (`ui-builder`) run in parallel with **zero overlapping files** once `T1` completes.
> - `T4` (`ui-builder`) and `T5` (`ui-builder`) wire pages to `T2` hooks/data after `T2` & `T3` complete.

| Task ID | Objective | Owner | Allowed Files | Dependencies | Acceptance Criteria | Test Procedure |
|---|---|---|---|---|---|---|
| **T1** | Initialize Git, Vite 6 + React 19 + TS + Tailwind v4 project, install approved deps | `logic-builder` | `package.json`, `tsconfig.json`, `vite.config.ts`, `index.html`, `.gitignore`, `src/main.tsx`, `src/App.tsx` | User Approval | `npm.cmd run build` succeeds with zero TS errors; Geist font loads; routes resolve. | Run `npm.cmd run build` and `npm.cmd run dev` smoke check. |
| **T2** | Implement all typed domain data (`menuData`, `hoursData`, `privateDiningData`, `storyData`) & hooks (`useLondonTime`, `useScrollProgress`, `useTableOrder`, form validators) | `logic-builder` | `src/data/**`, `src/hooks/**`, `src/utils/**` | T1 | All 7 menu categories & dishes typed; London open/closed logic matches `hoursData`; `useTableOrder` computes totals, filters, copy text, and clear; date strip marks Mondays closed. | Run unit tests (Vitest or Node test runner) covering filters, totals, London clock windows, and form validation. |
| **T3** | Implement design tokens (`tokens.css`), exact keyframes (`animations.css`), and shared UI/layout components (`Header`, `Footer`, `LiveClockCard`, `SplitHeading`, `RollingLink`, `CountUpStat`, `DateStripPicker`) | `ui-builder` | `src/styles/**`, `src/components/**` | T1 | Exact CSS variables (`--paper`, `--pep`, etc.), 0–2000ms+ keyframes, `.tex` noise, `Header` glassmorphism, `Footer` 3-col + giant SVG, and `prefers-reduced-motion` rules implemented. | Inspect rendered components at `1440px` & `390px`; verify zero TS/CSS errors. |
| **T4** | Build `/` (`HomePage`), `/menu` (`MenuPage`), and `/story` (`StoryPage`) wired to `T2` & `T3` | `ui-builder` | `src/pages/HomePage.tsx`, `src/pages/MenuPage.tsx`, `src/pages/StoryPage.tsx` | T2, T3 | Hero 0–2000ms choreography matches `blueprint.md`; 4-card `.ocs` stagger works; `/menu` search, Veg/Popular/Hot filters, `+`/`−` steppers, floating summary, copy, clear, and empty state work; `/story` chapters & `70`/`19` counters animate. | `npm.cmd run build`; manual + Playwright check of `/`, `/menu`, `/story`. |
| **T5** | Build `/private-dining` (`PrivateDiningPage`) and `/visit` (`VisitPage`) wired to `T2` & `T3` | `ui-builder` | `src/pages/PrivateDiningPage.tsx`, `src/pages/VisitPage.tsx` | T2, T3 | Format radios, 30-day date strip (Mondays closed on `/visit`), guest count, time slots, validation errors, and client-side demo submission + copy feedback work cleanly. | `npm.cmd run build`; interactive form submission & validation test on `/private-dining` and `/visit`. |
| **T6** | Cross-viewport QA, `replica` fidelity audit (`layout`, `style`, `pixels`, `motion`), accessibility & keyboard audit | `qa` | `.team/qa.md`, `tests/**` | T4, T5 | All 5 routes pass across `1920px`, `1440px`, `768px`, `390px`, `360px` with zero console errors, zero horizontal overflow, keyboard-accessible controls, and `replica` targets met. | Run Playwright suite + `replica` compare across all 5 viewports and record in `.team/qa.md`. |
| **T7** | Independent security, code quality, and spec compliance review | `reviewer` | `.team/review.md` | T6 | Verify no unapproved dependencies, no fake backend claims, clean code, and `SHIP` verdict. | Audit diff, `package.json`, and `.team/qa.md`; issue `SHIP` or `FIX`. |

---

## 7. Risks, Unknowns & Approval Gate

### Risks & Mitigations
1. **PowerShell `Restricted` Policy & OneDrive Path Spaces**: Always quote `"c:\Users\ramesh\OneDrive\Desktop\varnam kitchen"` and invoke `npm.cmd` / `npx.cmd` instead of `npm` / `npx`.
2. **Third-Party Photography Licensing**: Reference photos on `kuriwood.com` are copyrighted. Using `data-replica="placeholder"` or approved replacement images prevents copyright infringement while keeping exact box proportions.
3. **Font & SVG Mask Browser Differences**: Safari/Chromium `-webkit-mask-position` for the `Periyar` SVG `ink` reveal needs dual `-webkit-mask-*` and standard `mask-*` properties.
4. **Estimated Complexity**: **Medium-High** (5 full routes, bespoke 0–2000ms+ hero choreography, interactive menu builder, dual booking/enquiry flows, and 5-viewport `replica` verification).

### Decisions Requiring User Approval (`PENDING USER APPROVAL`)
1. **Tech Stack & Dependencies**: Approve React 19 + Vite 6 + TypeScript + Tailwind CSS v4 + `react-router-dom` + `framer-motion` + `lucide-react` + `@fontsource/geist` (+ `playwright` devDependency).
2. **Photography & Content Strategy**: Confirm whether to use aspect-matched placeholders (`data-replica="placeholder"`) during build/verification or supply licensed local photography for `public/photos/`.
3. **Demo Form Boundary**: Confirm that `/private-dining` and `/visit` forms should operate as client-side interactive demonstrations with a clear demo notice (no live reservation backend).
4. **Git Initialization**: Approve running `git init` and creating `.gitignore` in `c:\Users\ramesh\OneDrive\Desktop\varnam kitchen`.
