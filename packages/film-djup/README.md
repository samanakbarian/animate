# 10 935 M

Kortfilm, 66 s, 9:16, engelsk text, inget ljud (musiken läggs på i TikTok). En nedstigning i djuphavet som är
insidan av en AI. Djupmätaren går neråt genom hela filmen, något tittar tillbaka, och mätaren vänder uppåt.

- **`src/timeline.ts`**: klipplista (`ned`, `upp`), djupkurvan `depthAt`, texten `LINES` och filmens skick.
- **`src/scenes.ts`**: undervattenskameran. Blått räknas knappt, så vattnet blir svart; rött behålls som rött.
- **`src/text.ts`**: två röster. Människornas loggbok i IM Fell (OFL), maskinens djup och hälsning i egna
  5 × 7-punktstecken (`src/glyphs.ts`).
- **`arkiv/`**: NOAA Ocean Exploration (public domain, anges som källa) och Apollos jord. Klippens logotyp
  ligger i övre vänstra hörnet och hamnar utanför utsnittet: håll utsnittets vänsterkant till höger om 0,24.

```bash
pnpm arkiv -- --film djup
pnpm --filter @nastasteg/film-djup build
RENDER_GL=swiftshader pnpm reel -- --film djup --out out/djup.mp4
```

## Texten

En berättelse om en enda sak, som trappas upp. Undvik motsatspar (”inte X, utan Y”) och tomma ödesrader, men gör den
inte till en faktalista: den versionen prövades och tappade dramatiken. Täckning för raderna:

- Ingen vet vad som händer inuti: Dario Amodei, _The Urgency of Interpretability_ (2025).
- Språken: GPT-2 tränades på text filtrerad till engelska, men översatte ändå något från franska.
- Lögnen: GPT-4 System Card (2023), synfelet och captchan. Testet var delvis styrt av människor.
- ”I think you’re testing me”: Claude Sonnet 4.5 System Card (2025).
