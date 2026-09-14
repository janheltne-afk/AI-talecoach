/* =========================================================
   SPØRRETIMEN – liste- og oversiktssider
   ========================================================= */

const { SITE } = require("../data/site");
const { SERIER, FORMATER, TEMAER } = require("../data/taksonomi");
const I = require("../data/innhold");
const { side, ORG_ID, PERSON_ID } = require("../lib/layout");
const K = require("../lib/komponenter");
const { esc, kort } = require("../lib/html");

/* Temaer som faktisk har innhold – brukes til filterknapper */
function temaMedInnhold(liste) {
  return TEMAER.filter((t) => I.forTema(t.slug, liste).length > 0).map((t) => ({
    verdi: t.slug,
    navn: t.navn,
  }));
}

/* ---------- /samtaler/ ---------- */
function samtaler() {
  const alle = I.nyesteForst(I.forSerie("sporretimen"));
  const serie = SERIER.sporretimen;

  const { markup: smuler, schema: smulerSchema } = K.brodsmuler([
    { navn: "Forsiden", url: "/" },
    { navn: "Samtaler", url: "/samtaler/" },
  ]);

  const filtre = K.filterPanel([
    K.filterGruppe({
      navn: "Tema",
      nokkel: "tema",
      valg: temaMedInnhold(alle),
    }),
    K.filterGruppe({
      navn: "Status",
      nokkel: "status",
      valg: [
        { verdi: "publisert", navn: "Publiserte" },
        { verdi: "kommer", navn: "Kommende" },
      ],
    }),
  ]);

  const innhold = `    <section class="page-hero">
      <div class="container">
        ${smuler}
        <span class="eyebrow">${esc(serie.navn)}</span>
        <h1>${esc(serie.undertittel)}</h1>
        <p class="lead">${esc(serie.beskrivelse)}</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        ${K.seksjonHode({
          stikktittel: "Arkivet",
          tittel: "Alle samtaler",
          ingress: "Filtrer på tema, eller søk etter en gjest eller et stikkord.",
        })}
        ${filtre}
        ${K.kortListe(alle, { klasse: "grid grid-3 filtrerbar" })}
      </div>
    </section>

    <section class="section section-alt">
      <div class="container">
        ${K.ctaBanner({
          stikktittel: "Følg med",
          tittel: "Abonner, så går du ikke glipp av noe",
          tekst: "Nye samtaler dukker opp automatisk der du hører podkast.",
          knapper: K.plattformKnapper(null, { stil: "btn-ghost" }).replace(
            /<div class="platform-buttons">|<\/div>$/g,
            ""
          ),
        })}
      </div>
    </section>`;

  return side({
    tittel: "Samtaler",
    beskrivelse:
      "Lange samtaler med mennesker med interessante erfaringer, historier, yrker og kunnskap. Alle episoder av Spørretimen.",
    sti: "/samtaler/",
    innhold,
    schema: [
      smulerSchema,
      {
        "@type": "PodcastSeries",
        "@id": `${SITE.domene}/samtaler/#serie`,
        name: "Spørretimen",
        url: `${SITE.domene}/samtaler/`,
        description: serie.beskrivelse,
        inLanguage: SITE.sprak,
        author: { "@id": PERSON_ID },
        publisher: { "@id": ORG_ID },
      },
    ],
    script: ["/js/filter.js"],
  });
}

/* ---------- /forklart/ ---------- */
function forklart() {
  const alle = I.nyesteForst(I.forSerie("sporretimen-forklart"));
  const serie = SERIER["sporretimen-forklart"];

  const { markup: smuler, schema: smulerSchema } = K.brodsmuler([
    { navn: "Forsiden", url: "/" },
    { navn: "Forklart", url: "/forklart/" },
  ]);

  const formatValg = Object.values(FORMATER)
    .filter((f) => f.serie === "sporretimen-forklart")
    .map((f) => ({ verdi: f.slug, navn: f.navn }));

  const filtre = K.filterPanel([
    K.filterGruppe({ navn: "Format", nokkel: "format", valg: formatValg }),
    K.filterGruppe({ navn: "Tema", nokkel: "tema", valg: temaMedInnhold(alle) }),
  ]);

  const formatForklaring = Object.values(FORMATER)
    .filter((f) => f.serie === "sporretimen-forklart")
    .map(
      (f) => `<article class="card">
          <h3>${esc(f.navn)}</h3>
          <p>${esc(f.beskrivelse)}</p>
        </article>`
    )
    .join("\n        ");

  const innhold = `    <section class="page-hero">
      <div class="container">
        ${smuler}
        <span class="eyebrow">${esc(serie.navn)}</span>
        <h1>Kompliserte temaer forklart forståelig</h1>
        <p class="lead">${esc(serie.beskrivelse)}</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        ${K.seksjonHode({
          stikktittel: "Formatene",
          tittel: "Tre måter å forklare på",
          senter: true,
        })}
        <div class="grid grid-3">
        ${formatForklaring}
        </div>
      </div>
    </section>

    <section class="section section-alt">
      <div class="container">
        ${K.seksjonHode({
          stikktittel: "Alt innhold",
          tittel: "Utforsk Forklart",
          ingress:
            "Kombiner format og tema for å finne akkurat det du er ute etter.",
        })}
        ${filtre}
        ${K.kortListe(alle, { klasse: "grid grid-3 filtrerbar" })}
      </div>
    </section>`;

  return side({
    tittel: "Spørretimen Forklart",
    beskrivelse:
      "Økonomi, teknologi, psykologi, bøker og andre temaer forklart forståelig. Korte forklaringer, lengre gjennomganger og ideene fra bøker verdt å kjenne.",
    sti: "/forklart/",
    innhold,
    schema: [
      smulerSchema,
      {
        "@type": "CollectionPage",
        "@id": `${SITE.domene}/forklart/#samling`,
        name: "Spørretimen Forklart",
        url: `${SITE.domene}/forklart/`,
        description: serie.beskrivelse,
        isPartOf: { "@id": `${SITE.domene}/#nettsted` },
      },
    ],
    script: ["/js/filter.js"],
  });
}

/* ---------- /temaer/ ---------- */
function temaOversikt() {
  const { markup: smuler, schema: smulerSchema } = K.brodsmuler([
    { navn: "Forsiden", url: "/" },
    { navn: "Temaer", url: "/temaer/" },
  ]);

  const kortene = TEMAER.map((t) => {
    const antall = I.forTema(t.slug).length;
    return `<article class="tema-kort stor">
          <h2><a href="/temaer/${t.slug}/">${esc(t.navn)}</a></h2>
          <p>${esc(t.kort)}</p>
          <p class="tema-antall">${antall} ${antall === 1 ? "publisering" : "publiseringer"}</p>
          <ul class="tema-undertemaer">
            ${(t.undertemaer || [])
              .map(
                (u) =>
                  `<li><a href="/temaer/${t.slug}/${u.slug}/">${esc(u.navn)}</a></li>`
              )
              .join("\n            ")}
          </ul>
        </article>`;
  }).join("\n        ");

  const innhold = `    <section class="page-hero">
      <div class="container">
        ${smuler}
        <span class="eyebrow">Temaer</span>
        <h1>Alt innholdet, sortert etter fagområde</h1>
        <p class="lead">Spørretimen dekker mange felt. Her er hele biblioteket, med undertemaer du kan grave deg ned i.</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="grid grid-2">
        ${kortene}
        </div>
      </div>
    </section>`;

  return side({
    tittel: "Temaer",
    beskrivelse:
      "Alle temaene Spørretimen dekker: økonomi, teknologi og AI, psykologi og beslutninger, læring, arbeidsliv og samfunn – med undertemaer.",
    sti: "/temaer/",
    innhold,
    schema: [
      smulerSchema,
      {
        "@type": "CollectionPage",
        name: "Temaer",
        url: `${SITE.domene}/temaer/`,
        isPartOf: { "@id": `${SITE.domene}/#nettsted` },
        hasPart: TEMAER.map((t) => ({
          "@type": "Thing",
          name: t.navn,
          description: t.kort,
          url: `${SITE.domene}/temaer/${t.slug}/`,
        })),
      },
    ],
  });
}

/* ---------- /temaer/<tema>/ ---------- */
function temaSide(tema) {
  const alle = I.nyesteForst(I.forTema(tema.slug));
  const sti = `/temaer/${tema.slug}/`;

  const { markup: smuler, schema: smulerSchema } = K.brodsmuler([
    { navn: "Forsiden", url: "/" },
    { navn: "Temaer", url: "/temaer/" },
    { navn: tema.navn, url: sti },
  ]);

  const undertemaKort = (tema.undertemaer || [])
    .map((u) => {
      const antall = I.forUndertema(u.slug).length;
      return `<article class="card undertema-kort">
          <h3><a href="${sti}${u.slug}/">${esc(u.navn)}</a></h3>
          <p>${esc(u.kort)}</p>
          <p class="tema-antall">${antall} ${antall === 1 ? "publisering" : "publiseringer"}</p>
        </article>`;
    })
    .join("\n        ");

  const samtalerITema = alle.filter((e) => e.serie === "sporretimen");
  const forklartITema = alle.filter((e) => e.serie === "sporretimen-forklart");

  const filtre = K.filterPanel([
    K.filterGruppe({
      navn: "Undertema",
      nokkel: "undertema",
      valg: (tema.undertemaer || [])
        .filter((u) => I.forUndertema(u.slug, alle).length > 0)
        .map((u) => ({ verdi: u.slug, navn: u.navn })),
    }),
    K.filterGruppe({
      navn: "Serie",
      nokkel: "serie",
      valg: [
        { verdi: "sporretimen-forklart", navn: "Forklart" },
        { verdi: "sporretimen", navn: "Samtaler" },
      ],
    }),
  ]);

  const innhold = `    <section class="page-hero">
      <div class="container">
        ${smuler}
        <span class="eyebrow">Tema</span>
        <h1>${esc(tema.navn)}</h1>
        <p class="lead">${esc(tema.kort)}</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <p class="ingress-stor tema-ingress">${esc(tema.ingress)}</p>
      </div>
    </section>

    ${
      undertemaKort
        ? `<section class="section section-alt">
      <div class="container">
        ${K.seksjonHode({
          stikktittel: "Grav dypere",
          tittel: "Undertemaer",
          ingress: `${esc(tema.navn)} er et stort felt. Her er delområdene.`,
        })}
        <div class="grid grid-3">
        ${undertemaKort}
        </div>
      </div>
    </section>`
        : ""
    }

    <section class="section">
      <div class="container">
        ${K.seksjonHode({
          stikktittel: "Alt om " + tema.navn.toLowerCase(),
          tittel: "Innhold i dette temaet",
        })}
        ${filtre}
        ${K.kortListe(alle, { klasse: "grid grid-3 filtrerbar" })}
      </div>
    </section>

    ${
      samtalerITema.length && forklartITema.length
        ? `<section class="section section-alt">
      <div class="container">
        ${K.ctaBanner({
          stikktittel: "Din stemme",
          tittel: `Hva vil du vite mer om innen ${tema.navn.toLowerCase()}?`,
          tekst: "Si fra hva som mangler, så vet vi hva vi bør lage mer av.",
          knapper: K.interesseKnapp({
            type: "topic",
            id: tema.slug,
            tittel: tema.navn,
            tekst: `Mer om ${tema.navn.toLowerCase()}`,
            stor: true,
          }),
        })}
      </div>
    </section>`
        : ""
    }`;

  return side({
    tittel: `${tema.navn} forklart`,
    beskrivelse: kort(tema.ingress, 155),
    sti,
    innhold,
    schema: [
      smulerSchema,
      {
        "@type": "CollectionPage",
        name: tema.navn,
        url: SITE.domene + sti,
        description: tema.kort,
        isPartOf: { "@id": `${SITE.domene}/#nettsted` },
        about: { "@type": "Thing", name: tema.navn },
      },
    ],
    script: ["/js/filter.js"],
  });
}

/* ---------- /temaer/<tema>/<undertema>/ ---------- */
function undertemaSide(tema, undertema) {
  const alle = I.nyesteForst(I.forUndertema(undertema.slug));
  const sti = `/temaer/${tema.slug}/${undertema.slug}/`;

  const { markup: smuler, schema: smulerSchema } = K.brodsmuler([
    { navn: "Forsiden", url: "/" },
    { navn: "Temaer", url: "/temaer/" },
    { navn: tema.navn, url: `/temaer/${tema.slug}/` },
    { navn: undertema.navn, url: sti },
  ]);

  const soskenLenker = (tema.undertemaer || [])
    .filter((u) => u.slug !== undertema.slug)
    .map(
      (u) =>
        `<li><a href="/temaer/${tema.slug}/${u.slug}/">${esc(u.navn)}</a></li>`
    )
    .join("\n          ");

  const innhold = `    <section class="page-hero">
      <div class="container">
        ${smuler}
        <span class="eyebrow"><a href="/temaer/${tema.slug}/">${esc(tema.navn)}</a></span>
        <h1>${esc(undertema.navn)}</h1>
        <p class="lead">${esc(undertema.kort)}</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        ${K.seksjonHode({
          stikktittel: tema.navn,
          tittel: `Innhold om ${undertema.navn.toLowerCase()}`,
        })}
        ${
          alle.length
            ? K.kortListe(alle, { klasse: "grid grid-3" })
            : `<p class="tom-liste">Vi har ikke publisert noe under ${esc(undertema.navn.toLowerCase())} ennå. Si fra hvis du vil at vi skal prioritere det.</p>
        <p class="text-center">${K.interesseKnapp({
          type: "topic",
          id: undertema.slug,
          tittel: undertema.navn,
          tekst: `Jeg vil høre om ${undertema.navn.toLowerCase()}`,
          stor: true,
        })}</p>`
        }
      </div>
    </section>

    ${
      soskenLenker
        ? `<section class="section section-alt">
      <div class="container">
        ${K.seksjonHode({
          stikktittel: "I samme tema",
          tittel: `Mer innen ${tema.navn.toLowerCase()}`,
        })}
        <ul class="topic-list">
          ${soskenLenker}
        </ul>
      </div>
    </section>`
        : ""
    }`;

  return side({
    tittel: `${undertema.navn} – ${tema.navn}`,
    beskrivelse: `${undertema.kort} Alt innhold fra Spørretimen om ${undertema.navn.toLowerCase()}.`,
    sti,
    innhold,
    schema: [
      smulerSchema,
      {
        "@type": "CollectionPage",
        name: undertema.navn,
        url: SITE.domene + sti,
        description: undertema.kort,
        isPartOf: { "@id": `${SITE.domene}/#nettsted` },
      },
    ],
  });
}

/* ---------- /gjester/ ---------- */
function gjesterSide() {
  const liste = I.gjester();
  const { markup: smuler, schema: smulerSchema } = K.brodsmuler([
    { navn: "Forsiden", url: "/" },
    { navn: "Gjester", url: "/gjester/" },
  ]);

  const kortene = liste
    .map(
      (g) => `<article class="card guest-card">
          <div class="guest-avatar" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/></svg>
          </div>
          <h3>${esc(g.navn)}</h3>
          ${g.rolle ? `<p class="guest-role">${esc(g.rolle)}</p>` : ""}
          <ul class="gjest-episoder">
            ${g.episoder
              .map((e) => `<li><a href="${esc(e.url)}">${esc(e.tittel)}</a></li>`)
              .join("\n            ")}
          </ul>
        </article>`
    )
    .join("\n        ");

  const innhold = `    <section class="page-hero">
      <div class="container">
        ${smuler}
        <span class="eyebrow">Gjester</span>
        <h1>Menneskene i Spørretimen</h1>
        <p class="lead">Fagfolk, gründere, utøvere og folk med historier det er verdt å høre.</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        ${K.seksjonHode({
          stikktittel: "Arkivet",
          tittel: "Gjestene",
        })}
        <div class="grid grid-3">
        ${kortene}
        </div>
      </div>
    </section>

    <section class="section section-alt">
      <div class="container">
        ${K.ctaBanner({
          stikktittel: "Bli med",
          tittel: "Kjenner du noen som burde vært gjest?",
          tekst:
            "Spørretimen lever av gode historier og folk som kan noe. Tips oss – om deg selv eller noen du kjenner.",
          knapper: `<a class="btn btn-primary" href="/kontakt/#foreslaa-gjest">Foreslå en gjest</a>`,
        })}
      </div>
    </section>`;

  return side({
    tittel: "Gjester",
    beskrivelse:
      "Tidligere og kommende gjester i Spørretimen – fagfolk, gründere, utøvere og mennesker med erfaringer det er verdt å høre om.",
    sti: "/gjester/",
    innhold,
    schema: [smulerSchema],
  });
}

/* ---------- /sok/ ---------- */
function sokSide() {
  const alle = I.nyesteForst(I.INNHOLD);
  const { markup: smuler, schema: smulerSchema } = K.brodsmuler([
    { navn: "Forsiden", url: "/" },
    { navn: "Søk", url: "/sok/" },
  ]);

  const filtre = K.filterPanel([
    K.filterGruppe({
      navn: "Serie",
      nokkel: "serie",
      valg: [
        { verdi: "sporretimen", navn: "Samtaler" },
        { verdi: "sporretimen-forklart", navn: "Forklart" },
      ],
    }),
    K.filterGruppe({
      navn: "Tema",
      nokkel: "tema",
      valg: temaMedInnhold(alle),
    }),
  ]);

  const innhold = `    <section class="page-hero">
      <div class="container">
        ${smuler}
        <span class="eyebrow">Søk</span>
        <h1>Finn det du leter etter</h1>
        <p class="lead">Søk i alt innhold – tema, person, gjest, bok eller begrep.</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        ${K.seksjonHode({
          stikktittel: "Alt innhold",
          tittel: "Søk og filtrer",
          ingress: "Skriv et søkeord, eller bruk filtrene for å snevre inn.",
        })}
        ${filtre}
        ${K.kortListe(alle, { klasse: "grid grid-3 filtrerbar" })}
      </div>
    </section>`;

  return side({
    tittel: "Søk",
    beskrivelse:
      "Søk i alt innholdet fra Spørretimen og Spørretimen Forklart – temaer, gjester, bøker og begreper.",
    sti: "/sok/",
    innhold,
    robots: "noindex, follow",
    schema: [smulerSchema],
    script: ["/js/filter.js"],
  });
}

module.exports = {
  samtaler,
  forklart,
  temaOversikt,
  temaSide,
  undertemaSide,
  gjesterSide,
  sokSide,
};
