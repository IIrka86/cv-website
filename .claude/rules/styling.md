---
paths:
  - '**/*.css'
---

# Styling

- Only semantic tokens: `var(--color-*)`, `var(--space-*)`, `var(--radius-*)`, `var(--duration-*)`
- No hex or rgb literals outside `src/styles/tokens`
- No px literals in the UI kit (`src/components/ui`), except in `@media` conditions (see below)
- Sections (`src/components/sections`) may use px for layout sizes from the design (a block width or height); spacing, colors and durations still come from tokens
- Every animation respects `prefers-reduced-motion`
- Mobile first. `var()` doesn't work in `@media` conditions, so write the breakpoint value from `--bp-md` literally and mark it: `@media (width >= 860px) { ... } /* --bp-md */`
