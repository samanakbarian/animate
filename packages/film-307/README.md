# 3:07 AM

En chatt mitt i natten. Klockan står alltid på 3:07, men året byts, och för varje år lämnar människan
över lite mer till AI:n. 50 sekunder, stående 9:16, engelsk text.

| År   | Människan                 | AI:n                         |
| ---- | ------------------------- | ---------------------------- |
| 2023 | write this email for me   | Of course! Here’s a draft.   |
| 2024 | what should I say to her? | Tell her you miss her.       |
| 2025 | should I take the job?    | Yes.                         |
| 2026 | just answer them for me   | I already did.               |
| 2027 | what do I want?           | You asked me that yesterday. |
| 2028 | are you there?            | Always. Go to sleep.         |
| 2028 | (hon somnar)              | I’ll be you tomorrow.        |

Sist jorden, klockan 7:00, och hennes bubbla skriver ”good morning everyone”. Vem som skriver sägs inte.

Samma kvinna i alla klipp (en serie från Mixkit). Från 2027 svarar AI:n på helt svart skärm.
Ingen musik i filen; den läggs på i TikTok. Chatten är data i `src/timeline.ts` (`rows[].chat`) och
ritas av `src/text.ts`.

## Material

Bara Mixkit-klipp med _Stock Video Free License_, kontrollerat på varje klipps sida. Mixkits klipp från
serverhallar är nästan alla _Restricted_ och får inte användas. Källor och tider i `arkiv/klipp.json`.

## Kommandon

```bash
pnpm --filter @nastasteg/film-307 arkiv   # packar upp klippen till public/frames (krävs en gång)
pnpm --filter @nastasteg/film-307 dev     # http://localhost:5180
pnpm --filter @nastasteg/film-307 build
pnpm frames -- 4.5 27.5 42 47 --film 307 --w 540 --h 960 --out out/307
RENDER_GL=swiftshader pnpm reel -- --film 307 --out out/307.mp4
```
