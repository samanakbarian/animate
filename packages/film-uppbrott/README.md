# UPPBROTT

> ”This is what it's like when a species prepares to depart for the stars. You don't depart for the
> stars under calm and orderly conditions. It's a fire in a madhouse.” – Terence McKenna

55 sekunder, stående 9:16, till O Fortunas fortissimo (Carmina Burana, från där låten växlar upp).
Dårhuset brinner i tre varv av allt kortare hårda klipp: skogsbranden i Malibu 1958, Tacomabron som
vrider sig, börsgolvet, Mount St. Helens och Kilauea. Mellan varven står Artemis I stilla på
startplattan i natten. När bron rasar i vattnet tänds raketen, natten blir dag och den stiger. Sist
jorden, och mörker.

Ingen musik i filmen: _Carmina Burana_ läggs på i TikTok, där den är licensierad. Ingen text i bild,
ingen röst (McKennas inspelning är skyddad). Bara film i allmän egendom; källor i `arkiv/klipp.json`.

Byggd på `@nastasteg/lumen` (ADR 0013) med scenen `lumen/scenes/arkiv`.

## Kommandon

```bash
pnpm --filter @nastasteg/film-uppbrott arkiv   # packar upp arkivklippen till public/frames (krävs en gång)
pnpm --filter @nastasteg/film-uppbrott dev     # http://localhost:5178
pnpm --filter @nastasteg/film-uppbrott build
pnpm frames -- 3 15 25 33 40 50 --film uppbrott --w 540 --h 960 --out out/uppbrott
RENDER_GL=swiftshader pnpm reel -- --film uppbrott --out out/uppbrott.mp4   # ~35 min utan GPU
```

## Form

| Tid (s)   | Del            | Bild                                                             |
| --------- | -------------- | ---------------------------------------------------------------- |
| 0–8,2     | första varvet  | Eldväggen, lågorna, huset som brinner – Artemis på plattan       |
| 8,2–18,8  | andra varvet   | Tacomabron vrider sig, börsen, eldstormen, St. Helens – plattan  |
| 18,8–31,8 | tredje varvet  | Klipp på ~1 s: lava, börsen, elden, askan … bron rasar i vattnet |
| 31,8–37,8 | tändningen     | Plattan i natten; motorerna tänds och natten blir dag            |
| 37,8–47,8 | mot stjärnorna | Raketen lämnar tornet, den väldiga flamman, eldpelaren           |
| 47–55     | sista ackordet | Jorden bakom rymdskeppet; allt blir mörkt                        |

Tiderna är satta efter låtens form, inte efter grundarens klipp. Flytta gränserna i
`src/timeline.ts` om tändningen ska ligga på ett annat slag.
