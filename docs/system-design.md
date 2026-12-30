# System design

## Goals
Fast on a phone, works with no server, content changes without code changes, every fact traceable to a source.

## Flow
```
sources (research notes) → JSON content (src/content) → Zod schema check at build → Astro static HTML
                                                                             → React islands (quiz, progress, flashcards)
                                                                             → browser storage (attempts, mistakes, read modules)
```

## Layers
| Layer | Location | Rule |
| --- | --- | --- |
| Content | `src/content` | data only; validated by `src/content.config.ts` |
| Domain | `src/lib` | pure scoring and storage, unit tested, no React |
| UI | `src/components` | atoms → molecules → organisms → templates |
| Pages | `src/pages` | read content, compose organisms |

## Design system
Tokens live in `src/styles/global.css` (color, radius, shadow, spacing), with light and dark values. Blue-purple is primary; orange (`--aksen`) marks what should stand out. Components use tokens only. Every reusable component has its own `*.stories.tsx` with its important states and commented props; `src/lib/cerita.test.ts` enforces it. Storybook (with addon-docs) opens on a design-system introduction page and has a light/dark switch. `BaseLayout.astro` is Astro-only and therefore not in Storybook.

## Motion and 3D
- 3D lives in `organisms/tiga` (one procedural model per TWK module, WebGL helpers) and `organisms/menara` (home tower). No downloaded 3D assets. Lazy loaded, paused off screen, static fallback while loading or without WebGL.
- Bundle cost: three.js + react-three-fiber chunk about 240 kB gzip, fetched on the home page and reading pages only, and only with WebGL 2. The large-chunk build warning comes from it.
- Tower hit targets are separate, motionless invisible boxes; moving the hit target itself made hover flicker.
- Depth without WebGL: layered background (`atoms/Latar`) and CSS 3D book covers and playing cards; `src/lib/efek.ts` only sets CSS variables.
- Page transitions use CSS `@view-transition`; scroll reveal is `src/lib/gulir.ts` (Web Animations, content stays visible without it). Question screens have no 3D and no scroll reveal.
- Books, the wooden shelves, the exam clipboards and the hand cursors (`src/styles/kursor`, own SVG) are plain CSS/SVG. The hand cursor applies only to precise pointers and not on question screens (`body[data-kursor]`). The wood grain is an own procedural SVG.
- One downloaded asset: a CC0 paper texture (`src/styles/tekstur`, listed in `docs/aset.md`), multiplied onto light paper surfaces only; 398 kB, fetched only where such a surface is shown.
- Every list (modules, practice sets, wrong answers, history, table of contents) goes through `organisms/DaftarPintar`: search (`src/lib/cari.ts`) plus alternative views, the choice stored as `tampilan-<key>`. New lists should use it.
- `prefers-reduced-motion` turns off animation, transitions and auto-rotation.

## Reading tools
`organisms/AlatBuku`: table of contents with per-section progress, bookmarks, highlighter, text settings, resume. State in `localStorage` (`buku:<modul>`, `tampilan-baca`). Highlights are stored as quote plus surrounding context (`src/lib/stabilo.ts`, unit tested) keyed by section title, and painted with the CSS Custom Highlight API, so content HTML is never rewritten. A renamed section or edited quote shows the highlight as "text changed" instead of placing it wrongly.

## Data and backup
All learner data is in `localStorage`. `src/lib/cadangan.ts` exports the site's own keys to one JSON file and validates every entry on import; import replaces (never merges) and rolls back if storage is full. A new stored key must be added there. The GitHub Pages origin is shared with other project sites, so only known keys are touched.

## Decisions
- Static site: free hosting, nothing to attack or maintain. Trade-off: progress stays on one device.
- React only where the page is interactive; reading pages ship no script beyond the toolbar.
- Plain CSS with tokens instead of a UI library: small bundle, shows the design system itself.

## Before selling it
1. Accounts, sync and payment need a backend (e.g. Supabase plus a payment provider).
2. Answer keys ship to the browser today; paid tryouts need server-side scoring.
3. A human review of content and questions, and a clear "not official exam questions" notice.
4. Check the reuse terms of every cited publication; store links and own summaries, not copies.
