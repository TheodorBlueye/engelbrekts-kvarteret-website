# Bilder till sajten

Mappen är tom idag — sajten är byggd för att se bra ut ändå (CSS-gradient
i hero, "EK"-platshållare i galleriet). Lägg restaurangens bilder här med
**exakt** dessa filnamn så plockas de upp automatiskt:

| Filnamn        | Vilken bild                                  | Används till                    | Rekommenderad storlek |
|----------------|-----------------------------------------------|----------------------------------|------------------------|
| `hero.jpg`     | Interiör eller fasad, den bild som gör mest intryck | Bakgrund i hero-toppen           | Liggande, ≥1600 px bred |
| `pizza-1.jpg`  | En pizza (valfri ordning)                     | Galleri "Ett smakprov"           | Kvadratisk, ≥800×800 px |
| `pizza-2.jpg`  | En pizza                                      | Galleri                          | Kvadratisk, ≥800×800 px |
| `pizza-3.jpg`  | En pizza                                      | Galleri                          | Kvadratisk, ≥800×800 px |
| `pizza-4.jpg`  | En pizza                                      | Galleri                          | Kvadratisk, ≥800×800 px |
| `mat-1.jpg`    | En husmanskost-rätt                           | Galleri                          | Kvadratisk, ≥800×800 px |
| `mat-2.jpg`    | En husmanskost-rätt                           | Galleri                          | Kvadratisk, ≥800×800 px |
| `mat-3.jpg`    | En husmanskost-rätt                           | Galleri                          | Kvadratisk, ≥800×800 px |
| `mat-4.jpg`    | En husmanskost-rätt                           | Galleri                          | Kvadratisk, ≥800×800 px |

## Så aktiverar du en bild — noll kodändringar krävs för galleriet

I `index.html`, i sektionen `#galleri`, ligger den riktiga `<img>`-taggen
redan färdigskriven som en HTML-kommentar direkt under varje "EK"-ruta,
t.ex.:

```html
<div class="gallery-item placeholder">
  <span aria-hidden="true">EK</span>
  <!-- <img src="images/pizza-1.jpg" alt="Pizza från Engelbrekts kök" loading="lazy" width="800" height="800"> -->
</div>
```

När du lagt in `pizza-1.jpg` i den här mappen: ta bort `<!--` och `-->`
runt `<img>`-raden och radera `<span aria-hidden="true">EK</span>`-raden
ovanför. Gör likadant för de andra sju bilderna. Bilderna dyker upp i
samma ordning som filnamnen ovan.

## Hero-bilden

`hero.jpg` refereras inte än i koden (hero-sektionen använder en
CSS-gradient som bakgrund). Säg till om du vill att hero-bilden ska in
som bakgrund — det är en liten CSS-ändring i `.hero` i `style.css`.

## Tips

- Spara som `.jpg`. Har du `.jpeg` eller `.png`, byt namn eller ändra
  filändelsen i `src`-attributet.
- Ungefär kvadratiska bilder ser bäst ut i galleriet — de beskärs till 1:1.
- Stora bilder? Komprimera med t.ex. https://squoosh.app så laddar
  sidan snabbt.
