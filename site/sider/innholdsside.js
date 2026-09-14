/* =========================================================
   SPØRRETIMEN – individuell innholdsside
   =========================================================
   Brukes både for samtaler (/samtaler/<slug>/) og for alt i
   Forklart (/forklart/<slug>/). Oppbygningen følger samme
   mal, men feltene som er tomme hoppes over.
   ========================================================= */

const { SITE } = require("../data/site");
const { FOREDRAG } = require("../data/foredrag");
const { finnPerson } = require("../data/personer");
const I = require("../data/innhold");
const { side, ORG_ID, PERSON_ID } = require("../lib/layout");
const K = require("../lib/komponenter");
const { esc, formaterDato, kort } = require("../lib/html");

/* Foredrag som dekker samme fagområde som innholdet */
function relaterteForedrag(element) {
  return FOREDRAG.filter(
    (f) =>
      f.relatertInnhold.includes(element.slug) ||
      f.hovedtema === element.hovedtema ||
      f.undertemaer.some((u) => element.undertemaer.includes(u))
  ).slice(0, 2);
}

/* Klikk-for-å-laste-innbygging: ingen kontakt med YouTube før
   brukeren faktisk vil se videoen. */
function videoFelt(element) {
  if (!element.youtube) return "";
  const id = hentYoutubeId(element.youtube);
  if (!id) return "";

  return `<div class="video-innbygging" data-video-id="${esc(id)}" data-video-tittel="${esc(element.tittel)}" data-spor-id="${esc(element.slug)}">
        <button type="button" class="video-start" aria-label="Spill av videoen: ${esc(element.tittel)}">
          <span class="video-ikon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
          </span>
          <span class="video-tekst">Spill av video</span>
          <span class="video-notis">Videoen lastes fra YouTube først når du trykker.</span>
        </button>
      </div>`;
}

function hentYoutubeId(url) {
  const m = String(url).match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/
  );
  return m ? m[1] : null;
}

function render(element) {
  const person = finnPerson(element.forfatter);
  const erSamtale = element.serie === "sporretimen";
  const basisNavn = erSamtale ? "Samtaler" : "Forklart";
  const basisUrl = erSamtale ? "/samtaler/" : "/forklart/";

  const { markup: smuler, schema: smulerSchema } = K.brodsmuler([
    { navn: "Forsiden", url: "/" },
    { navn: basisNavn, url: basisUrl },
    { navn: element.tittel, url: element.url },
  ]);

  /* ---------- Metalinje ---------- */
  const meta = [];
  if (element.erKommende) meta.push('<span class="badge">Kommer</span>');
  if (element.formatInfo) meta.push(esc(element.formatInfo.navn));
  if (element.publisert)
    meta.push(
      `<time datetime="${esc(element.publisert)}">${formaterDato(element.publisert)}</time>`
    );
  if (element.varighet) meta.push(esc(element.varighet));

  /* ---------- Seksjoner ---------- */
  const kortForklart = element.kortForklart
    ? `<section class="artikkel-blokk" aria-labelledby="kort-forklart">
        <h2 id="kort-forklart">Kort forklart</h2>
        <p class="ingress-stor">${esc(element.kortForklart)}</p>
      </section>`
    : "";

  const laering = element.laeringspunkter.length
    ? `<section class="artikkel-blokk" aria-labelledby="dette-laerer-du">
        <h2 id="dette-laerer-du">Dette lærer du</h2>
        <ul class="sjekkliste">
          ${element.laeringspunkter.map((p) => `<li>${esc(p)}</li>`).join("\n          ")}
        </ul>
      </section>`
    : "";

  const brodtekst = element.brodtekst.length
    ? `<section class="artikkel-blokk" aria-labelledby="forklaring">
        <h2 id="forklaring">Forklaring</h2>
        ${element.brodtekst
          .map(
            (b) => `<h3>${esc(b.tittel)}</h3>
        ${b.avsnitt.map((a) => `<p>${esc(a)}</p>`).join("\n        ")}`
          )
          .join("\n        ")}
      </section>`
    : "";

  const begreper = element.begreper.length
    ? `<section class="artikkel-blokk" aria-labelledby="begreper">
        <h2 id="begreper">Viktige begreper</h2>
        <dl class="begrepsliste">
          ${element.begreper
            .map(
              (b) =>
                `<dt>${esc(b.term)}</dt>\n          <dd>${esc(b.forklaring)}</dd>`
            )
            .join("\n          ")}
        </dl>
      </section>`
    : "";

  const kilder = element.kilder.length
    ? `<section class="artikkel-blokk" aria-labelledby="kilder">
        <h2 id="kilder">Kilder</h2>
        <ul class="kildeliste">
          ${element.kilder
            .map(
              (k) =>
                `<li>${esc(k.tittel)} – ${esc(k.utgiver)}${k.url ? ` (<a href="${esc(k.url)}" target="_blank" rel="noopener noreferrer">${esc(k.url.replace(/^https?:\/\//, ""))}</a>)` : ""}</li>`
            )
            .join("\n          ")}
        </ul>
      </section>`
    : "";

  const bokInfo = element.bok
    ? `<aside class="bok-boks">
        <p class="bok-merke">Bøker forklart</p>
        <p class="bok-tittel">${esc(element.bok.tittel)}</p>
        <p class="bok-forfatter">av ${esc(element.bok.forfatter)}</p>
        <p class="bok-notis">Vi går gjennom ideene i boka, ikke boka som bok.</p>
      </aside>`
    : "";

  /* ---------- Interesse ---------- */
  const interesse = `<section class="section section-alt">
      <div class="container">
        ${K.ctaBanner({
          stikktittel: "Din stemme",
          tittel: element.erKommende
            ? "Vil du høre denne?"
            : "Vil du høre mer om dette?",
          tekst: element.erKommende
            ? "Denne er ikke spilt inn ennå. Si fra om du vil at vi skal prioritere den."
            : "Si fra, så vet vi hva vi bør lage mer av. Temaer med stor interesse utvikles videre til lengre episoder eller foredrag.",
          knapper: K.interesseKnapp({
            type: "content",
            id: element.slug,
            tittel: element.tittel,
            tekst: element.erKommende ? "Jeg vil høre denne" : "Ja, lag mer om dette",
            stor: true,
          }),
        })}
      </div>
    </section>`;

  /* ---------- Foredrag ---------- */
  const foredrag = relaterteForedrag(element);
  const foredragSeksjon = foredrag.length
    ? `<section class="section">
      <div class="container">
        <aside class="foredrag-notis">
          <p class="eyebrow">Foredrag</p>
          <p>Dette temaet inngår også i ${foredrag
            .map((f) => `<a href="/foredrag/#${esc(f.slug)}">${esc(f.tittel)}</a>`)
            .join(" og ")}, som er under utvikling.</p>
        </aside>
      </div>
    </section>`
    : "";

  /* ---------- Relatert ---------- */
  const relatert = I.relatertTil(element, 3);
  const relatertSeksjon = relatert.length
    ? `<section class="section">
      <div class="container">
        ${K.seksjonHode({
          stikktittel: "Videre",
          tittel: "Relatert innhold",
        })}
        ${K.kortListe(relatert)}
      </div>
    </section>`
    : "";

  /* ---------- Sammensetning ---------- */
  const innhold = `    <article class="innholdsside">
      <header class="page-hero artikkel-topp">
        <div class="container">
          ${smuler}
          ${K.serieMerke(element)}
          <h1>${esc(element.tittel)}</h1>
          ${element.undertittel ? `<p class="artikkel-undertittel">${esc(element.undertittel)}</p>` : ""}
          <p class="artikkel-meta">${meta.join('<span class="sep">·</span>')}</p>
          ${
            element.gjest
              ? `<p class="artikkel-gjest">Gjest: ${esc(element.gjest)}${element.gjestRolle ? ", " + esc(element.gjestRolle) : ""}</p>`
              : ""
          }
        </div>
      </header>

      <div class="section">
        <div class="container artikkel-layout">
          <div class="artikkel-hoved">
            ${element.ingress ? `<p class="ingress-stor">${esc(element.ingress)}</p>` : ""}
            ${videoFelt(element)}
            ${
              /* Plattformknapper bare når det faktisk finnes noe å
                 lytte til: en episode, eller egne lenker på saken.
                 Skrevne forklaringer skal ikke sende folk til Spotify. */
              !element.erKommende &&
              (erSamtale ||
                element.spotify ||
                element.youtube ||
                element.applePodcast)
                ? K.plattformKnapper(element, { stil: "btn-ghost" })
                : ""
            }
            ${kortForklart}
            ${laering}
            ${brodtekst}
            ${begreper}
            ${kilder}
          </div>
          <aside class="artikkel-side">
            ${bokInfo}
            <div class="side-blokk">
              <h2 class="side-tittel">Temaer</h2>
              ${K.temaLenker(element)}
            </div>
            <div class="side-blokk">
              <h2 class="side-tittel">Publisert av</h2>
              <p><a href="${person ? person.url : "/jan-sindre-heltne/"}">${esc(person ? person.navn : "Jan Sindre Heltne")}</a></p>
              <p class="side-notis">${esc(person ? person.rolle : "")}</p>
            </div>
          </aside>
        </div>
      </div>
    </article>

${foredragSeksjon}

${interesse}

${relatertSeksjon}`;

  /* ---------- Structured data ---------- */
  const forfatterRef = { "@id": PERSON_ID };
  const grunnschema = {
    "@type": erSamtale ? "PodcastEpisode" : "Article",
    "@id": SITE.domene + element.url + "#innhold",
    name: element.tittel,
    headline: element.tittel,
    url: SITE.domene + element.url,
    description: element.beskrivelse,
    inLanguage: SITE.sprak,
    author: forfatterRef,
    publisher: { "@id": ORG_ID },
    isPartOf: { "@id": `${SITE.domene}/#nettsted` },
    about: [
      element.temaInfo && {
        "@type": "Thing",
        name: element.temaInfo.navn,
        url: `${SITE.domene}/temaer/${element.temaInfo.slug}/`,
      },
      ...element.undertemaInfo.map((u) => ({
        "@type": "Thing",
        name: u.navn,
        url: `${SITE.domene}/temaer/${u.tema}/${u.slug}/`,
      })),
    ].filter(Boolean),
    keywords: element.stikkord.join(", "),
  };

  if (element.publisert) {
    grunnschema.datePublished = element.publisert;
    grunnschema.dateModified = element.publisert;
  }
  if (erSamtale) {
    grunnschema.partOfSeries = {
      "@type": "PodcastSeries",
      name: "Spørretimen",
      url: `${SITE.domene}/samtaler/`,
    };
  }
  if (element.brodtekst.length) {
    grunnschema.articleBody = element.brodtekst
      .map((b) => b.avsnitt.join(" "))
      .join(" ");
  }

  const schema = [smulerSchema, grunnschema];

  if (element.youtube) {
    schema.push({
      "@type": "VideoObject",
      name: element.tittel,
      description: element.beskrivelse,
      uploadDate: element.publisert || undefined,
      embedUrl: element.youtube,
      thumbnailUrl: element.bilde
        ? SITE.domene + element.bilde
        : `${SITE.domene}/assets/og-image.png`,
    });
  }

  return side({
    tittel: element.tittel,
    beskrivelse: kort(element.beskrivelse, 155),
    sti: element.url,
    ogType: "article",
    ogBilde: element.bilde || "/assets/og-image.png",
    innhold,
    schema,
    script: element.youtube ? ["/js/video.js"] : [],
  });
}

module.exports = { render };
