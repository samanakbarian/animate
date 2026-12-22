# 3:07 AM

En natt som aldrig tar slut. Klockan står alltid på 3:07, men åren går, och för varje år lämnar hon
över lite mer till AI:n. Stående 9:16, engelsk text, cirka 54 sekunder.

| År   | Hon                                                    | AI:n                         |
| ---- | ------------------------------------------------------ | ---------------------------- |
| 2023 | write this email for me                                | of course! here’s a draft.   |
| 2024 | ~~i miss her~~ (suddas) what should i say to her       | say you miss her.            |
| 2025 | should i take the job                                  | yes.                         |
| 2026 | just answer them for me                                | i already did.               |
| 2027 | ~~do i~~ what do i even want                           | you asked me that yesterday. |
| 2028 | hello? are you there                                   | always. go to sleep.         |
| 2028 | (hon somnar)                                           | i’ll be you tomorrow.        |
| 7:00 | ”good morning everyone” – på hennes plats, i rött sken |                              |

## Formspråk (v2, 2026-12-22)

Första versionen såg för putsad och AI-gjord ut. Regler för den här filmen:

- **Klockan är AI:n.** En röd väckarklocka; AI:n svarar i samma sken, på en gång, utan att ”skriva”.
  Rummet mörknar när den svarar.
- **Hon skriver som en människa:** gemener, ojämn takt, tvekan, suddade ord. AI:n har läst det suddade.
- **Handhållen kamera, hoppklipp, skärpa som letar, underexponerat, grovt korn.** Allt i scenen `natt`
  i `src/scenes.ts`. Aldrig samma placering av klockan två scener i rad.
- **Texten bränns in** i filmen (`textAfter: 0`) så att den får korn och glöd. Inga bubblor eller app-typsnitt.

Allt manus är data i `src/timeline.ts` (`beats`). Ingen musik i filen; den läggs på i TikTok.

## Material

Mixkit (bara _Stock Video Free License_, kontrollerat på varje klipps sida) och ett klipp från Coverr.
Samma kvinna i alla klipp. Källor och tider i `arkiv/klipp.json`.

## Kommandon

```bash
pnpm --filter @nastasteg/film-307 arkiv   # packar upp klippen till public/frames (krävs en gång)
pnpm --filter @nastasteg/film-307 dev     # http://localhost:5180
pnpm --filter @nastasteg/film-307 build
pnpm frames -- 5 11.8 31 44 51 --film 307 --w 540 --h 960 --out out/307
RENDER_GL=swiftshader pnpm reel -- --film 307 --out out/307.mp4
```
