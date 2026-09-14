/* =========================================================
   SPØRRETIMEN – felles funksjonalitet
   =========================================================
   Mobilmeny, årstall i bunnteksten og forslagsskjemaet.

   Merk: plattformlenker og e-postadresse settes nå direkte i
   HTML-en av generatoren. Skal du endre dem, gjør det i
   site/data/site.js og kjør `node site/build.js`.
   ========================================================= */

(function () {
  "use strict";

  /* ---------- Mobilmeny ---------- */
  var knapp = document.querySelector(".nav-toggle");
  var meny = document.querySelector(".site-nav");

  if (knapp && meny) {
    knapp.addEventListener("click", function () {
      var apen = meny.classList.toggle("is-open");
      knapp.setAttribute("aria-expanded", String(apen));
      knapp.setAttribute("aria-label", apen ? "Lukk meny" : "Åpne meny");
    });

    /* Lukk menyen med Escape */
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && meny.classList.contains("is-open")) {
        meny.classList.remove("is-open");
        knapp.setAttribute("aria-expanded", "false");
        knapp.focus();
      }
    });
  }

  /* ---------- Årstall i bunnteksten ---------- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* ---------- Forslagsskjema ----------
     Bygger en ferdig utfylt e-post. Vil du heller bruke
     Formspree, se den kommenterte oppskriften i malen for
     kontaktsiden: site/sider/statiske.js */
  var skjema = document.querySelector("#gjesteforslag-skjema");

  if (skjema && !skjema.getAttribute("action")) {
    skjema.addEventListener("submit", function (e) {
      e.preventDefault();

      var data = new FormData(skjema);
      var epost =
        (window.SPORRETIMEN_CONFIG && window.SPORRETIMEN_CONFIG.epost) ||
        "hei@sporretimen.no";

      var emne = "Forslag til Spørretimen: " + (data.get("forslag") || "");
      var kropp = [
        "Navn: " + (data.get("navn") || ""),
        "E-post: " + (data.get("epost") || ""),
        "",
        "Hvem/hva foreslås:",
        data.get("forslag") || "",
        "",
        "Hvorfor passer dette i Spørretimen:",
        data.get("hvorfor") || "",
      ].join("\n");

      if (window.Sporretimen && window.Sporretimen.track) {
        window.Sporretimen.track("contact_click", { skjema: "gjesteforslag" });
      }

      window.location.href =
        "mailto:" +
        epost +
        "?subject=" +
        encodeURIComponent(emne) +
        "&body=" +
        encodeURIComponent(kropp);
    });
  }
})();
