# HORISONT

Uppföljaren till GRYNING. 28 sekunder, stående 9:16. GRYNING slutade med raketen på väg upp; här
släpper steget, jorden krymper och försvinner bakom månen, datorhallarna surrar, allt går fortare – och
sist färden in i ett svart hål, en singularitet, tills allt är svart. Kallare och hårdare än GRYNING.

Ingen musik i filmen: den görs för den nedsaktade versionen av _Solitude_ (M83), som läggs på i TikTok
där låten är licensierad. Låten får inte bakas in i filen eller användas på ilearnai.se. Ingen text i bild.

Byggd på `@nastasteg/lumen` (ADR 0013) med samma scener som GRYNING (`lumen/scenes/arkiv` och `skarm`).

## Kommandon

```bash
pnpm --filter @nastasteg/film-horisont arkiv   # packar upp arkivklippen till public/frames (krävs en gång)
pnpm --filter @nastasteg/film-horisont dev     # http://localhost:5175
pnpm --filter @nastasteg/film-horisont build
pnpm frames -- 2 11 20 25 --film horisont --w 540 --h 960 --out out/horisont
RENDER_GL=swiftshader pnpm reel -- --film horisont --out out/horisont.mp4   # ~13 min utan GPU
```

## Klipplista

| Tid (s)   | Steg              | Bild                                                                   |
| --------- | ----------------- | ---------------------------------------------------------------------- |
| 0.0–3.4   | steget tänds      | Raketens andra steg tänds, jorden blå under (Apollo)                   |
| 3.4–7.0   | steget släpper    | Mellansteget faller bort i mörkret, sett från raketen                  |
| 6.4–9.8   | jorden krymper    | Jorden blir allt mindre bakom rymdskeppet                              |
| 9.2–12.8  | jorden försvinner | Jorden, en blå prick, glider in bakom månen (Artemis I, 250 × fortare) |
| 12.3–15.1 | datorhallen       | Rader av datorskåp i en superdatorhall                                 |
| 15.1–17.1 | maskinen          | Kablar och fläktar, tätt                                               |
| 17.1–20.4 | accelerationen    | 14 allt kortare glimtar: kretskort, AI-skärmar, solen, raketen, månen  |
| 20.4–23.9 | det svarta hålet  | Ett svart hål närmar sig (simulering från NASA:s superdator)           |
| 23.5–28.0 | singulariteten    | Färden in i det svarta hålet, genom horisonten, till svart             |

## Källor

Allt är NASA-material (fritt, inte upphovsrättsskyddat i USA). Detaljer per klipp i `arkiv/klipp.json`.

- APOLLO 16MM ONBOARD SELECT VIEWS FROM HDTV TRANSFERS (short), NASA, https://archive.org/details/APOLLO_16MM_ONBOARD_SELECT_VIEWS_short – allmän egendom (NASA).
- Earthset as Orion Prepares for Outbound Powered Flyby (Artemis I, 2022), NASA, https://images.nasa.gov/details/ART-DL-1_2022_325_1209_SHARED_art001m1013251209 – NASA-material, fritt. 16 minuter, här 250 gånger fortare.
- Ames Research Center Unveils New Modular Supercomputing Facility (2019), NASA Ames, https://images.nasa.gov/details/ARC-20190821-AAV3214-ModularSupercomputer-BRollResource-NASAWeb – NASA-material, fritt.
- SDO Detects Late Phase Solar Flares (2011), NASA/SDO, https://archive.org/details/nasa_tv-SDO_Detects_Late_Phase_Solar_Flares – NASA-material, fritt.
- Black Hole with Accretion Disk Visualization (2024), NASA Goddard/Jeremy Schnittman, https://svs.gsfc.nasa.gov/14619 – NASA-material, fritt.
- Black Holes Vertical Video: Plunge (2024), NASA Goddard/Jeremy Schnittman och Brian Powell, https://svs.gsfc.nasa.gov/14793 – NASA-material, fritt.
