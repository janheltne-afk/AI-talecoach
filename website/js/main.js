/* =========================================================
   SPØRRETIMEN – felles funksjonalitet
   =========================================================

   ALLE eksterne lenker byttes HER (og bare her).
   Erstatt plassholder-verdiene med de ekte adressene, f.eks.:
   SPOTIFY_URL: "https://open.spotify.com/show/DIN_ID"
   ========================================================= */

const SITE_CONFIG = {
  SPOTIFY_URL: "https://open.spotify.com/", // TODO: bytt til showets Spotify-lenke
  YOUTUBE_URL: "https://www.youtube.com/", // TODO: bytt til kanalens YouTube-lenke
  INSTAGRAM_URL: "https://www.instagram.com/", // TODO: bytt til Instagram-profilen
  TIKTOK_URL: "https://www.tiktok.com/", // TODO: bytt til TikTok-profilen
  KONTAKT_EPOST: "hei@sporretimen.no",

  /* Stemmeknappene på kommende episoder lagrer alltid stemmen lokalt i
     besøkendes egen nettleser. Vil du i tillegg SAMLE INN stemmene, så du
     ser hvilke episoder folk ønsker seg mest, lager du et gratis skjema på
     https://formspree.io og limer inn adressen under, f.eks.:
     STEMME_ENDEPUNKT: "https://formspree.io/f/DIN_SKJEMA_ID"
     Står den tom, blir stemmene kun liggende hos den enkelte besøkende. */
  STEMME_ENDEPUNKT: "",
};

/* ---------- Plattformlenker ----------
   Alle elementer med data-platform="spotify" | "youtube" |
   "instagram" | "tiktok" | "epost" får riktig lenke automatisk. */
document.querySelectorAll("[data-platform]").forEach((el) => {
  const key = el.dataset.platform;
  const map = {
    spotify: SITE_CONFIG.SPOTIFY_URL,
    youtube: SITE_CONFIG.YOUTUBE_URL,
    instagram: SITE_CONFIG.INSTAGRAM_URL,
    tiktok: SITE_CONFIG.TIKTOK_URL,
    epost: "mailto:" + SITE_CONFIG.KONTAKT_EPOST,
  };
  if (map[key]) {
    el.href = map[key];
    if (key !== "epost") {
      el.target = "_blank";
      el.rel = "noopener noreferrer";
    }
  }
});

/* ---------- E-postadresse i tekst ---------- */
document.querySelectorAll("[data-epost-tekst]").forEach((el) => {
  el.textContent = SITE_CONFIG.KONTAKT_EPOST;
});

/* ---------- Mobilmeny ---------- */
const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");

if (navToggle && siteNav) {
  navToggle.addEventListener("click", () => {
    const open = siteNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(open));
  });
}

/* ---------- Årstall i bunntekst ---------- */
document.querySelectorAll("[data-year]").forEach((el) => {
  el.textContent = new Date().getFullYear();
});

/* ---------- Gjesteforslag-skjema (mailto) ----------
   Skjemaet bygger en ferdig utfylt e-post til KONTAKT_EPOST.
   Vil du heller bruke Formspree? Se kommentaren i kontakt.html. */
const guestForm = document.querySelector("#gjesteforslag-skjema");

if (guestForm) {
  guestForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const data = new FormData(guestForm);
    const emne = "Gjesteforslag til Spørretimen: " + (data.get("forslag") || "");
    const kropp = [
      "Navn: " + (data.get("navn") || ""),
      "E-post: " + (data.get("epost") || ""),
      "",
      "Hvem/hva foreslås:",
      data.get("forslag") || "",
      "",
      "Hvorfor passer dette i Spørretimen:",
      data.get("hvorfor") || "",
    ].join("\n");

    window.location.href =
      "mailto:" +
      SITE_CONFIG.KONTAKT_EPOST +
      "?subject=" +
      encodeURIComponent(emne) +
      "&body=" +
      encodeURIComponent(kropp);
  });
}
