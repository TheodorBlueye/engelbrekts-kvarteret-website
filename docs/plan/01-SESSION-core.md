# Session 1 — Core: design system, header, hero, footer

Read first: `00-MASTER-PLAN.md`, `CONTENT.md`. Branch: `feat/session-1-core`.
First commit on the branch: the `docs/` folder as-is ("Add build plan and content spec").

## Deliverables
1. **`style.css` — full design system**
   - `:root` tokens exactly per master plan (colors, plus spacing/radius/max-width tokens as needed)
   - Google Fonts import: Lora (600/700) + Work Sans (400/500/600)
   - Base styles: reset, `scroll-behavior: smooth`, body bg/text, heading styles, `.container` (max-width ~1100px), `.btn` primary (tomato) + ghost variants, section spacing rhythm, `.section-title` treatment
   - Spawn an Explore (Haiku) subagent to summarize how `../dannes-website/style.css` organizes tokens/sections/responsive breakpoints — follow the same *organization*, different values.

2. **`index.html` — skeleton + three finished pieces**
   - `<head>`: Swedish `lang="sv"`, title "Engelbrekts Kvarterskrog – Pizza, husmanskost & sport i Örebro", meta description (Swedish, ~150 chars, mention address + lunch), Open Graph tags, favicon placeholder
   - **Header**: sticky, backdrop blur, logo text, nav per master plan §Page sections, hamburger-free (nav wraps/shrinks on mobile like dannes)
   - **Hero**: full-viewport-ish, CSS gradient background (dark green → black) with optional `images/hero.jpg` via a CSS class that gracefully falls back when the file is missing (use a solid gradient default; do NOT reference a missing file in a way that 404s — check how to do this cleanly, e.g. gradient-only for now + documented one-line swap)
     - h1 "Engelbrekts Kvarterskrog", tagline, address "Engelbrektsgatan 72, Örebro", CTAs "Se menyn" (#meny) and "Hitta hit" (#hitta-hit)
   - **Empty section stubs** with correct `id`s for sections 3–9 (lunch, meny, sport, galleri, omdomen, oppettider, hitta-hit) — each just `<section id="…" class="…"><div class="container"><h2>…</h2></div></section>` so nav anchors work now and Session 2 fills them in
   - **Footer**: name, address, phone, Facebook link, © 2026

3. **`script.js`**: hide-sticky-header-on-scroll-down for mobile (same behavior as dannes — have the subagent report the logic, reimplement cleanly)

## Acceptance checklist (put in PR body)
- [ ] `npm run dev` renders header/hero/footer correctly, nav anchors scroll to stubs
- [ ] `npm run build` succeeds
- [ ] No Dannes colors/fonts/content anywhere
- [ ] Mobile (390px) and desktop (1440px) both look intentional
- [ ] All text in Swedish

End with: PR via `gh pr create`, then write `docs/plan/HANDOFF-SESSION-1.md` (use template) and commit it to the branch.
