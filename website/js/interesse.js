/* =========================================================
   SPØRRETIMEN – interessemarkeringer
   =========================================================
   Knappene "Jeg vil høre mer" på temaer, innhold og foredrag.

   Slik virker det:
   - Valget lagres i besøkendes egen nettleser (localStorage),
     slik at knappen husker seg selv og kan trykkes av igjen.
   - Hendelsen sendes til sporingslaget (js/analytics.js), slik
     at den dukker opp i analyseverktøyet når ett er koblet på.
   - Er INTERESSE_ENDEPUNKT satt i js/config.js, sendes den
     også dit, slik at interessen kan leses av direkte.

   Typer: "topic" (tema), "content" (publisering), "lecture"
   (foredrag). Hendelsene heter topic_interest,
   content_interest og lecture_interest.
   ========================================================= */

(function () {
  "use strict";

  var LAGER = "sporretimen-interesse";

  function les() {
    try {
      return JSON.parse(localStorage.getItem(LAGER)) || {};
    } catch (e) {
      return {}; // privat vindu eller blokkert lagring
    }
  }

  function lagre(data) {
    try {
      localStorage.setItem(LAGER, JSON.stringify(data));
    } catch (e) {
      /* Da gjelder valget bare for denne økten */
    }
  }

  function nokkel(type, id) {
    return type + ":" + id;
  }

  function send(type, id, tittel) {
    var hendelse =
      type === "topic"
        ? "topic_interest"
        : type === "lecture"
          ? "lecture_interest"
          : "content_interest";

    if (window.Sporretimen && window.Sporretimen.track) {
      window.Sporretimen.track(hendelse, {
        interesse_type: type,
        interesse_id: id,
        interesse_tittel: tittel,
      });
    }

    var endepunkt =
      window.SPORRETIMEN_CONFIG && window.SPORRETIMEN_CONFIG.interesseEndepunkt;

    if (endepunkt) {
      fetch(endepunkt, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          type: type,
          id: id,
          tittel: tittel,
          side: window.location.pathname,
          tidspunkt: new Date().toISOString(),
        }),
      }).catch(function () {
        /* Valget er uansett lagret lokalt */
      });
    }
  }

  function settTilstand(knapp, aktiv) {
    var tekst = knapp.querySelector(".interesse-tekst");
    if (!tekst) return;

    if (!knapp.dataset.originalTekst) {
      knapp.dataset.originalTekst = tekst.textContent;
    }

    knapp.classList.toggle("har-stemt", aktiv);
    knapp.setAttribute("aria-pressed", String(aktiv));
    tekst.textContent = aktiv ? "Registrert – takk!" : knapp.dataset.originalTekst;
  }

  function start() {
    var valgt = les();

    document.querySelectorAll(".interesse-knapp").forEach(function (knapp) {
      var type = knapp.dataset.interesseType;
      var id = knapp.dataset.interesseId;
      var tittel = knapp.dataset.interesseTittel || id;
      var n = nokkel(type, id);

      settTilstand(knapp, Boolean(valgt[n]));

      knapp.addEventListener("click", function () {
        var data = les();
        var erValgt = Boolean(data[n]);

        if (erValgt) {
          delete data[n];
          settTilstand(knapp, false);
        } else {
          data[n] = new Date().toISOString();
          settTilstand(knapp, true);
          send(type, id, tittel);
        }

        lagre(data);
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
