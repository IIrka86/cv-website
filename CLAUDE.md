# CV site

Personal CV and portfolio. Next.js App Router, TypeScript, CSS Modules, next-intl.

## Commands

- `npm run dev` — dev server
- `npm run lint` / `npm run typecheck` / `npm test` (unit + story tests, single run)
- `npm run test:unit` — unit tests in watch mode
- `npm run storybook` — UI kit

## Architecture

Layers: theme tokens → ui kit → sections → pages. A layer only imports from layers above it.

- `src/styles/tokens` — design tokens (CSS variables)
- `src/components/ui` — UI kit
- `src/components/sections` — page sections
- `src/content` — CV data, typed by `src/types`
- `src/i18n` — next-intl config (infrastructure, not a layer); the UI kit may import `@/i18n/navigation` for the locale-aware `Link`

Constants live next to what they describe, never in a shared `constants/` folder:

1. Used by one component → inside its file (`BUTTON_VARIANTS`)
2. Shared within a layer → in that layer's folder (section ids in `src/components/sections`)
3. Part of a domain → in the domain folder (locales in `src/i18n`, tokens in `src/styles/tokens`)
4. No domain fits → `src/lib`; many of these mean a domain is missing

## Conventions

- Server Components by default; `'use client'` only for state or event handlers
- No raw colors or durations in components — semantic tokens only; raw px only for layout sizes in sections, never in the UI kit
- Conventional Commits; one task per branch: `feat/T1-3-semantic-colors`

Detailed rules live in `.claude/rules/`.
