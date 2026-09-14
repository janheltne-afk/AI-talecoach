/* =========================================================
   SPØRRETIMEN – temaer vi tester interessen for
   =========================================================
   Dette er kjernen i teststrategien: kort som lar publikum
   si hva de vil høre mer om, før innholdet er laget.

   Legg til, fjern eller endre fritt. Hvert kort registrerer
   en hendelse ("topic_interest") som senere kan leses av i
   analyseverktøyet – se js/analytics.js.
   ========================================================= */

const INTERESSETEMAER = [
  {
    id: "ai-i-arbeidslivet",
    tittel: "AI i arbeidslivet",
    beskrivelse:
      "Hva endrer seg faktisk i vanlige jobber når verktøyene blir bedre?",
    tema: "teknologi-og-ai",
  },
  {
    id: "hvordan-forsta-okonomien",
    tittel: "Hvordan forstå økonomien",
    beskrivelse:
      "Renter, inflasjon og konjunkturer – forklart så det henger sammen.",
    tema: "okonomi",
  },
  {
    id: "psykologien-bak-gode-beslutninger",
    tittel: "Psykologien bak gode beslutninger",
    beskrivelse:
      "Hvordan vi velger, hvor vi bommer, og hva som faktisk hjelper.",
    tema: "psykologi-og-beslutninger",
  },
  {
    id: "bitcoin-og-blockchain",
    tittel: "Bitcoin og blockchain",
    beskrivelse: "Teknologien bak, og hva den er og ikke er god til.",
    tema: "okonomi",
  },
  {
    id: "hukommelse-og-laering",
    tittel: "Hukommelse og læring",
    beskrivelse: "Hvordan få kunnskap til å sitte, uten å lese mer.",
    tema: "laering",
  },
  {
    id: "data-og-beslutninger",
    tittel: "Data og beslutninger",
    beskrivelse:
      "Fra tall på et ark til noe en organisasjon faktisk gjør noe med.",
    tema: "arbeidsliv-og-naeringsliv",
  },
];

module.exports = { INTERESSETEMAER };
