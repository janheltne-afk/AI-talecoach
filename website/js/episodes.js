/* =========================================================
   SPØRRETIMEN – episodedata
   =========================================================

   LEGG TIL NYE EPISODER HER – ingen HTML trenger å endres.

   Felter per episode:
   - id:          kort, unik tekst uten æøå/mellomrom (brukes til
                  stemmeknappen og lenker). MÅ være unik.
   - nummer:      episodenummer, eller null hvis ikke spilt inn ennå
   - tittel:      episodens tittel
   - gjest:       navn og kort tittel på gjesten ("" hvis ikke klart)
   - tema:        kort temamerke, f.eks. "Økonomi og investering"
   - dato:        "ÅÅÅÅ-MM-DD", eller null for "dato kommer"
   - varighet:    f.eks. "58 min" (kan stå tom "")
   - beskrivelse: 1–3 setninger om episoden
   - bilde:       sti til bilde, f.eks. "assets/ep-01.jpg",
                  eller null for gull-plassholder
   - kommende:    true hvis episoden ikke er publisert ennå
                  (kommende episoder får automatisk stemmeknapp)
   - lesMer:      valgfri lenke til mer info, eller null
   - spotify /
     youtube:     direktelenker til episoden, eller null for å bruke
                  hovedlenkene fra js/main.js

   Rekkefølge: kommende episoder vises i den rekkefølgen de står her,
   publiserte episoder sorteres automatisk med nyeste først.
   ========================================================= */

const EPISODES = [
  /* ---------- KOMMENDE: Økonomiserien ---------- */
  {
    id: "rich-dad-poor-dad",
    nummer: null,
    tittel: "Rich Dad Poor Dad – eiendeler, gjeld og pengene som jobber for deg",
    gjest: "Gjest ikke annonsert",
    tema: "Økonomi og investering",
    dato: null,
    varighet: "",
    beskrivelse:
      "Hva er egentlig forskjellen på en eiendel og en gjeld – og hvorfor blir så mange sittende fast i et lønnsmønster de aldri kommer ut av? Vi tar for oss tanken om å la pengene jobbe for deg, hvorfor boligen din kanskje ikke er investeringen du tror, og hvilken økonomikunnskap vi aldri fikk på skolen.",
    bilde: null,
    kommende: true,
    lesMer: "okonomiserien.html#rich-dad-poor-dad",
    spotify: null,
    youtube: null,
  },
  {
    id: "richest-man-in-babylon",
    nummer: null,
    tittel: "The Richest Man in Babylon – betal deg selv først",
    gjest: "Gjest ikke annonsert",
    tema: "Økonomi og investering",
    dato: null,
    varighet: "",
    beskrivelse:
      "«Betal deg selv først» høres banalt ut, men er kjernen i noen av de eldste sparerådene vi har. Vi går gjennom de enkle prinsippene om å leve under evne, bygge kapital sakte og beskytte den mot tap – og tester om de fortsatt holder i norsk privatøkonomi.",
    bilde: null,
    kommende: true,
    lesMer: "okonomiserien.html#richest-man-in-babylon",
    spotify: null,
    youtube: null,
  },
  {
    id: "the-intelligent-investor",
    nummer: null,
    tittel: "The Intelligent Investor – sikkerhetsmargin og et humørsykt marked",
    gjest: "Gjest ikke annonsert",
    tema: "Økonomi og investering",
    dato: null,
    varighet: "",
    beskrivelse:
      "Forskjellen på å investere og å spekulere, og hvorfor temperament slår intelligens på børsen. Vi snakker om sikkerhetsmargin, hvordan markedet oppfører seg som en humørsyk forretningspartner, og hva det betyr for deg som sparer i fond og aksjer over tid.",
    bilde: null,
    kommende: true,
    lesMer: "okonomiserien.html#the-intelligent-investor",
    spotify: null,
    youtube: null,
  },
  {
    id: "psychology-of-money",
    nummer: null,
    tittel: "The Psychology of Money – flaks, risiko og hva som er «nok»",
    gjest: "Gjest ikke annonsert",
    tema: "Økonomi og investering",
    dato: null,
    varighet: "",
    beskrivelse:
      "Hvorfor tar vi så dårlige pengebeslutninger selv når vi vet bedre? Om flaks og risiko, renters rente som den mest undervurderte kraften i økonomi, og hvorfor «nok» er et av de vanskeligste begrepene å definere for seg selv.",
    bilde: null,
    kommende: true,
    lesMer: "okonomiserien.html#psychology-of-money",
    spotify: null,
    youtube: null,
  },
  {
    id: "thinking-fast-and-slow",
    nummer: null,
    tittel: "Thinking, Fast and Slow – tankefellene som koster deg penger",
    gjest: "Gjest ikke annonsert",
    tema: "Økonomi og psykologi",
    dato: null,
    varighet: "",
    beskrivelse:
      "Hjernen tar snarveier, og de koster deg penger. Vi ser på tapsaversjon, ankereffekten og overdreven selvtillit – og hvordan disse tankefellene styrer alt fra boligkjøp og lønnsforhandling til hvorfor du ikke får solgt aksjen som har falt.",
    bilde: null,
    kommende: true,
    lesMer: "okonomiserien.html#thinking-fast-and-slow",
    spotify: null,
    youtube: null,
  },
  {
    id: "principles",
    nummer: null,
    tittel: "Principles – beslutninger satt i system",
    gjest: "Gjest ikke annonsert",
    tema: "Økonomi og ledelse",
    dato: null,
    varighet: "",
    beskrivelse:
      "Hva skjer når du behandler beslutninger som et system i stedet for magefølelse? Om å lære av egne feil satt i system, radikal åpenhet, risikospredning – og hva som skiller gode valg fra ren flaks når innsatsen er høy.",
    bilde: null,
    kommende: true,
    lesMer: "okonomiserien.html#principles",
    spotify: null,
    youtube: null,
  },

  /* ---------- KOMMENDE: øvrige ---------- */
  {
    id: "kunstig-intelligens-jobben",
    nummer: null,
    tittel: "Kunstig intelligens – hva betyr det for jobben din?",
    gjest: "Gjestenavn Etternavn, teknologirådgiver",
    tema: "Teknologi og arbeidsliv",
    dato: null,
    varighet: "",
    beskrivelse:
      "Hva skjer med norske arbeidsplasser når kunstig intelligens tar over rutineoppgavene? En samtale om muligheter, uro og hva som faktisk er verdt å lære seg nå. (Plassholder – bytt ut med ekte episode.)",
    bilde: null,
    kommende: true,
    lesMer: null,
    spotify: null,
    youtube: null,
  },

  /* ---------- PUBLISERTE ---------- */
  {
    id: "fra-fjelltopp-til-styrerom",
    nummer: 3,
    tittel: "Fra fjelltopp til styrerom",
    gjest: "Gjestenavn Etternavn, gründer og friluftsentusiast",
    tema: "Næringsliv og friluftsliv",
    dato: "2026-07-08",
    varighet: "54 min",
    beskrivelse:
      "Om å bygge selskap med samme tålmodighet som en lang fjelltur – og hvorfor de beste beslutningene sjelden tas på kontoret. Med «Dyrt eller verdt det?» om turutstyr. (Plassholder – bytt ut med ekte episode.)",
    bilde: null,
    kommende: false,
    lesMer: null,
    spotify: null,
    youtube: null,
  },
  {
    id: "myter-om-psykisk-helse",
    nummer: 2,
    tittel: "Myter om psykisk helse – hva sier fagfolkene?",
    gjest: "Gjestenavn Etternavn, psykolog",
    tema: "Helse og psykologi",
    dato: "2026-06-24",
    varighet: "61 min",
    beskrivelse:
      "En psykolog rydder opp i det vi tror vi vet om stress, søvn og terapi. I «Myte eller fakta» får påstandene fra sosiale medier gjennomgå. (Plassholder – bytt ut med ekte episode.)",
    bilde: null,
    kommende: false,
    lesMer: null,
    spotify: null,
    youtube: null,
  },
  {
    id: "premiere",
    nummer: 1,
    tittel: "Premiere: Derfor lager vi Spørretimen",
    gjest: "Jan Sindre Heltne, programleder",
    tema: "Om podcasten",
    dato: "2026-06-10",
    varighet: "42 min",
    beskrivelse:
      "I den aller første episoden forteller Jan Sindre om idéen bak Spørretimen, hvorfor gode spørsmål slår gode svar – og hva du kan vente deg fremover. (Plassholder – bytt ut med ekte episode.)",
    bilde: null,
    kommende: false,
    lesMer: null,
    spotify: null,
    youtube: null,
  },
];

/* =========================================================
   Rendering og stemmefunksjon – trenger normalt ikke endres
   ========================================================= */

const STEMME_LAGER = "sporretimen-stemmer";

function lesStemmer() {
  try {
    return JSON.parse(localStorage.getItem(STEMME_LAGER)) || {};
  } catch (e) {
    /* localStorage kan være blokkert (privat nettleservindu e.l.) */
    return {};
  }
}

function lagreStemmer(stemmer) {
  try {
    localStorage.setItem(STEMME_LAGER, JSON.stringify(stemmer));
  } catch (e) {
    /* Ignorer – stemmen gjelder da kun for denne økten */
  }
}

function formaterDato(isoDato) {
  const dato = new Date(isoDato + "T12:00:00");
  return dato.toLocaleDateString("nb-NO", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function escapeHtml(tekst) {
  return String(tekst)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function coverMarkup(ep) {
  if (ep.bilde) {
    return (
      '<img src="' +
      escapeHtml(ep.bilde) +
      '" alt="Episodebilde: ' +
      escapeHtml(ep.tittel) +
      '" loading="lazy">'
    );
  }
  /* Gull-plassholder med spørsmålstegn */
  return (
    '<svg class="cover-mark" viewBox="0 0 64 64" fill="none" aria-hidden="true">' +
    '<circle cx="32" cy="32" r="29" stroke="currentColor" stroke-width="2"/>' +
    '<text x="32" y="44" text-anchor="middle" font-family="Georgia, serif" font-size="34" fill="currentColor">?</text>' +
    "</svg>"
  );
}

function metaMarkup(ep) {
  const deler = [];

  if (ep.kommende) {
    deler.push('<span class="badge">Kommer</span>');
  } else if (ep.nummer !== null) {
    deler.push("<span>Episode " + ep.nummer + "</span>");
  }

  if (ep.tema) deler.push("<span>" + escapeHtml(ep.tema) + "</span>");
  if (ep.dato) deler.push("<span>" + formaterDato(ep.dato) + "</span>");
  if (ep.varighet) deler.push("<span>" + escapeHtml(ep.varighet) + "</span>");

  return deler.join('<span class="sep">◆</span>');
}

function lenkeMarkup(ep) {
  if (ep.kommende) {
    const lesMer = ep.lesMer
      ? '<a href="' + escapeHtml(ep.lesMer) + '">Les mer om episoden</a>'
      : '<span class="episode-status">Publiseres senere</span>';

    return (
      lesMer +
      '<button type="button" class="vote-btn" data-stemme-id="' +
      escapeHtml(ep.id) +
      '" data-stemme-tittel="' +
      escapeHtml(ep.tittel) +
      '" aria-pressed="false">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">' +
      '<path d="M7 11v9H4a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1h3zm0 0 4.5-8a2.5 2.5 0 0 1 2.4 3.2L13 9h5.6a2 2 0 0 1 1.95 2.45l-1.4 6A2 2 0 0 1 17.2 19H7"/>' +
      "</svg>" +
      '<span class="vote-label">Jeg vil høre denne</span>' +
      "</button>"
    );
  }

  const spotifyUrl = ep.spotify || SITE_CONFIG.SPOTIFY_URL;
  const youtubeUrl = ep.youtube || SITE_CONFIG.YOUTUBE_URL;

  return (
    '<a href="' +
    escapeHtml(spotifyUrl) +
    '" target="_blank" rel="noopener noreferrer">' +
    '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.5 17.3a.75.75 0 0 1-1.03.25c-2.82-1.72-6.36-2.11-10.54-1.16a.75.75 0 1 1-.33-1.46c4.56-1.04 8.48-.59 11.64 1.34.36.22.47.68.26 1.03zm1.47-3.27a.94.94 0 0 1-1.29.31c-3.22-1.98-8.14-2.56-11.95-1.4a.94.94 0 1 1-.55-1.79c4.36-1.32 9.78-.68 13.48 1.6.44.27.58.84.31 1.28zm.13-3.4C15.24 8.33 8.88 8.12 5.19 9.24a1.13 1.13 0 1 1-.65-2.15c4.24-1.29 11.28-1.04 15.72 1.6a1.13 1.13 0 0 1-1.16 1.94z"/></svg>' +
    "Spotify</a>" +
    '<a href="' +
    escapeHtml(youtubeUrl) +
    '" target="_blank" rel="noopener noreferrer">' +
    '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.12-2.13C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.52A3 3 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3 3 0 0 0 2.12 2.13c1.87.52 9.38.52 9.38.52s7.5 0 9.38-.52a3 3 0 0 0 2.12-2.13A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8zM9.6 15.6V8.4L15.8 12l-6.2 3.6z"/></svg>' +
    "YouTube</a>"
  );
}

function episodeCard(ep) {
  return (
    '<article class="episode-card" id="episode-' +
    escapeHtml(ep.id) +
    '">' +
    '<div class="episode-cover">' +
    coverMarkup(ep) +
    "</div>" +
    '<div class="episode-body">' +
    '<div class="episode-meta">' +
    metaMarkup(ep) +
    "</div>" +
    "<h3>" +
    escapeHtml(ep.tittel) +
    "</h3>" +
    (ep.gjest
      ? '<p class="episode-guest">Gjest: ' + escapeHtml(ep.gjest) + "</p>"
      : "") +
    '<p class="episode-desc">' +
    escapeHtml(ep.beskrivelse) +
    "</p>" +
    '<div class="episode-links">' +
    lenkeMarkup(ep) +
    "</div>" +
    "</div>" +
    "</article>"
  );
}

/* Kommende i oppført rekkefølge, publiserte med nyeste først */
const kommendeEpisoder = EPISODES.filter((ep) => ep.kommende);
const publiserteEpisoder = EPISODES.filter((ep) => !ep.kommende).sort(
  (a, b) => (b.nummer || 0) - (a.nummer || 0)
);

function fyll(velger, liste) {
  const element = document.querySelector(velger);
  if (element && liste.length) {
    element.innerHTML = liste.map(episodeCard).join("");
  }
  return element;
}

/* episoder.html – delt i to seksjoner */
fyll("#episodeliste-kommende", kommendeEpisoder);
fyll("#episodeliste-publisert", publiserteEpisoder);

/* Forsiden – de 6 mest aktuelle: kommende først, så nyeste publiserte */
fyll("#episodeliste-forside", [...kommendeEpisoder, ...publiserteEpisoder].slice(0, 6));

/* ---------- Stemmeknapper ----------
   Stemmen lagres i nettleseren din (localStorage). Har du satt opp
   STEMME_ENDEPUNKT i js/main.js, sendes stemmen også dit slik at
   Jan Sindre ser hvilke episoder folk ønsker seg mest. */

const avgitteStemmer = lesStemmer();

document.querySelectorAll(".vote-btn").forEach((knapp) => {
  const id = knapp.dataset.stemmeId;

  if (avgitteStemmer[id]) {
    knapp.classList.add("has-voted");
    knapp.setAttribute("aria-pressed", "true");
    knapp.querySelector(".vote-label").textContent = "Du har stemt";
  }

  knapp.addEventListener("click", () => {
    const stemmer = lesStemmer();
    const harStemt = Boolean(stemmer[id]);

    if (harStemt) {
      delete stemmer[id];
      knapp.classList.remove("has-voted");
      knapp.setAttribute("aria-pressed", "false");
      knapp.querySelector(".vote-label").textContent = "Jeg vil høre denne";
    } else {
      stemmer[id] = new Date().toISOString();
      knapp.classList.add("has-voted");
      knapp.setAttribute("aria-pressed", "true");
      knapp.querySelector(".vote-label").textContent = "Du har stemt";

      if (SITE_CONFIG.STEMME_ENDEPUNKT) {
        fetch(SITE_CONFIG.STEMME_ENDEPUNKT, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            episode: knapp.dataset.stemmeTittel,
            episodeId: id,
            tidspunkt: new Date().toISOString(),
          }),
        }).catch(() => {
          /* Stemmen er uansett lagret lokalt */
        });
      }
    }

    lagreStemmer(stemmer);
  });
});
