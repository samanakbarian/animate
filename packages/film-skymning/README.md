# SKYMNING

GRYNINGs spegelbild. En minut, stående 9:16. Samma uppfinningar från baksidan: elden blir brand,
människor går i led, flyget blir bombplan, atomen blir bomben, raketen blir en robot och datorns öga en drönare. Sist
jorden, liten och ensam, och mörker. Trilogin: GRYNING, HORISONT, SKYMNING.

Ingen musik i filmen: den görs för _Lux Aeterna_ (en minut), som läggs på i TikTok där låten är licensierad. Låten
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

Version 2 (2026-12-19): nästan allt från Nationalarkivets (NARA) HD-digitaliseringar i 720p och
uppackat i 1080×1920 (`hd` i `klipp.json`), i stället för första versionens DVD-kopior i 640×480.
Efter Able-molnet (2026-12-19): nutidens krig, ur amerikanska försvarets egna filmer – robotar och
drönare. Jorden i slutet är kvar i SD; den är filmernas signatur och slutar alltid serien.

| Tid (s)   | Steg                | Bild                                                            |
| --------- | ------------------- | --------------------------------------------------------------- |
| 0.0–5.5   | skymningen          | En vaktpost med hjälm i siluett mot solnedgången (Midway, 1942) |
| 4.7–9.3   | elden → branden     | En oljecistern exploderar, eldklot och svart rök                |
| 8.7–12.9  | hjulet → leden      | Soldater i led med gevär (1918)                                 |
| 12.9–15.9 | maskinen            | Soldater siktar ur en skyttegrav                                |
| 15.5–18.7 | krafterna           | En järnvägskanon skjuter                                        |
| 18.1–21.7 | flyget → bombplanen | En B-17 i siluett mot solnedgången (1943)                       |
| 21.7–25.1 | formationen         | Två B-17 i formation, nära                                      |
| 25.1–27.9 | bomberna            | En bomb faller mot en stad, sedd ur bombplanet                  |
| 27.9–30.7 | nedslaget           | En bomb slår ner, svart rök                                     |
| 30.4–33.8 | fallet              | En ballong träffas, brinner och faller (1918)                   |
| 33.8–38.8 | atomen → bomben     | Atombomben Able över Bikiniatollen (1946), sett från luften     |
| 38.4–41.8 | raketen → roboten   | En Tomahawk-robot avfyras från ett örlogsfartyg i natten (2017) |
| 41.8–44.4 | maskinen utan pilot | Den obemannade X-47B rullar mot kameran (2013)                  |
| 44.4–46.8 | svärmen             | Drönare skjuts ut ur ett rörbatteri, en i taget (2015)          |
| 46.8–50.2 | flyget → drönaren   | En MQ-9 Reaper-drönare över ökenberg (2019)                     |
| 50.2–53.6 | salvan              | Nästa robot i salvan: blixt, rökpelare, ett ljus mot himlen     |
| 52.4–60.0 | jorden              | Jorden, liten och ensam bakom rymdskeppet; allt blir mörkt      |

## Källor

Detaljer per klipp (tider i källan) i `arkiv/klipp.json`. NARA-filmerna är speglingar på Internet
Archive av Nationalarkivets YouTube-kanal (`yt_<id>`); allt är verk av amerikanska staten.

- The Battle of Midway (1942), John Ford, US Navy. https://archive.org/details/yt_vvzM6LiA-sA – allmän egendom.
- Flashes of Action (1919), US Army Signal Corps, NARA 111-H. https://archive.org/details/yt_5IGVFs9TYDQ – allmän egendom.
- Memphis Belle, råmaterial i färg (1943), US Army Air Forces, NARA 342-USAF-19510, rulle 4 och 9.
  https://archive.org/details/yt_Ggs5H4WWAkA, https://archive.org/details/yt_h6o70v_eub8 – allmän egendom.
- Operation Crossroads, Able-dagen (1946), 35 mm, NARA 111-ADC-7171. https://archive.org/details/yt_k_9HzUL6kLs – allmän egendom.
- USS Porter Strikes on Syria (2017), US Navy, DVIDS 518031, via Wikimedia Commons – allmän egendom.
- X-47B Completes First Carrier-based Launch (2013), US Navy, 130514-N-OJ017-001, via Wikimedia Commons – allmän egendom.
- LOCUST: Low-Cost UAV Swarm Technology (2015), Office of Naval Research, via Wikimedia Commons – allmän egendom.
- MQ-9 Reaper aerial video (2019), US Air Force, DVIDS 708466, via Wikimedia Commons – allmän egendom.
- APOLLO 16MM ONBOARD SELECT VIEWS (short), NASA, https://archive.org/details/APOLLO_16MM_ONBOARD_SELECT_VIEWS_short – allmän egendom (NASA).
