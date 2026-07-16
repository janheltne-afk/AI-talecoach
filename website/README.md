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

**Domeneshop (webhotell):** Last opp *innholdet* i denne mappen (inkludert
`.htaccess`) til `www/`-mappen med SFTP/filbehandler. Ferdig.

**GitHub Pages:** Pek Pages på denne mappen (eller et eget repo med innholdet).
`CNAME`-filen sørger for at sporretimen.no kobles riktig. Sett opp DNS hos
Domeneshop (A-pekere til GitHub Pages / CNAME for www).

**Cloudflare Pages:** Koble repoet, sett build command tom og output-mappe til
denne mappen. `_headers`-filen gir sikkerhetsheaderne automatisk.
