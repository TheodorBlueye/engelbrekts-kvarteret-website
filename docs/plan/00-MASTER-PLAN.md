# Master plan — Engelbrekts Kvarterskrog website

## Goal
Build a production-ready one-page website for Engelbrekts Kvarterskrog (Örebro), in the same *technical* style as the sibling repo `../dannes-website` (vanilla HTML + CSS + tiny JS, Vite, all content hardcoded in `index.html`), but with its **own visual identity** — it must not look like a reskin of Dannes.

## Reference site
`c:/Users/theod/Project/Websites/dannes-website` — use it as the structural/quality reference:
- `index.html` — section structure, semantic markup patterns, Google Maps embed, menu list markup with dotted price separators
- `style.css` — CSS custom-property design tokens in `:root`, responsive grid patterns, sticky header
- `script.js` — hide-header-on-scroll-down for mobile
- `images/README.md` — pattern for documenting expected image assets

Copy *patterns*, not pixels. Never copy Dannes-specific content, colors, or fonts.

## Visual identity (differs from Dannes on purpose)
Dannes = dark brown + burgundy + gold, Fraunces/Inter. Engelbrekts = cozy neighborhood pizzeria + sports pub:
- `--bg: #141a15` (deep green-black), `--bg-raised: #1d2620`
- Accent: `--tomato: #c9503d` (terracotta red — CTAs, prices, highlights)
- Secondary: `--basil: #4a7c59` (subtle, e.g. sport section background tint)
- Text: `--cream: #f5eede`, `--text: #e8e2d2`, `--text-dim: #b0a893`
- Fonts (Google Fonts): headings **Lora** (serif), body **Work Sans**
- Executing model may fine-tune shades for contrast (WCAG AA), but stay in this family.

## Page sections (top to bottom)
1. Sticky header — logo text "Engelbrekts Kvarterskrog", nav: Meny, Lunch, Sport, Omdömen, Öppettider, Hitta hit
2. Hero — tagline "Pizza, husmanskost & sport", address line, CTAs "Se menyn" + "Hitta hit"
3. Lunch — lunch concept card (see CONTENT.md)
4. Meny — pizza selection (3 known pizzas) + "full menu in restaurant" note
5. Sport — "Se matchen hos oss" split section
6. Galleri — image grid with placeholder fallbacks
7. Omdömen — TripAdvisor 4,0/5, quote cards
8. Öppettider — hours table
9. Hitta hit — address, phone, Google Maps iframe
10. Footer — name, address, phone, Facebook link

All factual content comes from `CONTENT.md` in this folder. Never invent facts beyond what it allows.

## Sessions
| # | File | Scope | Recommended model |
|---|---|---|---|
| 1 | `01-SESSION-core.md` | Design system, header, hero, footer, scroll JS | Sonnet |
| 2 | `02-SESSION-content.md` | All content sections (lunch, meny, sport, galleri, omdömen, öppettider, hitta hit) | Sonnet (Haiku subagents for mechanical markup) |
| 3 | `03-SESSION-polish.md` | Responsive/a11y QA, images/README, site README, final review | Sonnet |

Each session: read `00-MASTER-PLAN.md` + `CONTENT.md` + its own session file + the latest `HANDOFF-*.md` first. At the end, write `docs/plan/HANDOFF-SESSION-<n>.md` using `HANDOFF-TEMPLATE.md`.

## Git workflow (mandatory for every session)
1. Start from up-to-date `main` (`git checkout main && git pull`). If a previous session's PR is unmerged, tell the user and stop.
2. Create a branch: `feat/session-<n>-<short-name>`.
3. Commit in logical units with clear messages.
4. Push and open a PR with `gh pr create` — title `Session <n>: <scope>`, body summarizing changes + a test checklist.
5. Do **not** merge the PR — the user reviews and merges between sessions.

## Working rules for executing sessions
- Verify with `npm run dev` (and `npm run build` before opening the PR).
- Use subagents to keep the main context small: an Explore/Haiku subagent to read reference files from dannes-website and report patterns, rather than pasting whole files into main context.
- If something in the plan is impossible or contradictory, note it in the handoff file rather than silently improvising.
- Site copy: natural, warm Swedish. No emojis. No fabricated facts.
