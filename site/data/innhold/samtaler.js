/* =========================================================
   SPØRRETIMEN – samtaler
   =========================================================
   Lange samtaler og intervjuer. Serie: "sporretimen".

   LEGGE TIL EN NY SAMTALE?
   Kopier en blokk under og fyll inn. Kjør deretter
   `node site/build.js`. Ingen HTML må endres.

   Feltene er dokumentert i site/data/innhold/index.js
   ========================================================= */

const SAMTALER = [
  {
    slug: "kunstig-intelligens-og-jobben-din",
    serie: "sporretimen",
    format: "samtale",
    tittel: "Kunstig intelligens – hva betyr det for jobben din?",
    beskrivelse:
      "Hva skjer med norske arbeidsplasser når kunstig intelligens tar over rutineoppgavene? En samtale om muligheter, uro og hva som faktisk er verdt å lære seg nå.",
    ingress:
      "Kunstig intelligens har gått fra å være noe i forskningsmiljøene til å være noe folk bruker på jobb hver dag. Men hva betyr det egentlig for arbeidsplassene – og hvilke ferdigheter er det verdt å bruke tid på nå?",
    publisert: null,
    status: "kommer",
    forfatter: "jan-sindre-heltne",
    gjest: "Gjest ikke annonsert",
    gjestRolle: "",
    hovedtema: "teknologi-og-ai",
    undertemaer: ["kunstig-intelligens", "fremtidens-arbeidsliv"],
    stikkord: ["KI", "automatisering", "arbeidsliv", "omstilling"],
    bilde: null,
    youtube: null,
    spotify: null,
    varighet: "",
    fremhevet: false,
  },
  {
    slug: "fra-fjelltopp-til-styrerom",
    serie: "sporretimen",
    format: "samtale",
    tittel: "Fra fjelltopp til styrerom",
    beskrivelse:
      "Om å bygge selskap med samme tålmodighet som en lang fjelltur – og hvorfor de beste beslutningene sjelden tas på kontoret.",
    ingress:
      "En gründer som har brukt like mye tid i fjellet som i styrerommet forteller om hva de to har til felles: lange horisonter, dårlig vær underveis, og betydningen av å vite når man skal snu.",
    publisert: "2026-07-08",
    status: "publisert",
    forfatter: "jan-sindre-heltne",
    gjest: "Gjestenavn Etternavn",
    gjestRolle: "gründer og friluftsentusiast",
    hovedtema: "arbeidsliv-og-naeringsliv",
    undertemaer: ["grunderskap", "karriere"],
    stikkord: ["gründer", "friluftsliv", "beslutninger", "tålmodighet"],
    bilde: null,
    youtube: null,
    spotify: null,
    varighet: "54 min",
    spalter: ["Dyrt eller verdt det?"],
    fremhevet: true,
  },
  {
    slug: "myter-om-psykisk-helse",
    serie: "sporretimen",
    format: "samtale",
    tittel: "Myter om psykisk helse – hva sier fagfolkene?",
    beskrivelse:
      "En psykolog rydder opp i det vi tror vi vet om stress, søvn og terapi – og tar en runde med påstandene som lever sitt eget liv på nett.",
    ingress:
      "Få temaer har flere selvsikre meninger og færre kilder enn psykisk helse. Vi tok med en psykolog og gikk gjennom det folk faktisk lurer på.",
    publisert: "2026-06-24",
    status: "publisert",
    forfatter: "jan-sindre-heltne",
    gjest: "Gjestenavn Etternavn",
    gjestRolle: "psykolog",
    hovedtema: "samfunn",
    undertemaer: ["helse"],
    stikkord: ["psykisk helse", "stress", "søvn", "terapi"],
    bilde: null,
    youtube: null,
    spotify: null,
    varighet: "61 min",
    spalter: ["Myte eller fakta"],
    fremhevet: false,
  },
  {
    slug: "derfor-lager-vi-sporretimen",
    serie: "sporretimen",
    format: "samtale",
    tittel: "Premiere: Derfor lager vi Spørretimen",
    beskrivelse:
      "I den aller første episoden forteller Jan Sindre om idéen bak Spørretimen, hvorfor gode spørsmål slår gode svar – og hva du kan vente deg fremover.",
    ingress:
      "Den aller første episoden: hva Spørretimen skal være, hvorfor den lages, og hva slags samtaler du kan vente deg.",
    publisert: "2026-06-10",
    status: "publisert",
    forfatter: "jan-sindre-heltne",
    gjest: "Jan Sindre Heltne",
    gjestRolle: "programleder",
    hovedtema: "samfunn",
    undertemaer: [],
    stikkord: ["premiere", "om podcasten"],
    bilde: null,
    youtube: null,
    spotify: null,
    varighet: "42 min",
    fremhevet: false,
  },
];

module.exports = { SAMTALER };
