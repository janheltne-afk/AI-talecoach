/* =========================================================
   SPØRRETIMEN – forsiden
   ========================================================= */

const { SITE } = require("../data/site");
const { SERIER, TEMAER } = require("../data/taksonomi");
const { INTERESSETEMAER } = require("../data/interessetemaer");
const { FOREDRAG } = require("../data/foredrag");
const { finnPerson } = require("../data/personer");
const I = require("../data/innhold");
const { side, PERSON_ID, ORG_ID } = require("../lib/layout");
const K = require("../lib/komponenter");
const { esc } = require("../lib/html");

function render() {
  const person = finnPerson("jan-sindre-heltne");

  const nyeste = I.nyesteForst(I.publiserte()).slice(0, 4);
  const populaert = I.populaert(I.INNHOLD, 3);
  const samtaler = I.nyesteForst(I.forSerie("sporretimen")).slice(0, 3);
  const forklart = I.nyesteForst(I.forSerie("sporretimen-forklart")).slice(0, 6);
  const sisteEpisode = I.nyesteForst(I.publiserte())[0];

  /* ---------- Hero ---------- */
  const hero = `    <section class="hero">
      <div class="container">
        <img class="hero-logo" src="/assets/logo-sporretimen-gull.svg" alt="Spørretimen" width="560" height="96">
        <h1 class="hero-tittel">${esc(SITE.slagord)}</h1>
        <p class="intro">${esc(SITE.beskrivelse)}</p>
        <div class="platform-buttons">
          <a class="btn btn-primary" href="${esc(sisteEpisode ? sisteEpisode.url : "/samtaler/")}">Se siste episode</a>
          <a class="btn btn-ghost" href="/forklart/">Utforsk Forklart</a>
        </div>
      </div>
    </section>`;

  /* ---------- Nyeste ---------- */
  const nyesteSeksjon = `    <section class="section section-alt" aria-labelledby="nyeste-tittel">
      <div class="container">
        ${K.seksjonHode({
          stikktittel: "Nyeste",
          tittel: "Sist ut fra Spørretimen",
          ingress:
            "Nytt innhold fra begge sporene – lange samtaler og korte forklaringer.",
          senter: true,
          id: "nyeste-tittel",
        })}
        ${K.kortListe(nyeste, { klasse: "grid grid-4" })}
      </div>
    </section>`;

  /* ---------- To podkaster, ett univers ---------- */
  const serieKort = [SERIER.sporretimen, SERIER["sporretimen-forklart"]]
    .map(
      (s) => `<article class="serie-kort serie-${s.slug === "sporretimen" ? "samtaler" : "forklart"}">
          <p class="serie-navn">${esc(s.navn)}</p>
          <h3>${esc(s.undertittel)}</h3>
          <p>${esc(s.beskrivelse)}</p>
          <a class="btn btn-ghost" href="${s.url}">${esc(s.cta)}</a>
        </article>`
    )
    .join("\n        ");

  const universSeksjon = `    <section class="section" aria-labelledby="univers-tittel">
      <div class="container">
        ${K.seksjonHode({
          stikktittel: "To spor",
          tittel: "To podkaster – ett univers",
          ingress:
            "Samme nysgjerrighet, to måter å jobbe på. Den ene tar tiden som trengs med et menneske. Den andre tar tiden som trengs med en idé.",
          senter: true,
          id: "univers-tittel",
        })}
        <div class="grid grid-2 serie-grid">
        ${serieKort}
        </div>
      </div>
    </section>`;

  /* ---------- Temaer ---------- */
  const temaSeksjon = `    <section class="section section-alt" aria-labelledby="temaer-tittel">
      <div class="container">
        ${K.seksjonHode({
          stikktittel: "Utforsk",
          tittel: "Temaer",
          ingress:
            "Innholdet er sortert etter fagområde, slik at du kan grave deg ned i det du faktisk vil forstå bedre.",
          senter: true,
          id: "temaer-tittel",
        })}
        <div class="grid grid-3">
        ${TEMAER.map((t) => K.temaKort(t, { visUndertemaer: false })).join("\n        ")}
        </div>
        <p class="text-center mt-3"><a class="btn btn-ghost" href="/temaer/">Se alle temaer og undertemaer</a></p>
      </div>
    </section>`;

  /* ---------- Populært ---------- */
  const populaertSeksjon = `    <section class="section" aria-labelledby="populaert-tittel">
      <div class="container">
        ${K.seksjonHode({
          stikktittel: "Populært akkurat nå",
          tittel: "Mest lest og hørt",
          ingress:
            "Innholdet som får mest oppmerksomhet om dagen.",
          id: "populaert-tittel",
        })}
        ${K.kortListe(populaert)}
      </div>
    </section>`;

  /* ---------- Samtaler ---------- */
  const samtalerSeksjon = `    <section class="section section-alt" aria-labelledby="samtaler-tittel">
      <div class="container">
        ${K.seksjonHode({
          stikktittel: "Spørretimen",
          tittel: "Samtalene",
          ingress: SERIER.sporretimen.beskrivelse,
          id: "samtaler-tittel",
        })}
        ${K.kortListe(samtaler)}
        <p class="text-center mt-3"><a class="btn btn-ghost" href="/samtaler/">Se alle samtaler</a></p>
      </div>
    </section>`;

  /* ---------- Forklart ---------- */
  const forklartSeksjon = `    <section class="section" aria-labelledby="forklart-tittel">
      <div class="container">
        ${K.seksjonHode({
          stikktittel: "Spørretimen Forklart",
          tittel: "Ideene",
          ingress: SERIER["sporretimen-forklart"].beskrivelse,
          id: "forklart-tittel",
        })}
        ${K.kortListe(forklart)}
        <p class="text-center mt-3"><a class="btn btn-ghost" href="/forklart/">Utforsk Forklart</a></p>
      </div>
    </section>`;

  /* ---------- Hva vil du lære mer om? ---------- */
  const interesseKort = INTERESSETEMAER.map(
    (t) => `<article class="interesse-kort">
          <h3>${esc(t.tittel)}</h3>
          <p>${esc(t.beskrivelse)}</p>
          ${K.interesseKnapp({
            type: "topic",
            id: t.id,
            tittel: t.tittel,
            tekst: "Jeg vil høre mer",
          })}
        </article>`
  ).join("\n        ");

  const interesseSeksjon = `    <section class="section section-alt" aria-labelledby="interesse-tittel">
      <div class="container">
        ${K.seksjonHode({
          stikktittel: "Din stemme",
          tittel: "Hva vil du lære mer om?",
          ingress:
            "Vi tester stadig nye temaer. Er interessen stor nok, utvikles enkelte temaer videre til lengre episoder, serier, kurs eller foredrag.",
          senter: true,
          id: "interesse-tittel",
        })}
        <div class="grid grid-3">
        ${interesseKort}
        </div>
      </div>
    </section>`;

  /* ---------- Jan Sindre ---------- */
  const profilSeksjon = `    <section class="section" aria-labelledby="profil-tittel">
      <div class="container two-col">
        <div>
          <span class="eyebrow">Programleder</span>
          <h2 id="profil-tittel">${esc(person.navn)}</h2>
          <div class="divider" aria-hidden="true"><span></span></div>
          <p class="lead">${esc(person.rolle)}</p>
          <p>${esc(person.kort)}</p>
          <p><a class="btn btn-ghost" href="${person.url}">Les mer</a></p>
        </div>
        <figure class="portrait-frame">
          ${
            person.bilde
              ? `<img src="${esc(person.bilde)}" alt="${esc(person.navn)}">`
              : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/></svg>
          <figcaption>Portrett kommer</figcaption>`
          }
        </figure>
      </div>
    </section>`;

  /* ---------- Foredrag ---------- */
  const foredragSeksjon = `    <section class="section section-alt" aria-labelledby="foredrag-tittel">
      <div class="container">
        ${K.seksjonHode({
          stikktittel: "På sikt",
          tittel: "Foredrag og samarbeid",
          ingress:
            "Noen av temaene som utforskes gjennom Spørretimen utvikles videre til foredrag og presentasjoner for bedrifter og arrangementer.",
          senter: true,
          id: "foredrag-tittel",
        })}
        <ul class="topic-list sentrert">
          ${FOREDRAG.map((f) => `<li><a href="/foredrag/#${esc(f.slug)}">${esc(f.tittel)}</a></li>`).join("\n          ")}
        </ul>
        <p class="text-center mt-3"><a class="btn btn-ghost" href="/foredrag/">Utforsk foredrag</a></p>
      </div>
    </section>`;

  /* ---------- Structured data ---------- */
  const schema = [
    {
      "@type": "PodcastSeries",
      "@id": `${SITE.domene}/#podcast`,
      name: SITE.navn,
      url: SITE.domene + "/",
      description: SITE.beskrivelse,
      inLanguage: SITE.sprak,
      image: `${SITE.domene}/assets/og-image.png`,
      author: { "@id": PERSON_ID },
      publisher: { "@id": ORG_ID },
    },
    {
      "@type": "CollectionPage",
      "@id": `${SITE.domene}/#forside`,
      url: SITE.domene + "/",
      name: SITE.navn,
      description: SITE.beskrivelse,
      isPartOf: { "@id": `${SITE.domene}/#nettsted` },
      about: TEMAER.map((t) => ({
        "@type": "Thing",
        name: t.navn,
        url: `${SITE.domene}/temaer/${t.slug}/`,
      })),
    },
  ];

  return side({
    tittel: SITE.navn,
    beskrivelse: SITE.beskrivelse,
    sti: "/",
    schema,
    innhold: [
      hero,
      nyesteSeksjon,
      universSeksjon,
      temaSeksjon,
      populaertSeksjon,
      samtalerSeksjon,
      forklartSeksjon,
      interesseSeksjon,
      profilSeksjon,
      foredragSeksjon,
    ].join("\n\n"),
  });
}

module.exports = { render };
