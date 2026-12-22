# KARUSELLEN

Musikfilm (9:16, svartvit; hel 93 s, kort 74 s) till grundarens egen låt ”Tio för de stora (kapitalets karusell)”.
En mörkare version av en film grundaren gjorde 2025: karusell i natten, övergivet nöjesfält, folk som
åker runt framför skyskraporna.

- **De stora:** den leende döde mannen i kostym och hans danssällskap. Ordet STORA fyller bilden.
- **De små:** folkmassan i kön. ”fem för de små” är pyttelitet.
- **Hon** står utanför, går in, ser sig själv dansa och jagas i kapp.
- **Bokstäverna** är egna, klippta kilar i `src/letters.ts` (1920-talets skräckfilm som förebild), inget typsnitt.
  Nya tecken läggs till i `GLYPHS`. Titeln är bara KARUSELLEN: publiken får räkna ut resten själv.
- **HOPPA** blir **HOPPAS** när sången sjunger det. Sist snurrar jorden, med bara ”hoppas”.

## Två versioner

- **Hel** (standard): hela låten. Vägen dit, titeln, hon går in; efter kraschen fotspår som tar slut, sedan jorden.
- **Kort** (`VITE_KORT=1` vid bygget): börjar strax före första slaget, för TikTok. Titeln slås in på det slaget.
  Går direkt till jorden på slutet.

Allt mellan 11,7 och 80,6 s i låten är gemensamt och ligger på samma bildrutor.

## Klippning på musiken

Alla tider i `src/timeline.ts` är sekunder in i låten (`START` = var filmen börjar). 144 slag/min;
basslag och sångens ord är uppmätta och ligger som tal i `rows` och `CARDS`. Hålet i låten vid 68 s är
svart bild. Vridningen och nötningen ökar mot slutet.

Låten är grundarens och ligger **inte** i repot. Den läggs på efter rendering:

```bash
RENDER_GL=swiftshader pnpm reel -- --film karusell --out out/stum.mp4                # hel
ffmpeg -i out/stum.mp4 -ss 0.033 -i lat.mp3 -map 0:v -map 1:a -shortest -c:v copy -c:a aac -b:a 256k out/karusellen-hel.mp4
VITE_KORT=1 RENDER_GL=swiftshader pnpm reel -- --film karusell --out out/stum.mp4    # kort
ffmpeg -i out/stum.mp4 -ss 11.7 -t 74 -i lat.mp3 -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k out/karusellen.mp4
```

## Material

_Carnival of Souls_ (1962) och _Coney Island, U.S.A._ (Prelinger), båda märkta public domain på
archive.org, fyra Mixkit-klipp (_Stock Video Free License_, kontrollerat per klipp) och NASA:s jord. Källor
i `arkiv/klipp.json`. Klipp med `hel: true` packas upp obeskurna; scenen `arkiv` beskär och panorerar.
Undvik i Coney Island-filmen: karikatyrerna runt 5:26 och 13:35 och vaxfigurerna runt 16:20.
