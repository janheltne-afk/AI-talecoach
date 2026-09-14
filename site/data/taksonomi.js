/* =========================================================
   SPØRRETIMEN – taksonomi
   =========================================================
   Serier, formater og temaer. Dette er ryggraden i nettstedet:
   all navigasjon, alle temasider og alt relatert innhold bygges
   ut fra strukturen her.

   LEGGE TIL ET NYTT TEMA?
   Legg inn en ny blokk i TEMAER. Temasiden, undersidene,
   menyene og sitemap lages automatisk ved neste bygg.
   ========================================================= */

/* ---------- De to innholdssporene ---------- */
const SERIER = {
  sporretimen: {
    slug: "sporretimen",
    navn: "Spørretimen",
    kortNavn: "Spørretimen",
    undertittel: "Samtalene",
    beskrivelse:
      "Lange samtaler med mennesker med interessante erfaringer, historier, yrker og kunnskap.",
    url: "/samtaler/",
    cta: "Se samtaler",
  },
  "sporretimen-forklart": {
    slug: "sporretimen-forklart",
    navn: "Spørretimen Forklart",
    kortNavn: "Forklart",
    undertittel: "Ideene",
    beskrivelse:
      "Økonomi, teknologi, psykologi, bøker og andre temaer forklart forståelig.",
    url: "/forklart/",
    cta: "Utforsk Forklart",
  },
};

/* ---------- Formater ----------
   Hvert format hører til én serie. Nye formater kan legges til
   uten at noe annet må endres. */
const FORMATER = {
  samtale: {
    slug: "samtale",
    navn: "Samtale",
    serie: "sporretimen",
    beskrivelse:
      "Den lange samtalen. Én gjest, god tid, og spørsmålene som faktisk er verdt å stille.",
  },
  "kort-forklart": {
    slug: "kort-forklart",
    navn: "Kort forklart",
    serie: "sporretimen-forklart",
    beskrivelse:
      "Ett begrep, én forklaring. Kort, konkret og uten stammespråk.",
  },
  "laer-noe-nytt": {
    slug: "laer-noe-nytt",
    navn: "Lær noe nytt",
    serie: "sporretimen-forklart",
    beskrivelse:
      "Litt lengre gjennomganger der vi tar oss tid til sammenhengene.",
  },
  "boker-forklart": {
    slug: "boker-forklart",
    navn: "Bøker forklart",
    serie: "sporretimen-forklart",
    beskrivelse:
      "Ideene fra bøker verdt å kjenne til – forklart gjennom innholdet, ikke som bokanmeldelse.",
  },
};

/* ---------- Temaer og undertemaer ---------- */
const TEMAER = [
  {
    slug: "okonomi",
    navn: "Økonomi",
    kort: "Penger, investering, markeder og hvordan økonomien fungerer.",
    ingress:
      "Økonomi handler om valg – hva vi gjør med det vi har, og hva det koster oss å velge én ting fremfor en annen. Her forklarer vi begrepene du møter i nyhetene, i banken og rundt middagsbordet, uten stammespråk og uten å late som alt er enkelt.",
    undertemaer: [
      {
        slug: "privatokonomi",
        navn: "Privatøkonomi",
        kort: "Lønn, sparing, lån, budsjett og pengene i hverdagen.",
      },
      {
        slug: "investering",
        navn: "Investering",
        kort: "Aksjer, fond, risiko og avkastning over tid.",
      },
      {
        slug: "mikrookonomi",
        navn: "Mikroøkonomi",
        kort: "Tilbud, etterspørsel, priser og hvordan enkeltaktører velger.",
      },
      {
        slug: "makrookonomi",
        navn: "Makroøkonomi",
        kort: "Renter, inflasjon, arbeidsledighet og økonomien som helhet.",
      },
      {
        slug: "bedriftsokonomi",
        navn: "Bedriftsøkonomi",
        kort: "Regnskap, marginer, kontantstrøm og hva tallene i en bedrift betyr.",
      },
      {
        slug: "eiendom",
        navn: "Eiendom",
        kort: "Bolig, leie, utleie og eiendom som investering.",
      },
      {
        slug: "atferdsokonomi",
        navn: "Atferdsøkonomi",
        kort: "Hvorfor vi tar pengevalg som ikke ser rasjonelle ut.",
      },
      {
        slug: "krypto-og-blockchain",
        navn: "Krypto & blockchain",
        kort: "Bitcoin, blokkjeder og teknologien bak.",
      },
    ],
  },
  {
    slug: "teknologi-og-ai",
    navn: "Teknologi & AI",
    kort: "Kunstig intelligens, data, automatisering og fremtidens teknologi.",
    ingress:
      "Teknologi endrer hvordan vi jobber, lærer og tar beslutninger – ofte raskere enn vi rekker å forstå hva som faktisk skjer. Her tar vi fra hverandre begrepene, ser på hva teknologien kan og ikke kan, og hva den betyr for vanlige arbeidsplasser.",
    undertemaer: [
      {
        slug: "kunstig-intelligens",
        navn: "Kunstig intelligens",
        kort: "Hva KI faktisk er, hva den kan, og hvor den kommer til kort.",
      },
      {
        slug: "automatisering",
        navn: "Automatisering",
        kort: "Når maskiner overtar oppgaver – og hva som blir igjen til oss.",
      },
      {
        slug: "data",
        navn: "Data",
        kort: "Hvordan data samles inn, tolkes og brukes til å bestemme ting.",
      },
      {
        slug: "fremtidens-arbeidsliv",
        navn: "Fremtidens arbeidsliv",
        kort: "Hvordan jobbene endrer seg når teknologien gjør det.",
      },
    ],
  },
  {
    slug: "psykologi-og-beslutninger",
    navn: "Psykologi & beslutninger",
    kort: "Hvordan mennesker tenker, velger og tar beslutninger.",
    ingress:
      "De fleste beslutninger tas ikke med kalkulator. De tas raskt, av en hjerne som tar snarveier og som påvirkes av frykt, vaner og hvordan valget er presentert. Her ser vi på mekanismene bak – og hva de koster oss.",
    undertemaer: [
      {
        slug: "tankefeller",
        navn: "Tankefeller",
        kort: "Systematiske feil vi gjør uten å merke det.",
      },
      {
        slug: "motivasjon-og-vaner",
        navn: "Motivasjon og vaner",
        kort: "Hvorfor vi gjør det vi gjør, igjen og igjen.",
      },
      {
        slug: "risiko-og-usikkerhet",
        navn: "Risiko og usikkerhet",
        kort: "Hvordan vi vurderer sjanser – og hvor vi bommer.",
      },
    ],
  },
  {
    slug: "laering",
    navn: "Læring",
    kort: "Hukommelse, fokus, bøker og hvordan vi lærer.",
    ingress:
      "Læring er en ferdighet i seg selv. Her ser vi på hva forskningen sier om hukommelse, repetisjon og konsentrasjon – og på hvordan man faktisk får kunnskap til å sitte.",
    undertemaer: [
      {
        slug: "hukommelse",
        navn: "Hukommelse",
        kort: "Hvordan minnet virker, og hvorfor vi glemmer.",
      },
      {
        slug: "fokus",
        navn: "Fokus",
        kort: "Oppmerksomhet, avbrytelser og dyp konsentrasjon.",
      },
      {
        slug: "studieteknikk",
        navn: "Studieteknikk",
        kort: "Metoder som faktisk virker når du skal lære noe nytt.",
      },
    ],
  },
  {
    slug: "arbeidsliv-og-naeringsliv",
    navn: "Arbeidsliv & næringsliv",
    kort: "Karriere, bedrifter, ledelse og arbeidslivet.",
    ingress:
      "Arbeidslivet er der de fleste av oss bruker mest av tiden vår. Her handler det om hvordan bedrifter faktisk drives, hva som skiller god ledelse fra dårlig, og hvilke valg som former en karriere.",
    undertemaer: [
      {
        slug: "karriere",
        navn: "Karriere",
        kort: "Veivalg, lønn, kompetanse og utvikling.",
      },
      {
        slug: "ledelse",
        navn: "Ledelse",
        kort: "Hva ledere faktisk gjør, og hva som virker.",
      },
      {
        slug: "logistikk-og-supply-chain",
        navn: "Logistikk og supply chain",
        kort: "Hvordan varer og verdier faktisk beveger seg.",
      },
      {
        slug: "grunderskap",
        navn: "Gründerskap",
        kort: "Å bygge noe fra ingenting – og hva det koster.",
      },
    ],
  },
  {
    slug: "samfunn",
    navn: "Samfunn",
    kort: "Fenomenene og systemene som påvirker verden rundt oss.",
    ingress:
      "Hvorfor er noen land rike og andre fattige? Hva styrer prisene i butikken? Samfunnstemaene henger sammen med både økonomi, teknologi og psykologi – her forsøker vi å se sammenhengene.",
    undertemaer: [
      {
        slug: "politikk-og-styring",
        navn: "Politikk og styring",
        kort: "Institusjoner, regler og hvem som bestemmer hva.",
      },
      {
        slug: "helse",
        navn: "Helse",
        kort: "Helsetjenester, folkehelse og livet i førstelinja.",
      },
      {
        slug: "frivillighet",
        navn: "Frivillighet",
        kort: "Dugnaden, redningstjenesten og alt som drives av innsatsvilje.",
      },
    ],
  },
];

/* ---------- Oppslag ---------- */
const temaEtterSlug = {};
const undertemaEtterSlug = {};

TEMAER.forEach((tema) => {
  temaEtterSlug[tema.slug] = tema;
  (tema.undertemaer || []).forEach((under) => {
    undertemaEtterSlug[under.slug] = { ...under, tema: tema.slug };
  });
});

function finnTema(slug) {
  return temaEtterSlug[slug] || null;
}

function finnUndertema(slug) {
  return undertemaEtterSlug[slug] || null;
}

function finnFormat(slug) {
  return FORMATER[slug] || null;
}

function finnSerie(slug) {
  return SERIER[slug] || null;
}

/* Serien et format tilhører */
function serieForFormat(formatSlug) {
  const format = FORMATER[formatSlug];
  return format ? SERIER[format.serie] : null;
}

module.exports = {
  SERIER,
  FORMATER,
  TEMAER,
  finnTema,
  finnUndertema,
  finnFormat,
  finnSerie,
  serieForFormat,
};
