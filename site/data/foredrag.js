/* =========================================================
   SPØRRETIMEN – foredrag
   =========================================================
   Temaer som utvikles videre til foredrag. Holdes bevisst
   nøkternt: dette er fagområder under utvikling, ikke en
   ferdig foredragskatalog.

   NÅR ET FOREDRAG ER KLART:
   Sett status til "tilgjengelig" og fyll inn feltene under.
   Datamodellen støtter allerede varighet, målgruppe,
   læringspunkter, referanser og uttalelser – de vises
   automatisk når de har innhold.
   ========================================================= */

const FOREDRAG = [
  {
    slug: "okonomi-og-beslutninger",
    tittel: "Økonomi og beslutninger",
    undertittel: "Hvorfor kloke folk tar dårlige pengevalg",
    status: "under-utvikling", // "under-utvikling" | "tilgjengelig"
    beskrivelse:
      "Om mekanismene som styrer økonomiske beslutninger – tapsaversjon, ankereffekter og hvorfor vi systematisk undervurderer tid. Bygget på innholdet i Spørretimen Forklart.",
    hovedtema: "okonomi",
    undertemaer: ["atferdsokonomi", "privatokonomi"],
    maalgruppe: "",
    varighet: "",
    laeringspunkter: [],
    referanser: [],
    uttalelser: [],
    relatertInnhold: [
      "tankefellene-som-koster-deg-penger",
      "hva-er-renters-rente",
      "hva-er-alternativkostnad",
    ],
  },
  {
    slug: "ai-og-fremtidens-arbeidsliv",
    tittel: "AI og fremtidens arbeidsliv",
    undertittel: "Hva teknologien faktisk endrer – og hva den ikke gjør",
    status: "under-utvikling",
    beskrivelse:
      "En nøktern gjennomgang av hva kunstig intelligens kan i dag, hvor den svikter, og hvordan oppgavene i en vanlig jobb endrer seg når verktøyene blir bedre.",
    hovedtema: "teknologi-og-ai",
    undertemaer: ["kunstig-intelligens", "fremtidens-arbeidsliv"],
    maalgruppe: "",
    varighet: "",
    laeringspunkter: [],
    referanser: [],
    uttalelser: [],
    relatertInnhold: ["hva-kunstig-intelligens-faktisk-kan"],
  },
  {
    slug: "data-til-beslutning",
    tittel: "Data til beslutning",
    undertittel: "Fra tall på et ark til et valg noen tør å ta",
    status: "under-utvikling",
    beskrivelse:
      "Om avstanden mellom å ha data og å faktisk bruke dem. Hva som skal til for at tall får betydning i en organisasjon, og hvorfor de fleste dashbord ikke endrer noe.",
    hovedtema: "arbeidsliv-og-naeringsliv",
    undertemaer: ["ledelse", "logistikk-og-supply-chain"],
    maalgruppe: "",
    varighet: "",
    laeringspunkter: [],
    referanser: [],
    uttalelser: [],
    relatertInnhold: ["a-sette-egne-beslutninger-i-system"],
  },
  {
    slug: "laering-og-hukommelse",
    tittel: "Læring og hukommelse",
    undertittel: "Hvordan få kunnskap til å sitte",
    status: "under-utvikling",
    beskrivelse:
      "Hva forskningen sier om hvordan vi husker, hvorfor de vanligste lesemetodene er blant de svakeste, og hva som faktisk virker når voksne skal lære noe nytt.",
    hovedtema: "laering",
    undertemaer: ["hukommelse", "studieteknikk"],
    maalgruppe: "",
    varighet: "",
    laeringspunkter: [],
    referanser: [],
    uttalelser: [],
    relatertInnhold: ["slik-fungerer-hukommelsen"],
  },
  {
    slug: "teknologi-og-naeringsliv",
    tittel: "Teknologi og næringsliv",
    undertittel: "Hva som skjer når teknologi møter drift",
    status: "under-utvikling",
    beskrivelse:
      "Om hvordan teknologiske endringer treffer vanlige virksomheter – logistikk, arbeidsprosesser og de praktiske hindringene som sjelden nevnes i visjonsdokumenter.",
    hovedtema: "arbeidsliv-og-naeringsliv",
    undertemaer: ["logistikk-og-supply-chain", "grunderskap"],
    maalgruppe: "",
    varighet: "",
    laeringspunkter: [],
    referanser: [],
    uttalelser: [],
    relatertInnhold: [],
  },
];

module.exports = { FOREDRAG };
