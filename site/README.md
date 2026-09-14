# Spørretimen – nettsted

Kildekoden for [sporretimen.no](https://sporretimen.no). Innholdet ligger som
strukturerte data i `site/data/`, og et lite byggeskript lager ferdige statiske
HTML-sider i `website/`.

Ingen rammeverk, ingen npm-pakker. Bare Node og vanlig HTML, CSS og JavaScript.

## Slik bygger du

```bash
node site/build.js
```

Det skriver hele nettstedet til `website/`. Resultatet sjekkes inn i git, slik at
Vercel (og hvilken som helst annen vert) kan servere siden **uten byggesteg**.

> Kjører du `node site/build.js` og glemmer å committe `website/`, endrer ikke
> den publiserte siden seg. Bygg og commit hører sammen.

For å se siden lokalt:

```bash
cd website && python3 -m http.server 8000
```

Åpne så `http://localhost:8000`. (Adressene er rot-relative, så du må bruke en
server – det holder ikke å åpne filene direkte.)

## Struktur

```
site/                          ← kilden du redigerer
├── build.js                   Byggeskriptet
├── data/
│   ├── site.js                Adresser, plattformlenker, meny, bunntekst
│   ├── taksonomi.js           Serier, formater, temaer og undertemaer
│   ├── innhold/
│   │   ├── index.js           Innholdsmodellen + sortering og relatert innhold
│   │   ├── samtaler.js        Lange samtaler
│   │   ├── kort-forklart.js   Korte forklaringer
│   │   ├── laer-noe-nytt.js   Lengre gjennomganger
│   │   └── boker-forklart.js  Ideene fra bøker
│   ├── foredrag.js            Foredrag under utvikling
│   ├── personer.js            Profilen til Jan Sindre
│   ├── interessetemaer.js     Kortene i "Hva vil du lære mer om?"
│   └── vert.js                Omdirigeringer og sikkerhetsheadere
├── lib/
│   ├── layout.js              Felles sidemal: head, meny, bunntekst, schema
│   ├── komponenter.js         Kort, merker, filtre, brødsmuler, knapper
│   └── html.js                Små hjelpefunksjoner
└── sider/
    ├── forside.js
    ├── lister.js              Samtaler, Forklart, Temaer, Gjester, Søk
    ├── innholdsside.js        Individuelle artikler og episoder
    └── statiske.js            Om, Foredrag, Profil, Kontakt, Personvern m.m.

website/                       ← generert. Ikke rediger HTML her.
├── css/style.css              Stilark (redigeres direkte)
├── js/                        Skript (redigeres direkte, unntatt config.js)
│   ├── analytics.js           Hendelsessporing
│   ├── interesse.js           Interesseknappene
│   ├── filter.js              Filtrering og søk
│   ├── video.js               Klikk-for-å-laste videoinnbygging
│   ├── main.js                Meny, årstall, skjema
│   └── config.js              GENERERT – ikke rediger
└── assets/                    Logo, favicon, delingsbilde
```

**Tommelfingerregel:** alt under `website/` som slutter på `.html`, pluss
`config.js`, `sitemap.xml`, `robots.txt`, `_headers`, `_redirects` og
`.htaccess`, blir overskrevet ved neste bygg. CSS, JS og bilder redigerer du
direkte.

## Legge til innhold

Åpne riktig fil i `site/data/innhold/`, kopier en blokk og fyll inn. Kjør
deretter `node site/build.js`. Siden, sitemap, temasider, relatert innhold og
forsiden oppdateres automatisk.

De viktigste feltene:

| Felt | Betyr |
| --- | --- |
| `slug` | Adressen. `hva-er-inflasjon` blir `/forklart/hva-er-inflasjon/` |
| `serie` | `sporretimen` (samtaler) eller `sporretimen-forklart` |
| `format` | `samtale`, `kort-forklart`, `laer-noe-nytt`, `boker-forklart` |
| `status` | `publisert` eller `kommer` (kommende får interesseknapp) |
| `hovedtema` | Temaslug fra `taksonomi.js` |
| `undertemaer` | Liste med undertema-slugger, kan gå på tvers av temaer |
| `brodtekst` | `[{ tittel, avsnitt: [...] }]` – selve artikkelen |

Byggeskriptet validerer at temaer, formater og slugger finnes. Skriver du feil,
stopper bygget med en beskjed om hva som er galt.

### Nytt tema

Legg en blokk i `TEMAER` i `site/data/taksonomi.js`. Temaside, undertemasider,
filtre og sitemap lages automatisk.

## Interesse og måling

Nettstedet er bygget for å teste hva folk faktisk vil ha:

- **Interesseknapper** finnes på kommende innhold, på temakortene på forsiden,
  på undertemasider uten innhold, og på foredragene.
- Valget lagres i besøkendes egen nettleser, og sendes til sporingslaget som
  `topic_interest`, `content_interest` eller `lecture_interest`.
- Vil du **samle inn** interessen, lag et skjema på
  [formspree.io](https://formspree.io) og sett `interesseEndepunkt` i
  `site/data/site.js`. Oppdater personvernsiden hvis du gjør det.

### Koble på analyse

`website/js/analytics.js` sender hendelser videre til Plausible, PostHog,
Google Analytics eller GTM – det som måtte være lastet. I dag er ingen av dem
koblet på, og siden sender ingen data noe sted.

Slik slår du det på:

1. Legg verktøyets skript inn i `<head>` via `ekstraHead` i `site/lib/layout.js`.
2. Legg verktøyets domene til i `script-src` og `connect-src` i
   `site/data/vert.js` – ellers blokkerer sikkerhetsheaderne det uten synlig feil.
3. Oppdater `/personvern/` – den sier i dag uttrykkelig at ingen analyse er aktiv.
4. Bygg på nytt.

Hendelser som sendes: `content_view`, `video_play`, `spotify_click`,
`youtube_click`, `topic_interest`, `content_interest`, `lecture_interest`,
`related_content_click`, `contact_click`, `search_query`.

Du kan inspisere hendelser uten verktøy: åpne konsollen og skriv
`window.Sporretimen.ko`.

## Publisering

Nettstedet ligger på **Vercel**, med domenet registrert hos Domeneshop.

- Production Branch i Vercel må peke på branchen der nettsiden ligger.
- Root Directory står tom. `vercel.json` i repo-roten styrer resten, og
  **genereres av byggeskriptet** – rediger `site/data/vert.js`, ikke filen selv.
- Omdirigeringene fra de gamle `.html`-adressene ligger der. Ikke fjern dem.

Andre verter støttes av samme bygg: `_headers` og `_redirects` (Cloudflare Pages,
Netlify) og `.htaccess` (Apache / Domeneshop webhotell).

## Dette bør du gjøre selv

1. **Plattformlenker** – `lenker` i `site/data/site.js` peker fortsatt på
   plassholdere for Spotify, YouTube, Instagram og TikTok.
2. **Profilteksten** – `site/data/personer.js` har en `[TODO: ...]` der faktisk
   utdanning og yrkesbakgrunn skal inn. Ikke skriv inn noe som ikke kan belegges.
3. **Les gjennom Forklart-tekstene** – de er skrevet som utkast og står med deg
   som forfatter. Gjør dem til dine egne, og sjekk kildelistene.
4. **Logo og bilder** – `website/assets/` har plassholdere. Behold filnavnene, så
   trenger ingenting annet å endres.
5. **Nøkkeltallene** på `/samarbeid/` står som «XX».
6. **Gjestenavn** i `site/data/innhold/samtaler.js` er plassholdere.
