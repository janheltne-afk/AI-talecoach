/* =========================================================
   SPØRRETIMEN – episodedata
   =========================================================

   LEGG TIL NYE EPISODER HER – ingen HTML trenger å endres.

   Kopier en av blokkene under og fyll inn:
   - nummer:     episodenummer (heltall) – nyeste vises først
   - tittel:     episodens tittel
   - gjest:      navn og kort tittel på gjesten
   - dato:       "ÅÅÅÅ-MM-DD" (vises som norsk dato)
   - varighet:   f.eks. "58 min" (kan stå tom "")
   - beskrivelse: 1–3 setninger om episoden
   - bilde:      sti til episodebilde, f.eks. "assets/ep-01.jpg"
                 – eller null for gull-plassholder
   - kommende:   true hvis episoden ikke er publisert ennå
   - spotify / youtube: direktelenker til episoden,
                 eller null for å bruke hovedlenkene fra main.js
   ========================================================= */

const EPISODES = [
  {
    nummer: 4,
    tittel: "Kunstig intelligens – hva betyr det for jobben din?",
    gjest: "Gjestenavn Etternavn, teknologirådgiver",
    dato: "2026-08-05",
    varighet: "",
    beskrivelse:
      "Hva skjer med norske arbeidsplasser når kunstig intelligens tar over rutineoppgavene? En samtale om muligheter, uro og hva som faktisk er verdt å lære seg nå. (Plassholder – bytt ut med ekte episode.)",
    bilde: null,
    kommende: true,
    spotify: null,
    youtube: null,
  },
  {
    nummer: 3,
    tittel: "Fra fjelltopp til styrerom",
    gjest: "Gjestenavn Etternavn, gründer og friluftsentusiast",
    dato: "2026-07-08",
    varighet: "54 min",
    beskrivelse:
      "Om å bygge selskap med samme tålmodighet som en lang fjelltur – og hvorfor de beste beslutningene sjelden tas på kontoret. Med «Dyrt eller verdt det?» om turutstyr. (Plassholder – bytt ut med ekte episode.)",
    bilde: null,
    kommende: false,
    spotify: null,
    youtube: null,
  },
  {
    nummer: 2,
    tittel: "Myter om psykisk helse – hva sier fagfolkene?",
    gjest: "Gjestenavn Etternavn, psykolog",
    dato: "2026-06-24",
    varighet: "61 min",
    beskrivelse:
      "En psykolog rydder opp i det vi tror vi vet om stress, søvn og terapi. I «Myte eller fakta» får påstandene fra sosiale medier gjennomgå. (Plassholder – bytt ut med ekte episode.)",
    bilde: null,
    kommende: false,
    spotify: null,
    youtube: null,
  },
  {
    nummer: 1,
    tittel: "Premiere: Derfor lager vi Spørretimen",
    gjest: "Jan Sindre Heltne, programleder",
    dato: "2026-06-10",
    varighet: "42 min",
    beskrivelse:
      "I den aller første episoden forteller Jan Sindre om idéen bak Spørretimen, hvorfor gode spørsmål slår gode svar – og hva du kan vente deg fremover. (Plassholder – bytt ut med ekte episode.)",
    bilde: null,
    kommende: false,
    spotify: null,
    youtube: null,
  },
];

/* =========================================================
   Rendering – trenger normalt ikke endres
   ========================================================= */

function formaterDato(isoDato) {
  const dato = new Date(isoDato + "T12:00:00");
  return dato.toLocaleDateString("nb-NO", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function coverMarkup(ep) {
  if (ep.bilde) {
    return '<img src="' + ep.bilde + '" alt="Episodebilde: ' + ep.tittel + '">';
  }
  /* Gull-plassholder med spørsmålstegn */
  return (
    '<svg class="cover-mark" viewBox="0 0 64 64" fill="none" aria-hidden="true">' +
    '<circle cx="32" cy="32" r="29" stroke="currentColor" stroke-width="2"/>' +
    '<text x="32" y="44" text-anchor="middle" font-family="Georgia, serif" font-size="34" fill="currentColor">?</text>' +
    "</svg>"
  );
}

function episodeCard(ep) {
  const spotifyUrl = ep.spotify || SITE_CONFIG.SPOTIFY_URL;
  const youtubeUrl = ep.youtube || SITE_CONFIG.YOUTUBE_URL;

  const meta = ep.kommende
    ? '<span class="badge">Kommer</span><span class="sep">◆</span><span>' +
      formaterDato(ep.dato) +
      "</span>"
    : "<span>Episode " +
      ep.nummer +
      '</span><span class="sep">◆</span><span>' +
      formaterDato(ep.dato) +
      "</span>" +
      (ep.varighet
        ? '<span class="sep">◆</span><span>' + ep.varighet + "</span>"
        : "");

  const lenker = ep.kommende
    ? '<span style="font-size:0.85rem;color:var(--text-muted);">Publiseres snart</span>'
    : '<a href="' +
      spotifyUrl +
      '" target="_blank" rel="noopener noreferrer">' +
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.5 17.3a.75.75 0 0 1-1.03.25c-2.82-1.72-6.36-2.11-10.54-1.16a.75.75 0 1 1-.33-1.46c4.56-1.04 8.48-.59 11.64 1.34.36.22.47.68.26 1.03zm1.47-3.27a.94.94 0 0 1-1.29.31c-3.22-1.98-8.14-2.56-11.95-1.4a.94.94 0 1 1-.55-1.79c4.36-1.32 9.78-.68 13.48 1.6.44.27.58.84.31 1.28zm.13-3.4C15.24 8.33 8.88 8.12 5.19 9.24a1.13 1.13 0 1 1-.65-2.15c4.24-1.29 11.28-1.04 15.72 1.6a1.13 1.13 0 0 1-1.16 1.94z"/></svg>' +
      "Spotify</a>" +
      '<a href="' +
      youtubeUrl +
      '" target="_blank" rel="noopener noreferrer">' +
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.12-2.13C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.52A3 3 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3 3 0 0 0 2.12 2.13c1.87.52 9.38.52 9.38.52s7.5 0 9.38-.52a3 3 0 0 0 2.12-2.13A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8zM9.6 15.6V8.4L15.8 12l-6.2 3.6z"/></svg>' +
      "YouTube</a>";

  return (
    '<article class="episode-card">' +
    '<div class="episode-cover">' +
    coverMarkup(ep) +
    "</div>" +
    '<div class="episode-body">' +
    '<div class="episode-meta">' +
    meta +
    "</div>" +
    "<h3>" +
    ep.tittel +
    "</h3>" +
    '<p class="episode-guest">Gjest: ' +
    ep.gjest +
    "</p>" +
    '<p class="episode-desc">' +
    ep.beskrivelse +
    "</p>" +
    '<div class="episode-links">' +
    lenker +
    "</div>" +
    "</div>" +
    "</article>"
  );
}

/* Sorter nyeste først */
const sorterteEpisoder = [...EPISODES].sort((a, b) => b.nummer - a.nummer);

/* Full episodeliste (episoder.html) */
const fullListe = document.querySelector("#episodeliste");
if (fullListe) {
  fullListe.innerHTML = sorterteEpisoder.map(episodeCard).join("");
}

/* Utdrag på forsiden – de 3 nyeste */
const forsideListe = document.querySelector("#episodeliste-forside");
if (forsideListe) {
  forsideListe.innerHTML = sorterteEpisoder.slice(0, 3).map(episodeCard).join("");
}
