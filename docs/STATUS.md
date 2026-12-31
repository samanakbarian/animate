# Status

_Uppdateras i slutet av varje arbetspass. Håll filen under ~50 rader._

**Senast uppdaterad:** 2026-12-12

## Nuläge

- **GRYNING** (ny kortfilm, 1 min, 9:16, för TikTok, utan text och ljud): `packages/film-gryning` på motorn
  `packages/lumen` (ADR 0013). Arkivfilm rakt igenom (13 fria klipp) + AI-skärmar, accelererande slut mot
  uppskjutning och jorden. `pnpm reel` gör MP4.
- **HORISONT** (uppföljaren, 28 s, 9:16): `packages/film-horisont`, från raketen ut i rymden, datorhallar och
  in i ett svart hål. NASA-arkiv. Delar scener med GRYNING via `lumen/scenes/`.
- **SKYMNING** (1 min, 9:16, till Lux Aeterna): `packages/film-skymning`, GRYNINGs spegelbild – krig och
  förstörelse i arkivfilm i allmän egendom, utan döda eller skadade i bild. Version 2 (2026-12-19) med
  NARA:s HD-digitaliseringar; efter Able-molnet nutidens krig (Tomahawk, X-47B, drönarsvärm, Reaper),
  sist jorden som alltid.
- **VIRVEL** (1 min, 9:16, till Carmina Burana): `packages/film-virvel`, accelerationen – raketsteg som släpps, superdatorer,
  Webbs spegel; klippt efter O Fortunas form (v2 2026-12-20); sist jorden. Bara NASA-film (allmän egendom). Byggd 2026-12-19.
- **UPPBROTT** (55 s, 9:16, till O Fortunas fortissimo): `packages/film-uppbrott`, McKennas ”a fire in a madhouse” –
  skogsbrand, Tacomabron, börsen, vulkaner i allt kortare hårda klipp; Artemis I tänds; sist jorden. Byggd 2026-12-20.
- **THE LAST GENERATION** (47 s, 9:16, engelsk text): `packages/film-sista`, nytt stuk – modern fri stockfilm (Mixkit Free,
  Coverr) och TikTok-text: ”You are the last generation who …”; AI:n skriver själv i slutet; sist jorden. Byggd 2026-12-21; publicerad på TikTok med Enya.
- **10 935 M** (66 s, 9:16, utan ljud): `packages/film-djup`, djuphavet som insidan av en AI. Bara NOAA-film och Apollos jord.
- **TRAINING DATA** (64 s, 9:16, utan ljud): `packages/film-minne`, fotoalbum av riktiga amatörfilmer. Prelinger (public domain) och Apollos jord.
- **SINGULARITY** (70 s, 9:16, utan ljud och ord): `packages/film-singularity`, händer och maskiner i arkivfilm 1934–2004.
- **2027** (70 s, 9:16, utan ljud och ord): `packages/film-2027`, Coney Island 1940 mot riktiga forskningsrobotar.
- **INGEN** (73 s, 9:16, utan ljud och ord): `packages/film-ingen`, om att tappa kontakten med dem man inte ser. Slutar ensamt, med jorden.
- **KARUSELLEN** (93 s, kortversion 74 s, 9:16, svartvit, med ljud): `packages/film-karusell`, musikfilm till grundarens egen låt om kapitalets karusell.
  Klippt på slagen, public domain-film. Byggd 2026-12-22.
- **3:07 AM** (54 s, 9:16, engelsk text): `packages/film-307`, en natt 2023–2028 där hon lämnar över mer och mer till AI:n,
  som talar genom en röd väckarklocka. Handhållen, mörk, grovkornig (v2). Sist jorden klockan 7:00. Byggd 2026-12-22.
- **iLearnAI** på https://ilearnai.se (Netlify, gren master, HTTPS, www → ilearnai.se). Monorepo: `apps/web` (Astro),
  `packages/engine`, `packages/film`, `packages/module-*` (18), `packages/game-*` (12), `tools/render`.
- **Väg in:** startsidan leder till lärvägen `/lar/forsta-ai` (”Förstå hur AI fungerar på 20 minuter”, sex steg:
  neuron, nätverk, språkmodell, spelet Slå maskinen, agent, slutprov). Framsteg sparas lokalt; startsidan visar
  ”Fortsätt lärvägen”. Kortfilmen ligger under hjälten, med länk vidare efter filmen. Tre spel visas, resten på `/spel`.
- **Modul 11 – Att prata med AI** (B-21): en fråga byggs del för del (vad och till vem, sammanhang, format, exempel)
  och svaret markerar påhittat, allmänt, fyllnad och luckor. Spelet **Promptpusslet** (3 banor × 3 uppgifter).
- **Modul 12 – Data och bias** (B-20): del 1 varg eller hund (en riktig liten modell tränas och tar genvägen ”snö =
  varg”), del 2 taligenkänning per dialekt (snittet döljer skillnaden). Spelet **Snedvriden data** (välj träningsbilder).
- **Spelen Ordräknaren och Lär maskinen** (B-22): räkna nästa ord i en kort text som en språkmodell, och justera
  vikter för hand tills en neuron gör rätt (par uträknat med bredden-först-sökning). Elva spel totalt.
- **Spelet Agentbyggaren** (B-29): ge en agent verktyg och bestäm vad den måste fråga om. Tolv spel totalt.
- **Modul 13 – AI som gör bilder** (B-30): från brus till bild på 20 steg, texten styr och startbruset ger variation.
- **Modul 14 – Datorseende** (B-30): filter som hittar kanter, ett svar per form, och brus som ger ett säkert men fel svar.
- **Modul 15 – Kontext** (B-30): kontextfönstret, varför början av ett långt samtal glöms, och hur ”minne” fungerar.
- **Modul 16 – Verktyg** (B-30): modellen skriver ett anrop, programmet kör verktyget, modellen svarar med resultatet.
- **Modul 17 – AI och arbete** (B-30): AI tar uppgifter, inte hela jobb; granskning blir en ny uppgift.
- **Modul 18 – AI och lagen** (B-30): AI-förordningens risknivåer med exempel, och dina rättigheter enligt GDPR.
- **Dagens AI-fråga** (B-24) på startsidan: en fråga per dag ur modulernas quiz (`lib/daily.ts`), svit i rad och
  märket Fem dagar i rad.
- **För skolan** (B-25): `/skola` med åtta lektioner på 50 minuter som täcker alla moduler (`content/lessons.json`),
  tidsplan, diskussionsfrågor och facit med vanliga missförstånd. Utskrivbara. Länk i sidfoten.
- **Alla moduler** med film, reglage och ljud. Varje modul har ”Vad vi förenklar här” och ett quiz (förstå ×2,
  använd, förutsäg) där fel svar förklaras och länkar tillbaka till kapitlet i filmen.
- Pedagogiska rättelser: kausal uppmärksamhet i Transformern (reglaget ”Får titta”), Tokenjakten säger att färst
  bitar är en förenkling, Resonerande modeller lovar ingen garanti, Agenten jämför samtal och agent i en tabell.
- **Filmen:** statisk startskärm, 3D-motorn laddas först vid klick, fel visas med ”Försök igen”, paus, spola
  (tidslinje och ←/→), filmen i text.
- Tillgänglighet: 32 px reglage, kapiteltext till skärmläsare en gång (inte tecken för tecken), reducerad rörelse,
  tangentbord i Dra gränsen. Statistik utan kakor finns men är **avstängd** (ADR 0012).
- **Tre lärvägar** på `/lar` (B-18): Förstå hur AI fungerar (20 min), Hur skriver en chattbot? (25 min) och Kan man
  lita på AI? (20 min). Varje lärväg ger ett **diplom** att skriva ut eller spara som PDF (B-28). Menyn: Lärvägar.
- **Framsteg och märken** på `/framsteg` (B-19): tio märken i `content/badges.json`, regler i `lib/progress.ts`,
  allt läst ur webbläsarens lagring. Quizet säger till när man får ett nytt märke. Länk i sidfoten.
- 202 tester gröna. CI kör format, lint, typecheck, test och bygge på `master`.

## Nästa (i prioritetsordning)

0. **GRYNING, HORISONT och SKYMNING:** grundarens synpunkter på filmerna. Därefter ev. egen syntmusik för en version på sajten.
1. **Videoreserven:** på en dator med GPU, kör
   `pnpm render -- --w 1280 --h 720 --crf 26 --out apps/web/public/film/nasta-steg.mp4` och committa filen
   (~20 MB). Spelaren använder den automatiskt utan WebGL2 och på svaga enheter. Filen finns **inte** än.
2. **Grundaren:** välj statistiktjänst (ADR 0012) och sätt `PUBLIC_STATS_URL` i Netlify. Byt repots standardgren
   till `master` på GitHub (i dag `ccr-f401e4bd-y1vmji`, CI körs bara på master).
3. Testa lärvägen med riktiga nybörjare. Mät avhopp per steg när statistiken är på.
4. B-30 nya moduler, en i taget (klar: bilder, datorseende, kontext, verktyg, arbete, lagen; kvar: klimat, framtid). Lärare: testa en lektion med en riktig klass. Skolmaterial: `docs/SKOLMATERIAL.md`.
5. Backend avvaktar (ADR 0011). Spärrvakten är pausad (exempeltexterna stoppas av säkerhetsfiltret).

## Kända problem och fällor

- Byggmiljön för agenter saknar GPU: filmen renderas i mjukvara (~0,4 bilder/s). Ingen MP4 kan göras här.
- Uppspelning på riktiga iOS- och Android-enheter är inte provad, bara i Chromium (desktop och mobil-viewport).
- Spelaren erbjuder bara låg och mellan kvalitet. Hög används bara vid export.
- `[hidden]` har `display: none !important` globalt; komponenter med `display: grid` döljs annars inte.
- Quizets `see` måste peka på ett kapitel som finns; `lib/quiz.test.ts` kontrollerar det.
- `.ns-game button:hover` (0,2,1) slår enkla klassväljare i spel; använd `.x button.y`.
- Astro 7:s `astro preview` är en delad demon. `pnpm module-frames` har egen statisk server.

## Länkar

- **Backlogg och releaseplan:** https://claude.ai/code/artifact/8fc1d0da-e959-46f2-9e61-5362ab172aae
- Roadmap i repot: `docs/ROADMAP.md` · Skolmaterial: `docs/SKOLMATERIAL.md` · Statistik: `docs/adr/0012-statistik.md`
