/* =========================================================
   SPØRRETIMEN – øvrige sider
   =========================================================
   Om, spaltene, foredrag, profil, kontakt, samarbeid,
   personvern, redaksjonelle prinsipper og 404.
   Innholdet fra den opprinnelige nettsiden er videreført her.
   ========================================================= */

const { SITE } = require("../data/site");
const { SERIER, TEMAER } = require("../data/taksonomi");
const { FOREDRAG } = require("../data/foredrag");
const { finnPerson } = require("../data/personer");
const I = require("../data/innhold");
const { side, ORG_ID, PERSON_ID } = require("../lib/layout");
const K = require("../lib/komponenter");
const { esc, formaterDato } = require("../lib/html");

/* ---------- /om/ ---------- */
function om() {
  const { markup: smuler, schema: smulerSchema } = K.brodsmuler([
    { navn: "Forsiden", url: "/" },
    { navn: "Om", url: "/om/" },
  ]);

  const innhold = `    <section class="page-hero">
      <div class="container">
        ${smuler}
        <span class="eyebrow">Om Spørretimen</span>
        <h1>Mennesker, ideer og temaer det er verdt å forstå bedre</h1>
        <p class="lead">${esc(SITE.beskrivelse)}</p>
      </div>
    </section>

    <section class="section">
      <div class="container prose">
        <h2>Samtaler med rom til å tenke</h2>
        <p>
          Spørretimen begynte som en intervjupodkast: én gjest, god tid, og spørsmålene
          mange lurer på, men få tar seg tid til å stille. Ingen klipp på tre sekunder,
          ingen jag etter overskrifter. Bare ordentlige samtaler med folk som har noe å
          fortelle.
        </p>
        <p>
          Uttrykket er profesjonelt, men tonen er folkelig. Vi tror de beste samtalene
          oppstår når gjesten senker skuldrene – enten det er en toppleder, en
          fjellklatrer eller en som har levd et liv langt utenfor rampelyset.
        </p>

        <h2>To spor, ett univers</h2>
        <p>
          Etter hvert ble det tydelig at ikke alt egner seg som en times samtale. Noen
          ting trenger bare en god forklaring. Derfor finnes Spørretimen nå i to spor,
          med samme nysgjerrighet i bunn.
        </p>
      </div>
    </section>

    <section class="section section-alt">
      <div class="container">
        <div class="grid grid-2 serie-grid">
          ${[SERIER.sporretimen, SERIER["sporretimen-forklart"]]
            .map(
              (s) => `<article class="serie-kort serie-${s.slug === "sporretimen" ? "samtaler" : "forklart"}">
            <p class="serie-navn">${esc(s.navn)}</p>
            <h2>${esc(s.undertittel)}</h2>
            <p>${esc(s.beskrivelse)}</p>
            <a class="btn btn-ghost" href="${s.url}">${esc(s.cta)}</a>
          </article>`
            )
            .join("\n          ")}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container prose">
        <h2>Temabredden</h2>
        <p>
          Spørretimen er bevisst bred. Fellesnevneren er ikke tema, men mennesker og
          ideer det er verdt å bruke tid på:
        </p>
      </div>
      <div class="container">
        <ul class="topic-list">
          ${TEMAER.map((t) => `<li><a href="/temaer/${t.slug}/">${esc(t.navn)}</a></li>`).join("\n          ")}
        </ul>
      </div>
      <div class="container prose" style="margin-top:2rem;">
        <p>
          Én uke kan handle om kunstig intelligens i arbeidslivet, den neste om livet
          som frivillig i redningstjenesten – og uken etter om hva inflasjon egentlig er.
        </p>

        <h2>Faste spalter</h2>
        <p>
          I samtalene har Spørretimen tre faste spalter: <strong>«Ka e greia?»</strong>,
          <strong>«Myte eller fakta»</strong> og <strong>«Dyrt eller verdt det?»</strong>.
          De gir hver episode en gjenkjennelig rytme – og gjestene en sjanse til å vise
          sider du ikke visste de hadde.
        </p>
        <p><a class="btn btn-ghost" href="/spaltene/">Les mer om spaltene</a></p>

        <h2>Hvor kan du høre?</h2>
        <p>
          Spørretimen er tilgjengelig på Spotify og YouTube, og du finner klipp og
          bak-kulissene-innhold i sosiale medier.
        </p>
      </div>
      <div class="container">
        ${K.plattformKnapper(null, { stil: "btn-ghost" })}
      </div>
    </section>`;

  return side({
    tittel: "Om Spørretimen",
    beskrivelse:
      "Spørretimen er en norsk podkast og kunnskapsplattform om mennesker, ideer og temaer det er verdt å forstå bedre – med lange samtaler og korte forklaringer.",
    sti: "/om/",
    innhold,
    schema: [
      smulerSchema,
      {
        "@type": "AboutPage",
        name: "Om Spørretimen",
        url: `${SITE.domene}/om/`,
        isPartOf: { "@id": `${SITE.domene}/#nettsted` },
        about: { "@id": ORG_ID },
      },
    ],
  });
}

/* ---------- /spaltene/ ---------- */
function spaltene() {
  const { markup: smuler, schema: smulerSchema } = K.brodsmuler([
    { navn: "Forsiden", url: "/" },
    { navn: "Om", url: "/om/" },
    { navn: "Spaltene", url: "/spaltene/" },
  ]);

  const spalter = [
    {
      nr: 1,
      navn: "«Ka e greia?»",
      tagline: "Fag, forklart for folk.",
      avsnitt: [
        "Alle fag har sitt stammespråk – og sine hemmeligheter. I «Ka e greia?» får gjesten én oppgave: Forklar noe fra ditt eget fagfelt så enkelt at hvem som helst forstår det.",
        "Hva er egentlig renter? Hvorfor verker det i knærne på nedturene? Hva gjør en produsent i et TV-studio? Ingen spørsmål er for dumme – det er hele poenget.",
      ],
    },
    {
      nr: 2,
      navn: "«Myte eller fakta»",
      tagline: "Påstander på prøve.",
      avsnitt: [
        "Vi lever i en tid der påstander sprer seg raskere enn fakta. I denne spalten får gjesten servert påstander fra sitt eget felt – gjerne slike man hører på fest, i garderoben eller i kommentarfeltet.",
        "Gjesten dømmer: myte eller fakta? Og viktigst av alt – forklarer hvorfor.",
      ],
    },
    {
      nr: 3,
      navn: "«Dyrt eller verdt det?»",
      tagline: "Ærlige dommer.",
      avsnitt: [
        "Fra toppturski til lederkurs, fra massasjepistoler til aksjefond: Vi bruker penger på mye rart. I «Dyrt eller verdt det?» vurderer gjesten produkter, opplevelser og investeringer fra sitt felt.",
        "Er det verdt pengene – eller bare dyrt? Ærlige svar fra folk som faktisk vet, uten reklame og uten filter.",
      ],
    },
  ];

  const innhold = `    <section class="page-hero">
      <div class="container">
        ${smuler}
        <span class="eyebrow">Faste innslag</span>
        <h1>Spaltene</h1>
        <p class="lead">Tre faste spalter gir samtalene sin rytme – og gjestene sine mest uventede øyeblikk.</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="grid grid-3">
          ${spalter
            .map(
              (s) => `<article class="card column-card">
            <span class="column-no" aria-hidden="true">${s.nr}</span>
            <h2>${esc(s.navn)}</h2>
            <p class="column-tag">${esc(s.tagline)}</p>
            ${s.avsnitt.map((a) => `<p>${esc(a)}</p>`).join("\n            ")}
          </article>`
            )
            .join("\n          ")}
        </div>
        <p class="text-center mt-3"><a class="btn btn-ghost" href="/samtaler/">Hør spaltene i praksis</a></p>
      </div>
    </section>`;

  return side({
    tittel: "Spaltene",
    beskrivelse:
      "De tre faste spaltene i Spørretimen: «Ka e greia?», «Myte eller fakta» og «Dyrt eller verdt det?».",
    sti: "/spaltene/",
    innhold,
    schema: [smulerSchema],
  });
}

/* ---------- /foredrag/ ---------- */
function foredrag() {
  const person = finnPerson("jan-sindre-heltne");
  const { markup: smuler, schema: smulerSchema } = K.brodsmuler([
    { navn: "Forsiden", url: "/" },
    { navn: "Foredrag", url: "/foredrag/" },
  ]);

  const kortene = FOREDRAG.map((f) => {
    const tema = TEMAER.find((t) => t.slug === f.hovedtema);
    const relatert = f.relatertInnhold
      .map((slug) => I.finnInnhold(slug))
      .filter(Boolean);

    const detaljer = [
      f.maalgruppe ? `<p><strong>Målgruppe:</strong> ${esc(f.maalgruppe)}</p>` : "",
      f.varighet ? `<p><strong>Varighet:</strong> ${esc(f.varighet)}</p>` : "",
      f.laeringspunkter.length
        ? `<ul class="sjekkliste">${f.laeringspunkter.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>`
        : "",
    ]
      .filter(Boolean)
      .join("\n          ");

    return `<article class="card foredrag-kort" id="${esc(f.slug)}">
          <p class="foredrag-status">${f.status === "tilgjengelig" ? "Tilgjengelig" : "Under utvikling"}</p>
          <h2>${esc(f.tittel)}</h2>
          <p class="column-tag">${esc(f.undertittel)}</p>
          <p>${esc(f.beskrivelse)}</p>
          ${detaljer}
          ${tema ? `<p class="foredrag-tema"><a href="/temaer/${tema.slug}/">${esc(tema.navn)}</a></p>` : ""}
          ${
            relatert.length
              ? `<p class="foredrag-relatert">Bygger på: ${relatert
                  .map((r) => `<a href="${esc(r.url)}">${esc(r.tittel)}</a>`)
                  .join(", ")}</p>`
              : ""
          }
          ${K.interesseKnapp({
            type: "lecture",
            id: f.slug,
            tittel: f.tittel,
            tekst: "Dette er interessant for oss",
          })}
        </article>`;
  }).join("\n        ");

  const innhold = `    <section class="page-hero">
      <div class="container">
        ${smuler}
        <span class="eyebrow">Foredrag</span>
        <h1>Foredrag med ${esc(person.navn)}</h1>
        <p class="lead">
          Gjennom Spørretimen utforsker Jan Sindre økonomi, teknologi, arbeidsliv og
          menneskelig beslutningstaking. Utvalgte temaer utvikles videre til foredrag
          for bedrifter, organisasjoner og arrangementer.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container prose">
        <h2>Temaer og foredrag under utvikling</h2>
        <p>
          Dette er fagområdene som er under arbeid akkurat nå. De bygger på innhold
          som allerede er publisert i Spørretimen Forklart, og utvikles videre der
          interessen er størst.
        </p>
        <p>
          Er noe av dette relevant for dere? Si fra – både om hva som treffer, og om
          hva dere savner. Tilbakemeldinger er med på å avgjøre hva som prioriteres.
        </p>
      </div>
    </section>

    <section class="section section-alt">
      <div class="container">
        <div class="grid grid-2">
        ${kortene}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        ${K.ctaBanner({
          stikktittel: "Ta kontakt",
          tittel: "Inviter Jan Sindre",
          tekst:
            "Skal dere ha et arrangement, en fagdag eller en samling? Ta kontakt, så finner vi ut om det passer – og hva som eventuelt bør lages.",
          knapper: `<a class="btn btn-primary" href="mailto:${esc(SITE.epost)}?subject=${encodeURIComponent("Foredragsforespørsel")}" data-spor="lecture_interest">Kontakt om foredrag</a>
          <a class="btn btn-ghost" href="/kontakt/">Foreslå et tema</a>`,
        })}
      </div>
    </section>`;

  return side({
    tittel: "Foredrag",
    beskrivelse:
      "Foredrag og presentasjoner med Jan Sindre Heltne om økonomi, teknologi og AI, arbeidsliv, læring og beslutninger – temaer under utvikling gjennom Spørretimen.",
    sti: "/foredrag/",
    innhold,
    schema: [
      smulerSchema,
      {
        "@type": "CollectionPage",
        name: "Foredrag",
        url: `${SITE.domene}/foredrag/`,
        isPartOf: { "@id": `${SITE.domene}/#nettsted` },
        about: { "@id": PERSON_ID },
      },
    ],
  });
}

/* ---------- /jan-sindre-heltne/ ---------- */
function profil() {
  const person = finnPerson("jan-sindre-heltne");
  const { markup: smuler, schema: smulerSchema } = K.brodsmuler([
    { navn: "Forsiden", url: "/" },
    { navn: person.navn, url: person.url },
  ]);

  const egetInnhold = I.nyesteForst(
    I.INNHOLD.filter((e) => e.forfatter === person.slug)
  ).slice(0, 6);

  /* Temaene han faktisk publiserer om, utledet fra innholdet */
  const publiserteTemaer = [
    ...new Set(
      I.INNHOLD.filter((e) => e.forfatter === person.slug).map((e) => e.hovedtema)
    ),
  ]
    .map((slug) => TEMAER.find((t) => t.slug === slug))
    .filter(Boolean);

  const bakgrunn =
    person.utdanning.length || person.erfaring.length
      ? `<section class="section section-alt">
      <div class="container prose">
        ${
          person.utdanning.length
            ? `<h2>Utdanning</h2><ul>${person.utdanning
                .map((u) => `<li>${esc(u.grad)} – ${esc(u.sted)}${u.ar ? ` (${esc(u.ar)})` : ""}</li>`)
                .join("")}</ul>`
            : ""
        }
        ${
          person.erfaring.length
            ? `<h2>Erfaring</h2><ul>${person.erfaring
                .map((e) => `<li>${esc(e.rolle)} – ${esc(e.sted)}${e.periode ? ` (${esc(e.periode)})` : ""}</li>`)
                .join("")}</ul>`
            : ""
        }
      </div>
    </section>`
      : "";

  const innhold = `    <section class="page-hero">
      <div class="container">
        ${smuler}
        <span class="eyebrow">Profil</span>
        <h1>${esc(person.navn)}</h1>
        <p class="lead">${esc(person.rolle)}</p>
      </div>
    </section>

    <section class="section">
      <div class="container two-col">
        <div class="prose">
          ${person.avsnitt.map((a) => `<p>${esc(a)}</p>`).join("\n          ")}
          <p>
            <a class="btn btn-ghost" href="/kontakt/" data-spor="contact_click">Ta kontakt</a>
            <a class="btn btn-ghost" href="/foredrag/">Foredrag</a>
          </p>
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
    </section>

    ${bakgrunn}

    <section class="section${bakgrunn ? "" : " section-alt"}">
      <div class="container">
        ${K.seksjonHode({
          stikktittel: "Fagområder",
          tittel: "Temaer han publiserer om",
          ingress:
            "Temaene under er utledet av innholdet som faktisk er publisert, ikke av en selvpresentasjon.",
        })}
        <ul class="topic-list">
          ${publiserteTemaer
            .map((t) => `<li><a href="/temaer/${t.slug}/">${esc(t.navn)}</a></li>`)
            .join("\n          ")}
        </ul>
      </div>
    </section>

    <section class="section${bakgrunn ? " section-alt" : ""}">
      <div class="container">
        ${K.seksjonHode({
          stikktittel: "Innhold",
          tittel: "Nyeste av Jan Sindre",
        })}
        ${K.kortListe(egetInnhold)}
        <p class="text-center mt-3"><a class="btn btn-ghost" href="/forklart/">Se alt i Forklart</a></p>
      </div>
    </section>`;

  const personSchema = {
    "@type": "Person",
    "@id": PERSON_ID,
    name: person.navn,
    url: SITE.domene + person.url,
    jobTitle: person.rolle,
    description: person.kort,
    email: `mailto:${person.epost}`,
    worksFor: { "@id": ORG_ID },
    knowsAbout: publiserteTemaer.map((t) => t.navn),
    sameAs: Object.values(person.lenker).filter(Boolean),
  };

  return side({
    tittel: person.navn,
    beskrivelse: person.kort,
    sti: person.url,
    ogType: "profile",
    innhold,
    schema: [
      smulerSchema,
      personSchema,
      {
        "@type": "ProfilePage",
        url: SITE.domene + person.url,
        name: person.navn,
        mainEntity: { "@id": PERSON_ID },
        isPartOf: { "@id": `${SITE.domene}/#nettsted` },
      },
    ],
  });
}

/* ---------- /kontakt/ ---------- */
function kontakt() {
  const { markup: smuler, schema: smulerSchema } = K.brodsmuler([
    { navn: "Forsiden", url: "/" },
    { navn: "Kontakt", url: "/kontakt/" },
  ]);

  const innhold = `    <section class="page-hero">
      <div class="container">
        ${smuler}
        <span class="eyebrow">Kontakt</span>
        <h1>Ta kontakt</h1>
        <p class="lead">Gjesteforslag, temaforslag, foredrag, samarbeid eller presse – vi leser alt.</p>
      </div>
    </section>

    <section class="section">
      <div class="container two-col">
        <div id="foreslaa-gjest">
          <span class="eyebrow">Forslag</span>
          <h2>Foreslå en gjest eller et tema</h2>
          <div class="divider" aria-hidden="true"><span></span></div>
          <p class="lead">
            Kjenner du noen med en historie eller et fag som fortjener en time?
            Eller er det et tema du vil vi skal forklare? Fyll ut skjemaet – det
            åpner en ferdig utfylt e-post i ditt eget e-postprogram.
          </p>

          <!-- =====================================================
               SKJEMA-OPPSETT
               Standard: skjemaet bygger en mailto-lenke via js/main.js.

               VIL DU HELLER BRUKE FORMSPREE?
               1. Opprett gratis skjema på https://formspree.io
               2. Bytt <form>-linjen under til:
                  <form id="gjesteforslag-skjema"
                        action="https://formspree.io/f/DIN_SKJEMA_ID"
                        method="POST">
               3. Fjern id="gjesteforslag-skjema" fra skjemaet, eller
                  fjern skjema-blokken i js/main.js, så mailto-skriptet
                  ikke overstyrer innsendingen.
               ===================================================== -->
          <form class="form" id="gjesteforslag-skjema">
            <div>
              <label for="navn">Ditt navn</label>
              <input type="text" id="navn" name="navn" autocomplete="name" required>
            </div>
            <div>
              <label for="epost">Din e-post</label>
              <input type="email" id="epost" name="epost" autocomplete="email" required>
            </div>
            <div>
              <label for="forslag">Hvem eller hva foreslår du?</label>
              <input type="text" id="forslag" name="forslag" placeholder="Navn, tema eller begge deler" required>
            </div>
            <div>
              <label for="hvorfor">Hvorfor passer dette i Spørretimen?</label>
              <textarea id="hvorfor" name="hvorfor" placeholder="Fortell kort om historien, faget eller erfaringen" required></textarea>
            </div>
            <div>
              <button type="submit" class="btn btn-primary">Send forslag</button>
            </div>
            <p class="form-note">
              Knappen åpner e-postprogrammet ditt med et ferdig utfylt utkast til
              ${esc(SITE.epost)}. Ingenting lagres på denne nettsiden.
            </p>
          </form>
        </div>

        <div>
          <span class="eyebrow">Direkte</span>
          <h2>Kontaktinfo</h2>
          <div class="divider" aria-hidden="true"><span></span></div>
          <div class="card">
            <h3>E-post</h3>
            <p><a href="mailto:${esc(SITE.epost)}" data-spor="contact_click"><strong>${esc(SITE.epost)}</strong></a></p>
            <p>Vi svarer så raskt vi kan – som regel innen få dager.</p>
          </div>
          <div class="card" style="margin-top:1.5rem;">
            <h3>Foredrag</h3>
            <p>Skal dere ha et arrangement eller en fagdag? Se <a href="/foredrag/">temaene under utvikling</a> og ta kontakt.</p>
          </div>
          <div class="card" style="margin-top:1.5rem;">
            <h3>Annonsering og samarbeid</h3>
            <p>Er du på jakt etter en samarbeidspartner? Les mer om <a href="/samarbeid/">annonsering og samarbeid</a>.</p>
          </div>
          <div class="card" style="margin-top:1.5rem;">
            <h3>Følg og lytt</h3>
            ${K.plattformKnapper(null, { stil: "btn-ghost" })}
          </div>
        </div>
      </div>
    </section>`;

  return side({
    tittel: "Kontakt",
    beskrivelse: `Kontakt Spørretimen på ${SITE.epost} – for gjesteforslag, temaforslag, foredrag, samarbeid eller presse.`,
    sti: "/kontakt/",
    innhold,
    schema: [
      smulerSchema,
      {
        "@type": "ContactPage",
        name: "Kontakt",
        url: `${SITE.domene}/kontakt/`,
        isPartOf: { "@id": `${SITE.domene}/#nettsted` },
      },
    ],
  });
}

/* ---------- /samarbeid/ ---------- */
function samarbeid() {
  const { markup: smuler, schema: smulerSchema } = K.brodsmuler([
    { navn: "Forsiden", url: "/" },
    { navn: "Annonsering og samarbeid", url: "/samarbeid/" },
  ]);

  const innhold = `    <section class="page-hero">
      <div class="container">
        ${smuler}
        <span class="eyebrow">For annonsører</span>
        <h1>Annonsering og samarbeid</h1>
        <p class="lead">Nå et nysgjerrig, voksent og engasjert norsk publikum – i et miljø bygget på tillit og kvalitet.</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        ${K.seksjonHode({
          stikktittel: "Nøkkeltall",
          tittel: "Spørretimen i tall",
          ingress:
            "Plassholdertall – oppdateres fortløpende. Be om oppdatert medieinfo for ferske tall.",
          senter: true,
        })}
        <div class="stats">
          <div class="stat"><div class="stat-value">XX</div><div class="stat-label">Publiseringer</div></div>
          <div class="stat"><div class="stat-value">XX&nbsp;000</div><div class="stat-label">Visninger og avspillinger</div></div>
          <div class="stat"><div class="stat-value">XX&nbsp;000</div><div class="stat-label">Rekkevidde i sosiale medier</div></div>
        </div>
      </div>
    </section>

    <section class="section section-alt">
      <div class="container">
        ${K.seksjonHode({
          stikktittel: "Hvorfor Spørretimen",
          tittel: "Et publikum som faktisk lytter",
        })}
        <div class="grid grid-3">
          <article class="card">
            <h3>Lange lytterøkter</h3>
            <p>Podkastlyttere er blant de mest oppmerksomme mediebrukerne som finnes. Budskapet leses ikke i forbifarten – det lyttes til.</p>
          </article>
          <article class="card">
            <h3>Troverdig kontekst</h3>
            <p>Spørretimen er bygget på grundighet og ærlighet. Samarbeidspartnere presenteres ryddig og transparent.</p>
          </article>
          <article class="card">
            <h3>Bred, norsk målgruppe</h3>
            <p>Temabredden gir kontakt med lyttere fra hele landet – fra økonomi og teknologi til friluftsliv og helse.</p>
          </article>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        ${K.seksjonHode({
          stikktittel: "Muligheter",
          tittel: "Slik kan vi samarbeide",
        })}
        <div class="grid grid-3">
          <article class="card">
            <h3>Episodesponsing</h3>
            <p>Din merkevare presenteres i starten og/eller underveis i én eller flere episoder, lest av programlederen.</p>
          </article>
          <article class="card">
            <h3>Fast partnerskap</h3>
            <p>Langsiktig synlighet gjennom en episodeserie eller en hel sesong – inkludert synlighet på nett og i sosiale medier.</p>
          </article>
          <article class="card">
            <h3>Innholdssamarbeid</h3>
            <p>Temaepisoder, spalter eller klipp utviklet sammen med dere – alltid tydelig merket og redaksjonelt forankret.</p>
          </article>
        </div>
        <div class="mt-3">
          ${K.ctaBanner({
            stikktittel: "Ta kontakt",
            tittel: "Skal vi snakke sammen?",
            tekst:
              "Send oss noen linjer om selskapet ditt og hva dere ønsker å oppnå, så tar vi kontakt med medieinfo, tall og priser.",
            knapper: `<a class="btn btn-primary" href="mailto:${esc(SITE.epost)}?subject=${encodeURIComponent("Samarbeid med Spørretimen")}" data-spor="contact_click">Kontakt oss om samarbeid</a>`,
          })}
        </div>
      </div>
    </section>`;

  return side({
    tittel: "Annonsering og samarbeid",
    beskrivelse:
      "Nå et engasjert norsk publikum gjennom Spørretimen. Annonsering, sponsorater og innholdssamarbeid – ta kontakt for medieinfo og priser.",
    sti: "/samarbeid/",
    innhold,
    schema: [smulerSchema],
  });
}

/* ---------- /personvern/ ---------- */
function personvern() {
  const { markup: smuler, schema: smulerSchema } = K.brodsmuler([
    { navn: "Forsiden", url: "/" },
    { navn: "Personvern", url: "/personvern/" },
  ]);

  const innhold = `    <section class="page-hero">
      <div class="container">
        ${smuler}
        <span class="eyebrow">Personvern</span>
        <h1>Personvernerklæring</h1>
        <p class="lead">Kort fortalt: Denne nettsiden samler inn så lite som overhodet mulig.</p>
      </div>
    </section>

    <section class="section">
      <div class="container prose">
        <h2>Hvem er behandlingsansvarlig?</h2>
        <p>
          Spørretimen ved Jan Sindre Heltne er ansvarlig for behandlingen av
          personopplysninger på ${esc(SITE.domene.replace("https://", ""))}. Spørsmål kan rettes til
          <a href="mailto:${esc(SITE.epost)}">${esc(SITE.epost)}</a>.
        </p>

        <h2>Hvilke opplysninger behandles?</h2>
        <p>
          Nettsiden er en statisk informasjonsside. Vi bruker ikke informasjonskapsler
          (cookies) til sporing, og vi lagrer ingen personopplysninger om deg på
          serveren vår.
        </p>
        <ul>
          <li>
            <strong>Interessemarkeringer:</strong> Når du trykker «Jeg vil høre mer»,
            lagres valget i din egen nettleser (localStorage). Det forlater ikke
            maskinen din, med mindre vi har satt opp innsamling – se avsnittet under.
          </li>
          <li>
            <strong>E-post:</strong> Sender du oss e-post, behandler vi navnet,
            e-postadressen og innholdet du selv oppgir. Opplysningene brukes kun til å
            svare på henvendelsen og slettes når de ikke lenger er nødvendige.
          </li>
          <li>
            <strong>Webhotell:</strong> Leverandøren av nettsiden kan logge tekniske
            data (som IP-adresse og tidspunkt) for drift og sikkerhet. Dette er
            standard for alle nettsider og styres av leverandørens egne vilkår.
          </li>
          <li>
            <strong>Skrifttyper:</strong> Nettsiden laster skrifttyper fra Google Fonts.
            Din nettleser henter da skriftfilene fra Googles servere, som kan registrere
            IP-adressen din. Les mer i
            <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Googles personvernerklæring</a>.
          </li>
          <li>
            <strong>Video:</strong> Videoer lastes først fra YouTube når du selv
            trykker på avspillingsknappen. Gjør du det, gjelder YouTubes egne vilkår.
          </li>
        </ul>

        <h2>Analyse og statistikk</h2>
        <p>
          Nettsiden er forberedt for besøksstatistikk, men <strong>per i dag er ingen
          analyseverktøy aktivert</strong>, og det sendes ingen data til tredjeparter
          for statistikkformål. Dersom dette endrer seg, oppdateres denne siden med
          hvilket verktøy som brukes, hva som registreres og hvilket grunnlag
          behandlingen har.
        </p>
        <p>
          Det samme gjelder innsamling av interessemarkeringer: dersom vi begynner å
          samle inn hvilke temaer folk ønsker seg, vil det stå her, og det vil ikke
          være koblet til navn eller e-post med mindre du selv oppgir det.
        </p>

        <h2>Lenker til andre tjenester</h2>
        <p>
          Nettsiden lenker til eksterne tjenester som Spotify, YouTube og sosiale
          medier. Når du følger en slik lenke, gjelder personvernerklæringen til den
          aktuelle tjenesten.
        </p>

        <h2>Dine rettigheter</h2>
        <p>
          Du har rett til innsyn i, retting og sletting av opplysninger vi eventuelt
          har om deg, samt rett til å klage til
          <a href="https://www.datatilsynet.no" target="_blank" rel="noopener noreferrer">Datatilsynet</a>.
          Ta kontakt på ${esc(SITE.epost)}, så hjelper vi deg.
        </p>
        <p>
          Vil du fjerne interessemarkeringene dine, kan du tømme nettleserdataene for
          dette nettstedet. Da forsvinner de umiddelbart.
        </p>

        <h2>Endringer</h2>
        <p>
          Denne erklæringen kan bli oppdatert ved behov, for eksempel hvis nettsiden
          tar i bruk nye verktøy. Siste versjon finner du alltid på denne siden.
        </p>
      </div>
    </section>`;

  return side({
    tittel: "Personvern",
    beskrivelse:
      "Personvernerklæring for sporretimen.no – hvilke opplysninger som behandles, og hvilke rettigheter du har.",
    sti: "/personvern/",
    robots: "noindex, follow",
    innhold,
    schema: [smulerSchema],
  });
}

/* ---------- /redaksjonelle-prinsipper/ ---------- */
function redaksjonelt() {
  const { markup: smuler, schema: smulerSchema } = K.brodsmuler([
    { navn: "Forsiden", url: "/" },
    { navn: "Redaksjonelle prinsipper", url: "/redaksjonelle-prinsipper/" },
  ]);

  const innhold = `    <section class="page-hero">
      <div class="container">
        ${smuler}
        <span class="eyebrow">Redaksjonelt</span>
        <h1>Redaksjonelle prinsipper</h1>
        <p class="lead">Hvordan vi jobber, hva vi står for, og hva du kan holde oss til.</p>
      </div>
    </section>

    <section class="section">
      <div class="container prose">
        <h2>Formålet</h2>
        <p>
          Spørretimen skal gjøre kompliserte temaer lettere å forstå, uten å gjøre dem
          dummere. Vi går heller ett skritt dypere enn ett skritt raskere.
        </p>

        <h2>Kilder og etterrettelighet</h2>
        <p>
          Forklaringer i Spørretimen Forklart skal kunne etterprøves. Der vi bygger på
          offentlig statistikk, regelverk eller forskning, oppgir vi hvem som står bak.
          Er noe omstridt i faget, skal det sies at det er omstridt.
        </p>
        <p>
          Vi skiller mellom hva som er etablert kunnskap, hva som er vanlig praksis, og
          hva som er vår egen vurdering.
        </p>

        <h2>Retting av feil</h2>
        <p>
          Vi gjør feil. Finner du en, si fra til
          <a href="mailto:${esc(SITE.epost)}">${esc(SITE.epost)}</a>. Reelle faktafeil rettes,
          og ved vesentlige rettinger opplyser vi om at innholdet er endret.
        </p>

        <h2>Gjester</h2>
        <p>
          Gjester stiller opp fordi de har noe å fortelle, ikke fordi de har betalt for
          det. Gjester får ikke lese eller godkjenne redigeringen, men vi tilstreber at
          de blir gjengitt slik de faktisk mente.
        </p>

        <h2>Annonsering og samarbeid</h2>
        <p>
          Kommersielt innhold skal alltid være tydelig merket, og skal aldri fremstå som
          redaksjonelt innhold. Samarbeidspartnere har ingen innflytelse på hvilke
          spørsmål som stilles eller hvilke konklusjoner som trekkes i redaksjonelt
          innhold.
        </p>

        <h2>Ikke rådgivning</h2>
        <p>
          Innhold om økonomi i Spørretimen er ment å forklare hvordan ting henger sammen.
          Det er <strong>ikke</strong> individuell finansiell rådgiving, og skal ikke
          leses som en anbefaling om å kjøpe eller selge noe. Ta kontakt med en kvalifisert
          rådgiver før du gjør beslutninger med betydning for din egen økonomi.
        </p>

        <h2>Presseetikk</h2>
        <p>
          Vi legger Vær Varsom-plakatens prinsipper til grunn for det redaksjonelle
          arbeidet, særlig når det gjelder kildekritikk, samtidig imøtegåelse og omtale
          av enkeltpersoner.
        </p>
      </div>
    </section>`;

  return side({
    tittel: "Redaksjonelle prinsipper",
    beskrivelse:
      "Slik jobber Spørretimen: kilder, retting av feil, forholdet til gjester og samarbeidspartnere, og hvorfor økonomiinnhold ikke er finansiell rådgivning.",
    sti: "/redaksjonelle-prinsipper/",
    innhold,
    schema: [smulerSchema],
  });
}

/* ---------- 404 ---------- */
function ikkeFunnet() {
  const innhold = `    <section class="hero">
      <div class="container">
        <img class="hero-logo" src="/assets/logo-sporretimen-gull.svg" alt="Spørretimen" width="560" height="96">
        <h1>Godt spørsmål – men denne siden finnes ikke.</h1>
        <p class="intro">Siden kan være flyttet eller slettet. La oss ta deg tilbake til noe som finnes.</p>
        <div class="platform-buttons">
          <a class="btn btn-primary" href="/">Til forsiden</a>
          <a class="btn btn-ghost" href="/forklart/">Utforsk Forklart</a>
          <a class="btn btn-ghost" href="/sok/">Søk</a>
        </div>
      </div>
    </section>`;

  return side({
    tittel: "Siden finnes ikke",
    beskrivelse: "Siden du lette etter finnes ikke.",
    sti: "/404.html",
    robots: "noindex",
    innhold,
  });
}

module.exports = {
  om,
  spaltene,
  foredrag,
  profil,
  kontakt,
  samarbeid,
  personvern,
  redaksjonelt,
  ikkeFunnet,
};
