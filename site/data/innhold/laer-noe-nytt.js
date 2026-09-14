/* =========================================================
   SPØRRETIMEN FORKLART – Lær noe nytt
   =========================================================
   Litt lengre gjennomganger der vi tar oss tid til
   sammenhengene, ikke bare definisjonen.
   ========================================================= */

const LAER_NOE_NYTT = [
  {
    slug: "hva-kunstig-intelligens-faktisk-kan",
    serie: "sporretimen-forklart",
    format: "laer-noe-nytt",
    tittel: "Hva kunstig intelligens faktisk kan – og ikke kan",
    undertittel: "En nøktern gjennomgang uten hype",
    beskrivelse:
      "Språkmodeller er blitt allemannseie på kort tid. Her er hva teknologien faktisk gjør, hvor den er nyttig, hvor den svikter, og hva det betyr for vanlige arbeidsplasser.",
    ingress:
      "Kunstig intelligens diskuteres enten som en revolusjon eller som en boble. Sannheten er mindre dramatisk og mer nyttig: det er et verktøy som er uvanlig godt til noen ting og påfallende dårlig til andre.",
    kortForklart:
      "Dagens språkmodeller er trent på enorme mengder tekst til å forutsi hva som er sannsynlig å komme videre. Det gjør dem svært gode på språk, struktur og mønstre – og upålitelige på faktaspørsmål der de ikke har noe å slå opp i.",
    laeringspunkter: [
      "Hva en språkmodell faktisk gjør når den svarer",
      "Hvorfor modeller kan formulere seg overbevisende og likevel ta feil",
      "Hvilke oppgaver teknologien er reelt god på i dag",
      "Hvorfor mennesket i loopen fortsatt er avgjørende",
      "Hvordan man tenker om KI på egen arbeidsplass",
    ],
    brodtekst: [
      {
        tittel: "Mønstre, ikke forståelse",
        avsnitt: [
          "En språkmodell er trent på svært store mengder tekst, og oppgaven den er trent på er enkel å beskrive: gitt det som står så langt, hva er sannsynlig å komme videre? Gjennom å løse den oppgaven godt nok, har modellene tilegnet seg en imponerende evne til å håndtere språk, struktur, oversettelse og oppsummering.",
          "Det er verdt å merke seg hva dette ikke er. Modellen slår ikke opp i en database når den svarer, og den har ingen indre sjekk mot virkeligheten. Den produserer det som ser riktig ut, basert på mønstre. Som regel er det som ser riktig ut også riktig – men ikke alltid, og feilen kommer i samme selvsikre tone som alt annet.",
        ],
      },
      {
        tittel: "Der teknologien er reelt nyttig",
        avsnitt: [
          "Modellene er gode på oppgaver der språk er selve arbeidet: å oppsummere lange dokumenter, omformulere, strukturere rotete notater, lage utkast, oversette og forklare noe på et enklere nivå.",
          "De er også nyttige som sparringpartner i en tidlig fase, der poenget ikke er å få riktig svar, men å komme raskere til en liste med muligheter du selv vurderer.",
          "Felles for de gode brukstilfellene er at det finnes et menneske som kan vurdere resultatet. Der du selv kan se om svaret holder, er teknologien en tidsbesparelse. Der du ikke kan det, er den en risiko.",
        ],
      },
      {
        tittel: "Der den svikter",
        avsnitt: [
          "Den mest kjente svakheten er at modeller kan finne på ting: oppgi kilder som ikke finnes, tall som ikke stemmer, eller detaljer som høres plausible ut. Dette omtales gjerne som hallusinering, og det er ikke en feil som er luket bort, men en konsekvens av hvordan teknologien virker.",
          "I tillegg arver modellene skjevheter fra materialet de er trent på, og de er dårlige til å vite hva de ikke vet. En modell sier sjelden «dette er jeg usikker på» med mindre den er bedt om det.",
          "For virksomheter kommer også et personvernspørsmål: hva slags informasjon legges inn i verktøyet, hvor behandles den, og hva sier avtalen om videre bruk?",
        ],
      },
      {
        tittel: "Hva det betyr for arbeidsplassen",
        avsnitt: [
          "Erfaringen så langt tyder på at teknologien sjelden fjerner hele jobber, men ofte endrer sammensetningen av oppgaver i dem. Den delen av arbeidet som består i å produsere førsteutkast, krymper. Den delen som består i å vurdere, prioritere og stå ansvarlig, vokser.",
          "Praktisk betyr det at de mest verdifulle ferdighetene fremover neppe er å bruke et bestemt verktøy, men å kunne vurdere om et resultat er godt nok – altså fagkunnskapen som gjør deg i stand til å se når svaret er feil.",
        ],
      },
    ],
    begreper: [
      {
        term: "Språkmodell",
        forklaring:
          "En modell trent på store tekstmengder til å forutsi sannsynlig fortsettelse av en tekst.",
      },
      {
        term: "Hallusinering",
        forklaring:
          "At modellen produserer innhold som virker troverdig, men som ikke stemmer.",
      },
      {
        term: "Menneske i loopen",
        forklaring:
          "At et menneske vurderer og godkjenner resultatet før det brukes til noe som betyr noe.",
      },
    ],
    kilder: [
      {
        tittel: "Veiledning om kunstig intelligens og personvern",
        utgiver: "Datatilsynet",
        url: "https://www.datatilsynet.no",
      },
    ],
    publisert: "2026-09-04",
    status: "publisert",
    forfatter: "jan-sindre-heltne",
    hovedtema: "teknologi-og-ai",
    undertemaer: ["kunstig-intelligens", "fremtidens-arbeidsliv"],
    stikkord: ["KI", "AI", "språkmodell", "arbeidsliv"],
    bilde: null,
    youtube: null,
    spotify: null,
    varighet: "",
    fremhevet: true,
  },

  {
    slug: "slik-fungerer-hukommelsen",
    serie: "sporretimen-forklart",
    format: "laer-noe-nytt",
    tittel: "Slik fungerer hukommelsen",
    undertittel: "Hvorfor du glemmer – og hva som faktisk hjelper",
    beskrivelse:
      "Hukommelse er ikke et arkivskap. Her er hvordan minner dannes og hentes fram, hvorfor vi glemmer så raskt, og hvilke læringsmetoder som har best støtte i forskningen.",
    ingress:
      "De fleste av oss lærte aldri hvordan man lærer. Vi leste om igjen, streket under og håpet det satt. Forskningen på hukommelse peker ganske entydig på at det finnes bedre måter.",
    kortForklart:
      "Minner svekkes raskt hvis de ikke brukes. Det som best motvirker glemsel er å hente fram informasjonen aktivt, og å fordele repetisjonene over tid i stedet for å ta alt på én gang.",
    laeringspunkter: [
      "Forskjellen på å kjenne igjen noe og å kunne hente det fram",
      "Hvorfor gjenlesing føles effektivt uten å være det",
      "Hva aktiv gjenhenting er, og hvorfor det virker",
      "Hvorfor pauser mellom repetisjonene er en fordel, ikke sløsing",
      "Hvordan søvn påvirker det du har lært",
    ],
    brodtekst: [
      {
        tittel: "Gjenkjenning er ikke kunnskap",
        avsnitt: [
          "Når du leser et kapittel for tredje gang, føles stoffet kjent. Den følelsen av flyt tolker hjernen som at du kan det. Men gjenkjenning og gjenhenting er to forskjellige ting: å kjenne igjen et svar når du ser det, er langt lettere enn å produsere det fra ingenting.",
          "Det er denne forskjellen som gjør at mange opplever å forstå alt under lesingen, og likevel stå fast på eksamen. Metoden som føltes best, var den som testet deg minst.",
        ],
      },
      {
        tittel: "Aktiv gjenhenting",
        avsnitt: [
          "Den enkeltmetoden som har bredest støtte i forskningen, er å hente fram stoffet aktivt: lukk boka og gjenfortell, svar på spørsmål, forklar det for noen andre. Selve anstrengelsen med å lete fram svaret er det som styrker minnet.",
          "Poenget er ikke å teste hva du kan. Poenget er at testingen i seg selv er læring. Det føles vanskeligere enn å lese om igjen, og det er nettopp derfor det virker.",
        ],
      },
      {
        tittel: "Fordel repetisjonene",
        avsnitt: [
          "Å lese alt kvelden før virker – i noen timer. Fordeler du den samme tiden over flere dager, husker du langt mer, langt lenger.",
          "Grunnen er at litt glemsel mellom øktene er en fordel. Når du må jobbe for å hente fram noe du nesten har glemt, styrkes minnet mer enn når du repeterer noe du akkurat leste. Det er ubehagelig, men det er der læringen skjer.",
        ],
      },
      {
        tittel: "Søvn og konsolidering",
        avsnitt: [
          "Mye av bearbeidingen av det du har lært skjer mens du sover. Kutter du søvn for å lese mer, bytter du ofte bort selve prosessen som fester kunnskapen.",
          "Praktisk betyr det at en kortere økt etterfulgt av en normal natts søvn som regel slår en lang nattlesing – både for hukommelsen og for evnen til å bruke kunnskapen dagen etter.",
        ],
      },
    ],
    begreper: [
      {
        term: "Aktiv gjenhenting",
        forklaring:
          "Å hente fram informasjon fra minnet uten å se på kilden. Styrker minnet mer enn gjenlesing.",
      },
      {
        term: "Distribuert repetisjon",
        forklaring:
          "Å fordele læringen over tid i stedet for å samle alt i én økt.",
      },
      {
        term: "Konsolidering",
        forklaring:
          "Prosessen der ferske minner stabiliseres, i stor grad under søvn.",
      },
    ],
    kilder: [
      {
        tittel: "Forskning på læring og undervisning",
        utgiver: "Utdanningsdirektoratet",
        url: "https://www.udir.no",
      },
    ],
    publisert: "2026-08-21",
    status: "publisert",
    forfatter: "jan-sindre-heltne",
    hovedtema: "laering",
    undertemaer: ["hukommelse", "studieteknikk", "fokus"],
    stikkord: ["hukommelse", "læring", "studieteknikk", "søvn"],
    bilde: null,
    youtube: null,
    spotify: null,
    varighet: "",
    fremhevet: false,
  },
];

module.exports = { LAER_NOE_NYTT };
