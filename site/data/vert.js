/* =========================================================
   SPØRRETIMEN – omdirigeringer og sikkerhetsheadere
   =========================================================
   Én kilde til sannhet. Byggeskriptet skriver dette ut til
   tre formater, slik at oppsettet er likt uansett vert:

     vercel.json          (Vercel – den vi bruker nå)
     website/_redirects   (Cloudflare Pages / Netlify)
     website/_headers     (Cloudflare Pages / Netlify)
     website/.htaccess    (Apache, f.eks. Domeneshop)
   ========================================================= */

/* Gamle adresser fra den flate HTML-strukturen. Disse skal
   aldri fjernes – de holder eksisterende lenker i live. */
const OMDIRIGERINGER = [
  { fra: "/index.html", til: "/" },
  { fra: "/om-podcasten.html", til: "/om/" },
  { fra: "/programlederen.html", til: "/jan-sindre-heltne/" },
  { fra: "/episoder.html", til: "/samtaler/" },
  { fra: "/okonomiserien.html", til: "/temaer/okonomi/" },
  { fra: "/spaltene.html", til: "/spaltene/" },
  { fra: "/gjester.html", til: "/gjester/" },
  { fra: "/annonsering.html", til: "/samarbeid/" },
  { fra: "/kontakt.html", til: "/kontakt/" },
  { fra: "/personvern.html", til: "/personvern/" },

  /* Korte, praktiske adresser */
  { fra: "/okonomi", til: "/temaer/okonomi/" },
  { fra: "/forklart/okonomi", til: "/temaer/okonomi/" },
  { fra: "/om-podcasten", til: "/om/" },
  { fra: "/episoder", til: "/samtaler/" },
];

/* ---------- Innholdssikkerhet ----------
   Utvid listene her hvis du kobler på nye tjenester. Husk at
   et analyseverktøy må legges til i script-src og connect-src,
   ellers blokkerer nettleseren det uten synlig feilmelding. */
const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src https://fonts.gstatic.com",
  "img-src 'self' data: https://i.ytimg.com",
  "media-src 'self'",
  "connect-src 'self' https://formspree.io",
  "frame-src https://www.youtube-nocookie.com https://open.spotify.com",
  "base-uri 'self'",
  "form-action 'self' https://formspree.io",
  "frame-ancestors 'none'",
].join("; ");

const SIKKERHETSHEADERE = [
  ["X-Frame-Options", "DENY"],
  ["X-Content-Type-Options", "nosniff"],
  ["Referrer-Policy", "strict-origin-when-cross-origin"],
  [
    "Permissions-Policy",
    "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  ],
  ["Strict-Transport-Security", "max-age=31536000; includeSubDomains"],
  ["Content-Security-Policy", CSP],
];

const CACHE = [
  ["/assets/*", "public, max-age=604800"],
  ["/css/*", "public, max-age=86400"],
  ["/js/*", "public, max-age=86400"],
];

module.exports = { OMDIRIGERINGER, CSP, SIKKERHETSHEADERE, CACHE };
