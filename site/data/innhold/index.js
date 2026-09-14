/* =========================================================
   SPØRRETIMEN – innholdsmodell
   =========================================================
   Samler alt innhold og gir funksjonene resten av nettstedet
   bruker til å sortere, filtrere og finne relatert innhold.

   FELTER PÅ ET INNHOLDSELEMENT
   ---------------------------------------------------------
   slug           unik adresse-del, f.eks. "hva-er-inflasjon"
   serie          "sporretimen" | "sporretimen-forklart"
   format         "samtale" | "kort-forklart" | "laer-noe-nytt"
                  | "boker-forklart"
   tittel         hovedtittel
   undertittel    valgfri undertittel
   beskrivelse    kort ingress brukt i kort og metabeskrivelse
   ingress        åpningsavsnitt på innholdssiden
   kortForklart   kort oppsummering (Forklart-innhold)
   laeringspunkter[]  "Dette lærer du"
   brodtekst[]    [{ tittel, avsnitt: [] }]
   begreper[]     [{ term, forklaring }]
   kilder[]       [{ tittel, utgiver, url }]
   publisert      "ÅÅÅÅ-MM-DD" eller null
   status         "publisert" | "kommer"
   forfatter      "jan-sindre-heltne"
   gjest          navn på gjest (samtaler)
   gjestRolle     gjestens rolle/tittel
   hovedtema      temaslug fra taksonomi.js
   undertemaer[]  undertema-slugger (kan gå på tvers av temaer)
   stikkord[]     frie nøkkelord til søk
   bilde          sti til bilde, eller null
   youtube        full YouTube-adresse, eller null
   spotify        full Spotify-adresse, eller null
   applePodcast   full Apple Podcasts-adresse, eller null
   varighet       f.eks. "54 min"
   bok            { tittel, forfatter } for Bøker forklart
   spalter[]      faste spalter brukt i episoden
   relatert[]     slugger som alltid skal vises som relatert
   fremhevet      true for å løfte fram innholdet
   popularitet    tall – settes manuelt eller fra analyse senere
   interesse      antall registrerte interessemarkeringer
   ========================================================= */

const { SAMTALER } = require("./samtaler");
const { KORT_FORKLART } = require("./kort-forklart");
const { LAER_NOE_NYTT } = require("./laer-noe-nytt");
const { BOKER_FORKLART } = require("./boker-forklart");
const { finnTema, finnUndertema, finnFormat, finnSerie } = require("../taksonomi");

const STANDARD = {
  undertittel: "",
  ingress: "",
  kortForklart: "",
  laeringspunkter: [],
  brodtekst: [],
  begreper: [],
  kilder: [],
  publisert: null,
  status: "publisert",
  forfatter: "jan-sindre-heltne",
  gjest: "",
  gjestRolle: "",
  undertemaer: [],
  stikkord: [],
  bilde: null,
  youtube: null,
  spotify: null,
  applePodcast: null,
  varighet: "",
  bok: null,
  spalter: [],
  relatert: [],
  fremhevet: false,
  popularitet: 0,
  interesse: 0,
};

/* Adressen til et innholdselement følger av serien */
function lagUrl(element) {
  const base = element.serie === "sporretimen" ? "/samtaler" : "/forklart";
  return `${base}/${element.slug}/`;
}

function normaliser(element) {
  const full = { ...STANDARD, ...element };
  full.url = lagUrl(full);
  full.erKommende = full.status === "kommer";
  full.formatInfo = finnFormat(full.format);
  full.serieInfo = finnSerie(full.serie);
  full.temaInfo = finnTema(full.hovedtema);
  full.undertemaInfo = full.undertemaer
    .map((slug) => finnUndertema(slug))
    .filter(Boolean);
  return full;
}

const INNHOLD = [
  ...SAMTALER,
  ...KORT_FORKLART,
  ...LAER_NOE_NYTT,
  ...BOKER_FORKLART,
].map(normaliser);

/* ---------- Validering ----------
   Fanger skrivefeil i temaslugger og doble slugger ved bygg. */
function valider() {
  const feil = [];
  const sette = new Set();

  INNHOLD.forEach((e) => {
    if (sette.has(e.slug)) feil.push(`Dobbel slug: ${e.slug}`);
    sette.add(e.slug);

    if (!e.formatInfo) feil.push(`${e.slug}: ukjent format "${e.format}"`);
    if (!e.serieInfo) feil.push(`${e.slug}: ukjent serie "${e.serie}"`);
    if (!e.temaInfo) feil.push(`${e.slug}: ukjent hovedtema "${e.hovedtema}"`);

    e.undertemaer.forEach((u) => {
      if (!finnUndertema(u)) feil.push(`${e.slug}: ukjent undertema "${u}"`);
    });

    if (e.formatInfo && e.formatInfo.serie !== e.serie) {
      feil.push(`${e.slug}: formatet "${e.format}" hører til en annen serie`);
    }

    e.relatert.forEach((r) => {
      if (!INNHOLD.some((x) => x.slug === r)) {
        feil.push(`${e.slug}: relatert peker på ukjent slug "${r}"`);
      }
    });
  });

  return feil;
}

/* ---------- Sortering og utvalg ---------- */

function nyesteForst(liste) {
  return [...liste].sort((a, b) => {
    if (!a.publisert && !b.publisert) return 0;
    if (!a.publisert) return -1; // kommende øverst
    if (!b.publisert) return 1;
    return b.publisert.localeCompare(a.publisert);
  });
}

function publiserte(liste = INNHOLD) {
  return liste.filter((e) => e.status === "publisert");
}

function kommende(liste = INNHOLD) {
  return liste.filter((e) => e.status === "kommer");
}

function forSerie(serieSlug, liste = INNHOLD) {
  return liste.filter((e) => e.serie === serieSlug);
}

function forFormat(formatSlug, liste = INNHOLD) {
  return liste.filter((e) => e.format === formatSlug);
}

/* Innhold som hører til et tema – enten som hovedtema, eller
   gjennom et undertema som tilhører temaet. */
function forTema(temaSlug, liste = INNHOLD) {
  const tema = finnTema(temaSlug);
  if (!tema) return [];
  const underSlugger = (tema.undertemaer || []).map((u) => u.slug);

  return liste.filter(
    (e) =>
      e.hovedtema === temaSlug ||
      e.undertemaer.some((u) => underSlugger.includes(u))
  );
}

function forUndertema(underSlug, liste = INNHOLD) {
  return liste.filter((e) => e.undertemaer.includes(underSlug));
}

/* Populært: manuelt satt popularitet, deretter interesse,
   deretter fremhevet, deretter nyeste. Klar til å byttes ut
   med reelle analysetall senere – se js/analytics.js. */
function populaert(liste = INNHOLD, antall = 6) {
  return [...publiserte(liste)]
    .sort((a, b) => {
      if (b.popularitet !== a.popularitet) return b.popularitet - a.popularitet;
      if (b.interesse !== a.interesse) return b.interesse - a.interesse;
      if (a.fremhevet !== b.fremhevet) return a.fremhevet ? -1 : 1;
      return (b.publisert || "").localeCompare(a.publisert || "");
    })
    .slice(0, antall);
}

/* ---------- Relatert innhold ----------
   Prioritet: manuelt valgt → samme undertema → samme hovedtema
   → samme format → øvrig. Publisert innhold går foran kommende,
   slik at leseren får noe hun faktisk kan lese nå. */
function relevansSortert(liste) {
  return [...liste].sort((a, b) => {
    const aPub = a.status === "publisert";
    const bPub = b.status === "publisert";
    if (aPub !== bPub) return aPub ? -1 : 1;
    return (b.publisert || "").localeCompare(a.publisert || "");
  });
}

function relatertTil(element, antall = 4) {
  const resultat = [];
  const sett = new Set([element.slug]);

  function leggTil(kandidater) {
    relevansSortert(kandidater).forEach((k) => {
      if (resultat.length >= antall) return;
      if (sett.has(k.slug)) return;
      sett.add(k.slug);
      resultat.push(k);
    });
  }

  leggTil(INNHOLD.filter((e) => element.relatert.includes(e.slug)));

  leggTil(
    INNHOLD.filter((e) =>
      e.undertemaer.some((u) => element.undertemaer.includes(u))
    )
  );

  leggTil(INNHOLD.filter((e) => e.hovedtema === element.hovedtema));
  leggTil(INNHOLD.filter((e) => e.format === element.format));
  leggTil(INNHOLD);

  return resultat.slice(0, antall);
}

function finnInnhold(slug) {
  return INNHOLD.find((e) => e.slug === slug) || null;
}

/* Alle gjester på tvers av samtaler */
function gjester() {
  const kart = new Map();
  forSerie("sporretimen").forEach((e) => {
    if (!e.gjest) return;
    if (!kart.has(e.gjest)) {
      kart.set(e.gjest, { navn: e.gjest, rolle: e.gjestRolle, episoder: [] });
    }
    kart.get(e.gjest).episoder.push(e);
  });
  return [...kart.values()];
}

module.exports = {
  INNHOLD,
  valider,
  nyesteForst,
  publiserte,
  kommende,
  forSerie,
  forFormat,
  forTema,
  forUndertema,
  populaert,
  relatertTil,
  finnInnhold,
  gjester,
};
