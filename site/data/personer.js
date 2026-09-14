/* =========================================================
   SPØRRETIMEN – personer
   =========================================================
   VIKTIG: Ikke skriv inn kvalifikasjoner som ikke kan
   dokumenteres. Felter merket med TODO står bevisst tomme,
   og hoppes over i visningen til de fylles ut. Unngå ord som
   "ekspert", "ledende" eller "anerkjent" med mindre det
   faktisk kan belegges.

   Profilen bygges over tid gjennom innholdet som faktisk
   publiseres – temaene under hentes automatisk fra artiklene
   og episodene han står som forfatter av.
   ========================================================= */

const PERSONER = {
  "jan-sindre-heltne": {
    slug: "jan-sindre-heltne",
    navn: "Jan Sindre Heltne",
    rolle: "Programleder i Spørretimen og fagformidler",
    url: "/jan-sindre-heltne/",

    kort:
      "Jan Sindre Heltne er programleder i Spørretimen. Han bruker podkasten til å utforske økonomi, teknologi, næringsliv, læring og menneskelig beslutningstaking.",

    /* Avsnittene under er utkast. Rediger dem til å stemme
       med din egen bakgrunn før siden markedsføres. */
    avsnitt: [
      "Jan Sindre Heltne er programleder i Spørretimen, en podkast om mennesker, ideer og temaer det er verdt å forstå bedre. Gjennom lange samtaler og korte forklaringer forsøker han å gjøre kompliserte temaer tilgjengelige uten å gjøre dem dummere.",
      "Arbeidet er drevet av en enkel interesse: å forstå hvordan ting henger sammen, og å stille spørsmålene mange lurer på, men få tar seg tid til å stille. I Spørretimen Forklart skriver og lager han innhold om økonomi, teknologi, psykologi og læring.",
      "[TODO: Skriv inn faktisk utdanning og yrkesbakgrunn her. Vær konkret og etterprøvbar – hvilke roller, hvilke fagfelt, hvilken utdanning. Ikke bruk ord som «ekspert» eller «anerkjent» med mindre det kan dokumenteres.]",
    ],

    /* Temaer han faktisk publiserer om. Suppleres automatisk
       ut fra publisert innhold ved bygging. */
    temaer: [
      "okonomi",
      "teknologi-og-ai",
      "arbeidsliv-og-naeringsliv",
      "laering",
      "psykologi-og-beslutninger",
    ],

    /* Tom liste = seksjonen skjules. Fyll ut når det er reelt. */
    utdanning: [], // f.eks. { grad: "...", sted: "...", ar: "..." }
    erfaring: [], // f.eks. { rolle: "...", sted: "...", periode: "..." }

    bilde: null, // f.eks. "/assets/jan-sindre-heltne.jpg"
    epost: "hei@sporretimen.no",
    lenker: {
      linkedin: "", // TODO
    },
  },
};

function finnPerson(slug) {
  return PERSONER[slug] || null;
}

module.exports = { PERSONER, finnPerson };
