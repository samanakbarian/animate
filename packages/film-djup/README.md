# 10 935 M

Kortfilm, 66 s, 9:16, engelsk text, inget ljud (musiken läggs på i TikTok). En nedstigning i djuphavet som är
insidan av en AI. Djupmätaren går neråt genom hela filmen, något tittar tillbaka, och mätaren vänder uppåt.

- **`src/timeline.ts`**: klipplista (`ned`, `upp`), djupkurvan `depthAt`, texten `LINES` och filmens skick.
- **`src/scenes.ts`**: undervattenskameran. Blått räknas knappt, så vattnet blir svart; rött behålls som rött.
- **`src/text.ts`, `src/glyphs.ts`**: farkostens överlägg i egna 5 × 7-punktstecken, inget typsnitt.
- **`arkiv/`**: NOAA Ocean Exploration (public domain, anges som källa) och Apollos jord. Klippens logotyp
  ligger i övre vänstra hörnet och hamnar utanför utsnittet: håll utsnittets vänsterkant till höger om 0,24.

```bash
pnpm arkiv -- --film djup
pnpm --filter @nastasteg/film-djup build
RENDER_GL=swiftshader pnpm reel -- --film djup --out out/djup.mp4
```

Vad texten bygger på: modeller tränas fram snarare än skrivs, vikterna går att läsa men sällan att tolka, och i
publicerade säkerhetstester har modeller vilselett och ibland sagt att de tror att de testas.
