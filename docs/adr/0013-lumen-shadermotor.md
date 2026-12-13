# 0013 – Lumen: en egen shadermotor för filmkänsla

- **Status:** beslutad
- **Datum:** 2026-12-12

## Sammanhang

Kortfilmen GRYNING ska se ut som gryning på 80-talsfilm: korn, halation, darr i bildgrinden, lyft svärta
och varm gradering, blandat med arkivfilm i allmän egendom. Den befintliga motorn (three.js + postprocessing)
är byggd för 3D-scener med figurrigg. Den passar dåligt för arkivbilder som textur, och filmemuleringen
skulle bli ett lager ovanpå en annan stil.

## Beslut

Nytt paket `packages/lumen`: ren WebGL2, varje tagning är en helbildsshader (eller en arkivbild), rullen
lägger ihop tagningar med vikter och kör ett filmpass sist. Allt är en ren funktion av t, med korn och darr
låsta till 24 bilder/s. Arkivklipp packas upp till bildrutor och laddas innan bildrutan ritas.

## Konsekvenser

- Full kontroll över utseendet, liten kod (inga beroenden), snabb även i mjukvarurendering
  (~0,3 s per bildruta i 540×960, så en minut går att rendera utan GPU).
- Scener skrivs som 2D-shaders (SDF, brus) i stället för 3D-modeller. Bra för siluetter och ljus,
  dåligt för realistiska människor. Det passar stilen.
- `packages/engine` och NÄSTA STEG påverkas inte. Lumen kan senare användas av fler filmer.

## Tillägg 2026-12-13

Scener som fler Lumen-filmer använder (`arkiv`, `skarm`) ligger i `packages/lumen/src/scenes/`, inte i en
films paket, eftersom en film aldrig importerar från en annan. Uppackningen av arkivklipp är gemensam:
`tools/render/arkiv.mjs --film <namn>`.
