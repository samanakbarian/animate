# GRYNING

En minut, stående 9:16. Från elden till 2026, i gryningsljus och 80-talsfilm (korn, halation, darr, varm
gradering). Lågmäld, sorgsen. Tiden pressas ihop: tusentals år först, sedan decennier, sist månader.
Ingen text i bild. Allt utom AI-skärmarna är fri arkivfilm; slutet accelererar mot singulariteten.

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

- `src/timeline.ts` – klipplistan (data). Ändra längder, klipp och ordning här.
- `@nastasteg/lumen/scenes/arkiv` – visar en arkivruta (inzoomning, ljus, värme, färg i `params`).
- `@nastasteg/lumen/scenes/skarm` – skärm i ett mörkt rum. Lägen: Lean, chatt, Erdőslista, kod, träningslogg.
- `arkiv/klipp.json` + `arkiv/*.mp4` – korta arkivklipp med källa och licens. Bara fritt material.

## Klipplista

Ingen text i bild – filmen får tala. Kolumnen ”Steg” är bara för oss. Elden saknas som fri arkivfilm,
så solens yta står för den första elden.

| Tid (s)   | Steg                                     | Bild                                                               | Kolla                                                |
| --------- | ---------------------------------------- | ------------------------------------------------------------------ | ---------------------------------------------------- |
| 0.0–4.6   | elden                                    | Solens yta, NASA/SDO                                               |                                                      |
| 4.3–7.3   | hjulet                                   | Händer formar lera på en drejskiva (1940)                          |                                                      |
| 7.0–9.8   | skriften                                 | En hand skriver med pensel (1940)                                  |                                                      |
| 9.5–12.1  | tryckpressen                             | Händer med satta typer (1959)                                      |                                                      |
| 11.8–14.2 | ångmaskinen                              | Ångloksdrivhjul (1950)                                             |                                                      |
| 13.9–16.3 | elektriciteten                           | Kraftledningar (1945)                                              |                                                      |
| 16.0–18.3 | flyget                                   | Wrights flygplan i luften (1908–09)                                |                                                      |
| 18.0–20.2 | datorn                                   | Lamppanel på en dator (1964)                                       |                                                      |
| 19.9–22.5 | maskiner som ser                         | En bild blir siffror: datorseende (1964)                           |                                                      |
| 22.2–24.4 | månen                                    | Apollo 11 på månen (1969)                                          |                                                      |
| 24.1–26.3 | 2012 · neurala nätverk lär sig           | Träningslogg: felet sjunker                                        |                                                      |
| 26.0–28.3 | 2022 · ChatGPT                           | Ett svar skrivs fram                                               |                                                      |
| 28.0–29.8 | 2026 · Erdősproblem faller               | En lista där problem bockas av                                     | Erdősproblem lösta med AI under 2026                 |
| 29.5–32.7 | november 2026 · Riemannhypotesen bevisad | Lean-beviset rullar på en skärm                                    | Alpoge med Claude, nov 2026: bevis verifierat i Lean |
| 32.7–43.7 | accelerationen                           | 49 allt kortare glimtar av arkivklippen och skärmarna, hårda klipp |                                                      |
| 43.7–47.1 | uppskjutningen                           | Saturn V lyfter (1969)                                             |                                                      |
| 46.8–50.2 | uppåt                                    | Raketen stiger med lågan bakom sig                                 |                                                      |
| 49.9–60.0 | singulariteten                           | Soluppgång över jorden från rymdstationen, bilden blir vit (2018)  |                                                      |

## Källor

- **tryck** – Learning to Set Type (1959), California Vocational Foundation. Prelinger Archives via Internet Archive, https://archive.org/details/Learning1959 – allmän egendom.
- **anga** – The Big Train (Part I) (1950). Prelinger Archives via Internet Archive, https://archive.org/details/BigTrain1950 – allmän egendom.
- **flyg** – Wright Brothers – Part I (1970), US Department of Defense (DIMOC) via Internet Archive, https://archive.org/details/gov.dod.dimoc.21580 – CC0. Flygbilderna är från 1908–09.
- **manen** – Apollo 11 16mm Onboard Film (1969), NASA, via Internet Archive, https://archive.org/details/Apollo1116mmOnboardFilm – NASA-material är fritt (inte upphovsrättsskyddat i USA).
- **sol** – SDO Detects Late Phase Solar Flares (2011), NASA/SDO, https://archive.org/details/nasa_tv-SDO_Detects_Late_Phase_Solar_Flares – NASA-material, fritt.
- **hjul** – People of Western China (1940), Erpi Classroom Films. Prelinger Archives via Internet Archive, https://archive.org/details/Peopleof1940 – allmän egendom.
- **skrift** – People of Western China (1940), Erpi Classroom Films. Prelinger Archives via Internet Archive, https://archive.org/details/Peopleof1940 – allmän egendom.
- **el** – Principles of Electricity (1945), General Electric. Prelinger Archives via Internet Archive, https://archive.org/details/principles_of_electricity – allmän egendom.
- **dator** – US Army Research and Development – Progress Report Number Five (1964), US DoD (DIMOC), https://archive.org/details/gov.dod.dimoc.26063 – CC0.
- **bildanalys** – US Army Research and Development – Progress Report Number Five (1964), avsnittet Image Processing by the Numbers. US DoD (DIMOC), https://archive.org/details/gov.dod.dimoc.26063 – CC0.
- **uppskjutning** – Apollo 11 Launch (1969), NASA, https://archive.org/details/apollo-11-launch-07-16-1969 – NASA-material, fritt.
- **raket** – Apollo 11 Launch (1969), NASA, https://archive.org/details/apollo-11-launch-07-16-1969 – NASA-material, fritt.
- **jorden** – Sunset, Nighttime and Sunrise from the International Space Station (2018), NASA, https://archive.org/details/nasa_tv-Sunset_Nighttime_and_Sunrise_from_the_International_Space_Station – NASA-material, fritt.
