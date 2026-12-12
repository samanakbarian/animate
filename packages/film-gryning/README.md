# GRYNING

En minut, stående 9:16. Från elden till 2026, i gryningsljus och 80-talsfilm (korn, halation, darr, varm
gradering). Lågmäld, sorgsen. Tiden pressas ihop: tusentals år först, sedan decennier, sist månader.
Ingen text i bild och inga människor i närbild.

Byggd på `@nastasteg/lumen` (ADR 0013). Ingen musik i filmen: den görs för att få _Solitude_ (M83) som
ljud i TikTok, där låten är licensierad. Den får inte bakas in i filen eller användas på ilearnai.se.

## Kommandon

```bash
pnpm --filter @nastasteg/film-gryning arkiv    # packar upp arkivklippen till public/frames (krävs en gång)
pnpm --filter @nastasteg/film-gryning dev      # http://localhost:5174 (?t=40 hoppar, ←/→ spolar 5 s)
pnpm --filter @nastasteg/film-gryning build
pnpm frames -- 3.2 10.4 44.3 53 --film gryning --w 540 --h 960 --out out/gryning
RENDER_GL=swiftshader pnpm reel -- --film gryning --out out/gryning.mp4   # hela filmen, ~27 min utan GPU
```

## Filer

- `src/timeline.ts` – klipplistan (data). Ändra längder, texter och scener här.
- `src/scenes/*.ts` – en shader per scen (18 st). `skarm` har lägen: Lean, chatt, Erdőslista, kod.
- `arkiv/klipp.json` + `arkiv/*.mp4` – korta arkivklipp med källa och licens. Bara allmän egendom.

## Klipplista

Ingen text i bild – filmen får tala. Kolumnen ”Steg” är bara för oss.

| Tid (s)   | Steg                                     | Bild                                                               | Kolla                                                   |
| --------- | ---------------------------------------- | ------------------------------------------------------------------ | ------------------------------------------------------- |
| 0.0–5.0   | för en miljon år sedan · elden           | Gestalt vid eld, stjärnor, första ljuset                           |                                                         |
| 4.7–7.1   | 3500 f.Kr. · hjulet                      | Massivt trähjul rullar i motljus                                   |                                                         |
| 6.8–9.2   | 3200 f.Kr. · skriften                    | Kilskrift trycks i lera, släpljus                                  |                                                         |
| 8.9–11.5  | 1440 · tryckpressen                      | Arkiv: händer med satta typer (Learning to Set Type, 1959)         |                                                         |
| 11.2–13.6 | 1769 · ångmaskinen                       | Arkiv: ångloksdrivhjul (The Big Train, 1950)                       |                                                         |
| 13.3–15.7 | 1879 · glödlampan                        | En glödtråd värms upp i mörkret                                    |                                                         |
| 15.4–17.7 | 1903 · flyget                            | Arkiv: Wrights flygplan i luften (Wright Brothers, Part I, US DoD) |                                                         |
| 17.4–19.7 | 1946 · datorn                            | En vägg av blinkande lampor, som ENIAC                             |                                                         |
| 19.4–21.9 | 1969 · månen                             | Arkiv: Apollo 11, NASA                                             |                                                         |
| 21.6–23.8 | 1991 · webben                            | Ljuspunkter knyts ihop över ett mörkt landskap                     |                                                         |
| 23.5–25.6 | 2007 · telefonen                         | En telefon på ett bord tänds                                       |                                                         |
| 25.3–27.3 | 2012 · maskiner som ser                  | Lager av ljuspunkter, en våg av aktivering                         |                                                         |
| 27.0–29.0 | 2016 · AlphaGo                           | Gobräde i lampljus, en sten läggs                                  |                                                         |
| 28.7–30.7 | 2017 · transformern                      | Bågar av ljus mellan ord                                           |                                                         |
| 30.4–32.7 | 2022 · ChatGPT                           | Ett svar skrivs fram på en skärm                                   |                                                         |
| 32.4–34.3 | 2024 · AlphaFold, Nobelpris              | Ett protein veckar sig                                             | Nobelpriset i kemi 2024 (Hassabis, Jumper, Baker)       |
| 34.0–35.8 | 2025 · guld i matte-OS                   | Ett bevis skrivs på papper under en lampa                          | IMO 2025: AI-modeller på guldnivå                       |
| 35.5–37.2 | 2026 · Erdősproblem faller               | En lista där problem bockas av                                     | Erdősproblem lösta med AI under 2026 (Quanta, aug 2026) |
| 36.9–38.6 | 2026 · agenter som arbetar själva        | Rader av skärmar som arbetar i ett mörkt rum                       |                                                         |
| 38.3–40.0 | 2026 · datorhallarna växer               | Korridor av rack med tusentals lampor                              |                                                         |
| 39.7–41.4 | 2026 · Erdős hade fel                    | Punkter på avstånd ett, ett mönster som inte borde finnas          | Motexempel till enhetsavståndsproblemet, maj 2026       |
| 41.1–44.9 | november 2026 · Riemannhypotesen bevisad | Lean-beviset rullar på en skärm i mörker                           | Alpoge med Claude, nov 2026: bevis verifierat i Lean    |
| 44.6–45.5 | flimmer                                  | kod                                                                |                                                         |
| 45.2–46.1 | flimmer                                  | ljuspunkter                                                        |                                                         |
| 45.8–46.6 | flimmer                                  | serverhall                                                         |                                                         |
| 46.3–47.0 | flimmer                                  | tryckpressen igen                                                  |                                                         |
| 46.7–47.4 | flimmer                                  | glödlampan igen                                                    |                                                         |
| 47.1–47.8 | flimmer                                  | flyget igen                                                        |                                                         |
| 47.5–48.1 | flimmer                                  | elden igen, en glimt                                               |                                                         |
| 47.8–60.0 | nu                                       | Soluppgång bakom kullar, bilden bleks till vitt                    |                                                         |
