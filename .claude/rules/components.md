---
paths:
  - 'src/components/**'
---

# Components

- One folder per component: `Name.tsx`, `Name.module.css`, `index.ts`; `Name.stories.tsx` only for the UI kit (`src/components/ui`), sections have no stories
- Variants via props (`variant`, `size`, `tone`), not new components
- Props typed with an exported `NameProps` interface; no `any`
- Interactive elements are real `<button>`, `<a>`, `<input>`; icon-only buttons have `aria-label`
- Server Component unless it needs state or event handlers
- A section is an async Server Component that reads its own data (`getCv()`, `getLocale()`, `getTranslations()`); the page only lists sections. `React.cache` in `getCv` keeps it to one read per request
- Empty props → `type NameProps = …`, because an empty interface fails `no-empty-object-type`
