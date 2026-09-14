/* =========================================================
   SPØRRETIMEN FORKLART – Bøker forklart
   =========================================================
   Ideene fra bøker verdt å kjenne til. Presenteres gjennom
   innholdet i bøkene, ikke som bokanmeldelser.

   Disse ligger med status "kommer" og får derfor automatisk
   en interesseknapp. Sett status til "publisert" og fyll inn
   publisert-dato, varighet og lenker når episoden er spilt inn.
   ========================================================= */

const BOKER_FORKLART = [
  {
    slug: "hvorfor-smarte-mennesker-tar-darlige-valg-med-penger",
    serie: "sporretimen-forklart",
    format: "boker-forklart",
    tittel: "Hvorfor smarte mennesker tar dårlige valg med penger",
    undertittel: "The Psychology of Money forklart",
    bok: { tittel: "The Psychology of Money", forfatter: "Morgan Housel" },
    beskrivelse:
      "Økonomi er ikke matematikk, det er oppførsel. Om flaks og risiko, renters rente som den mest undervurderte kraften i økonomi, og hvorfor «nok» er et av de vanskeligste begrepene å definere for seg selv.",
    ingress:
      "Du kan kunne alt om renter og fond og likevel ta elendige valg, fordi beslutningene tas av et menneske med frykt, misunnelse og dårlig tid. Noen med langt mindre kunnskap gjør det bedre – rett og slett fordi de holder ut.",
    kortForklart:
      "Hovedpoenget er at god privatøkonomi handler mer om oppførsel enn om kunnskap. Tålmodighet, ydmykhet overfor flaks og evnen til å definere hva som er nok, betyr mer for sluttresultatet enn regneferdigheter.",
    laeringspunkter: [
      "Hvorfor oppførsel slår kunnskap i privatøkonomi",
      "Hvor mye av et godt resultat som kan være flaks",
      "Hvordan renters rente virker over 10, 20 og 30 år",
      "Hvorfor «nok» er verdt å definere før du trenger det",
      "Hvordan frihet kan være den viktigste avkastningen",
    ],
    publisert: null,
    status: "kommer",
    forfatter: "jan-sindre-heltne",
    hovedtema: "okonomi",
    undertemaer: ["privatokonomi", "atferdsokonomi"],
    stikkord: ["psykologi", "sparing", "renters rente", "risiko"],
    bilde: null,
    youtube: null,
    spotify: null,
    varighet: "",
    fremhevet: true,
  },
  {
    slug: "hvordan-tenke-om-risiko-nar-du-investerer",
    serie: "sporretimen-forklart",
    format: "boker-forklart",
    tittel: "Hvordan tenke om risiko når du investerer",
    undertittel: "The Intelligent Investor forklart",
    bok: { tittel: "The Intelligent Investor", forfatter: "Benjamin Graham" },
    beskrivelse:
      "Forskjellen på å investere og å spekulere, og hvorfor temperament slår intelligens på børsen. Om sikkerhetsmargin og markedet som en humørsyk forretningspartner.",
    ingress:
      "Å investere er å kjøpe noe du har grunn til å tro er verdt mer enn du betaler, med en margin å gå på hvis du tar feil. Å spekulere er å håpe at noen betaler mer i morgen. Begge deler er lov – men det er nyttig å vite hva du faktisk driver med.",
    kortForklart:
      "Kjernen er sikkerhetsmargin: kjøp med nok slingringsmonn til at du tåler å ta feil. Og markedet er ikke en orakelstemme, men en humørsyk motpart du står fritt til å ignorere.",
    laeringspunkter: [
      "Når du er investor, og når du spekulerer",
      "Hva sikkerhetsmargin betyr i praksis for en fondssparer",
      "Hvorfor temperament betyr mer enn regnekunst",
      "Hva forskjellen er på pris og verdi",
      "Hvordan man sitter stille når alt faller",
    ],
    publisert: null,
    status: "kommer",
    forfatter: "jan-sindre-heltne",
    hovedtema: "okonomi",
    undertemaer: ["investering"],
    stikkord: ["investering", "sikkerhetsmargin", "aksjer", "verdi"],
    bilde: null,
    youtube: null,
    spotify: null,
    varighet: "",
    fremhevet: false,
  },
  {
    slug: "hva-skiller-en-eiendel-fra-en-gjeld",
    serie: "sporretimen-forklart",
    format: "boker-forklart",
    tittel: "Hva skiller en eiendel fra en gjeld?",
    undertittel: "Rich Dad Poor Dad forklart",
    bok: { tittel: "Rich Dad Poor Dad", forfatter: "Robert Kiyosaki" },
    beskrivelse:
      "Om skillet mellom det som putter penger i lomma di og det som tar penger ut – og hvorfor spørsmålet om boligen er en investering, er mer omstridt enn mange tror.",
    ingress:
      "Påstanden som provoserer mange: det er ikke hvor mye du tjener som avgjør økonomien din, men hva du gjør med det du sitter igjen med. Vi tar den diskusjonen, inkludert innvendingene.",
    kortForklart:
      "Grunntanken er å skille mellom det som gir deg inntekt og det som koster deg penger hver måned, uansett hva det kalles i regnskapet. Vi ser på hva som holder, og hva som er overdrevet – særlig i norsk sammenheng.",
    laeringspunkter: [
      "Hva som skiller en eiendel fra en gjeld i praksis",
      "Om boligen er en investering eller et dyrt sted å bo",
      "Hvorfor utgiftene ofte øker like fort som lønna",
      "Hva kritikerne av denne tankegangen faktisk innvender",
      "Hva som er realistisk for folk med vanlig jobb og boliglån",
    ],
    publisert: null,
    status: "kommer",
    forfatter: "jan-sindre-heltne",
    hovedtema: "okonomi",
    undertemaer: ["privatokonomi", "eiendom"],
    stikkord: ["eiendeler", "gjeld", "bolig", "privatøkonomi"],
    bilde: null,
    youtube: null,
    spotify: null,
    varighet: "",
    fremhevet: false,
  },
  {
    slug: "de-eldste-sparerodene-som-fortsatt-virker",
    serie: "sporretimen-forklart",
    format: "boker-forklart",
    tittel: "De eldste sparerådene som fortsatt virker",
    undertittel: "The Richest Man in Babylon forklart",
    bok: { tittel: "The Richest Man in Babylon", forfatter: "George S. Clason" },
    beskrivelse:
      "«Betal deg selv først» høres banalt ut, men er kjernen i noen av de eldste sparerådene vi har. Vi tester om de holder i norsk privatøkonomi i dag.",
    ingress:
      "Grunnregelen er å sette av en del av alt du tjener før du betaler noen andre. Mange kjenner regelen. Nesten ingen følger den systematisk.",
    kortForklart:
      "Prinsippene er lite glamorøse: lev under evne, la kapitalen vokse i fred, beskytt den mot tap du ikke har råd til, og invester i din egen evne til å tjene mer. Ingen snarveier – bare noe som virker hvis du holder ut.",
    laeringspunkter: [
      "Hvor mye det er realistisk å sette av hver måned",
      "Om buffer eller investering bør komme først",
      "Om du bør nedbetale lån eller spare",
      "Hvorfor de fleste budsjetter mislykkes",
      "Hvordan faste trekk gjør sparing nesten automatisk",
    ],
    publisert: null,
    status: "kommer",
    forfatter: "jan-sindre-heltne",
    hovedtema: "okonomi",
    undertemaer: ["privatokonomi"],
    stikkord: ["sparing", "budsjett", "buffer", "gjeld"],
    bilde: null,
    youtube: null,
    spotify: null,
    varighet: "",
    fremhevet: false,
  },
  {
    slug: "tankefellene-som-koster-deg-penger",
    serie: "sporretimen-forklart",
    format: "boker-forklart",
    tittel: "Tankefellene som koster deg penger",
    undertittel: "Thinking, Fast and Slow forklart",
    bok: { tittel: "Thinking, Fast and Slow", forfatter: "Daniel Kahneman" },
    beskrivelse:
      "Hjernen tar snarveier, og de koster deg penger. Om tapsaversjon, ankereffekten og overdreven selvtillit – og hvordan de styrer alt fra budrunder til lønnsforhandlinger.",
    ingress:
      "Hjernen har to måter å tenke på: en rask, automatisk og følelsesstyrt, og en treg, grundig og krevende. Den raske gjør mesteparten av jobben – og den tar snarveier som er systematisk dyre når det handler om penger.",
    kortForklart:
      "Vi går gjennom de mest kostbare tankefellene og hvor de dukker opp i norske hverdagssituasjoner: budrunden, lønnssamtalen, abonnementet du aldri bytter, og fondet du ikke klarer å selge.",
    laeringspunkter: [
      "Hvorfor tap svir mer enn tilsvarende gevinst gleder",
      "Hva prisantydningen gjør med deg i en budrunde",
      "Hvorfor vi ikke bytter strøm-, bank- eller mobilavtale",
      "Hvordan overdreven selvtillit påvirker investeringsvalg",
      "Om man kan trene seg til bedre beslutninger",
    ],
    publisert: null,
    status: "kommer",
    forfatter: "jan-sindre-heltne",
    hovedtema: "psykologi-og-beslutninger",
    undertemaer: ["tankefeller", "atferdsokonomi", "risiko-og-usikkerhet"],
    stikkord: ["tankefeller", "tapsaversjon", "ankereffekt", "beslutninger"],
    bilde: null,
    youtube: null,
    spotify: null,
    varighet: "",
    fremhevet: true,
  },
  {
    slug: "a-sette-egne-beslutninger-i-system",
    serie: "sporretimen-forklart",
    format: "boker-forklart",
    tittel: "Å sette egne beslutninger i system",
    undertittel: "Principles forklart",
    bok: { tittel: "Principles", forfatter: "Ray Dalio" },
    beskrivelse:
      "Hva skjer når du behandler beslutninger som et system i stedet for magefølelse? Om å lære av egne feil satt i system, radikal åpenhet og risikospredning.",
    ingress:
      "Tanken er enkel, men uvant: i stedet for å ta hver beslutning på nytt fra bunnen, skriver du ned hvordan du vil håndtere situasjoner som gjentar seg. Da blir erfaring noe du bygger videre på, ikke noe du glemmer til neste gang.",
    kortForklart:
      "Vi ser på hvordan man systematiserer læring av egne feil, hva radikal åpenhet faktisk krever av en organisasjon, og hvorfor risikospredning er noe av det nærmeste man kommer en gratis lunsj i finans.",
    laeringspunkter: [
      "Hvordan man lærer systematisk av egne feil",
      "Forskjellen på en mening og en velbegrunnet mening",
      "Hva radikal åpenhet krever av en arbeidsplass",
      "Hvorfor risikospredning er så undervurdert",
      "Om prinsipper kan erstatte magefølelse",
    ],
    publisert: null,
    status: "kommer",
    forfatter: "jan-sindre-heltne",
    hovedtema: "arbeidsliv-og-naeringsliv",
    undertemaer: ["ledelse", "investering"],
    stikkord: ["beslutninger", "ledelse", "prinsipper", "risiko"],
    bilde: null,
    youtube: null,
    spotify: null,
    varighet: "",
    fremhevet: false,
  },
  {
    slug: "hvorfor-noen-land-blir-rike-og-andre-ikke",
    serie: "sporretimen-forklart",
    format: "boker-forklart",
    tittel: "Hvorfor noen land blir rike og andre ikke",
    undertittel: "Why Nations Fail forklart",
    bok: {
      tittel: "Why Nations Fail",
      forfatter: "Daron Acemoglu og James A. Robinson",
    },
    beskrivelse:
      "Om hvorfor forskjellene mellom land er så store, og hvorfor forklaringen handler mer om institusjoner og spilleregler enn om geografi og kultur.",
    ingress:
      "To land kan ha samme klima, samme språk og samme historie, og likevel ende opp med helt ulik levestandard. Hovedtanken er at det handler om institusjonene: hvem som har makt, og hvem systemet er laget for.",
    kortForklart:
      "Vi går gjennom skillet mellom institusjoner som inkluderer folk flest i økonomien, og institusjoner som utnytter dem – og hvorfor det siste kan gi vekst en stund, men sjelden over tid.",
    laeringspunkter: [
      "Hva som menes med økonomiske og politiske institusjoner",
      "Hvorfor geografi og kultur forklarer mindre enn man skulle tro",
      "Hvordan eiendomsrett og rettsstat påvirker økonomisk vekst",
      "Hvorfor autoritær vekst ofte stopper opp",
      "Hva dette betyr for hvordan vi leser nyheter om andre land",
    ],
    publisert: null,
    status: "kommer",
    forfatter: "jan-sindre-heltne",
    hovedtema: "samfunn",
    undertemaer: ["politikk-og-styring", "makrookonomi"],
    stikkord: ["institusjoner", "vekst", "samfunn", "makroøkonomi"],
    bilde: null,
    youtube: null,
    spotify: null,
    varighet: "",
    fremhevet: false,
  },
];

module.exports = { BOKER_FORKLART };
