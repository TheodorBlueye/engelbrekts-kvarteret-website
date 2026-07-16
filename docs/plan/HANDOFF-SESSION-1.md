# Handoff — Session 1: Core

## Status
- Branch / PR: `feat/session-1-core` — https://github.com/TheodorBlueye/engelbrekts-kvarteret-website/pull/1
- Scope completed: Design system, sticky header, finished hero + footer, empty section stubs with correct ids, scroll-hide header script.
- Build status: `npm run build` ✅

## What changed
- `style.css`: full design system — color/type/spacing tokens, base styles, `.container`, `.section`/`.section-title`, `.btn` (primary/ghost), sticky header (with mobile hide-on-scroll), hero, footer.
- `index.html`: head (title, meta description, OG tags, data-URI favicon placeholder), header/nav, finished hero, 7 empty `<section>` stubs (`lunch`, `meny`, `sport`, `galleri`, `omdomen`, `oppettider`, `hitta-hit`), finished footer.
- `script.js`: reimplemented dannes' scroll-hide-header logic (10px debounce, hides past header height on scroll-down, mobile-only class toggle).
- `docs/plan/`: added as first commit on the branch.
- `package-lock.json`: added (was untracked before this session).

## Deviations from the plan
- Favicon: used a `data:,` empty-favicon href rather than a real placeholder file, since there's no icon asset yet and this cleanly avoids a 404. Swap for a real `<link rel="icon" href="favicon.ico">` once an icon exists.
- Hero: gradient-only (no `images/hero.jpg` reference yet) per the plan's guidance to avoid a 404 — dark green→black diagonal gradient, no photo layer at all yet (dannes' hero uses gradient + photo together; here it's gradient-only until a hero image swap is done, see below).

## Known issues / left for later
- None blocking. Visual check on real mobile/desktop viewports still recommended (build/dev server verified programmatically, not eyeballed in a browser by this session).

## Notes for the next session
- Section stubs use `.section` + `.section-title` classes already — Session 2 just needs to add content inside each `<div class="container">`, no structural changes needed.
- To add the real hero photo later: add a class (e.g. `.hero--photo`) with a `background-image: url("images/hero.jpg")` layered under the existing gradient, and add it to the `<section id="hem" class="hero">` tag once `images/hero.jpg` exists — no other markup changes needed.
- Menu dotted-price-separator pattern from dannes (`.menu-list li` flex + `.dots` flex:1 dotted border + `.price` nowrap) was reported by the Explore subagent but not yet added to `style.css` — Session 2 (Meny section) should add those classes when building the pizza list.
- Color tokens available: `--bg`, `--bg-raised`, `--tomato`, `--tomato-deep`, `--basil`, `--cream`, `--text`, `--text-dim`, `--line`. `--basil` is defined but unused so far — intended for the Sport section background tint per the master plan.
