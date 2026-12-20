# VIRVEL

Accelerationen, rekursiv självförbättring och AGI. En minut, stående 9:16, byggd på formen hos
O Fortuna (Carmina Burana, en minut): de stora öppningsackorden är tändningen, motorerna och lyftet.
Den viskande, pulserande mitten är steget som faller bort genom ringen, samma sak igen med Artemis II
femtio år senare och Webbteleskopets öga i mörkret – datorerna blinkar bara förbi som korta pulsslag.
Sedan utbrottet: hårda klipp på en sekund av allt på en gång, virveln, och jorden på sista ackordet.

Ingen musik i filmen: _Carmina Burana_ läggs på i TikTok, där den är licensierad. Ingen text i bild. Bara film i allmän egendom (NASA).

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

| Tid (s)   | Del                   | Bild                                                                               |
| --------- | --------------------- | ---------------------------------------------------------------------------------- |
| 0.0–3.8   | första ackordet       | Eldklotet under raketen när motorerna tänds                                        |
| 3.8–8.0   | andra ackordet        | De fem motorerna brinner, sedda underifrån                                         |
| 8.0–12.0  | lyftet                | Raketen stiger mot himlen                                                          |
| 11.0–18.0 | mitten: steget släpps | Steget lossnar och faller bort genom ringen tills det är en prick                  |
| 18.0–18.9 | puls                  | Kablar i ett datorskåp                                                             |
| 18.9–23.1 | samma sak igen        | Artemis II: det övre steget släpper och glider bort (2026)                         |
| 23.1–23.9 | puls                  | Blått ljus över kabelstegarna                                                      |
| 23.9–27.9 | ögat öppnas           | Webbteleskopets spegel i mörkret                                                   |
| 27.9–28.7 | puls                  | Moderkort i en superdator                                                          |
| 28.7–34.5 | farten byggs          | Jorden glider förbi; norrsken över jordens rand                                    |
| 34.5–47.0 | utbrottet             | Tolv hårda klipp på 0,7–1,4 s: solen, elden, spegeln, motorerna, datorerna, jorden |
| 47.0–50.2 | virveln               | Ringen igen: steget krymper till en prick och försvinner                           |
| 49.8–60.0 | sista ackordet        | Jorden, liten och ensam bakom rymdskeppet; allt blir mörkt                         |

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
