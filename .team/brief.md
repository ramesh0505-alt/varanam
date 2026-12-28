# Project Brief — Periyar Website Reconstruction

## Objective
Reconstruct `https://kuriwood.com/sites/periyar/` as a high-fidelity, responsive, multi-page website recreation in `c:\Users\ramesh\OneDrive\Desktop\varnam kitchen`.

## Target Reference
- **URL**: `https://kuriwood.com/sites/periyar/`
- **Routes**: `/`, `/menu`, `/story`, `/private-dining`, `/visit`
- **Viewports**: `1920px`, `1440px` (desktop), `768px` (tablet), `390px`, `360px` (mobile)

## Requirements vs. Assumptions vs. Constraints

### Requirements
- Exact visual layout, proportions, typography, spacing, and hierarchy.
- Image selection, cropping, and positioning matching the reference.
- Full navigation and multi-page routing (`/`, `/menu`, `/story`, `/private-dining`, `/visit`).
- Hover effects, micro-interactions, entrance/exit animations, scroll-triggered animations, sticky/fixed elements, and page transitions where present.
- Complete interactive parity:
  - **Menu**: dish search, category selection, dietary filters, popular/hot filters, add/remove quantities, floating table summary, total calculation, copy list, clear list, empty search state.
  - **Story**: navigation, scroll-based storytelling, image interactions.
  - **Private Dining**: format selection, date selection, guest count, name/email validation, enquiry submission behavior, copy interaction.
  - **Booking / Visit**: date selection, guest selection, time selection, name/notes, request submission, validation & feedback.
- Performance & accessibility: responsive images, lazy loading, no layout shifts, `prefers-reduced-motion`, keyboard navigation, semantic HTML, accessible form labels.
- Iterative visual verification using `replica` (`layout`, `style`, `pixels`, `motion`) + Playwright across all 5 viewports.

### Assumptions
- Reference interactive submissions (private dining enquiry, table booking) are client-side demonstrations unless live inspection reveals a real backend endpoint.
- Workspace `c:\Users\ramesh\OneDrive\Desktop\varnam kitchen` is currently empty (greenfield) and ready for a clean Vite + React + TypeScript + Tailwind CSS setup once approved.

### Constraints
- **PLANNING-ONLY PHASE**: No implementation code, no app file modifications, no dependency installs, no deployments, and no global config changes until user approves the plan (`PENDING USER APPROVAL`).
- Respect third-party asset/source licensing and clearly distinguish demonstration behaviors from real backend services.
- Coordination artifacts must live in `.team/` (`brief.md`, `project.md`, `resources.md`, `plan.md`, `decisions.md`, `tasks.md`).
