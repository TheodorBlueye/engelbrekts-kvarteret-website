# Engelbrekts Kvarterskrog — webbplats

En enkel, snabb one-page-sajt för Engelbrekts Kvarterskrog
(Engelbrektsgatan 72, Örebro) — kvarterskrog, pizzeria och sportbar.

## Teknik

Vanlig HTML + CSS + lite JS, byggt med [Vite](https://vitejs.dev/). Allt
innehåll ligger hårdkodat i `index.html` — ingen CMS, inget ramverk, inga
byggsteg för texten. Det gör sajten enkel att underhålla utan
programmeringskunskap: hitta rätt rad i `index.html`, ändra texten, spara.

- `index.html` — all struktur och allt textinnehåll
- `style.css` — design (färger, typsnitt, layout) via CSS-variabler i `:root`
- `script.js` — döljer headern när man scrollar nedåt på mobil, visar den igen vid uppåtscroll
- `images/` — bildmapp, se `images/README.md`

## Kom igång

```bash
npm install
npm run dev       # startar en lokal utvecklingsserver med live-reload
npm run build      # bygger produktionsversionen till dist/
npm run preview    # förhandsgranskar den byggda versionen lokalt
```

## Så uppdaterar du innehåll

Allt nedan görs genom att redigera `index.html` direkt (öppna i valfri
textredigerare, t.ex. VS Code eller Anteckningar).

| Vad | Var i `index.html` |
|---|---|
| Öppettider | Sökordet `id="oppettider"` — tabellen med Måndag–fredag/Lördag/Söndag |
| Lunchpris & lunchtext | Sökordet `id="lunch"` — `<p class="lunch-price">` och texten under |
| Pizzor/menyrader & priser | Sökordet `id="meny"` — varje `<li>` i `<ul class="menu-list">` har namn, beskrivning och pris |
| Omdömen/citat | Sökordet `id="omdomen"` — varje `<blockquote class="review-card">` |
| Adress, telefon | Förekommer flera ställen: hero, `id="hitta-hit"` och sidfoten (`<footer>`) — sök på `019-12 09 50` för att hitta alla |
| Facebook-länk | Sök på `facebook.com/engelbrekts.kvarterskrog` |
| Sidtitel / SEO-text | `<title>` och `<meta name="description">` högst upp i `<head>` |

Efter en ändring, kör `npm run dev` och titta i webbläsaren innan du
publicerar.

### Ändra färger eller typsnitt

Alla färger och typsnitt styrs från toppen av `style.css`, i `:root`
(t.ex. `--tomato`, `--basil`, `--bg`, `--font-heading`). Ändra värdet där
så uppdateras hela sajten konsekvent.

## Lägga till foton

Sajten fungerar fint utan foton (CSS-gradient i hero, "EK"-platshållare i
galleriet), men är förberedd för att ta emot riktiga bilder utan
kodändringar. Se `images/README.md` för exakta filnamn, storlekar och de
enda raderna som behöver kommenteras in.

## Att bekräfta innan lansering

Följande siffror/fakta är hämtade från tredjepartskällor (kvartersmenyn.se,
TripAdvisor, hitta.se) och är markerade med `<!-- VERIFY -->`-kommentarer
direkt i `index.html`. Sök på `VERIFY` i filen för att hitta dem, eller se
listan här:

- **Startår** ("sedan 2011") i menysektionens ingress — bekräfta med ägaren
- **Lunchpris** (110 kr) — kan ha ändrats sedan research gjordes
- **Vad som ingår i lunchpriset** — sallad/dryck/kaffe är oklart, texten
  säger idag bara "Fråga oss gärna om vad som ingår"
- **Pizzapriser** (tre rader "fr. 95 kr") — exakta priser är inte bekräftade

Utöver detta, innan sajten går live:

- Lägg in riktiga foton (se `images/README.md`)
- Bestäm hosting/domän och driftsätt (`npm run build` → `dist/`)
- Dubbelkolla att telefonnummer och Google Maps-länken pekar rätt

## Design

Mörk, grön-svart bas med en varm terrakotta-röd accentfärg och basilgrön
ton i sportsektionen. Rubriker i serif (Lora), brödtext i Work Sans. Se
`docs/plan/00-MASTER-PLAN.md` för bakgrunden till designvalen.

## Deploy

Sajten är live på GitHub Pages: **https://theodorblueye.github.io/engelbrekts-kvarteret-website/**

Varje push till `master` triggar automatiskt `.github/workflows/deploy.yml`,
som bygger sajten (`npm run build`) och publicerar `dist/` till GitHub Pages.
Följ bygget under Actions-fliken i repot.

### Byta till egen domän

1. Köp en domän och peka en `CNAME`-post mot `theodorblueye.github.io`.
2. Gå till repots **Settings → Pages → Custom domain** och ange domänen.
3. Inget behöver ändras i `vite.config.js` — `base: './'` fungerar för både
   github.io-adressen och en egen domän.
