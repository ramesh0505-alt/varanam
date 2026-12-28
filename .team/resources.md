# External Resources & Technical Research — Periyar Website Reconstruction (`.team/resources.md`)

> Researched by **Researcher** (`2d86c009-43a3-4f68-9488-298ca6ea22cd`) on 2026-12-28.

## 1. Stack Library & Framework Evaluation
| Resource | Purpose | Licence | Safe to Use |
|---|---|---|---|
| **React + React DOM** | Component UI runtime | MIT | **YES** |
| **Vite** | Build tool & dev server | MIT | **YES** |
| **TypeScript** | Static type checking | Apache-2.0 | **YES** |
| **Tailwind CSS** | Utility-first styling & design tokens | MIT | **YES** |
| **React Router (`react-router-dom`)** | Client-side multi-page routing (`/`, `/menu`, `/story`, `/private-dining`, `/visit`) | MIT | **YES** |
| **Lucide React** | Tree-shakeable SVG icons | ISC | **YES** |
| **Framer Motion (`framer-motion`)** | Declarative React transitions, `AnimatePresence`, scroll-linked/triggered animations, `useReducedMotion()` | MIT | **YES** |
| **GSAP (`gsap`)** | Imperative timelines & `ScrollTrigger` | Standard "No Charge" License (Proprietary, NOT MIT) | **Conditional** — Only if complex scroll-scrubbing/pinning requires it and license terms are verified; avoid Club plugins. |

## 2. Reference-Driven Replication Workflow (`replica` + `rea` + Playwright)
1. **`rea` (Reverse Engineer Anything)**: Inspects live DOM/accessibility, event listeners, routes, forms, and runtime state.
2. **`replica`**: Captures `blueprint.md`, `blueprint.json`, viewport screenshots, and motion filmstrips; scores builds via `compare` across `layout`, `style`, `pixels`, `motion` (target `faithful`: `layout >= 95`, `style >= 95`, `pixels >= 85`, `motion >= 90`; or `exact`: `98/98/97/95`).
3. **Playwright `visual-regression`**: Locks in responsive behavior and interactive states across `1920px`, `1440px`, `768px`, `390px`, and `360px`.

## 3. Third-Party Asset, Font & Content Licensing
- **Photography**: Images on `https://kuriwood.com/sites/periyar/` belong to their owners. Use `data-replica="placeholder"` during layout/box verification or user-approved/licensed assets for delivery.
- **Typography**: Live reference uses `Geist, "Helvetica Neue", Arial, sans-serif` (open-source Geist font). Load Geist via Google Fonts or `@fontsource/geist` (OFL-1.1).
- **Demo Boundaries**: Client-side forms (Private Dining enquiry, Table Booking) must be clearly marked as client-side demonstrations unless connected to an authorized backend.
