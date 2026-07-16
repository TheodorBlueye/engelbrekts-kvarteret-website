# Session 3 — Polish, QA, docs

Read first: `00-MASTER-PLAN.md`, `CONTENT.md`, `HANDOFF-SESSION-2.md`. Branch: `feat/session-3-polish` (from updated main; stop if PR #2 unmerged).

## Tasks

### 1. Responsive & visual QA
Check at 360px, 390px, 768px, 1024px, 1440px:
- No horizontal scroll, no overlapping text, hero readable, tables/grids reflow
- Sticky header behavior on mobile (hide on scroll down, show on scroll up)
- Consistent section spacing rhythm
Fix everything found. Use a Haiku subagent to grep/scan CSS for unused rules left over from the scaffold.

### 2. Accessibility & SEO pass
- One `<h1>` only; logical heading order; landmark elements (`header/main/section/footer`)
- Color contrast AA for text on all backgrounds (check `--text-dim` on `--bg-raised` especially)
- `alt` texts (Swedish) on all imgs; `aria-label` where needed; focus styles visible
- Meta description + OG tags present and accurate; add `lang="sv"` if missing
- Add favicon: simple inline SVG data-URI or `favicon.svg` (e.g. "E" on tomato circle)

### 3. Image pipeline docs
`images/README.md`: exact expected filenames, dimensions, format guidance (per CONTENT.md §Images), and the one-line change (if any) needed to activate `hero.jpg`.

### 4. Project README
Rewrite `README.md`: what the site is, tech stack, `npm run dev/build/preview`, how to update menu/hours/prices (point to the exact places in `index.html`), how to add photos, list of `<!-- VERIFY -->` items the owner must confirm before launch.

### 5. Final verify
- `npm run build` + `npm run preview` — click every nav link and external link
- Search the codebase for leftovers: "Dannes", "Klostergatan", "TODO", broken hrefs

## Acceptance checklist (put in PR body)
- [ ] All QA fixes listed in PR body
- [ ] Lighthouse-style basics: valid HTML (no console errors), a11y items above done
- [ ] README + images/README complete
- [ ] VERIFY list surfaced in README

End with: PR via `gh pr create`, write + commit `docs/plan/HANDOFF-SESSION-3.md` including a **launch checklist** (facts to verify with the owner, photos needed, hosting/deploy decision still open).
