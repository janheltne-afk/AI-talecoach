/* =========================================================
   SPØRRETIMEN – sidemal
   =========================================================
   Felles ramme rundt alle sider: head med metadata, toppmeny,
   bunntekst og skript. Alle sider går gjennom denne, så en
   endring her slår gjennom overalt.
   ========================================================= */

const { SITE, HOVEDMENY, FOOTER_MENYER, FOOTER_JURIDISK } = require("../data/site");
const { esc, jsonLd, join } = require("./html");

const FONT_URL =
  "https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Inter:wght@400;500;600&display=swap";

/* ---------- Toppmeny ---------- */
function meny(aktivSti) {
  const punkter = HOVEDMENY.map((punkt) => {
    const aktiv =
      aktivSti === punkt.url ||
      (punkt.url !== "/" && aktivSti.startsWith(punkt.url));
    return `<li><a href="${punkt.url}"${aktiv ? ' aria-current="page"' : ""}>${esc(punkt.navn)}</a></li>`;
  }).join("\n          ");

  return `  <header class="site-header">
    <div class="container">
      <a class="brand" href="/" aria-label="Spørretimen – til forsiden">
        <img src="/assets/logo-sporretimen-gull.svg" alt="Spørretimen" width="233" height="40">
      </a>
      <button class="nav-toggle" aria-expanded="false" aria-controls="hovedmeny" aria-label="Åpne meny">
        <span></span><span></span><span></span>
      </button>
      <nav class="site-nav" id="hovedmeny" aria-label="Hovedmeny">
        <ul>
          ${punkter}
          <li class="nav-sok"><a href="/sok/" aria-label="Søk">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
            <span class="nav-sok-tekst">Søk</span>
          </a></li>
        </ul>
      </nav>
    </div>
  </header>`;
}

/* ---------- Bunntekst ---------- */
function bunntekst() {
  const kolonner = FOOTER_MENYER.map(
    (kolonne) => `        <div>
          <h2 class="footer-tittel">${esc(kolonne.tittel)}</h2>
          <ul>
${kolonne.lenker
  .map((l) => `            <li><a href="${l.url}">${esc(l.navn)}</a></li>`)
  .join("\n")}
          </ul>
        </div>`
  ).join("\n");

  const sosialt = [
    ["spotify", "Spotify"],
    ["youtube", "YouTube"],
    ["applePodcasts", "Apple Podcasts"],
    ["instagram", "Instagram"],
    ["tiktok", "TikTok"],
    ["linkedin", "LinkedIn"],
  ]
    .filter(([nokkel]) => SITE.lenker[nokkel])
    .map(
      ([nokkel, navn]) =>
        `            <li><a href="${esc(SITE.lenker[nokkel])}" target="_blank" rel="noopener noreferrer" data-spor="${nokkel}_click">${navn}</a></li>`
    )
    .join("\n");

  const juridisk = FOOTER_JURIDISK.map(
    (l) => `<a href="${l.url}">${esc(l.navn)}</a>`
  ).join(" · ");

  return `  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <img src="/assets/logo-sporretimen-gull.svg" alt="Spørretimen" width="198" height="34">
          <p>${esc(SITE.beskrivelse)}</p>
        </div>
${kolonner}
        <div>
          <h2 class="footer-tittel">Følg og lytt</h2>
          <ul>
${sosialt}
            <li><a href="mailto:${esc(SITE.epost)}" data-spor="contact_click">${esc(SITE.epost)}</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© <span data-year>2026</span> Spørretimen. Alle rettigheter forbeholdt.</span>
        <span><a href="/kontakt/">Kontakt</a> · ${juridisk}</span>
      </div>
    </div>
  </footer>`;
}

/* ---------- Standard structured data ----------
   Organisasjonen og nettstedet, som alle sider kan peke til. */
const ORG_ID = `${SITE.domene}/#organisasjon`;
const NETTSTED_ID = `${SITE.domene}/#nettsted`;
const PERSON_ID = `${SITE.domene}/jan-sindre-heltne/#person`;

function grunnleggendeSchema() {
  return [
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: SITE.navn,
      url: SITE.domene + "/",
      description: SITE.beskrivelse,
      logo: `${SITE.domene}/assets/logo-sporretimen-gull.svg`,
      email: SITE.epost,
      founder: { "@id": PERSON_ID },
      sameAs: Object.values(SITE.lenker).filter(Boolean),
    },
    {
      "@type": "WebSite",
      "@id": NETTSTED_ID,
      url: SITE.domene + "/",
      name: SITE.navn,
      inLanguage: SITE.sprak,
      publisher: { "@id": ORG_ID },
    },
  ];
}

/* ---------- Hele siden ---------- */
function side({
  tittel,
  beskrivelse,
  sti, // f.eks. "/forklart/hva-er-inflasjon/"
  innhold,
  schema = [],
  ogType = "website",
  ogBilde = "/assets/og-image.png",
  robots = null,
  ekstraHead = "",
  script = [],
  sporing = {}, // metadata som følger med alle hendelser på siden
}) {
  const kanonisk = SITE.domene + sti;
  const bildeUrl = ogBilde.startsWith("http") ? ogBilde : SITE.domene + ogBilde;
  const fullTittel =
    tittel === SITE.navn ? tittel : `${tittel} – ${SITE.navn}`;

  const alleSchema = [...grunnleggendeSchema(), ...schema];
  const schemaBlokk = jsonLd({
    "@context": "https://schema.org",
    "@graph": alleSchema,
  });

  /* config.js først (den settes av byggeskriptet), deretter
     analytics.js som definerer sporingsfunksjonen de andre
     bruker. defer bevarer rekkefølgen. */
  const skript = [
    "/js/config.js",
    "/js/analytics.js",
    "/js/interesse.js",
    "/js/main.js",
    ...script,
  ]
    .map((s) => `  <script src="${s}" defer></script>`)
    .join("\n");

  const kroppsData = Object.entries(sporing)
    .filter(([, v]) => v)
    .map(([k, v]) => ` data-${k}="${esc(v)}"`)
    .join("");

  return `<!DOCTYPE html>
<html lang="nb">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(fullTittel)}</title>
  <meta name="description" content="${esc(beskrivelse)}">
  <link rel="canonical" href="${esc(kanonisk)}">
${robots ? `  <meta name="robots" content="${esc(robots)}">` : ""}
  <meta property="og:type" content="${esc(ogType)}">
  <meta property="og:site_name" content="${esc(SITE.navn)}">
  <meta property="og:locale" content="nb_NO">
  <meta property="og:title" content="${esc(fullTittel)}">
  <meta property="og:description" content="${esc(beskrivelse)}">
  <meta property="og:url" content="${esc(kanonisk)}">
  <meta property="og:image" content="${esc(bildeUrl)}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(fullTittel)}">
  <meta name="twitter:description" content="${esc(beskrivelse)}">
  <meta name="twitter:image" content="${esc(bildeUrl)}">

  <link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
  <link rel="icon" href="/assets/favicon-32.png" type="image/png" sizes="32x32">
  <link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="${FONT_URL}" rel="stylesheet">
  <link rel="stylesheet" href="/css/style.css">
${ekstraHead}
  <script type="application/ld+json">
${schemaBlokk}
  </script>
</head>
<body${kroppsData}>
  <a class="skip-link" href="#innhold">Hopp til innhold</a>

${meny(sti)}

  <main id="innhold">
${innhold}
  </main>

${bunntekst()}

${skript}
</body>
</html>
`;
}

module.exports = { side, ORG_ID, NETTSTED_ID, PERSON_ID };
