# Bilder till sajten

Restaurangens riktiga bilder ligger nu här och används på sajten.

## Logotyp

- `logga.jpg` — jubileumsloggan (2011–2021). Visas uppe till vänster i
  sidhuvudet, på en gräddvit platta så att den svarta loggan syns tydligt
  mot den mörka menyraden.

## Galleri ("Ett smakprov")

Galleriet visar åtta bilder i ett 4×2-rutnät. Ordningen i `index.html`
under `#galleri` är:

| Filnamn       | Rätt                                   |
|---------------|----------------------------------------|
| `pizza-2.jpg` | Pizza med parmaskinka och ruccola      |
| `mat-2.jpg`   | Grillad stek med pommes                 |
| `mat-6.jpg`   | Plankstek                               |
| `mat-3.jpg`   | Räksallad                               |
| `mat-1.jpg`   | Wienerschnitzel                         |
| `mat-5.jpg`   | Köttgryta (husmanskost)                 |
| `mat-7.jpg`   | Raggmunk med bacon och lingon           |
| `pizza-1.jpg` | Klassisk skinkpizza                     |

`mat-4.jpg` (kycklinggryta med ris) finns i mappen men visas inte i
galleriet just nu – byt gärna ut någon av rätterna mot den om du vill.

## Byta eller lägga till en bild

1. Lägg din nya `.jpg` i den här mappen.
2. I `index.html`, under `#galleri`, ändra `src` och `alt` på den
   `<img>`-rad du vill byta ut (eller lägg till en ny `<figure
   class="gallery-item">` med samma mönster).
3. Kör `npm run build` – Vite plockar upp bilden automatiskt.

## Tips

- Ungefär kvadratiska bilder ser bäst ut i galleriet – de beskärs till 1:1.
- Stora bilder? Komprimera med t.ex. https://squoosh.app så laddar sidan
  snabbt. `pizza-1.jpg` (~170 kB) är störst just nu och tål att bantas.

## Hero-bilden

- `hero.jpg` — fasadbilden på hörnet. Används nu som bakgrund i hero-toppen,
  mörkad från vänster med en gradient så att rubriken syns tydligt. Vill du
  justera hur mörk/ljus den är, ändra gradienten i `.hero` i `style.css`.
