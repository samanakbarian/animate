# VIRVEL

Accelerationen, rekursiv självförbättring och AGI. En minut, stående 9:16. Varje steg lyfter nästa
och släpps sedan: Saturn V tänds och stiger, steget faller bort genom ringen tills det är en prick,
samma sak igen med Artemis II femtio år senare. Sedan maskinerna som bygger maskinerna – moderkort,
kablar, ljus – och Webbteleskopets gyllene öga. Tagningarna krymper från åtta sekunder till en och en
halv, övertoningarna blir hårda klipp och filmkornet tunnas ut mot nutid: klipprytmen är själva
accelerationen. Sist virveln en gång till, och jorden, som i alla filmerna.

Ingen musik i filmen (läggs på i TikTok). Ingen text i bild. Bara film i allmän egendom (NASA).

Byggd på `@nastasteg/lumen` (ADR 0013) med scenen `lumen/scenes/arkiv`.

## Kommandon

```bash
pnpm --filter @nastasteg/film-virvel arkiv   # packar upp arkivklippen till public/frames (krävs en gång)
pnpm --filter @nastasteg/film-virvel dev     # http://localhost:5177
pnpm --filter @nastasteg/film-virvel build
pnpm frames -- 3 20 33 45 55 --film virvel --w 540 --h 960 --out out/virvel
RENDER_GL=swiftshader pnpm reel -- --film virvel --out out/virvel.mp4   # ~38 min utan GPU
```

## Klipplista

| Tid (s)   | Steg                         | Bild                                                              |
| --------- | ---------------------------- | ----------------------------------------------------------------- |
| 0.0–8.0   | stillheten före              | Saturn V på startplattan, ånga strömmar ur raketen                |
| 7.0–12.4  | tändningen                   | Eldklotet under raketen när motorerna tänds                       |
| 11.6–16.4 | kraften                      | De fem motorerna brinner, sedda underifrån                        |
| 15.6–20.6 | lyftet                       | Raketen stiger mot himlen                                         |
| 20.0–27.4 | steget släpps                | Steget lossnar och faller bort genom ringen tills det är en prick |
| 27.4–31.8 | samma sak igen               | Artemis II: det övre steget släpper och glider bort (2026)        |
| 31.8–35.2 | maskinen som bygger maskinen | Moderkort med rader av minnen i en superdator                     |
| 35.2–38.2 | nervbanorna                  | Svarta kablar i ett datorskåp                                     |
| 38.2–40.8 | strömmen                     | Blått ljus över kabelstegarna                                     |
| 40.4–43.2 | ögat öppnas                  | Webbteleskopets spegel i mörkret                                  |
| 43.2–45.6 | ögat                         | Spegeln i full belysning                                          |
| 45.6–47.4 | energin                      | Ett utbrott vid solens rand                                       |
| 47.4–49.0 | farten                       | Jorden glider förbi under rymdskeppet                             |
| 49.0–50.5 | farten                       | Norrsken över jordens rand                                        |
| 50.5–52.1 | virveln                      | Ringen igen: steget som krymper till en prick                     |
| 50.9–60.0 | jorden                       | Jorden, liten och ensam bakom rymdskeppet; allt blir mörkt        |

## Källor

Allt från NASA:s bild- och videobibliotek (https://images.nasa.gov) – allmän egendom (NASA). Detaljer
per klipp (tider i källan) i `arkiv/klipp.json`.

- Ultimate Saturn V Launch (NASA Marshall).
- Mercury Gemini Apollo Resource Reel 1 (HD 049, tyst): kamerakapselns film av stegseparationen.
- Artemis II Upper Stage Separation (2026) och Orion Solar Array Wing #1 View of SLS Core Stage Separation (2026).
- Ames Research Center Unveils New Modular Supercomputing Facility (2019), B-roll.
- Webb Telescope Mirror Beauty Shot Resource Reel (2021).
- NASA's SDO Captures Stunning View of April 17 Solar Flare (2016).
- Earth Views from the International Space Station (2019).
- APOLLO 16MM ONBOARD SELECT VIEWS (short), https://archive.org/details/APOLLO_16MM_ONBOARD_SELECT_VIEWS_short (jorden, samma slut som i SKYMNING).
