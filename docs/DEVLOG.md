# Devlogg

Nyaste överst. En post per arbetspass. Skriv för nästa agent: **vad**, **varför**, **vad som återstår**,
**fällor**. Håll varje post under ~25 rader. Detaljer finns i git-historiken (`git log --stat`).

---

## 2026-12-30 – INGEN: de finns bara så länge man ser dem

**Vad**

- Nytt paket `packages/film-ingen` (73 s, utan ord). En familj går, en efter en löses upp, rummen står kvar.

**Varför**

- Grundaren ville ha en film om ensamhet där relationerna inte bara saknas utan slutar finnas.

**Bra att veta**

- Upplösningarna är gjorda på riktigt i _Friendship Begins at Home_ (1949). Lägg inte till egna effekter.
- De tomma rummen är förlängda genom att sista bildrutan fryses (`tpad`). Tomheten måste synas i minst en sekund.
- archive.org har ofta flera MP4-filer. Den största kan ha lägst upplösning (`_edit.mp4`, 320 × 240). Kolla höjden.

**Omklippt efter grundarens svar**

- Bara gemenskapen, avskedet och upplösningarna fungerade. Ödsliga platser säger ”ensam”, inte ”bandet försvinner”.
- Grundaren ville blanda arkiv med eget. Nu: scenen `efterbild`, där familjens egna ansikten består av filmkorn som
  glöms. Först dragen, sedan formen.
- Hemkomsten ströks: grundaren ville ha skräck, ensamhet och jorden på slutet. Ingen tröst.
- `ansiktslos`: helt utsuddade ansikten ser ut som ägg. Stanna när man nästan känner igen personen.
- Rita korn i flera lager som är vridna åt olika håll. Ett enda rutnät ser ut som väv.

## 2026-12-25 – 2027: året före krönet

**Vad**

- Nytt paket `packages/film-2027` (70 s, utan ord): berg-och-dalbana 1940, celldelning och riktiga AI-system.

**Varför**

- Grundaren ville visa hur 2027 kommer att kännas, mot bakgrund av prognoserna om AI som förbättrar sig själv. Och:
  ”lite mer AI-inslag utan symbolik”. Därför riktiga robotar i stället för fler liknelser.

**Omklippt samma dag**

- Grundaren underkände salamanderägget (obehagligt), strandöppningen, det datorgjorda ansiktet och robotormen i snön.
  Nu: nöjesparken på natten, riktig celldelning i mikroskop och en kvinna från 1940 som stopp.

**Bra att veta**

- Figshares API (`api.figshare.com/v2`) går att söka i och filtrera på licens. Zenodo och Dryad svarar 403 härifrån.
- National Science Foundations serie Science Nation på archive.org är märkt CC0 och full av robotar. Sök där först.
- Många av robotarna har varumärken på sig (Intel, flaskor, bilmärken). Granska varje utsnitt.
- `cam` har här både x och y. `uv.y` räknas nerifrån, så högre y visar mer av bildens överkant.

---

## 2026-12-24 – SINGULARITY: vägen dit utan ord

**Vad**

- Nytt paket `packages/film-singularity` (70 s): händer, maskiner och tomma gator i arkivfilm. Ingen text alls.

**Varför**

- Grundaren ville tillbaka till grunden: singulariteten, mörkt och sorgligt. Och: ”Inga texter längre, filmen ska
  tala sitt eget språk.” Det gäller även kommande filmer tills annat sägs.

**Fällor**

- NASA:s inslag har textskyltar i bild de första sekunderna. Pianot i Hands (1944) har ett märke, beskär bort det.
- Klipp ur äldre film börjar ofta mitt i förra tagningen. `from` i tidslinjen hoppar över de bildrutorna.

---

## 2026-12-24 – TRAINING DATA ersätter PEOPLE: 4

**Vad**

- Nytt paket `packages/film-minne` (64 s): ett fotoalbum av riktiga hemfilmer. `packages/film-rec` är borttaget
  (finns i git-historiken, commit ”PEOPLE: 4 …”).

**Varför**

- Grundaren underkände PEOPLE: 4: moderna klipp med VHS-filter, för övertydligt, och text som berättade handlingen
  (”SHE SLEPT FOR ONE MINUTE”). Önskan: subtilt, sorgset, stämningen i en stilla pianolåt.

**Fällor**

- Gammalt ska vara gammalt på riktigt. Lägg inte åldrande filter på ny stockfilm.
- Prelingers hemfilmer saknar ofta licensuppgift. Sök med `licenseurl:*publicdomain*` och använd bara de träffarna.

---

## 2026-12-24 – PEOPLE: 4: VHS-skräck där kameran är mördaren

**Vad**

- Nytt paket `packages/film-rec` (63 s): ett band från 1987, en AI-kamera som ritar rutor och räknar. Tre vänner i
  bild, räknaren säger 4. Egen VHS-shader och kameratext i punkttecken. Se paketets README.

**Varför**

- Grundaren ville ha 80-talsskräck med AI-fokus. Siffran bär berättelsen, så texten är bara fem korta repliker.
- Slutsiffran i huset är 1, inte 0: kameran räknar sig själv.

**Fällor**

- Mixkit 44290–44316 är en serie med samma skådespelare. Licensen skiljer mellan klipp, kolla `data-license` på
  varje sida (lägereldarna med vänner var inte fria och används inte).
- `grupp`, `grupp2` och `spring` är ihoptryckta i sidled så att alla ryms på höjden. Rutorna räknar med `RATIO`.
- `camera()` i `timeline.ts` och `mitt` i shadern måste ändras ihop, annars glider rutorna från ansiktena.

---

## 2026-12-22 – 10 935 M: djuphavet som insidan av en AI

**Vad**

- Nytt paket `packages/film-djup` (66 s): nedstigning med djupmätare, vändning på botten, jorden vid 0 m.
  Allt material är nytt: NOAA Ocean Explorations djuphavsfilm. Se paketets README.

**Varför**

- Grundaren ville ha samma AI-tema i nytt material. Kopplingen till AI bärs av texten, så AI nämns i första raden.
- Första textversionen var svårläst (allt i punkttecken) och lät som AI (”We didn't build AI. We grew it.”). Nu en
  loggbok i IM Fell med belagda händelser; punkttecknen är bara maskinens. Regler för texten i README.
- Faktaversionen (”An early one was only given English …”) tappade dramatiken. Tredje versionen är en berättelse.

**Fällor**

- NOAA:s videor listas via `oceanexplorer.noaa.gov/wp-json/wp/v2/media?media_type=video`. Läs ”Credit” på
  klippets sida: några är andras (MBARI, NIOZ, UAF) och används inte. `sentry-launch` saknar uppgift.

---

## 2026-12-22 – KARUSELLEN: musikfilm till grundarens egen låt

**Vad**

- Nytt paket `packages/film-karusell` (74 s, svartvitt): mörkare version av grundarens film från 2025.
  Klippt på slagen i låten, med affischtext på sångens ord. Se paketets README.
- `arkiv.mjs`: nytt fält `hel` i klipp.json (hela bilden, beskärs i scenen).

- Två versioner ur samma klipplista: hela låten (93 s, standard) och kort (74 s, `VITE_KORT=1`). Grundaren saknade början.
- Anton ersatt av egna klippta bokstäver (`letters.ts`); grundaren tyckte texten var generisk. Titeln kortad till
  KARUSELLEN: förklara inte metaforen i bild.

**Varför**

- Första filmen med ljud: låten är grundarens egen, så den får ligga i filen. Den checkas inte in.
- Äldre kopian av Carnival of Souls (480p) valdes före den ”restaurerade” i HD, som är vaxig av brusreducering.

**Fällor**

- Tidskoder från kontaktkartor (`fps=1/N`) ligger upp till N/2 s fel. Välj bildrutor ur de uppackade klippen.

---

## 2026-12-22 – 3:07 AM v2: skitigare, mer känsla

**Vad**

- Grundaren: filmerna ser för mycket AI ut; mer grimey, mörkt, feeling, mindre stelt. 3:07 AM omgjord:
  handhållen kamera, hoppklipp, underexponering och grovt korn (scenen `natt`), inbränd text.
  App-bubblorna borta. AI:n är nu en röd väckarklocka som svarar i sitt eget sken.
- Hon skriver ojämnt och suddar; AI:n svarar på det hon suddade (”i miss her”).

**Gäller framåt**

- Det som ser AI-gjort ut: centrerad layout, Inter, rundade bubblor, jämn zoom, ett klipp per rad, ren bild.

**Fällor**

- `cast` är reserverat i GLSL. Ett shaderfel syns inte i `pnpm frames`, som bara hänger; felet står i `#fel`.

---

## 2026-12-22 – 3:07 AM: mörkare, mer AI

**Vad**

- Grundaren ville ha ett nytt stuk, mörkare och med mer AI. Ny film `packages/film-307` (50 s, 9:16):
  en enda chatt klockan 3:07 på natten, 2023–2028. AI:ns svar går från hjälp till beslut; från 2027
  svarar den på svart skärm. Hon somnar på ”I’ll be you tomorrow.” Klockan blir 7:00 över jorden.
- Samma kvinna i alla klipp (Mixkits sömnlöshetsserie, id 51383–51429), så filmen har en huvudperson.
- Texten är data (`rows[].chat`); testerna kontrollerar att varje rad skrivs klart och hinner läsas.

**Fällor**

- Mixkits serverhallsklipp är nästan alla _Restricted_. Kolla `data-license` på klippets sida före nedladdning.
- Jordklippet (`jorden.mp4`) klipper till **månen** efter cirka 10,3 s i källan, och har en skymt av
  rymdskeppet i början. Använd `ss: 4.55, t: 5.55` som i film-307. SISTA, UPPBROTT, VIRVEL och SKYMNING visar därför månen sist.
- `reel --from/--to` går att köra i två halvor samtidigt och foga ihop med `ffmpeg -f concat -c copy`.

---

## 2026-12-21 – THE LAST GENERATION: nytt stuk

**Vad**

- Grundaren ville bort från arkivfilm och nå den breda massan. Ny film `packages/film-sista` (47 s,
  9:16, engelska): ”You are the last generation who …” över vardagsklipp; ”… who grew up without
  AI.”, en markör som skriver ”Hello. I’ll take it from here.”, jorden: ”… to be the smartest thing
  on Earth.”
- Material: Mixkit (bara Free-licensen) och Coverr (ej premium, ej AI-genererat). Förbeskuret till
  9:16 med ffmpeg, så `cx` är 0,5 i `klipp.json`.
- Lumen: `FilmDef.text` (eget textlager i stället för skyltarna) och looken `textAfter` (text ovanpå
  graderingen, ren vit). Båda är valfria; de andra filmerna är oförändrade.

**Fällor**

- Mixkit spärrar (Cloudflare 429) efter ett tjugotal sidanrop i följd; CDN:en (`assets.mixkit.co`)
  fungerar ändå. Gå långsamt. Pexels och Pixabay svarar 403 härifrån.
- Lumens standardlook (bloom, lift, värme) gör modern film blek och texten beige; se `lookAt`.

---

## 2026-12-20 – UPPBROTT: en brand i ett dårhus

**Vad**

- Ny film `packages/film-uppbrott` (55 s, 9:16) på McKennas citat. Grundaren lägger 55 s Carmina
  Burana från där O Fortuna växlar upp, så hela filmen är fortissimo: tre varv av allt kortare hårda
  klipp (Malibu 1958, Tacomabron, NYSE, St. Helens, Kilauea) med Artemis I stilla på plattan mellan
  varven; bron rasar 29–32 s, tändningen 32–38 s, lyftet, jorden från 47 s.
- Färgklippen behöver färgparametern över 1 (1,6) och lookens mättnad ~1, annars blir elden beige.

**Återstår**

- Tiderna är gissade efter låtens form. Hindenburg uteslöts (inget svar från grundaren).

**Fällor**

- Artemis-rullen (AJN01) har en textskylt ”PATRICK TRACKER” vid 662–663 s; flamklippet börjar 664,5 s.
- St. Helens-filmen har intervjuer och en tidningsförsättssida – bara 590–597 s och 1010–1020 s används.

---

## 2026-12-20 – VIRVEL v2: klippt efter O Fortuna

**Vad**

- Grundaren: början grym, men dramatiken dog vid datorerna (för långa, stillastående klipp). Låten
  blir Carmina Burana (en minut). Tidslinjen omgjord efter O Fortunas form: öppningsackord (tändning,
  motorer, lyft) → viskande mitt (steget, Artemis, Webbs öga; datorerna bara 0,8 s pulsslag) →
  utbrott med tolv hårda klipp à ~1 s → virveln → jorden på sista ackordet. Rampklippet borttaget.

**Återstår**

- Tiderna är gissade efter verkets form, inte efter grundarens klipp av låten. Skiljer de sig: flytta
  gränserna i `timeline.ts` (del A slutar 12 s, utbrottet börjar 34,5 s, jorden 49,8 s).

---

## 2026-12-19 – VIRVEL: accelerationen

**Vad**

- Ny film `packages/film-virvel` (1 min, 9:16) om acceleration, RSI och AGI, uppbyggd som SKYMNING
  (Lumen, `arkiv`-scenen, klipplista i `timeline.ts`, källor i `arkiv/klipp.json`).
- Bärande bild: Saturn V-kamerans film av steget som faller bort genom ringen (rekursion i en bild),
  upprepad med Artemis II (2026). Sedan superdatorn Aitken, Webbs spegel, solen, ISS – allt kortare.
- `lookAt` tunnar ut korn, flimmer och värme mot nutid (18–46 s) och tar tillbaka dem för jorden.

**Återstår**

- Grundarens omdöme och vilken låt filmen ska till.

**Fällor**

- images.nasa.gov fungerar härifrån (`images-assets.nasa.gov/video/<id>/<id>~large.mp4`).
- Saturn-filmen börjar med Wernher von Braun – används inte. ISS-filmen har en logga uppe till
  vänster: `cx` ≥ 0,5. Python-`re` med `d: ` träffar även `speed: ` – byt tider för hand.

---

## 2026-12-19 – SKYMNING: nutidens krig efter Able-molnet

**Vad**

- Grundaren ville byta allt efter Able-molnet (ruiner, gasklocka, Bagdad, sikte, Atlas-robot) mot
  moderna krigsmaskiner. Nu: Tomahawk från USS Porter (2017), X-47B (2013), LOCUST-drönare ur
  rörbatteri (2015), MQ-9 Reaper (2019), en andra Tomahawk i salvan – sedan jorden som vanligt.
- Jorden (Apollo) är filmernas signatur och ska alltid ligga sist. Låten är nu Lux Aeterna.

**Återstår**

- Grundarens omdöme om den nya slutdelen.

**Fällor**

- Wikimedia (API och upload.wikimedia.org) svarar 429 från den här miljön; grundaren laddade ner
  källorna själv. Robotblixten i Porter-filmen ligger 1,5 s in i `tomahawk.mp4` (bild 36).
- LOCUST-svärmen på himlen är för små prickar i 9:16 – bara uppskjutningen används. Animationerna
  i samma film är hemmagjorda och ska inte med.

---

## 2026-12-19 – SKYMNING v2: skarpare källor, samma stuk

**Vad**

- Grundaren ville ha klarare filmer. Nästan alla klipp bytta mot Nationalarkivets (NARA) egna
  HD-digitaliseringar (720p, speglade på Internet Archive som `yt_<id>`), uppackade i 1080×1920 (`hd`).
- Samma upplägg och samma look. Nytt: Midway i Technicolor (vakt, oljebrand, nedslag), _Flashes of Action_
  1919 (led, skyttegrav, järnvägskanon, brinnande ballong i stället för fallande bombplan), Memphis Belles
  färgade råmaterial (B-17 i solnedgång, formation, bomb över staden), Crossroads i 35 mm, Hiroshima/Nagasaki
  i HD, och en robotuppskjutning före jorden (speglar Saturn V i GRYNING). Baker, drönaren och _Here Is
  Germany_ utgick. Kvar i SD: natt, sikte och jorden.

**Återstår**

- Grundarens omdöme. Möjligt: Baker och ett jordklipp i HD.

**Fällor**

- `pnpm frames`/`reel` läser filmens `dist/`: bygg om (`pnpm --filter @nastasteg/film-skymning build`)
  efter `arkiv`, annars visas gamla bildrutor.
- NARA:s klipp är 4:3 i 16:9-ram (svarta kanter): håll `cx` mellan ca 0,2 och 0,8.
- Undvikna: rullar med sårade (Memphis Belle 2, 22, 27, 32), _The Battle of San Pietro_, en hästkadaver i
  Nagasaki-filmen, och James Stewart som programledare i _The Air Force Missile Mission_.

---

## 2026-12-14 – SKYMNING: GRYNINGs spegelbild, en minut till Mad World

**Vad**

- Ny film `packages/film-skymning` (60 s, 9:16). Samma steg som GRYNING från baksidan: vaktpost mot
  solnedgången (Midway 1942), brand, marscherande led och skyttegrav (1918), bombplan, bomber och ett plan
  som faller (Memphis Belle 1944), atombomberna vid Bikini (1946), Nagasaki efteråt i färg, Bagdad 1991 i
  mörkerkikare, siktbild från en styrd bomb, en drönares sikte, och sist jorden från Apollo, till svart.
- 17 klipp, alla i allmän egendom eller CC0 (amerikanska staten via Internet Archive), källor i `klipp.json`.

**Återstår**

- Grundarens omdöme. Klippen är inte lagda på takten i Mad World.

**Fällor**

- Gränser: inga döda eller skadade i bild, ingen förintelsefilm, inga nazistsymboler. _Here Is Germany_
  (1945) innehåller lägerbilder – bara ett kort klipp marscherande soldater används.
- Många arkivfilmer finns bara i hög upplösning som MPEG (1–3 GB); de är ofta radflätade, så urklippen
  går genom `yadif`. _War As It Really Is_ (1916) var för dålig och användes inte.
- Atombombsklippen bränns lätt ut till vitt: starta efter blixten och kör låg ljusstyrka (0,55).

---

## 2026-12-13 – HORISONT: uppföljaren, 28 s in i ett svart hål

**Vad**

- Ny film `packages/film-horisont` (28 s, 9:16, för nedsaktade Solitude i TikTok). Tar vid där GRYNING
  slutar: Apollos andra steg tänds och mellansteget faller bort, jorden krymper, jorden försvinner bakom
  månen (Artemis I, 250 × fortare), en superdatorhall (NASA Ames), 14 allt kortare glimtar med AI-skärmar,
  och sist NASA Goddards simulering av en färd in i ett svart hål, ned till svart. All film är NASA-material.
- Scenerna `arkiv` och `skarm` flyttade från GRYNING till `lumen/scenes/` så att båda filmerna delar dem.
- `scripts/arkiv.mjs` flyttad till `tools/render/arkiv.mjs` (`--film`, `--id`) med nya fält `speed`
  (tidsförvrängning) och `hd` (1080×1920-rutor för skarpa källor).

**Återstår**

- Grundarens omdöme. Klippen i glimtarna är inte lagda på takt; musiken läggs på i TikTok.

**Fällor**

- NASA SVS har ett JSON-API (`svs.gsfc.nasa.gov/api/<id>`) och images-api.nasa.gov ger mp4 per id; båda fungerar
  härifrån. Klipp aldrig med NASA-loggan (slutet av Plunge-reeln är bortklippt).
- Det liggande svarta-hål-klippet blir utbränt vitt; kör det med låg ljusstyrka (0,45).

**Tillägg samma dag:** grundaren tyckte de egenritade AI-skärmarna såg plastiga ut. HORISONT är nu bara
arkiv: ett huvud där ljus tänds och ljusmönster ur Eames _A Communications Primer_ (1953, allmän egendom)
står för tanken/nätverket. Riktig mikroskopfilm av nervceller som tänder finns under CC BY 4.0 (OIST,
kräver namngivning i TikTok-texten) men gick inte att ladda ned härifrån – grundaren kan lägga in filen.
Erpi-filmen _The Nervous System_ (1937) har copyright i titelrutan och används inte.

---

## 2026-12-12 (3) – GRYNING: arkivfilm rakt igenom, slutet mot singulariteten

**Vad**

- Grundaren ville ha arkivfilm för allt. Alla 3D-scener utom `skarm` är borttagna. 13 fria arkivklipp
  (Prelinger, DoD/DIMOC CC0, NASA) med källa i `arkiv/klipp.json`; `arkiv.ts` fick parametern färg (`uP.w`).
- Ersättare där fri film saknas: solens yta (NASA/SDO) är ”elden”, drejskiva och pensel (1940) är hjulet och
  skriften, kraftledningar (GE 1945) är elen, Army-filmen 1964 (lamppanel, bild blir siffror) är äldre AI.
  Neurala nät visas som en träningslogg på skärmen (nytt läge 4 i `skarm`), sedan chatt, Erdős, Riemann.
- Slutet: 49 allt kortare glimtar med hårda klipp (32,7–43,7 s), sedan Saturn V lyfter, raketen stiger och
  soluppgång över jorden från ISS som bränns ut till vitt. `lookAt` ökar flimmer, darr och ljus i accelerationen.

**Återstår**

- Grundarens omdöme. Army-filmen visar en soldat med gevär som bildexempel – byt om det stör.

**Fällor**

- Wikimedia-API:t strypte oss; archive.org (advancedsearch + metadata) fungerade. Kolla alltid licens på
  titelrutan: Erpi-filmer kan ha copyright (Kentucky Pioneers användes inte).
- Solklippet är falskfärgat grönt från SDO; körs svartvitt med hög värme i stället.

---

## 2026-12-12 (2) – GRYNING: hela filmen, utan text

**Vad**

- Grundaren ville ha bort all text (”filmen får tala”) och gestalten på kullen. Båda borta; texten finns
  kvar som fältet `vad` i `timeline.ts` (för oss) och skyltsystemet i Lumen finns kvar men används inte.
- Alla 30 tagningar byggda: 14 nya scener (hjul, skrift, glödlampa, dator, webb, telefon, nät, go,
  uppmärksamhet, protein, papper, skärmar, server, punkter) och `skarm` med fyra lägen.
- Arkivklipp (alla fria): ånglok (The Big Train 1950), Wrights flygplan (DoD, CC0), Apollo 11 (NASA).
  Källor i `arkiv/klipp.json`.
- `tools/render/reel.mjs` (`pnpm reel`): renderar en Lumen-film till MP4 utan ljud, ~1,1 s per bildruta i
  1080×1920 med mjukvaru-GL.

**Återstår**

- Grundarens synpunkter på helheten. Kilskriften ser mer upphöjd än intryckt ut; telefonen är lite ikonartad.

**Fällor**

- Apollo-källan är bara 416×240, så månklippet blir mycket mjukt efter beskärning. Leta en bättre källa vid behov.
- Glödlampans glas med tydliga konturer såg ut som en ikon – bara svaga reflexer fungerar.

---

## 2026-12-12 – GRYNING: ny kortfilm och motorn Lumen (provbilder)

**Vad**

- Ny film `packages/film-gryning`: en minut, stående 9:16, från elden till 2026, i 80-talsfilmens gryningsljus.
  Klipplistan (30 tagningar, texter, källor, faktakontroller) ligger i `src/timeline.ts` och i README.
- Ny motor `packages/lumen` (ADR 0013): ren WebGL2, en helbildsshader per tagning, övertoningar som vikter,
  filmpass med halation, blom, darr, flimmer, tonkurva, gradering, korn, damm och vit övertoning.
- Byggt: eld, arkivfilm (tryckpressen, Prelinger 1959, allmän egendom), skärm med Lean-kod (Riemann) och
  slutets soluppgång. Övriga tagningar är scenen `utkast` (platshållare).
- `pnpm frames` tar `--film gryning` för andra filmpaket.

**Varför**

- Grundaren vill ha en lågmäld film i stämning som M83:s Solitude, till TikTok. Musiken läggs på i TikTok
  (licensierad där), därför har filmen inget ljud.

**Återstår**

- Bygga de 24 utkasttagningarna. Hämta fler arkivklipp (ånglok, Wright, ENIAC, Apollo 11), allt fritt.
- Faktakolla alla händelser från 2024–26 (kolumnen ”Kolla” i README). Riemann är ej granskat: texten säger ”Bevisad?”.
- Rendera MP4 (24 bilder/s, 1080×1920) – ett exportskript för Lumen saknas än.

**Fällor**

- Gradera efter gammakorrigering: en lyft svärta på 0,06 i linjärt ljus blev grå dimma (0,28 på skärmen).
- Lagret med text (uTex1) får inte läsas utanför [0,1]: kanterna smetas ut till streck.
- Textskyltar sitter på 30 % från toppen: under är motivet, längst ner ligger TikToks egna texter.

---

## 2026-10-10 (2) – Spola i kortfilmen

**Vad**

- `packages/film/src/player.ts`: kontrollerna är nu en rad längs nederkanten med paus, en tidslinje
  (`input type=range`) och tiden. Pilarna ←/→ hoppar 10 s för alla (förut bara i dev-läge).
- Spolning: bilden är en ren funktion av t, så bara ljudet behöver göras om. `seekTo` tystar ljudmotorn och
  startar en ny från den nya tiden. Medan man drar visas den tiden, ljudet står still och inget schemaläggs.

**Fällor**

- Schemalägg inte ljud medan man drar i tidslinjen: att dra framåt 100 s schemalägger annars 100 s ljud på en gång.

---

## 2026-10-10 – Modul 18: AI och lagen (B-30, sjätte av åtta)

**Vad**

- `packages/module-ai-och-lagen`: AI-förordningens fyra nivåer som pyramid (förbjudet, hög risk, krav på öppenhet,
  låg risk) med nio exempel och förkortade krav per nivå. Sista kapitlet visar rättigheter enligt GDPR.
- Exemplen och kraven ligger i `rules.ts` och följer förordningen (EU) 2024/1689, artikel 5 (förbud), bilaga III
  (hög risk: anställning, utbildning, kreditprövning) och artikel 50 (chattbotar, deepfakes). Inga datum i bild,
  eftersom tillämpningen sker stegvis och kan skjutas upp.
- Lektion 8 ”AI och samhället” täcker nu AI och arbete och AI och lagen. Ordlistan: AI-förordningen, GDPR, deepfake.

**Återstår**

- Två moduler kvar i B-30: klimat, framtid. Upphovsrätt saknas medvetet (oklart rättsläge), kan bli en egen modul.

---

## 2026-10-09 (11) – Modul 17: AI och arbete (B-30, femte av åtta)

**Vad**

- `packages/module-arbete`: fyra jobb (kundtjänst, lärare, sjuksköterska, snickare) som en vecka av uppgifter.
  Varje uppgift har andel av veckan, hur svår den är för AI och sort (text, möten, händer). `jobs.ts` räknar vad
  AI gör, den nya uppgiften att granska (30 % av sparad tid) och tid som blir över.
- Kapitel: ett jobb är uppgifter, AI tar uppgifter, någon måste granska, olika jobb, bättre AI, din tur.
  Siffrorna är påhittade och det står både i bild och på modulsidan.
- Ny lektion 8 ”AI och samhället” på `/skola` (de kommande modulerna rätt, klimat och framtid kan läggas där).

**Fällor**

- Staplarna skalas mot den största uppgiften i alla jobb, annars sticker snickarens 60 % ut ur bild.

**Återstår**

- Tre moduler kvar i B-30: rätt, klimat, framtid.

---

## 2026-10-09 (10) – Modul 16: Verktyg (B-30, fjärde av åtta)

**Vad**

- `packages/module-verktyg`: fyra frågor (stort tal, väder, Röda rummet, Malmö mot Kiruna) och två verktyg
  (miniräknare, påhittat väder). `tools.ts` ger förloppet fråga → anrop → resultat → svar för varje val.
  Scenen visar samtalet och ett diagram modellen → programmet → verktyget med pil för det som händer.
- Kapitel: den gissar, ett anrop, programmet kör, svaret, modellen väljer, flera anrop, inget verktyg, din tur.
  Testerna låser manuset per kapitel.
- Lektionen ”AI som gör saker” börjar nu med Verktyg och har fått tid för Agentbyggaren (som saknades i
  tidsplanen). Ordlistans verktygsanrop pekar hit.

**Återstår**

- Fyra moduler kvar i B-30: arbete, rätt, klimat, framtid.

---

## 2026-10-09 (9) – Modul 15: Kontext (B-30, tredje av åtta)

**Vad**

- `packages/module-kontext`: ett samtal på 14 meddelanden där det första säger att hunden heter Ture. Ramen visar
  vad som ryms i kontextfönstret (räknat bakifrån). Kapitel: det modellen ser, tokens, samtalet växer, bortglömt,
  större fönster, minne är en anteckning, din tur.
- `context.ts` är ren logik; testerna låser manuset (glömt vid 40 s, minns med större fönster och med minne).
- Lektionen ”Använda AI klokt” täcker nu också Kontext (tidsplanen omräknad till 50 min). Ordlistan: minne;
  kontextfönster pekar nu på Kontext.

**Fällor**

- Frågan räknas bara in i fönstret när den syns, annars stämmer inte ”använt” med raderna.
- För många rader slås ihop till ”… n meddelanden till”, men första meddelandet (hunden) visas alltid.

**Återstår**

- Fem moduler kvar i B-30: verktyg, arbete, rätt, klimat, framtid.

---

## 2026-10-09 (8) – Modul 14: Datorseende (B-30, andra av åtta)

**Vad**

- `packages/module-datorseende`: en form på 16 × 16 pixlar, fyra handskrivna kantfilter på 3 × 3 som glider över
  bilden, en profil över hur mycket av varje sorts kant bilden har, och ett svar per form (jämförelse med fyra
  förebilder). Kapitel: bild är tal, filtret glider, olika kanter, räkna ihop, svar, andra former, säker men fel.
- `vision.ts` är ren logik med tester: alla former känns igen utan brus, och med 60 % brus svarar modellen
  ”cirkel 98 %” på kvadraten. Det är poängen i kapitlet ”Säker, men fel”.
- Lektion 7 heter nu ”AI och bilder” och täcker båda bildmodulerna. Ordlistan: datorseende, filter, faltningsnätverk.

**Fällor**

- Med vanlig summa av |svar| liknade alla former varandra, för varje filter svarar lite på alla vinklar. Varje
  pixel räknas därför bara till det filter som svarar starkast.
- Mobilen: talen i pixlarna går inte att läsa i liten bild, så bilden visas stor i första kapitlet.

**Återstår**

- Sex moduler kvar i B-30: kontext, verktyg, arbete, rätt, klimat, framtid.

---

## 2026-10-09 (7) – Modul 13: AI som gör bilder (B-30, första av åtta)

**Vad**

- `packages/module-ai-som-gor-bilder`: en bild på 48 × 36 pixlar växer fram ur brus på 20 steg. Kapitel: brus,
  lite i taget, grovt först, texten styr, nytt brus ger ny bild, träningen går baklänges, din tur.
- `diffuse.ts` är ren logik: målbild per text och frö, lådoskärpa (så att det grova kommer först) och brus.
  ”Brus kvar” är samma kurva som bilden använder. Tester låser manuset (annan text vid 46 s, nytt frö vid 58 s).
- Modulsidan med quiz och ”Vad vi förenklar här” (målbilden finns redan i koden). Ordlistan: diffusionsmodell, brus.
- Ny lektion 7 på `/skola` (testet kräver att lektionerna täcker alla moduler). Hela kartan kräver nu 13 quiz.

**Fällor**

- Mobilen: bild, stegrad och brusrad fick inte plats ovanför texten. På mobil står brus % i stegraden.

**Återstår**

- Sju moduler kvar i B-30: datorseende, kontext, verktyg, arbete, rätt, klimat, framtid.

---

## 2026-10-09 (6) – Spelet Agentbyggaren (B-29)

**Vad**

- `packages/game-agentbyggaren`: tre banor (boka middag, städa inkorgen, skriva en rapport). Spelaren kryssar för
  vilka verktyg agenten får använda och vilka som kräver godkännande. Agenten kör sedan och loggen visar GÖR,
  FRÅGAR, STOPPAD, OJ, FAST och ONÖDIGT.
- Poäng: klart +5, något du inte ville −4, varje fråga −1, onödigt verktyg −1. `bestScore` prövar alla
  kombinationer, så stjärnorna jämförs med det bästa möjliga. Tester i `scenario.test.ts`.
- Kopplat till modulen Agenten, lektionen om AI som gör saker och märket Spelmästare (nu tolv spel).

**Återstår**

- Nästa: B-30, nya moduler, en i taget.

---

## 2026-10-09 (5) – Lektioner för skolan (B-25)

**Vad**

- `content/lessons.json` (samling `lessons`): sex lektioner på 50 minuter. Test: varje lektion summerar till 50 minuter,
  tillsammans täcker de alla moduler, och alla spel finns.
- `/skola` och `/skola/<id>`: mål, förberedelser, tidsplan, länkar, diskussionsfrågor och facit (modulernas quiz med
  förklaringar och vanliga missförstånd). Utskrift döljer sidhuvud och fäller ut facit.

**Återstår**

- Testa med en riktig klass. Klassläge och uppdrag (B-26, B-27) kräver backend.

---

## 2026-10-09 (4) – Dagens AI-fråga (B-24)

**Vad**

- `DailyQuestion.astro` på startsidan. Alla quizfrågor skickas med som data och webbläsaren väljer dagens med
  `lib/daily.ts` (dagnummer sedan 2026-01-01, fast blandad ordning, alla frågor innan någon upprepas).
- Svit i `localStorage` (`ilearnai-daily`), dagens svar sparas så att det visas igen efter omladdning.
- Ny regeltyp för märken: `streak`. Märket Fem dagar i rad.

**Fällor**

- Datumet används bara för att välja fråga på sajten. Determinismregeln gäller filmer och moduler.

---

## 2026-10-09 (3) – Spelen Ordräknaren och Lär maskinen (B-22)

**Vad**

- `packages/game-ordraknaren`: en kort text i `counts.ts`, frågor om vanligaste nästa ord (ett och två ord bakåt) och
  sannolikhet. Allt räknas ur texten; testet kräver entydiga svar.
- `packages/game-lar-maskinen`: heltalsvikter och bias, alla kombinationer av insignaler som exempel, ledtråd enligt
  perceptronregeln. Banans par räknas med bredden-först-sökning (1, 2, 4 drag). `lowerIsBetter`.

**Fällor**

- Små texter ger lätt oavgjort mellan nästa ord. Lägg hellre till en mening i texten än byt fråga gång på gång.
- Långa etiketter i smala rutor täcker knapparna; lägg etiketten på egen rad.

---

## 2026-10-09 (2) – Modul Data och bias och spelet Snedvriden data (B-20)

**Vad**

- `packages/module-data-och-bias`: `learn.ts` är en riktig liten modell (logistisk regression, gradientnedstigning,
  seedad data) med form och snö som egenskaper. Med 95 % vargar i snö: 97 % rätt på träningen, 32 % på svåra
  testbilder. Balanserat: 96 %. Testerna låser siffrorna som manuset påstår. Del 2: förenklad inlärningskurva per dialekt.
- `packages/game-snedvriden-data` importerar `@nastasteg/module-data-och-bias/learn` (spel → modul → motor).
- Märken uppdaterade (12 moduler, 9 spel). Ordlistan: Bias.

**Fällor**

- Etiketter i sifferpanelen måste vara korta, annars krockar de med procenten på datorbredd.

---

## 2026-10-09 – Modul Att prata med AI och spelet Promptpusslet (B-21)

**Vad**

- `packages/module-att-prata-med-ai`: ett mejl till mentorn byggs upp av fyra delar i frågan. Svaren är förskrivna per
  kombination (`prompt.ts`), med typerna ok, allmänt, påhittat, fyllnad och lucka. Kapitlet ”Läs igenom” tar bort
  sammanhanget igen för att visa att påhittet kommer tillbaka. Order 11, stage mvp (syns under Grunderna).
- `packages/game-promptpusslet`: välj bitar till en fråga; behövd bit +1, fälla −1, fluff 0. Genomgång bit för bit.
- Märkena Hela kartan (11 moduler) och Spelmästare (8 spel) uppdaterade. Ordlistan: Prompt.

**Fällor**

- Etiketter inne i löptext på canvas krockar med raden ovanför. Använd en förklaring under texten i stället.
- Testet för märken läser modulerna med `import.meta.glob`, så det behöver inte ändras när en modul läggs till.

---

## 2026-10-08 (6) – Två lärvägar till och diplom (B-18, B-28)

**Vad**

- Lärvägarna ”Hur skriver en chattbot?” och ”Kan man lita på AI?” i `content/paths.json`, sidan `/lar` med alla
  lärvägar och hur långt man kommit. Slutrubrik (`doneTitle`) och länkar vidare (`next`) är nu data, inte kod.
- Diplom: namn (sparas inte), lärvägens titel, de tre insikterna och datum. Utskrift via `print()` med en klass på
  `body` som döljer allt utom diplomet. Webbläsaren sparar som PDF.
- Två nya märken (Inifrån, Källkritisk). Testerna kontrollerar alla lärvägar: minuter, moduldelar, spel och frågor.

**Fällor**

- I Astro försvinner mellanslaget mellan text och ett `{uttryck}` på nästa rad. Skriv `{' '}`.

---

## 2026-10-08 (5) – Framsteg och märken (B-19)

**Vad**

- `/framsteg`: lärvägar, moduler (utforskad, quizresultat), spel (banor med resultat) och åtta märken. Allt läses
  ur `localStorage` (`lib/progress.ts`, rena funktioner med tester). Knapp för att rensa.
- Märkena är data (`content/badges.json`, samling `badges`) med regeltyper: quizzes, perfect, explored, games, path.
  Ett test kontrollerar att alla märken går att få med innehållet som finns.
- Modul räknas som utforskad (`ilearnai-seen-<slug>`) när besökaren rör ett reglage eller ser klart.
- Quizet visar ”Nytt märke: …” genom att jämföra lagringen före och efter.

**Fällor**

- `getCollection('badges')` sorterar efter id. Sidan sorterar om efter ordningen i JSON-filen.

---

## 2026-10-08 (4) – Granskningen: läranderesa, korrekthet, film, tillgänglighet

**Vad**

- Driftsättning kontrollerad (HTTPS, www, robots, sitemap, 404). Fel hittat och rättat: canonical slutade på `.html`.
  Repots standardgren är `ccr-f401e4bd-y1vmji`, inte `master` – grundaren behöver byta i GitHub.
- Filmen: statisk startskärm, filmpaketet laddas vid klick, ljud skapas i klicket (iOS), fel och tappat WebGL-
  sammanhang ger ”Försök igen”, videoreserv förberedd men filen saknas, filmen i text.
- Korrekthet: kausal uppmärksamhet (Transformern, ”Vem är den”), Tokenjakten, Resonerande modeller, Agenten,
  Gradientgolf (riktning/lutning stod omvänt). ”Vad vi förenklar här” i alla tio moduler.
- Quiz: 40 nya frågor (förstå, förstå, använd, förutsäg), förklaring per alternativ, hopp till kapitlet.
- Lärväg `/lar/forsta-ai` och ny startsida. ”På gång” stod över publicerade moduler (STAGE_LABEL), rättat.
- Tillgänglighet och statistik (ADR 0012, avstängd). Skolmaterial: förslag i `docs/SKOLMATERIAL.md`.

**Fällor**

- Mjuk scroll avbryts när en modul laddas in och sidan växer. Lärvägen scrollar direkt.
- Webbappen saknar Node-typer: tester i `apps/web` läser filer med `import.meta.glob`, inte `node:fs`.

---

## 2026-10-08 (3) – Quiz i modulerna, kortare om-sida

**Vad**

- Quiz i slutet av varje modul (B-17): `quiz` i modulens frontmatter (fråga, rätt svar, fel svar, förklaring, max
  160 tecken), `ModuleQuiz.astro` på modulsidan. Alternativen blandas med en hash av frågan, så ordningen är fast.
  Bästa resultat sparas i `localStorage` (`ilearnai-quiz-<slug>`), tänkt för framsteg (B-19).
- Om-sidan berättar inte längre hur sajten är byggd, och filmens startskärm säger inte ”i kod”. Grundaren vill att
  texterna handlar om AI, inte om tekniken bakom sajten.

**Fällor**

- Rätt svar hamnade sällan först med hashen (7 av 40). Det gör inget, men byt hash om fördelningen blir skev.

---

## 2026-10-08 (2) – Spelet AI-tidslinjen

**Vad**

- `packages/game-ai-tidslinjen`: lägg händelser i AI:s historia i rätt ordning, ett kort i taget (som kortspelet
  Timeline). Första kortet ligger redan. Fel placering läggs ändå på rätt plats så att tidslinjen alltid stämmer.
  Tre banor: milstolpar 1943–2022, upp och ner (AI-vintrar) och det senaste 2009–2024. Lodrät lista, fungerar på mobil.
- Årtalen i `events.ts` är kontrollerade; inom en bana får två händelser inte ha samma år (testat).

**Återstår**

- Spelet täcker roadmap-punkten ”Tidslinje 1943–2026” delvis. En egen tidslinjesida kan återanvända `events.ts`.

---

## 2026-10-08 – Liknelsen med hjärnan i modul 1

**Vad**

- Del 1 i modul 1 börjar nu med en nervcell (0–14 s): dendriter, cellkropp och axon, signaler som färdas in och
  cellen som skjuter var 2,5 s. Kapitlet ”En förenklad kopia” visar vad delarna motsvarar (tal in, summa, signal ut).
  Nervcellen tonar sedan över i beslutsdiagrammet på samma plats. Del 1 är nu 70 s; beslutsdelens tider ligger
  efter `BIO_END` i `timeline-beslut.ts`.
- Modultexten förklarar att sajten handlar om artificiella neurala nätverk, och att liknelsen gäller idén, inte biologin.
  Ordlistan har ett nytt begrepp, ”Artificiellt neuralt nätverk”.

---

## 2026-10-07 (11) – Paus i filmen och en enklare början på modul 1

**Vad**

- Filmen går att pausa för alla: knapp och tid nere till höger, klick i bilden eller mellanslag (bara när filmen
  syns). Pausen fanns förut bara i dev-läget och tog fel tid: `now()` lästes efter att `paused` satts.
- Modul 1 har en ny del 1, ”Ett enkelt beslut” (`beslut.ts`, `timeline-beslut.ts`, `scene-beslut.ts`): ska du gå ut
  och spela fotboll? Sol och läxor ger poäng via vikter, biasen är hur sugen du är, och en lampa tänds om summan
  är över noll. En tallinje visar nej/ja. Grundaren tyckte att ”en rak linje som tänder saker” var svår att förstå.
- Den gamla del 1 är nu del 2, ”Samma neuron som en karta”, med texter som bygger vidare på lampan och förklarar
  att linjen är där summan är noll. Nätverket är del 3. Modul-id:n är oförändrade (`neuralt-natverk-1`, `-2`).

**Fällor**

- `formatNumber(-0)` ger ”−0,0”. Scenen skriver 0 utan tecken.

---

## 2026-10-07 (10) – Spelet Vem är ”den”?

**Vad**

- `packages/game-vem-ar-den`: klicka på ordet som ett pronomen syftar på. Efter valet visas ett tänkt
  uppmärksamhetshuvud som staplar ovanför orden. Tre banor: grammatiken hjälper, Winograd-par (”ett ord ändrar
  allt”, blandas inte så att paren står ihop) och långt bort. I två av paren väljer huvudet fel (`headWrong`), testat.
- Datan i `sentences.ts`: `[rätt ord]` och `{pronomen}` markeras i texten, `attn` ger vikter för några ord.

**Fällor**

- Klassen `.after` användes både för ord efter pronomenet och för svarsrutan; `querySelector('.after')` tog fel element.
- `.ns-game button:hover` (0,2,1) slår `.vd .vd-word` (0,2,0). Använd `.vd button.vd-word`.

---

## 2026-10-07 (9) – Spelet Tokenjakten

**Vad**

- `packages/game-tokenjakten`: spelaren klipper ord i tokens med banans ordförråd (enskilda tecken finns alltid).
  Rätt = så få bitar som möjligt (dynamisk programmering i `bestSplit`). Efter svaret visas tokeniserarens
  uppdelning och påhittade men fasta token-id:n. Fyra banor: ordbitar, sammansatta ord, mellanslag, siffror och stavfel.
- Spelskalet visar inte längre ”nytt rekord” när poängen är 0.
- Spärrvakten är struken tills vidare: exempeltexterna stoppades av säkerhetsfiltret.

**Fällor**

- Spelskalets knappstil slår igenom på allt som är `<button>`. Springorna mellan tecknen behöver `.tj .tj-gap{all:unset}`.
- `align-content: center` med `overflow:auto` klipper toppen på mobil. Använd `safe center`.

---

## 2026-10-07 (8) – Personligare design

**Vad**

- Ny typografi och känsla (ADR 0010): Fraunces, Atkinson Hyperlegible och Caveat (fontsource). Handskrivna
  anteckningar i stället för etiketter i versaler, handritad understrykning i startsidans rubrik, vågig markering
  i menyn, färg och ”nr N” per modul, streckade spelkort, rundade hörn och prickat papper i ljust tema.
- Startsidan: avsnittsrubrikerna ”Börja här” och ”Eller lär dig genom att spela” har handskrivna kommentarer.

**Fällor**

- `.eyebrow` används på många ställen (sidhuvuden och `dt`). Ändringen slår igenom överallt, även i modulernas
  delrubriker (`ModuleStage.astro`).

---

## 2026-10-07 (7) – Loggan Glöd och tre teman

**Vad**

- Loggan är ”Glöd” (S2): i-pricken med två mjuka ringar och Nunito i ordbilden. Färgerna i `Logo.astro` kommer från
  temat. Mark, favicon, logo.svg, apple-touch-icon och og.png är omgjorda.
- Teman (ADR 0009): `mork`, `ljus` och `hacker` som CSS-variabler. Ett inline-skript i `<head>` sätter temat före
  första målningen, och knappen `ThemeToggle.astro` växlar och sparar. På mobil ligger knappen bredvid loggan och
  menyn på raden under.

**Fällor**

- Inline-skriptet i Base.astro lintas: `let`/`const` och `catch {}` med kommentar, annars blir `pnpm check` rött.
- Filmen, modulerna och spelen är alltid mörka. Det är avsiktligt (ADR 0009).

---

## 2026-10-07 (6) – Mjukare logga

**Vad**

- Loggan blev mjukare (S1 på designytan): böjda ingångar, rundare former, varmare orange (#e07a52), ljusare blå
  (#a9c4e4) och Nunito 800 i ordbilden (`@fontsource/nunito`, importeras bara i `Logo.astro`). Favicon, mark,
  logo, apple-touch-icon och og.png är omgjorda. ”Grundad av” är borttaget ur sidfoten. Grundaren finns kvar i
  JSON-LD, meta author, llms.txt, humans.txt och på om-sidan.
- Alternativen S2 (glöd) och S3 (pratbubbla) ligger på designytan.

---

## 2026-10-07 (5) – Hallucinationsjakten och loggförslag

**Vad**

- `game-hallucinationsjakten`: tre banor (fakta, påhittade detaljer, falska premisser) med åtta frågor var.
  Svaren ligger som data i `items.ts`, med en förklaring per fråga. Ordningen blandas med `api.rng`.
- Sex loggförslag (A–F) på en designyta (länk i STATUS): neuron-i, brickan, lager, nästa steg, monogram iA
  och två prickar. Inget är valt än. Sajten använder fortfarande A.

**Fällor**

- Fakta i spelet måste vara kontrollerbara. Undvik tvetydiga frågor (t.ex. hur många ben en ”bläckfisk” har,
  eller OS i Stockholm, där 1956 också räknas). Testet kräver att `why` börjar med Stämmer eller Påhittat.

---

## 2026-10-07 (4) – iLearnAI: namn, logga, grundare och sitemap

**Vad**

- Nytt namn: iLearnAI på ilearnai.se (ADR 0008 ersätter 0006).
- Logga: ett ”i” vars prick är en neuron. `public/mark.svg`, `logo.svg`, `favicon.svg`, `apple-touch-icon.png`
  och `og.png`. Sidhuvudet använder `components/Logo.astro`.
- Grundaren Saman Akbarian finns i `SITE.founder`. Uppgiften syns på om-sidan, i sidfoten, i JSON-LD
  (Organization, Person och WebSite), i `meta author` och i endpoints för `humans.txt` och `llms.txt`.
  `sitemap.xml` och `robots.txt` byggs ur innehållssamlingarna, så nya moduler och spel kommer med automatiskt.

**Fällor**

- PNG-bilderna renderades med Playwright från en HTML-mall med sajtens typsnitt (fontsource-filerna i
  node_modules). Mallen ligger inte i repot. Gör om den efter `og.png` om loggan ändras.

---

## 2026-10-07 (3) – Spelet Dra gränsen

**Vad**

- `game-dra-gransen`: spelaren drar en rak linje (två handtag, pekstyrning) som delar planet, precis som en neuron.
  ”Byt sida” vänder vilken sida som är blå. Fyra banor: två grupper, smal glipa, överlapp och ringen.
- `bestAccuracy` söker över vinklar (0,5°) med exakt tröskel per vinkel. Stjärnorna räknas mot den bästa
  möjliga linjen, så att även ringen (bäst under 80 %) kan ge tre stjärnor.
- Prickarna har ett fast frö per bana (`new Rng(100 + bana)`), inte `api.rng`, så att testerna gäller exakt
  de prickar spelaren ser. 107 tester.

**Fällor**

- Den blå sidan ritas som ett halvplan i världskoordinater och konverteras sedan. Ett rutnät gav synliga skarvar.

---

## 2026-10-07 (2) – Spelramverk, Gradientgolf och Slå maskinen

**Vad**

- `engine/game`: `GameDefinition` och `mountGame` (startskärm med banor och bästa resultat, poäng och status,
  resultat med stjärnor och länk till modulen). Bästa resultat sparas i localStorage, med reserv i minnet.
  Ljudeffekterna syntas direkt i `sfx.ts`. ADR 0007.
- `game-gradientgolf`: ett slag är tio steg gradientnedstigning, och spelaren väljer bara steglängden. Fyra banor,
  där bana 3 och 4 kräver att man byter steglängd för att komma ur gropen. Landskapet ritas av
  `module-traning/landscape.ts`, som modulen också använder nu.
- `game-sla-maskinen`: åtta rundor ur språkmodellens egen text. Bara lägen där modellen är osäker (under 75 %)
  eller har fel väljs. Maskinen väljer alltid sitt troligaste alternativ.
- Sajten: `content/games.json`, `lib/games.ts`, sidorna `/spel` och `/spel/<slug>`, spel på startsidan, länkar
  från modulsidorna och ”Spel” i menyn. 100 tester.

**Fällor**

- Gradientgolf bana 3: samma steglängd hela vägen fastnar alltid i gropen. Testerna låser det, så ändra inte
  `HOLES` utan att köra dem.
- Spelen ritar med väggklockan för animation, men utfallet räknas fram direkt vid slaget. Lägg inte spellogik i ritloopen.

---

## 2026-10-07 – LearnAI på learnai.se, backlogg

**Vad**

- Nytt namn och ny domän: LearnAI på learnai.se (ADR 0006). `SITE`, `astro.config.mjs`, om-sidan, sidhuvudet,
  README och AGENTS är uppdaterade. Filmen heter fortfarande NÄSTA STEG, och paketen heter fortfarande `@nastasteg/*`.
- Backlogg med featurelista och releaseplan som levande dokument (länk i STATUS och ROADMAP). Fyra releaser:
  R1 lansering, R2 spel (14 spelidéer, 8 i första omgången), R3 lärvägar, R4 skola. 32 rader med prio och status.

**Återstår**: R1, alltså driftsättning på learnai.se, statistik och test på riktiga enheter.

---

## 2026-10-06 (3) – Modul 9 och 10, ljud i modulerna

**Vad**

- `module-flera-agenter`: tolv delar fördelas på 1–4 agenter. Slarvfel hittas av en granskande agent, men fel i
  knepiga delar är blinda fläckar som granskaren delar. En människa hittar dem men kostar tid (5 → 9 enheter).
- `module-risker-och-sakerhet`, två delar. Del 1, säker men fel: kandidatsvar med sannolikheter, svaret låter lika
  säkert oavsett. En gräns gör att modellen säger ”vet inte” (0 fel, men Uppsala 1477 blir också ”vet inte”).
  Del 2, spärrar: 120 seedade förfrågningar, gräns, lurendrejeri (rollspel) och omträning.
- Ljud: `engine/module/sound.ts`. `moduleScore(def)` är en ren funktion av id och kapitel. `ModuleSound` skapar
  sin `AudioContext` först vid klick och startar om motorn vid sökning (hopp > 0,25 s). Ljudet spelar bara i
  filmläget. Knappen ljud på/av sparar valet i localStorage.
- Ingen modul är längre planerad. 88 tester.

**Fällor**

- Faktafrågor i del 1 måste stämma (Pippi, spindeln, Uppsala 1477, VM). De påhittade svaren är märkta som påhittade.

---

## 2026-10-06 (2) – Ljusare filmslut, kornfix och textgenomgång

**Vad**

- Filmkornet lades i linjärt rum, så nästan svarta pixlar hoppade upp till ~14 % i sRGB. På hög kvalitet (full
  pixeltäthet) såg hela bilden ut som brus. Nu läggs kornet i sRGB, är svagare och har fast storlek (~720 rader).
- Slutet (`scenes/ending.ts`): lampan slocknar 137,25 och tänds igen 138,5 (jämnt antal `LAMP_TOGGLES`). Ingen
  förstening eller upplösning. Människan sjunker ihop i mörkret och lyfter sedan blicken. Regnet tonar ut
  139–143,5, ljuset blir varmare och ljusare. Musiken: D-durpad + pianofras i stället för den fallande tonen.
  Ny text: ”Nästa steg är vårt att ta.” / ”Vart det leder är inte bestämt.”
- Texter: modul-md, sidor, ordlista och modulernas berättartexter är omskrivna (färre tankstreck, tretal och slagord).
  `STAGE_LABEL`/`STATUS_LABEL` är inte längre interna ord, och status visas bara när en modul inte är klar.

**Fällor**

- Berättartexten på mobil rymmer ungefär 145 tecken. Längre text täcker scenen.

---

## 2026-10-06 – Version 2-modulerna (fem st)

**Vad**

- `module-transformern`: uppmärksamhet = softmax(q·k/√d) med tre huvuden (syftning, närhet, vem gör vad) på tre
  meningar. Bågar mellan ord och en uppmärksamhetsmatris.
- `module-ord-som-tal`: tokenisering (längsta prefix), sexdimensionella inbäddningar, PCA-karta och analogier
  (kung − man + kvinna ≈ drottning) med cosinuslikhet.
- `module-traning`: felyta med en böjd dal och en grop. Gradientnedstigning (60 steg) och felkurva. Kapitel visar för
  korta steg, för långa steg (studs, flyger iväg) och att fastna i gropen.
- `module-resonerande-modeller`: leksaksmodell där skrivna steg har liten felrisk, steg ”i huvudet” stor, och
  överbliven budget blir kontroller. Diagram: andel rätt på 100 seedade uppgifter per budget (46 % → 100 %).
- `module-fran-fortraning-till-assistent`: fyra sorters svar per fråga, logits per skede, och belöning per sort
  som lärs med Bradley–Terry från seedade jämförelser (10 % brus).
- Alla registrerade och publicerade. 70 tester.

**Fällor**

- Mobil (4:5): berättartexten täcker nedre ~25 %. Håll innehållet ovanför ~0,72 H. Slå hellre ihop rader
  (t.ex. kontroller utan fynd) än att krympa text.
- Testa narrativet: filmens kapitel förutsätter vissa utfall (t.ex. att äggen får ett fel som kontroll 1 hittar).
  Tester låser dem, så en ändrad seed syns direkt.

**Återstår**: varmare filmslut, textgenomgång. Se STATUS.

---

## 2026-10-05 – Modul 5 (Språkmodellen) och modul 8 (Agenten)

**Vad**

- `engine/module/canvas.ts`: delad palett, typsnitt och `createSurface` (canvas med DPR, `text()` som ger bredden).
  Modul 1 använder den inte än (egen kopia av paletten). Byt när den ändå röras.
- `module-sprakmodellen`: egen svensk text (`corpus.ts`), trigram med interpolation (0,72/0,25/0,03),
  temperatur som p^(1/T) och sampling via `hash2(frö, steg)`. Scen: token-rutor med id, topp 8-staplar, och den
  dragna token glider in. 80 s, 6 kapitel.
- `module-agenten`: `scenario({failure, approval})` är ren data (18 händelser i fullt läge). Scen: loopdiagram
  med människa utanför, verktygschips och logg som skrivs fram. 84 s, 7 kapitel.
- `tools/render/module-frames.mjs` (`pnpm module-frames -- <slug> <t…> [--part N] [--mobile]`).
- Moduler 5 och 8 publicerade. 45 tester.

**Fällor**

- Testa språkmodellen mot vad texten faktiskt innehåller. ”regnet” följs lika ofta av punkt som av ”faller”.
- Astro 7:s preview är en demon som lever kvar mellan körningar (se STATUS).

**Återstår**: MP4-reserv (kräver GPU), driftsättning och v2-moduler. Se STATUS.

---

## 2026-10-04 (3) – Modul 1 del 2: ett nätverk lär sig

**Vad**

- `network.ts`: 2 → H → 1 (tanh, sigmoid ut), korsentropi, full-batch gradientnedstigning. Seedat dataset
  (40 punkter innanför en cirkel och 40 utanför) och seedade startvikter. `computeRun` (ren) och `trainingRun`
  (cachad per H och steglängd) sparar vikter och fel för steg 0–800. Filmen visar ”steg n” som funktion av t.
- `scene-network.ts`: nätverksdiagram, planet med data (felklassade får en ring), gränsen via marching squares,
  de dolda neuronernas linjer (streckade) och felkurva med ”steg · fel · % rätt”.
- `timeline-network.ts`: 74 s i 6 kapitel. En neuron misslyckas (74 %), sedan fyra dolda neuroner från
  slumpade vikter (44 %), träning till 100 %, och till sist linjerna inuti.
- Modulpaket exporterar nu `parts: ModuleDefinition[]`, och `ModuleStage.astro` monterar en spelare per del
  med rubrik. Modul 1 har status `publicerad`. 34 tester (bl.a. ”H = 1 når < 80 %, H = 4 når ≥ 95 %”).

**Fällor**

- Värmekartans kantpixlar gav trappsteg. Gränsen ritas därför som vektor (marching squares) ovanpå.
- `hold` i nyckelrutor = värdet hoppar vid nyckelns tid. Använd två nycklar tätt (22 → 22,01) för hopp.

---

## 2026-10-04 (2) – Modulramverk och modul 1 del 1

**Vad**

- `@nastasteg/engine/module/*`: `ModuleDefinition` (params, nyckelrutor, kapitel, scen), rena funktioner för
  nyckelrutor, `ModuleController` (film/explore, injicerad klocka) och `mountModulePlayer` (scen, berättartext,
  scrubbning med kapitelmarkeringar, reglage, ”Fortsätt filmen”, ”Återställ reglagen”). CSS i `player.css`
  under `.ns-module`. Container query ger stående 4:5-yta på smala skärmar.
- `packages/module-neuralt-natverk`: en neuron (z = w₁x₁ + w₂x₂ + b, y = σ(4z)), en 64 s film i 5 kapitel,
  och en Canvas 2D-scen med diagram och plan med beslutsgräns. Staplad layout när ytan är stående.
- Hemsidan: `ModuleStage.astro` monterar modulen från registret `src/lib/interactive.ts` (egen chunk per modul).
  Modul 1 har status `under-arbete`.
- Om-sidan: kontakt saman.akbarian@gmail.com (användaren skrev ”saman akbarian@gmail.com”, tolkat som punkt).
- ADR 0004 beslutad. 30 tester.

**Fällor**

- Exportmönstret `"./*": "./src/*.ts"` matchar inte CSS. Därför har `./module/player.css` en egen rad före den.
- Scenen får CSS-pixlar i `resize`. Använd `ctx.setTransform(dpr…)` och rita i CSS-pixlar.

**Återstår**: del 2 av modul 1 (tränat nätverk), se STATUS.

---

## 2026-10-04 – Monorepo, hemsida och agentdokumentation

**Vad**

- Repot omstrukturerat till pnpm-monorepo: `apps/web` (Astro 7), `packages/engine`, `packages/film`,
  `tools/render`. Filerna flyttades med `git mv`, så historiken följer med.
- Motorn frikopplad från filmen: `AudioEngine(ctx, score)` tar ett `Score` (events, duration,
  ambience). Pad/stab får ackordtoner via `NoteEvent.notes` i stället för hårdkodade ackord.
- Filmen har ett publikt API (`mountPlayer`, `mountRenderTarget`, `supportsRealtime`). Bildytan
  storleksanpassas efter behållaren (ResizeObserver), och CSS:en är avgränsad till `.ns-player`.
- Hemsida: startsida med filmen som lat klient-ö, modulöversikt, modulsidor, ordlista och om-sida.
  Innehållet ligger i content collections med zod-schema.
- Verktyg: ESLint (flat config), Prettier, Vitest (22 tester), GitHub Actions CI, `.editorconfig`, `.nvmrc`.
- Dokumentation: `AGENTS.md`, `CLAUDE.md`, `docs/STATUS.md`, `ARCHITECTURE.md`, `ROADMAP.md` och ADR 0001–0005.

**Varför**: filmen ska bli en del av produkten nastasteg.se. Flera filmer och moduler ska dela motor.

**Fällor**

- npm 10 kraschar (`edgesOut`) på peer-beroenden i workspaces. Därför används pnpm.
- `pnpm frames -- …`: pnpm skickar med `--` bokstavligt, och verktygen filtrerar bort det.
- Playwright-skript måste ligga där `playwright` går att resolva (`tools/render/`).

**Återstår**: se `docs/STATUS.md` → Nästa.

---

## 2026-10-01 – Ny musik och tystare regn

- Regnet sänkt i två omgångar (nu ≈ −16 dB jämfört med första versionen).
- Musiken omskriven: breakbeat (kick 1/”och”/3), clap, spökslag, tom-fills var fjärde takt, distade
  ackordstötar, ny rytmisk melodi och pumpande ducking av musikbussen på varje kick.
- Mindre bas: basen ligger i ett högre register med högpass, ingen sub-oktav, och mixen har en lågshelf på −5 dB.
  Uppmätt: <120 Hz sjönk 4,7 dB.

## 2026-09-30 – Kortfilmen NÄSTA STEG v2

- 3D-kortfilm (2 min 30 s) i Three.js + postprocessing enligt spec: procedurell riggad figur, 14 steg
  med dissolve-övergångar i takt, våt asfalt med planar reflection, regn, volymetriska ljuskäglor,
  ACES + 3D-LUT, bloom, skärpedjup och korn. ASI-sekvens och slut på parkbänken.
- Syntad musik (D-moll, 96 BPM) via Web Audio, samma partitur i realtid och offline.
- Export: Playwright stegar `t`, OfflineAudioContext ger WAV och ffmpeg gör MP4. Verifierat på ett utsnitt (105–109 s).
- Determinism verifierad: samma `t` ger pixelidentisk bild oavsett renderingsordning.
