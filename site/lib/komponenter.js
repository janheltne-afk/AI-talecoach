/* =========================================================
   SPØRRETIMEN – komponenter
   =========================================================
   Gjenbrukbare byggeklosser. Kortene brukes på tvers av
   forside, serie- og temasider, så et innholdselement ser
   likt ut overalt.
   ========================================================= */

const { SITE } = require("../data/site");
const { finnTema, finnUndertema } = require("../data/taksonomi");
const { esc, formaterDato, join } = require("./html");

/* ---------- Seksjonsoverskrift ---------- */
function seksjonHode({ stikktittel, tittel, ingress, senter = false, id, nivaa = 2 }) {
  const H = `h${nivaa}`;
  return `<div class="section-head${senter ? " center" : ""}">
  ${stikktittel ? `<span class="eyebrow">${esc(stikktittel)}</span>` : ""}
  <${H}${id ? ` id="${esc(id)}"` : ""}>${esc(tittel)}</${H}>
  <div class="divider" aria-hidden="true"><span></span></div>
  ${ingress ? `<p class="lead">${esc(ingress)}</p>` : ""}
</div>`;
}

/* ---------- Seriemerke ----------
   Viser hvilket av de to sporene innholdet hører til, og
   formatet/temaet under. Dette er den visuelle limen mellom
   Spørretimen og Spørretimen Forklart. */
function serieMerke(element) {
  const serieNavn = element.serieInfo ? element.serieInfo.navn : "";
  const format = element.formatInfo ? element.formatInfo.navn : "";
  const tema = element.temaInfo ? element.temaInfo.navn : "";

  const detaljer = [format, tema].filter(Boolean).join(" · ");
  const serieKlasse =
    element.serie === "sporretimen" ? "merke-samtaler" : "merke-forklart";

  return `<p class="kort-serie ${serieKlasse}">${esc(serieNavn)}</p>
      <p class="kort-format">${esc(detaljer)}</p>`;
}

/* ---------- Plassholderbilde ---------- */
function bildeFelt(element, klasse = "kort-bilde") {
  if (element.bilde) {
    return `<div class="${klasse}"><img src="${esc(element.bilde)}" alt="" loading="lazy" width="640" height="360"></div>`;
  }
  return `<div class="${klasse}"><svg class="bilde-merke" viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <circle cx="32" cy="32" r="29" stroke="currentColor" stroke-width="2"/>
        <text x="32" y="44" text-anchor="middle" font-family="Georgia, serif" font-size="34" fill="currentColor">?</text>
      </svg></div>`;
}

/* ---------- Innholdskort ---------- */
function innholdsKort(element, { visInteresse = true } = {}) {
  const meta = [];
  if (element.erKommende) meta.push('<span class="badge">Kommer</span>');
  if (element.publisert)
    meta.push(`<time datetime="${esc(element.publisert)}">${formaterDato(element.publisert)}</time>`);
  if (element.varighet) meta.push(`<span>${esc(element.varighet)}</span>`);

  const gjest = element.gjest
    ? `<p class="kort-gjest">Gjest: ${esc(element.gjest)}${element.gjestRolle ? ", " + esc(element.gjestRolle) : ""}</p>`
    : "";

  const interesse =
    visInteresse && element.erKommende
      ? interesseKnapp({
          type: "content",
          id: element.slug,
          tittel: element.tittel,
          tekst: "Jeg vil høre denne",
        })
      : "";

  const sokeTekst = [
    element.tittel,
    element.undertittel,
    element.beskrivelse,
    element.gjest,
    element.temaInfo ? element.temaInfo.navn : "",
    element.formatInfo ? element.formatInfo.navn : "",
    ...element.undertemaInfo.map((u) => u.navn),
    ...element.stikkord,
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();

  return `<article class="kort"
      data-serie="${esc(element.serie)}"
      data-format="${esc(element.format)}"
      data-tema="${esc(element.hovedtema)}"
      data-undertemaer="${esc(element.undertemaer.join(" "))}"
      data-status="${esc(element.status)}"
      data-publisert="${esc(element.publisert || "")}"
      data-sok="${esc(sokeTekst)}">
      ${bildeFelt(element)}
      <div class="kort-kropp">
        ${serieMerke(element)}
        <h3 class="kort-tittel"><a href="${esc(element.url)}" data-spor="related_content_click" data-spor-id="${esc(element.slug)}">${esc(element.tittel)}</a></h3>
        ${gjest}
        <p class="kort-beskrivelse">${esc(element.beskrivelse)}</p>
        <div class="kort-bunn">
          <div class="kort-meta">${meta.join('<span class="sep">·</span>')}</div>
          ${interesse}
        </div>
      </div>
    </article>`;
}

/* ---------- Filterlinje ----------
   Knappene filtrerer kortene i nettleseren (js/filter.js).
   Alt innholdet ligger allerede i HTML-en, så søkemotorer ser
   hele listen uansett hvilket filter som er valgt. */
function filterGruppe({ navn, nokkel, valg, alleTekst = "Alle" }) {
  const knapper = [{ verdi: "", navn: alleTekst }, ...valg]
    .map(
      (v, i) =>
        `<button type="button" class="filter-knapp${i === 0 ? " aktiv" : ""}" data-filter-nokkel="${esc(nokkel)}" data-filter-verdi="${esc(v.verdi)}" aria-pressed="${i === 0}">${esc(v.navn)}</button>`
    )
    .join("\n      ");

  return `<div class="filter-gruppe" role="group" aria-label="${esc(navn)}">
      <span class="filter-navn">${esc(navn)}</span>
      ${knapper}
    </div>`;
}

function filterPanel(grupper, { visSok = true } = {}) {
  return `<div class="filter-panel" data-filter-panel>
    ${visSok ? `<div class="filter-sok">
      <label class="visuelt-skjult" for="filter-sokefelt">Søk i innholdet</label>
      <input type="search" id="filter-sokefelt" data-filter-sok placeholder="Søk etter tema, person eller begrep">
    </div>` : ""}
    ${grupper.join("\n    ")}
    <p class="filter-status" data-filter-status aria-live="polite"></p>
  </div>`;
}

function kortListe(elementer, { klasse = "grid grid-3", visInteresse = true } = {}) {
  if (!elementer.length) {
    return `<p class="tom-liste">Ingen treff ennå. Prøv et annet filter, eller <a href="/forklart/">se alt i Forklart</a>.</p>`;
  }
  return `<div class="${klasse}">
    ${elementer.map((e) => innholdsKort(e, { visInteresse })).join("\n    ")}
  </div>`;
}

/* ---------- Temakort ---------- */
function temaKort(tema, { visUndertemaer = true } = {}) {
  const under =
    visUndertemaer && tema.undertemaer && tema.undertemaer.length
      ? `<ul class="tema-undertemaer">
          ${tema.undertemaer
            .slice(0, 8)
            .map(
              (u) =>
                `<li><a href="/temaer/${tema.slug}/${u.slug}/">${esc(u.navn)}</a></li>`
            )
            .join("\n          ")}
        </ul>`
      : "";

  return `<article class="tema-kort">
      <h3><a href="/temaer/${tema.slug}/">${esc(tema.navn)}</a></h3>
      <p>${esc(tema.kort)}</p>
      ${under}
    </article>`;
}

/* ---------- Brødsmuler ----------
   Returnerer både markup og schema, slik at de alltid følges ad. */
function brodsmuler(trinn) {
  const lenker = trinn
    .map((t, i) => {
      const sisteTrinn = i === trinn.length - 1;
      return sisteTrinn
        ? `<li aria-current="page">${esc(t.navn)}</li>`
        : `<li><a href="${esc(t.url)}">${esc(t.navn)}</a></li>`;
    })
    .join("\n      ");

  const markup = `<nav class="brodsmuler" aria-label="Brødsmuler">
    <ol>
      ${lenker}
    </ol>
  </nav>`;

  const schema = {
    "@type": "BreadcrumbList",
    itemListElement: trinn.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.navn,
      item: SITE.domene + t.url,
    })),
  };

  return { markup, schema };
}

/* ---------- Interesseknapp ----------
   Registreres i nettleseren og sendes videre til analyse og
   eventuelt et innsamlingsendepunkt. Se js/interesse.js. */
function interesseKnapp({ type, id, tittel, tekst = "Jeg vil høre mer", stor = false }) {
  return `<button type="button" class="interesse-knapp${stor ? " stor" : ""}"
            data-interesse-type="${esc(type)}"
            data-interesse-id="${esc(id)}"
            data-interesse-tittel="${esc(tittel)}"
            aria-pressed="false">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M7 11v9H4a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1h3zm0 0 4.5-8a2.5 2.5 0 0 1 2.4 3.2L13 9h5.6a2 2 0 0 1 1.95 2.45l-1.4 6A2 2 0 0 1 17.2 19H7"/></svg>
            <span class="interesse-tekst">${esc(tekst)}</span>
          </button>`;
}

/* ---------- Plattformknapper ---------- */
function plattformKnapper(element = null, { stil = "btn-ghost" } = {}) {
  const spotify = (element && element.spotify) || SITE.lenker.spotify;
  const youtube = (element && element.youtube) || SITE.lenker.youtube;
  const apple = (element && element.applePodcast) || SITE.lenker.applePodcasts;

  const knapper = [];

  if (spotify) {
    knapper.push(`<a class="btn ${stil}" href="${esc(spotify)}" target="_blank" rel="noopener noreferrer" data-spor="spotify_click"${element ? ` data-spor-id="${esc(element.slug)}"` : ""}>
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.5 17.3a.75.75 0 0 1-1.03.25c-2.82-1.72-6.36-2.11-10.54-1.16a.75.75 0 1 1-.33-1.46c4.56-1.04 8.48-.59 11.64 1.34.36.22.47.68.26 1.03zm1.47-3.27a.94.94 0 0 1-1.29.31c-3.22-1.98-8.14-2.56-11.95-1.4a.94.94 0 1 1-.55-1.79c4.36-1.32 9.78-.68 13.48 1.6.44.27.58.84.31 1.28zm.13-3.4C15.24 8.33 8.88 8.12 5.19 9.24a1.13 1.13 0 1 1-.65-2.15c4.24-1.29 11.28-1.04 15.72 1.6a1.13 1.13 0 0 1-1.16 1.94z"/></svg>
      Spotify</a>`);
  }
  if (youtube) {
    knapper.push(`<a class="btn ${stil}" href="${esc(youtube)}" target="_blank" rel="noopener noreferrer" data-spor="youtube_click"${element ? ` data-spor-id="${esc(element.slug)}"` : ""}>
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.12-2.13C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.52A3 3 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3 3 0 0 0 2.12 2.13c1.87.52 9.38.52 9.38.52s7.5 0 9.38-.52a3 3 0 0 0 2.12-2.13A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8zM9.6 15.6V8.4L15.8 12l-6.2 3.6z"/></svg>
      YouTube</a>`);
  }
  if (apple) {
    knapper.push(`<a class="btn ${stil}" href="${esc(apple)}" target="_blank" rel="noopener noreferrer" data-spor="apple_click">Apple Podcasts</a>`);
  }

  return knapper.length
    ? `<div class="platform-buttons">${knapper.join("\n      ")}</div>`
    : "";
}

/* ---------- Temalenker for et innholdselement ---------- */
function temaLenker(element) {
  const lenker = [];
  if (element.temaInfo) {
    lenker.push(
      `<a href="/temaer/${element.temaInfo.slug}/">${esc(element.temaInfo.navn)}</a>`
    );
  }
  element.undertemaInfo.forEach((u) => {
    lenker.push(`<a href="/temaer/${u.tema}/${u.slug}/">${esc(u.navn)}</a>`);
  });
  return lenker.length
    ? `<ul class="topic-list">${lenker.map((l) => `<li>${l}</li>`).join("")}</ul>`
    : "";
}

/* ---------- CTA-banner ---------- */
function ctaBanner({ stikktittel, tittel, tekst, knapper }) {
  return `<div class="cta-banner">
      ${stikktittel ? `<span class="eyebrow">${esc(stikktittel)}</span>` : ""}
      <h2>${esc(tittel)}</h2>
      <p>${esc(tekst)}</p>
      <div class="platform-buttons">${knapper}</div>
    </div>`;
}

module.exports = {
  seksjonHode,
  serieMerke,
  bildeFelt,
  innholdsKort,
  kortListe,
  filterGruppe,
  filterPanel,
  temaKort,
  brodsmuler,
  interesseKnapp,
  plattformKnapper,
  temaLenker,
  ctaBanner,
};
