# GRYNING

En minut, stående 9:16. Från elden till 2026, i gryningsljus och 80-talsfilm (korn, halation, darr, varm
gradering). Lågmäld, sorgsen. Tiden pressas ihop: tusentals år först, sedan decennier, sist månader.
Texterna är ett årtal och några ord, inget mer.

Byggd på `@nastasteg/lumen` (ADR 0013). Ingen musik i filmen: den görs för att få _Solitude_ (M83) som
ljud i TikTok, där låten är licensierad. Den får inte bakas in i filen eller användas på ilearnai.se.

## Kommandon

```bash
pnpm --filter @nastasteg/film-gryning arkiv    # packar upp arkivklippen till public/frames (krävs en gång)
pnpm --filter @nastasteg/film-gryning dev      # http://localhost:5174 (?t=40 hoppar, ←/→ spolar 5 s)
pnpm --filter @nastasteg/film-gryning build
pnpm frames -- 3.2 10.4 44.3 53 --film gryning --w 540 --h 960 --out out/gryning
```

## Filer

- `src/timeline.ts` – klipplistan (data). Ändra längder, texter och scener här.
- `src/scenes/*.ts` – en shader per scen. `utkast` är platshållare för tagningar som inte är byggda.
- `arkiv/klipp.json` + `arkiv/*.mp4` – korta arkivklipp med källa och licens. Bara allmän egendom.

## Klipplista

| Tid (s)   | Text                                       | Bild                                                                   | Kolla innan publicering                                       |
| --------- | ------------------------------------------ | ---------------------------------------------------------------------- | ------------------------------------------------------------- |
| 0.0–5.0   | för en miljon år sedan · Eld               | 3D: gestalt vid eld, stjärnor, första ljuset                           |                                                               |
| 4.7–7.1   | 3500 f.Kr. · Hjulet                        | 3D: hjul som rullar förbi i motljus _(ej byggd)_                       |                                                               |
| 6.8–9.2   | 3200 f.Kr. · Skriften                      | 3D: kilskrift trycks i lera, släpljus _(ej byggd)_                     |                                                               |
| 8.9–11.5  | 1440 · Tryckpressen                        | Arkiv: händer med satta typer (Learning to Set Type, 1959)             |                                                               |
| 11.2–13.6 | 1769 · Ångmaskinen                         | Arkiv: ånglok (The Big Train, 1950, Prelinger) _(ej byggd)_            |                                                               |
| 13.3–15.7 | 1879 · Glödlampan                          | 3D: en glödtråd värms upp i mörkret _(ej byggd)_                       |                                                               |
| 15.4–17.7 | 1903 · Flyget                              | Arkiv: bröderna Wright (Library of Congress, fri) _(ej byggd)_         |                                                               |
| 17.4–19.7 | 1946 · Datorn                              | Arkiv: ENIAC eller hålkort (Prelinger / US Army, fri) _(ej byggd)_     |                                                               |
| 19.4–21.9 | 1969 · Månen                               | Arkiv: Apollo 11 (NASA, fri) _(ej byggd)_                              |                                                               |
| 21.6–23.8 | 1991 · Webben                              | 3D: ljuslinjer som knyts ihop över mörker _(ej byggd)_                 |                                                               |
| 23.5–25.6 | 2007 · Telefonen                           | 3D: en glödande rektangel i en mörk hand _(ej byggd)_                  |                                                               |
| 25.3–27.3 | 2012 · Maskiner som ser                    | 3D: lager av ljuspunkter som tänds _(ej byggd)_                        |                                                               |
| 27.0–29.0 | 2016 · AlphaGo                             | 3D: gobräde i lågt ljus, en sten läggs _(ej byggd)_                    |                                                               |
| 28.7–30.7 | 2017 · Uppmärksamhet                       | 3D: bågar av ljus mellan ord _(ej byggd)_                              |                                                               |
| 30.4–32.7 | 2022 · ChatGPT                             | 3D: markör som blinkar, text strömmar _(ej byggd)_                     |                                                               |
| 32.4–34.3 | 2024 · Proteinerna, Nobelpris              | 3D: ett protein veckar sig _(ej byggd)_                                | Nobelpriset i kemi 2024 (Hassabis, Jumper, Baker)             |
| 34.0–35.8 | 2025 · Guld i matte-OS                     | 3D: papper med bevis, lampljus _(ej byggd)_                            | IMO 2025: AI-modeller på guldnivå                             |
| 35.5–37.2 | 2026 · Erdősproblem faller                 | 3D: listor som bockas av _(ej byggd)_                                  | Erdősproblem lösta med AI under 2026 (Quanta, aug 2026)       |
| 36.9–38.6 | Agenter som arbetar själva                 | 3D: många skärmar som arbetar i ett mörkt kontor _(ej byggd)_          |                                                               |
| 38.3–40.0 | Robotar med fingertoppskänsla              | 3D: en robothand håller ett ägg _(ej byggd)_                           | Välj en verklig robotnyhet från 2026                          |
| 39.7–41.4 | Erdős hade fel                             | 3D: punkter och linjer, ett mönster som inte borde finnas _(ej byggd)_ | Motexempel till enhetsavståndsproblemet, maj 2026             |
| 41.1–44.9 | november 2026 · Riemannhypotesen. Bevisad? | 3D: Lean-kod rullar på en skärm i mörker                               | Alpoge + Claude, nov 2026: formellt bevis i Lean, ej granskat |
| 44.6–45.5 | –                                          | snabbt: skärmljus i ett ansikte _(ej byggd)_                           |                                                               |
| 45.2–46.1 | –                                          | snabbt: ljuspunkter _(ej byggd)_                                       |                                                               |
| 45.8–46.6 | –                                          | snabbt: kod _(ej byggd)_                                               |                                                               |
| 46.3–47.0 | –                                          | snabbt: serverhall, rader av lampor _(ej byggd)_                       |                                                               |
| 46.7–47.4 | –                                          | snabbt: tryckpressen igen _(ej byggd)_                                 |                                                               |
| 47.1–47.8 | –                                          | snabbt: glödlampan igen _(ej byggd)_                                   |                                                               |
| 47.5–48.1 | –                                          | snabbt: elden igen, en glimt _(ej byggd)_                              |                                                               |
| 47.8–60.0 | –                                          | 3D: soluppgång bakom kullar, gestalt på krönet, bilden bleks till vitt |                                                               |
