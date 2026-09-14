#!/usr/bin/env node
/* =========================================================
   SPØRRETIMEN – byggeskript
   =========================================================
   Genererer hele nettstedet til website/ som ferdige statiske
   HTML-filer. Ingen avhengigheter – kjør med:

       node site/build.js

   Resultatet legges i website/ og sjekkes inn i git, slik at
   Vercel (og hvilken som helst annen vert) kan servere siden
   uten byggesteg.
   ========================================================= */

const fs = require("fs");
const path = require("path");

const { SITE } = require("./data/site");
const { TEMAER } = require("./data/taksonomi");
const {
  OMDIRIGERINGER,
  SIKKERHETSHEADERE,
  CACHE,
} = require("./data/vert");
const I = require("./data/innhold");
const forside = require("./sider/forside");
const lister = require("./sider/lister");
const innholdsside = require("./sider/innholdsside");
const statiske = require("./sider/statiske");

const UT = path.join(__dirname, "..", "website");

/* Mapper generatoren eier og trygt kan bygge på nytt */
const GENERERTE_MAPPER = [
  "samtaler",
  "forklart",
  "temaer",
  "foredrag",
  "jan-sindre-heltne",
  "gjester",
  "om",
  "spaltene",
  "kontakt",
  "samarbeid",
  "personvern",
  "redaksjonelle-prinsipper",
  "sok",
];

/* Flate HTML-filer fra den gamle strukturen. De erstattes av
   mappebaserte adresser, og får omdirigering i vercel.json,
   .htaccess og _redirects. */
const UTGATTE_FILER = [
  "om-podcasten.html",
  "programlederen.html",
  "episoder.html",
  "okonomiserien.html",
  "spaltene.html",
  "gjester.html",
  "annonsering.html",
  "kontakt.html",
  "personvern.html",
];

const skrevet = [];

function skriv(relativSti, innhold) {
  const full = path.join(UT, relativSti);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, innhold, "utf8");
  skrevet.push(relativSti);
}

/* En "side" på /noe/ blir til noe/index.html – det gir rene
   adresser på alle verter uten spesialkonfigurasjon. */
function skrivSide(sti, html) {
  const rel =
    sti === "/" ? "index.html" : path.join(sti.replace(/^\/|\/$/g, ""), "index.html");
  skriv(rel, html);
}

function rydd() {
  GENERERTE_MAPPER.forEach((mappe) => {
    const full = path.join(UT, mappe);
    if (fs.existsSync(full)) fs.rmSync(full, { recursive: true, force: true });
  });
  UTGATTE_FILER.forEach((fil) => {
    const full = path.join(UT, fil);
    if (fs.existsSync(full)) fs.rmSync(full, { force: true });
  });
}

/* ---------- Sitemap ---------- */
function byggSitemap(stier) {
  const prioritet = (sti) => {
    if (sti === "/") return "1.0";
    if (["/forklart/", "/samtaler/", "/temaer/"].includes(sti)) return "0.9";
    if (sti.startsWith("/forklart/") || sti.startsWith("/samtaler/")) return "0.8";
    if (sti.startsWith("/temaer/")) return "0.7";
    return "0.5";
  };
  const frekvens = (sti) =>
    sti === "/" || sti.endsWith("/forklart/") || sti.endsWith("/samtaler/")
      ? "weekly"
      : "monthly";

  const oppforinger = stier
    .map(
      (sti) => `  <url>
    <loc>${SITE.domene}${sti}</loc>
    <changefreq>${frekvens(sti)}</changefreq>
    <priority>${prioritet(sti)}</priority>
  </url>`
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${oppforinger}
</urlset>
`;
}

/* ---------- Vertsoppsett ----------
   Skrives ut i tre formater fra samme kilde (site/data/vert.js),
   slik at omdirigeringer og headere aldri kommer ut av synk. */
function byggVertsfiler() {
  /* Vercel – ligger i repo-roten fordi nettsiden er en
     undermappe i dette repoet. */
  const vercel = {
    $schema: "https://openapi.vercel.sh/vercel.json",
    framework: null,
    installCommand: "",
    buildCommand: "",
    outputDirectory: "website",
    cleanUrls: false,
    trailingSlash: true,
    redirects: OMDIRIGERINGER.map((r) => ({
      source: r.fra,
      destination: r.til,
      permanent: true,
    })),
    headers: [
      {
        source: "/(.*)",
        headers: SIKKERHETSHEADERE.map(([key, value]) => ({ key, value })),
      },
      ...CACHE.map(([sti, verdi]) => ({
        source: sti.replace("*", "(.*)"),
        headers: [{ key: "Cache-Control", value: verdi }],
      })),
    ],
  };

  fs.writeFileSync(
    path.join(__dirname, "..", "vercel.json"),
    JSON.stringify(vercel, null, 2) + "\n",
    "utf8"
  );

  /* Cloudflare Pages / Netlify */
  skriv(
    "_redirects",
    "# GENERERT AV site/build.js – endre site/data/vert.js\n" +
      OMDIRIGERINGER.map((r) => `${r.fra}  ${r.til}  301`).join("\n") +
      "\n"
  );

  skriv(
    "_headers",
    "# GENERERT AV site/build.js – endre site/data/vert.js\n/*\n" +
      SIKKERHETSHEADERE.map(([k, v]) => `  ${k}: ${v}`).join("\n") +
      "\n\n" +
      CACHE.map(([sti, verdi]) => `${sti}\n  Cache-Control: ${verdi}`).join("\n\n") +
      "\n"
  );

  /* Apache – f.eks. webhotell hos Domeneshop */
  skriv(
    ".htaccess",
    `# GENERERT AV site/build.js – endre site/data/vert.js

<IfModule mod_headers.c>
${SIKKERHETSHEADERE.map(([k, v]) => `  Header always set ${k} "${v}"`).join("\n")}
</IfModule>

<IfModule mod_rewrite.c>
  RewriteEngine On

  # Tving HTTPS
  RewriteCond %{HTTPS} !=on
  RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
</IfModule>

# Omdirigeringer fra den gamle strukturen
${OMDIRIGERINGER.map((r) => `Redirect 301 ${r.fra} ${r.til}`).join("\n")}

ErrorDocument 404 /404.html

<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/css application/javascript image/svg+xml application/json
</IfModule>

AddDefaultCharset UTF-8
`
  );
}

/* ---------- Bygg ---------- */
function bygg() {
  const feil = I.valider();
  if (feil.length) {
    console.error("\nFeil i innholdsdataene:\n" + feil.map((f) => "  - " + f).join("\n"));
    process.exit(1);
  }

  rydd();

  const sitemapStier = [];
  const leggTil = (sti, html, iSitemap = true) => {
    skrivSide(sti, html);
    if (iSitemap) sitemapStier.push(sti);
  };

  /* Forside */
  leggTil("/", forside.render());

  /* Serie- og oversiktssider */
  leggTil("/samtaler/", lister.samtaler());
  leggTil("/forklart/", lister.forklart());
  leggTil("/temaer/", lister.temaOversikt());
  leggTil("/gjester/", lister.gjesterSide());
  leggTil("/sok/", lister.sokSide(), false);

  /* Temasider og undertemaer */
  TEMAER.forEach((tema) => {
    leggTil(`/temaer/${tema.slug}/`, lister.temaSide(tema));
    (tema.undertemaer || []).forEach((under) => {
      leggTil(
        `/temaer/${tema.slug}/${under.slug}/`,
        lister.undertemaSide(tema, under)
      );
    });
  });

  /* Individuelle innholdssider */
  I.INNHOLD.forEach((element) => {
    leggTil(element.url, innholdsside.render(element));
  });

  /* Øvrige sider */
  leggTil("/om/", statiske.om());
  leggTil("/spaltene/", statiske.spaltene());
  leggTil("/foredrag/", statiske.foredrag());
  leggTil("/jan-sindre-heltne/", statiske.profil());
  leggTil("/kontakt/", statiske.kontakt());
  leggTil("/samarbeid/", statiske.samarbeid());
  leggTil("/personvern/", statiske.personvern(), false);
  leggTil("/redaksjonelle-prinsipper/", statiske.redaksjonelt());

  /* 404 må ligge som flat fil */
  skriv("404.html", statiske.ikkeFunnet());

  /* Sitemap og robots */
  skriv("sitemap.xml", byggSitemap(sitemapStier));
  skriv(
    "robots.txt",
    `User-agent: *
Allow: /

Sitemap: ${SITE.domene}/sitemap.xml
`
  );

  /* Konfigurasjon nettleseren trenger. Genereres fra
     site/data/site.js slik at det bare finnes ett sted å endre. */
  skriv(
    "js/config.js",
    `/* GENERERT AV site/build.js – ikke rediger her.
   Endre verdiene i site/data/site.js og kjør: node site/build.js */
window.SPORRETIMEN_CONFIG = ${JSON.stringify(
      {
        epost: SITE.epost,
        interesseEndepunkt: SITE.interesseEndepunkt,
        lenker: SITE.lenker,
      },
      null,
      2
    )};
`
  );

  /* Maskinlesbar innholdsoversikt – nyttig for søk, framtidige
     integrasjoner og for å se hva som finnes. */
  skriv(
    "data/innhold.json",
    JSON.stringify(
      {
        oppdatert: new Date().toISOString().slice(0, 10),
        antall: I.INNHOLD.length,
        innhold: I.INNHOLD.map((e) => ({
          slug: e.slug,
          url: e.url,
          tittel: e.tittel,
          undertittel: e.undertittel,
          beskrivelse: e.beskrivelse,
          serie: e.serie,
          format: e.format,
          hovedtema: e.hovedtema,
          undertemaer: e.undertemaer,
          stikkord: e.stikkord,
          status: e.status,
          publisert: e.publisert,
          gjest: e.gjest || undefined,
          varighet: e.varighet || undefined,
        })),
      },
      null,
      2
    )
  );

  /* Vertsoppsett: omdirigeringer og sikkerhetsheadere */
  byggVertsfiler();

  return sitemapStier.length;
}

const antall = bygg();
console.log(`Bygget ${skrevet.length} filer (${antall} sider i sitemap) til website/`);
console.log(
  `  Samtaler: ${I.forSerie("sporretimen").length}  ` +
    `Forklart: ${I.forSerie("sporretimen-forklart").length}  ` +
    `Temaer: ${TEMAER.length}`
);
