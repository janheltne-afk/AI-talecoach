/* =========================================================
   SPØRRETIMEN – filtrering og søk
   =========================================================
   Filtrerer kortene som allerede ligger i HTML-en. Alt innhold
   er servergenerert, så søkemotorer ser hele listen uansett
   hvilket filter en besøkende har valgt.

   Filtrene leser data-attributtene på hvert kort:
   data-serie, data-format, data-tema, data-undertemaer,
   data-status og data-sok.
   ========================================================= */

(function () {
  "use strict";

  var panel = document.querySelector("[data-filter-panel]");
  if (!panel) return;

  var beholder = document.querySelector(".filtrerbar");
  if (!beholder) return;

  var kort = Array.prototype.slice.call(beholder.querySelectorAll(".kort"));
  var sokefelt = panel.querySelector("[data-filter-sok]");
  var status = panel.querySelector("[data-filter-status]");
  var aktive = {};
  var sokeTid;

  function passerer(element) {
    /* Alle valgte filtre må stemme (OG mellom grupper) */
    for (var nokkel in aktive) {
      var verdi = aktive[nokkel];
      if (!verdi) continue;

      if (nokkel === "undertema") {
        var liste = (element.dataset.undertemaer || "").split(" ");
        if (liste.indexOf(verdi) === -1) return false;
      } else if (element.dataset[nokkel] !== verdi) {
        return false;
      }
    }

    var sok = sokefelt ? sokefelt.value.trim().toLowerCase() : "";
    if (sok) {
      var tekst = element.dataset.sok || "";
      /* Alle søkeordene må finnes */
      var ord = sok.split(/\s+/);
      for (var i = 0; i < ord.length; i++) {
        if (tekst.indexOf(ord[i]) === -1) return false;
      }
    }

    return true;
  }

  function oppdater() {
    var synlige = 0;

    kort.forEach(function (element) {
      var vis = passerer(element);
      element.hidden = !vis;
      if (vis) synlige++;
    });

    if (status) {
      if (synlige === kort.length) {
        status.textContent = "";
      } else if (synlige === 0) {
        status.textContent = "Ingen treff. Prøv et bredere filter eller et annet søkeord.";
      } else {
        status.textContent =
          "Viser " + synlige + " av " + kort.length + " publiseringer.";
      }
    }
  }

  /* ---------- Filterknapper ---------- */
  panel.querySelectorAll("[data-filter-nokkel]").forEach(function (knapp) {
    knapp.addEventListener("click", function () {
      var nokkel = knapp.dataset.filterNokkel;
      var verdi = knapp.dataset.filterVerdi;

      aktive[nokkel] = verdi;

      panel
        .querySelectorAll('[data-filter-nokkel="' + nokkel + '"]')
        .forEach(function (sosken) {
          var valgt = sosken === knapp;
          sosken.classList.toggle("aktiv", valgt);
          sosken.setAttribute("aria-pressed", String(valgt));
        });

      oppdater();
    });
  });

  /* ---------- Søkefelt ---------- */
  if (sokefelt) {
    sokefelt.addEventListener("input", function () {
      clearTimeout(sokeTid);
      oppdater();

      /* Rapporter søket først når brukeren har stoppet å skrive */
      sokeTid = setTimeout(function () {
        var verdi = sokefelt.value.trim();
        if (verdi.length > 2 && window.Sporretimen && window.Sporretimen.track) {
          window.Sporretimen.track("search_query", { sok: verdi.toLowerCase() });
        }
      }, 1200);
    });
  }

  /* ---------- Forhåndsvalg fra adressen ----------
     /forklart/?tema=okonomi eller ?format=boker-forklart */
  var params = new URLSearchParams(window.location.search);
  ["serie", "format", "tema", "undertema", "status"].forEach(function (nokkel) {
    var verdi = params.get(nokkel);
    if (!verdi) return;
    var knapp = panel.querySelector(
      '[data-filter-nokkel="' + nokkel + '"][data-filter-verdi="' + verdi + '"]'
    );
    if (knapp) knapp.click();
  });

  var sok = params.get("q");
  if (sok && sokefelt) {
    sokefelt.value = sok;
    oppdater();
  }
})();
