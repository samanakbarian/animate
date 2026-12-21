# THE LAST GENERATION

”You are the last generation who …” – vardagsögonblick som snart försvinner, ett per rad: att skriva
för hand, att gå vilse med en papperskarta, att lära sig köra, att fråga morfar i stället för en
maskin, att lita på en mänsklig läkare. Sist ”… who grew up without AI.” Skärmen blir svart och en
markör skriver själv: ”Hello. I’ll take it from here.” Jorden: ”… to be the smartest thing on Earth.”

Nytt stuk: modern stockfilm i stället för arkivfilm, och text på engelska i TikToks stil (vit med
svart kant, kroken överst, raden nederst). Ingen musik i filen; läggs på i TikTok.

## Material

Bara klipp med fri licens för sociala medier och kommersiellt bruk, utan krav på attribution:

- **Mixkit**: bara _Stock Video Free License_. Klipp med _Restricted License_ får inte användas
  (förbjuder bl.a. intäktsbringande konton). Licensen står på varje klipps sida (`data-license`).
- **Coverr**: allt utom ”premium” och AI-genererat (sluggar som börjar med `coverr-temp-`).

Klippen är redan beskurna till 9:16 (1080×1920) med ffmpeg innan de läggs i `arkiv/`; källor och
tider i `arkiv/klipp.json`. Jorden är samma NASA-klipp som i de andra filmerna.

Texten ligger som data i `src/timeline.ts` (`rows[].line`, `HOOK`, `TYPE`) och ritas av `src/text.ts`
via `FilmDef.text`. Looken `textAfter: 1` lägger texten ovanpå graderingen så att den blir ren vit.

## Kommandon

```bash
pnpm --filter @nastasteg/film-sista arkiv   # packar upp klippen till public/frames (krävs en gång)
pnpm --filter @nastasteg/film-sista dev     # http://localhost:5179
pnpm frames -- 5 16 27 38 44 --film sista --w 540 --h 960 --out out/sista
RENDER_GL=swiftshader pnpm reel -- --film sista --out out/sista.mp4
```
