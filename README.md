# OTW Menteri

A self-study web app for Indonesia's 2026 civil service selection test (SKD CPNS): sourced study notes you read like a book, timed CAT-style practice, and a personal error deck. Static, no backend, no account.

**Live:** https://arroziqi.github.io/otw-menteri/

**Stack:** Astro 7 (static) · React 19 islands · three.js via react-three-fiber · plain CSS tokens · Storybook 11 · schema-validated JSON content.

## Features
- **Reading:** book-style chapters with table of contents, per-section progress, bookmarks, three-colour highlighter, font settings and resume.
- **Practice:** timer, question navigator, "unsure" flag, resumable sessions, per-competency results.
- **Review:** wrong answers become flippable playing cards.
- **Your data:** stored only in your browser, with a validated JSON backup to export and import.
- **3D and motion:** an interactive module tower, one procedural model per module, a layered parallax background and CSS 3D book covers, with static fallbacks without WebGL and reduced-motion support.

## Run it
```bash
npm install
npm run dev          # site
npm run storybook    # component library on :6006
npm test && npm run build && npm run build-storybook && npx tsc --noEmit
```

## Layout
| Path | Contents |
| --- | --- |
| `src/content` | notes and questions as JSON, validated at build |
| `src/lib` | pure logic with unit tests (scoring, storage, highlight anchoring) |
| `src/components` | atoms → molecules → organisms → templates, each reusable one with a story beside it |
| `docs/system-design.md` | architecture, decisions and trade-offs |

The component library has a design-system introduction page (colours, type, logo, rules) and generated prop docs. A test fails if a component has no story.

Practice questions are written for this project and are not official exam questions.
