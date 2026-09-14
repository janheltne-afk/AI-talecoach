/* =========================================================
   SPØRRETIMEN – hendelsessporing
   =========================================================
   Ett sted som samler alle hendelser på nettstedet, slik at
   analyseverktøy kan kobles på uten å endre resten av koden.

   SLIK KOBLER DU PÅ ET VERKTØY
   ---------------------------------------------------------
   Nettsiden sender ikke data noe sted i dag. Når du vil måle:

   1. Legg til verktøyets skript i <head> via site/lib/layout.js
      (feltet ekstraHead), eller like før </body>.
   2. Sett analytics.aktiv = true i site/data/site.js.
   3. Oppdater personvernsiden – den sier i dag uttrykkelig at
      ingen analyseverktøy er aktivert.
   4. Husk å oppdatere CSP-en i vercel.json, _headers og
      .htaccess, ellers blokkeres skriptet.

   Funksjonen under sender automatisk videre til Plausible,
   PostHog eller Google Analytics hvis ett av dem er lastet.

   HENDELSER SOM SENDES
   ---------------------------------------------------------
   content_view          hver sidevisning, med metadata
   video_play            noen starter en video
   spotify_click         klikk til Spotify
   youtube_click         klikk til YouTube
   topic_interest        interesse for et tema
   content_interest      interesse for en konkret publisering
   lecture_interest      interesse for et foredrag
   related_content_click klikk på innholdskort
   contact_click         klikk på kontakt/e-post
   search_query          søk i filterfeltet
   ========================================================= */

(function () {
  "use strict";

  var KO = []; // hendelser før et verktøy er koblet på

  /* Metadata om siden, satt som data-attributter på <body> */
  function sidedata() {
    var b = document.body ? document.body.dataset : {};
    return {
      side_sti: window.location.pathname,
      content_id: b.contentId || undefined,
      series: b.series || undefined,
      format: b.format || undefined,
      topic: b.topic || undefined,
      subtopic: b.subtopic || undefined,
    };
  }

  function rens(objekt) {
    var ut = {};
    Object.keys(objekt).forEach(function (n) {
      if (objekt[n] !== undefined && objekt[n] !== null && objekt[n] !== "") {
        ut[n] = objekt[n];
      }
    });
    return ut;
  }

  function track(hendelse, data) {
    var nyttelast = rens(Object.assign({}, sidedata(), data || {}));

    /* Plausible */
    if (typeof window.plausible === "function") {
      window.plausible(hendelse, { props: nyttelast });
    }
    /* PostHog */
    if (window.posthog && typeof window.posthog.capture === "function") {
      window.posthog.capture(hendelse, nyttelast);
    }
    /* Google Analytics (gtag) */
    if (typeof window.gtag === "function") {
      window.gtag("event", hendelse, nyttelast);
    }
    /* Google Tag Manager */
    if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push(Object.assign({ event: hendelse }, nyttelast));
    }

    /* Ingen verktøy tilkoblet: behold i minnet slik at man kan
       inspisere window.Sporretimen.ko i konsollen. */
    KO.push({ hendelse: hendelse, data: nyttelast, tid: Date.now() });
    if (KO.length > 200) KO.shift();

    if (window.SPORRETIMEN_DEBUG) {
      console.log("[sporing]", hendelse, nyttelast);
    }
  }

  window.Sporretimen = window.Sporretimen || {};
  window.Sporretimen.track = track;
  window.Sporretimen.ko = KO;

  /* ---------- Sidevisning ---------- */
  function start() {
    track("content_view", { tittel: document.title });

    /* ---------- Klikk med data-spor ---------- */
    document.addEventListener("click", function (e) {
      var el = e.target.closest("[data-spor]");
      if (!el) return;
      track(el.dataset.spor, {
        mal: el.getAttribute("href") || undefined,
        content_id: el.dataset.sporId || undefined,
        tekst: (el.textContent || "").trim().slice(0, 80) || undefined,
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
