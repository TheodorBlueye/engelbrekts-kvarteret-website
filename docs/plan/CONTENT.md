# CONTENT.md — Verified facts for Engelbrekts Kvarterskrog

All site copy must be in **Swedish**. Facts below were researched 2026-07-16 from kvartersmenyn.se, TripAdvisor, orebro.com, pizzakartan.se, hitta.se. Items marked ⚠️ are uncertain — render them on the site, but keep a `<!-- VERIFY -->` HTML comment next to them so the owner can confirm before launch.

## Identity
- Name: **Engelbrekts Kvarterskrog**
- Concept: kvarterskrog (neighborhood restaurant) + pizzeria + sports bar. Pizza and husmanskost. Active since 2011. ⚠️ (year)
- Known for: generous portions, low prices, friendly staff, watching sport on multiple TV screens.
- Suggested tagline: **"Pizza, husmanskost & sport"** (mirrors the concept; free to improve in Swedish)

## Contact & location
- Address: **Engelbrektsgatan 72, 702 13 Örebro**
- Phone: **019-12 09 50**
- Facebook: https://www.facebook.com/engelbrekts.kvarterskrog/
- No known Instagram. No official website (this will be it).
- Google Maps embed: search "Engelbrekts Kvarterskrog Örebro" — use a standard `<iframe>` embed like dannes-website does.

## Opening hours
| Day | Hours |
|---|---|
| Måndag–Fredag | 11:00–22:00 |
| Lördag | 12:00–22:00 |
| Söndag | 12:00–21:00 |

## Lunch
- Servering: **Måndag–fredag 11:00–14:00**
- Pris: **110 kr** ⚠️ (price may have changed)
- Format: husmanskost (dagens rätt) + lunchpizza. Exact weekly dishes unknown — do NOT invent a specific week's menu. Instead present the lunch *concept*: "Dagens husmanskost eller valfri lunchpizza, 110 kr. I priset ingår…" ⚠️ (what's included — sallad/dryck/kaffe — is unverified; write "Fråga oss om vad som ingår" or leave it out)

## Pizza menu
Known pizzas (⚠️ full menu and exact prices unverified, range 80–110 kr):
- Margherita — tomatsås, ost
- Vesuvio — tomatsås, ost, skinka
- Engelbrekts (husets special) — champinjoner, tomater, zucchini, vitlökssås, salami

Render these three as "Ett urval ur menyn" with prices like "fr. 95 kr" ⚠️, plus a line: "Fullständig meny hittar du i restaurangen eller ring 019-12 09 50."

## Reviews (Omdömen)
- TripAdvisor: **4,0 / 5** (17 omdömen)
- Praise themes to use as quote cards (paraphrase into natural Swedish, don't fabricate names — attribute as "Gäst via TripAdvisor"):
  - "Stans bästa pizzeria med underbar personal"
  - Generous portions ("rejäla portioner")
  - Very good prices
  - Friendly staff
- Do not use the criticism (simple decor) on the site.
- Link to: https://www.tripadvisor.se/Restaurant_Review-g189861-d6871024-Reviews-Engelbrekts_Kvarterskrog-Orebro_Orebro_County.html

## Sport
- Multiple TV screens, shows live sport. Generic angle: "Se matchen hos oss" — big screens, beer, pizza.
- Do NOT copy dannes' World Cup 2026 banner content; write a timeless sport section (no specific event).

## Images
`images/` is empty. Build everything with graceful fallbacks (CSS gradient hero, neutral placeholder blocks with the restaurant name/icon) and create `images/README.md` specifying the exact filenames + sizes the site expects, so the owner can drop in real photos later with zero code changes. Expected set:
- `hero.jpg` — interior or facade, ≥1600px wide
- `pizza-1.jpg` … `pizza-4.jpg` — square, gallery
- `mat-1.jpg` … `mat-4.jpg` — square, gallery
