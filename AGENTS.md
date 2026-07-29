# AGENTS.md

Polish ornithology SPA: browse 100 common Polish birds, log sightings (date + place), toggle PL/EN species names. No backend.

## Tech stack

- **React 19** + **TypeScript** + **Vite 8**
- **Plain CSS** (`src/styles/global.css` via `src/index.css`) — no UI framework, no CSS modules
- **Oxlint** for linting
- **localStorage** for persistence (sightings + language)
- Static catalog: `src/data/birds.json` (generated)

## Layout

```
src/
  types.ts, constants.ts     # shared types & storage keys
  utils/                       # pure helpers (birdName, validation)
  hooks/                       # state + React context providers
  components/                  # UI only; consume hooks/utils
  data/birds.json              # DO NOT hand-edit — regenerate via script
scripts/generate-birds.mjs     # source of truth for the 100-bird catalog
```

## Conventions

- **Providers** wrap the app in `App.tsx`: `LanguageProvider` → `SightingsProvider` → `AppContent`.
- **Context hooks**: `useLanguage()`, `useSightingsContext()`. Logic lives in hooks; components stay thin.
- **Species names**: use `getBirdName(bird, lang)` from `src/utils/birdName.ts`. PL/EN toggle affects names only; all other copy stays English.
- **Bird catalog**: exactly **100** entries. Edit `scripts/generate-birds.mjs`, then run the generator. Each bird needs `namePl`, `nameEnglish`, English `description`/`habitat`/`size`, `presencePeriod` (`year-round` | `breeding` | `migration`), and `imageUrl` as an **https** Wikimedia Commons URL — **no local bird images**.
- **Sightings**: `date` (ISO, not future) and `place` (trimmed, ≥2 chars) are required. Keys in `src/constants.ts`.
- **CSS**: BEM-like global classes (e.g. `bird-tile--spotted`, `modal__close`). Keep styles in `global.css`.
- **Scope**: minimal diffs; match existing naming and file placement. No new dependencies unless necessary.

## Verification

Run before finishing work:

```bash
npm run lint          # oxlint
npm run build         # regenerate birds.json + tsc + vite build
```

Optional:

```bash
npm run dev           # http://localhost:5173
node scripts/generate-birds.mjs   # rebuild birds.json only
```

Build fails if `birds.json` ≠ 100 entries or any `imageUrl` is not `https://`.

## Out of scope (unless asked)

Backend, auth, cloud sync, local bird photo assets, i18n beyond species names, PWA/offline.
