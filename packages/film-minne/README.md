# TRAINING DATA (`@nastasteg/film-minne`)

Ett fotoalbum, stående 9:16, engelsk text, ingen musik i filen. Tänkt till en stilla, sorgsen pianolåt.

Någon skriver under bilderna med vit penna: ”My mother.” Mamman är en ny kvinna varje gång. Ingen kommenterar det.
Den som minns har sett allas hemfilmer och tror att de är dess egna. Sista bilden är jorden, med samma två ord.

- **Texten** beskriver bara bilden, som i ett album. Den förklarar aldrig handlingen och säger inte vad man ska känna.
- **Bilderna** är riktiga amatörfilmer 1930–57 från Prelinger Archives. Bara filmer vars sida anger public domain.
  Källa och tid i källan står i `arkiv/klipp.json`. Inget pålagt slitage: repor och damm är filmens egna.
- **Slowmotion** görs när klippen skärs ut: dubbletter tas bort och bildrutorna blandas (`minterpolate=mi_mode=blend`).
- `src/timeline.ts` är hela filmen: sidor, beskärning, färg och text. Övertoningen är `FADE`.
