# Session 2 — Content sections

Read first: `00-MASTER-PLAN.md`, `CONTENT.md`, `HANDOFF-SESSION-1.md`. Branch: `feat/session-2-content` (from updated main after PR #1 is merged — if not merged, stop and tell the user).

Fill the seven section stubs. **Every fact comes from `CONTENT.md`** — including its ⚠️/`<!-- VERIFY -->` rules. Suggested split: main session (Sonnet) writes the Swedish copy and CSS for each section; a Haiku subagent may be used for repetitive markup (gallery grid, hours table) — but keep it simple, this is one HTML file.

## Sections (in page order)

### #lunch — "Lunch"
Card-style section: weekday lunch concept, hours 11:00–14:00 mån–fre, 110 kr, husmanskost or lunchpizza. Include the VERIFY comments per CONTENT.md. CTA link to #meny.

### #meny — "Meny"
- Intro line about pizza + husmanskost since 2011.
- "Ett urval ur menyn": the 3 known pizzas as dotted-separator rows (name … pris) like dannes' menu markup, with topping descriptions.
- Closing note: full menu in the restaurant / ring 019-12 09 50 (phone as `tel:` link).

### #sport — "Sport"
Split layout (text + visual block): "Se matchen hos oss" — multiple TV screens, beer, pizza, neighborhood-pub feel. Use `--basil`-tinted background to make this section visually distinct. Visual half: CSS placeholder (no image yet) — e.g. a framed panel with a subtle pattern; must look intentional, not broken.

### #galleri — "Ett smakprov"
Responsive grid (2 cols mobile / 4 desktop) of 8 tiles: `pizza-1..4.jpg`, `mat-1..4.jpg`. Since images don't exist yet, each tile renders a styled placeholder (raised bg, subtle icon or initial) via `onerror`-hidden `<img>` + CSS fallback, or plain styled divs with the `<img>` markup ready in comments — choose the cleanest approach that shows no broken-image icons.

### #omdomen — "Omdömen"
- Header row: "4,0 av 5 på TripAdvisor · 17 omdömen" + star glyphs (4 filled of 5).
- 3 quote cards from CONTENT.md praise themes, attributed "Gäst via TripAdvisor".
- Outbound links: TripAdvisor review page + Facebook page.

### #oppettider — "Öppettider"
Table exactly per CONTENT.md hours. Note line: "Lunch serveras vardagar 11:00–14:00."

### #hitta-hit — "Hitta hit"
Two columns: (1) address, phone (`tel:` link), short directions sentence; (2) Google Maps `<iframe>` embed for "Engelbrekts Kvarterskrog, Engelbrektsgatan 72, Örebro" (same embed pattern as dannes — lazy-loaded, `title` attribute). Button "Öppna i Google Maps".

## Acceptance checklist (put in PR body)
- [ ] All 7 sections rendered, nav anchors land correctly (account for sticky header offset via `scroll-margin-top`)
- [ ] No invented facts; all ⚠️ items carry `<!-- VERIFY -->` comments
- [ ] No broken-image icons anywhere
- [ ] Phone numbers are `tel:` links; external links `target="_blank" rel="noopener"`
- [ ] `npm run build` succeeds; mobile + desktop checked
- [ ] All copy natural Swedish

End with: PR via `gh pr create`, write + commit `docs/plan/HANDOFF-SESSION-2.md`.
