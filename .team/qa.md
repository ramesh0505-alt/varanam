# QA Report — Periyar Website Reconstruction (`.team/qa.md`)

> Verified against `http://localhost:4173/` (`dist/` production build) after QA Fix Round 2.

## 1. Build & TypeScript Verification
- `npm.cmd run build` (`tsc -b && vite build`): **PASS** (exit code `0`, `2024` modules transformed, `dist/` built cleanly).

## 2. Multi-Viewport & Multi-Route Playwright Matrix
Tested all 5 routes (`/`, `/menu`, `/story`, `/private-dining`, `/visit`) at all 5 viewports (`1920x1080`, `1440x900`, `768x1024`, `390x844`, `360x800`):

| Viewport | Console/Page Errors | `/` Overflow | `/menu` Overflow | `/story` Overflow | `/private-dining` Overflow | `/visit` Overflow |
|---|---|---|---|---|---|---|
| `1920x1080` | `0` | `0px` | `0px` | `0px` | `0px` | `0px` |
| `1440x900` | `0` | `0px` | `0px` | `0px` | `0px` | `0px` |
| `768x1024` | `0` | `0px` | `0px` | `0px` | `0px` | `0px` |
| `390x844` | `0` | `0px` | `0px` | `0px` | `0px` | `0px` |
| `360x800` | `0` | `0px` | `0px` | `0px` | `0px` | `0px` |

## 3. Interactive Functional Checks (`1440x900`)
- **`/menu` search (`biryani`)**: **PASS** (`searchCount: 1` — `Malabar chicken biryani` displayed).
- **`/menu` empty search reset (`show everything`)**: **PASS** (`resetWorked: true` — search input cleared).
- **`/menu` add quantity & floating table summary**: **PASS** (`hasSummary: true` — `[aria-label="Table order summary"]` rendered).
- **`/private-dining` validation (`role="alert"`)**: **PASS** (`pdValidationShown: true`).
- **`/visit` Monday `Closed` disabled state**: **PASS** (`closedDisabled: true`).

## 4. Replica Visual & Motion Comparison (`https://kuriwood.com/sites/periyar/`)
- **Round 1**: `structure` overall `18.5` (`layout 11.3`, `style 77.8`, `pixels 0.0`, `motion 25.7`).
- **Round 2** (after fixing below-the-fold `Reveal` / `AnimatedNumber` initial visibility & `section.how` / `section.wp2` proportions): `structure` overall `17.6` (`layout 9.5`, `style 77.5`, `pixels 0.0`, `motion 25.7`).
- **Escalation Note**: Per `/team` Phase 5 (max 2 fix rounds), remaining `replica` delta is documented in `.team/blockers.md` (placeholder photography `<div>` containers vs reference `<img>` tags, and exact reference scroll-parallax/scale transforms on below-the-fold photos).
