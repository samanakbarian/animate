# SKYMNING

GRYNINGs spegelbild. En minut, stående 9:16. Samma uppfinningar från baksidan: elden blir brand,
människor går i led, flyget blir bombplan, atomen blir bomben och datorns öga blir ett sikte. Sist
jorden, liten och ensam, och mörker. Trilogin: GRYNING, HORISONT, SKYMNING.

Ingen musik i filmen: den görs för _Mad World_, som läggs på i TikTok där låten är licensierad. Låten
får inte bakas in i filen eller användas på ilearnai.se. Ingen text i bild.

**Gränser:** inga döda eller skadade människor i bild och inga identifierbara offer; förstörelsen syns
genom maskiner, eld och tomma platser. Ingen förintelsefilm och inga nazistsymboler. Bara film i allmän
egendom (amerikanska staten, Prelinger, CC0).

Byggd på `@nastasteg/lumen` (ADR 0013) med scenen `lumen/scenes/arkiv`.

## Kommandon

```bash
pnpm --filter @nastasteg/film-skymning arkiv   # packar upp arkivklippen till public/frames (krävs en gång)
pnpm --filter @nastasteg/film-skymning dev     # http://localhost:5176
pnpm --filter @nastasteg/film-skymning build
pnpm frames -- 3 20 33 45 55 --film skymning --w 540 --h 960 --out out/skymning
RENDER_GL=swiftshader pnpm reel -- --film skymning --out out/skymning.mp4   # ~27 min utan GPU
```

## Klipplista

| Tid (s)   | Steg                   | Bild                                                             |
| --------- | ---------------------- | ---------------------------------------------------------------- |
| 0.0–5.5   | skymningen             | En vaktpost i siluett mot solnedgången över havet (Midway, 1942) |
| 4.7–9.3   | elden → branden        | Oljecisterner brinner, eld och svart rök                         |
| 8.7–13.1  | hjulet → leden         | Soldater marscherar i led över ett fält (1918)                   |
| 13.1–16.3 | maskinen               | Kulspruta i en skyttegrav                                        |
| 15.8–18.8 | massorna               | Arméer i rader                                                   |
| 18.2–22.0 | flyget → bombplanen    | Bombplan i formation över molnen (1943)                          |
| 22.0–25.0 | bomberna               | Bomberna släpps                                                  |
| 24.6–28.0 | staden                 | Nedslag och rök över en stad, sett ovanifrån                     |
| 27.6–31.0 | fallet                 | Ett bombplan faller                                              |
| 31.0–35.4 | atomen → bomben        | Atombomben Able över Bikiniatollen (1946), sett från luften      |
| 34.8–38.8 | bomben                 | Atombomben Baker: vattenpelaren reser sig                        |
| 37.8–42.0 | efteråt                | Nagasaki efteråt: ett platt landskap, döda träd (1946)           |
| 41.4–44.4 | efteråt                | Vridna stålbalkar                                                |
| 44.0–46.4 | datorn → maskinens öga | Natten över Bagdad 1991 i mörkerkikare                           |
| 46.4–49.0 | siktet                 | Siktbild från en styrd bomb (1991)                               |
| 49.0–51.4 | AI → drönaren          | En drönares bild av hus, med sikte                               |
| 50.2–60.0 | jorden                 | Jorden, liten och ensam bakom rymdskeppet; allt blir mörkt       |

## Källor

Detaljer per klipp i `arkiv/klipp.json`.

- The Battle of Midway (1942), John Ford, US Navy. Prelinger/Internet Archive, https://archive.org/details/BattleOfMidway – allmän egendom (amerikanska staten).
- America Goes Over, Part I (1918), US Army Signal Corps. Prelinger Archives, https://archive.org/details/AmericaG1918 – allmän egendom.
- Here Is Germany (1945), US Army/Frank Capra-enheten. Internet Archive, https://archive.org/details/HERE_IS_GERMANY – allmän egendom (amerikanska staten).
- The Memphis Belle: A Story of a Flying Fortress (1944), US Army Air Forces/William Wyler. Internet Archive, https://archive.org/details/TheMemphisBelleAStoryofaFlyingFortress – allmän egendom.
- Operation Crossroads, Part I (1946), US Joint Task Force One. Prelinger Archives, https://archive.org/details/Operatio1946 – allmän egendom.
- Operation Crossroads, Part II (1946), US Joint Task Force One. Prelinger Archives, https://archive.org/details/Operatio1946_2 – allmän egendom.
- Atomic Bomb Physical Damage, Nagasaki (1946), US Army Air Forces/National Archives, https://archive.org/details/USAF-11013 – allmän egendom.
- Winds of the Storm (1993), US Air Force/DoD (DIMOC), https://archive.org/details/gov.dod.dimoc.611881 – CC0.
- Outside the Wire (2009), US Air Force/DoD (DIMOC), https://archive.org/details/gov.dod.dimoc.614767 – CC0.
- APOLLO 16MM ONBOARD SELECT VIEWS (short), NASA, https://archive.org/details/APOLLO_16MM_ONBOARD_SELECT_VIEWS_short – allmän egendom (NASA).
