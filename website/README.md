# Spørretimen – nettside

Statisk nettside for podcasten **Spørretimen** med Jan Sindre Heltne.
Ingen byggeverktøy eller rammeverk – bare HTML, CSS og JavaScript.
Kan lastes rett opp til webhotell (Domeneshop) eller publiseres via
GitHub Pages / Cloudflare Pages.

## Filstruktur

```
website/
├── index.html            Forside (hero, episoder, spaltene, CTA)
├── om-podcasten.html     Om podcasten og temabredden
├── programlederen.html   Om Jan Sindre Heltne
├── episoder.html         Episodeoversikt (fylles fra js/episodes.js)
├── spaltene.html         De tre faste spaltene
├── gjester.html          Tidligere og kommende gjester
├── annonsering.html      For sponsorer og samarbeidspartnere
├── kontakt.html          Kontaktinfo + gjesteforslag-skjema
├── personvern.html       Personvernerklæring
├── 404.html              Feilside
├── css/
│   └── style.css         Alt av stil – farger styres av CSS-variabler øverst
├── js/
│   ├── main.js           SITE_CONFIG (alle lenker!), meny, skjema
│   └── episodes.js       EPISODES-listen – legg til nye episoder her
├── assets/
│   ├── logo-sporretimen-gull.svg   Logo (plassholder – bytt ut)
│   ├── logo-symbol-gull.svg        Logosymbol (plassholder – bytt ut)
│   ├── favicon.svg / favicon-32.png / favicon-192.png
│   ├── apple-touch-icon.png
│   └── og-image.png                Delingsbilde 1200x630 (bytt ut ved behov)
├── sitemap.xml           Sitemap for https://sporretimen.no
├── robots.txt
├── CNAME                 For GitHub Pages (inneholder sporretimen.no)
├── vercel.json           Sikkerhetsheadere for Vercel (anbefalt vert)
├── _headers              Sikkerhetsheadere for Cloudflare Pages
└── .htaccess             Sikkerhetsheadere m.m. for vanlig webhotell
```

## Dette må du bytte ut selv

1. **Lenker** – øverst i `js/main.js` (`SITE_CONFIG`): Spotify, YouTube,
   Instagram og TikTok peker nå på plassholder-adresser.
2. **Logo** – bytt ut `assets/logo-sporretimen-gull.svg` og
   `assets/logo-symbol-gull.svg` med de ekte logofilene (behold filnavnene,
   så slipper du å endre HTML).
3. **Episoder** – erstatt dummy-episodene i `js/episodes.js` med ekte
   episoder (tittel, gjest, dato, beskrivelse, bilder og lenker).
4. **Bilder** – portrett av programlederen (`programlederen.html`),
   gjestebilder (`gjester.html`) og episodebilder (`js/episodes.js`).
5. **Tekster** – teksten om Jan Sindre i `programlederen.html` har
   `[BYTT UT: ...]`-markeringer. Gjestenavn på `gjester.html` er plassholdere.
6. **Nøkkeltall** – tallene («XX») på `annonsering.html`.
7. **Skjema** – gjesteforslag-skjemaet bruker mailto. Vil du bruke Formspree
   i stedet, følg den kommenterte oppskriften i `kontakt.html`.
8. **Favicon/delingsbilde** – genererte plassholdere i `assets/`; bytt gjerne
   ut med versjoner basert på den ekte logoen.

## Publisering

### Vercel (anbefalt) – med domene fra Domeneshop

Domenet blir værende hos Domeneshop; du peker bare DNS mot Vercel. Ingen
viderekobling – kun DNS-pekere.

> **Viktig:** Repoet inneholder to prosjekter – Python-appen i roten og denne
> nettsiden i `website/`. `vercel.json` i repo-roten sier ifra til Vercel at den
> skal hoppe over bygging og servere `website/` som statiske filer. Da trengs
> **ingen** endring av Root Directory. Men nettsiden ligger på sin egen branch,
> så du må peke Vercel dit (punkt 2 under).

1. **Koble repoet:** Logg inn på [vercel.com](https://vercel.com), velg
   *Add New → Project* og importer dette GitHub-repoet.
2. **Sett Production Branch til nettsidens branch:** Under *Settings → Git →
   Production Branch*, velg `claude/sporretimen-website-vm865u` og lagre.
   (Repoets default-branch er Python-prosjektet og har ikke nettsiden – derfor
   må dette settes, ellers bygger Vercel feil branch.)
3. **La Root Directory stå tom** (repo-roten). `vercel.json` i roten styrer
   resten. Framework Preset: *Other*.
4. **Redeploy:** Under *Deployments*, kjør en ny deploy fra nettsidens branch
   uten build-cache. Sikkerhetsheaderne settes fra `vercel.json`, og Vercel
   utsteder SSL-sertifikat automatisk.
5. **Koble domenet:** I Vercel under *Settings → Domains*, legg til
   `sporretimen.no` og `www.sporretimen.no`. Vercel viser hvilke DNS-poster du
   trenger (som regel en A-record for rot-domenet og en CNAME for `www`).
6. **Sett DNS hos Domeneshop:** Logg inn på Domeneshop → DNS-innstillinger for
   `sporretimen.no`, og lim inn pekerne Vercel oppga. Vent til DNS har spredt
   seg (fra minutter til et par timer).

Videre publisering skjer automatisk: hver push til nettsidens branch bygger og
publiserer på nytt. `CNAME`-fila brukes ikke av Vercel (den er kun for GitHub
Pages) og kan trygt ligge.

> Alternativt kan du sette Root Directory = `website` i Vercel. Da brukes
> `website/vercel.json` i stedet, med samme headere. Begge oppsett virker –
> velg det ene.

### Alternative verter

**Domeneshop (webhotell):** Last opp *innholdet* i denne mappen (inkludert
`.htaccess`) til `www/`-mappen med SFTP/filbehandler. Ferdig.

**Cloudflare Pages:** Koble repoet, sett build command tom og output-mappe til
`website`. `_headers`-filen gir sikkerhetsheaderne automatisk.

**GitHub Pages:** Pek Pages på denne mappen (eller et eget repo med innholdet).
`CNAME`-filen sørger for at sporretimen.no kobles riktig. Sett opp DNS hos
Domeneshop (A-pekere til GitHub Pages / CNAME for www).

> Sikkerhetsheaderne finnes i tre varianter så du er dekket uansett vert:
> `vercel.json` (Vercel), `_headers` (Cloudflare Pages) og `.htaccess`
> (Domeneshop/Apache). Du trenger bare fila som gjelder verten du velger.
