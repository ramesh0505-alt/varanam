# Blockers & Escalations (`.team/blockers.md`)

1. **`replica` `structure` Gate (< 90 layout / < 85 motion after 2 QA fix rounds)**:
   - **Root Cause**:
     1) Reference photography uses `<img>` elements from `kuriwood.com/sites/periyar/photos/*.jpg`, whereas our build uses `PlaceholderPhoto` (`<div data-replica="placeholder">`) per approved licensing decision `D4`, so `replica` cannot pair `<img>` motion/boxes 1:1.
     2) Reference applies continuous scroll-linked scale/translate (`0.77 -> 1.0`) on below-the-fold photos which differs from Framer Motion `whileInView` triggers.
   - **Status**: Escalated transparently after 2 QA fix rounds; Playwright functional, responsive (5 viewports × 5 routes), and zero-error checks all pass.
