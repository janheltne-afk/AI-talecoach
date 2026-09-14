/* =========================================================
   SPØRRETIMEN – global konfigurasjon
   =========================================================
   Alt som gjelder hele nettstedet: adresser, lenker, meny.
   Endrer du noe her, kjør `node site/build.js` for å bygge
   sidene på nytt.
   ========================================================= */

const SITE = {
  navn: "Spørretimen",
  domene: "https://sporretimen.no",
  sprak: "nb-NO",
  epost: "hei@sporretimen.no",

  slagord: "Gode spørsmål. Interessante mennesker. Nye perspektiver.",
  beskrivelse:
    "Spørretimen utforsker mennesker, ideer og temaer det er verdt å forstå bedre. Gjennom lange samtaler og korte, kildebaserte forklaringer gjør vi kompliserte ting lettere å forstå.",

  /* ---------- Plattformlenker ----------
     BYTT UT disse med de ekte adressene. De brukes overalt
     på nettstedet, så det holder å endre dem her. */
  lenker: {
    spotify: "https://open.spotify.com/", // TODO: showets Spotify-adresse
    youtube: "https://www.youtube.com/", // TODO: kanalens YouTube-adresse
    applePodcasts: "", // TODO: Apple Podcasts-adresse (tom = skjules)
    instagram: "https://www.instagram.com/", // TODO
    tiktok: "https://www.tiktok.com/", // TODO
    linkedin: "", // TODO (tom = skjules)
  },

  /* ---------- Innsamling av interesse ----------
     Interessemarkeringer ("Jeg vil høre mer om dette") lagres
     alltid i besøkendes egen nettleser. Vil du i tillegg samle
     dem inn, lag et gratis skjema på https://formspree.io og
     lim adressen inn her. Tom = kun lokalt.
     Husk å oppdatere personvernsiden hvis du slår dette på. */
  interesseEndepunkt: "",
};

/* ---------- Hovedmeny ---------- */
const HOVEDMENY = [
  { url: "/samtaler/", navn: "Samtaler" },
  { url: "/forklart/", navn: "Forklart" },
  { url: "/temaer/", navn: "Temaer" },
  { url: "/gjester/", navn: "Gjester" },
  { url: "/foredrag/", navn: "Foredrag" },
  { url: "/om/", navn: "Om" },
];

/* ---------- Bunntekst ---------- */
const FOOTER_MENYER = [
  {
    tittel: "Innhold",
    lenker: [
      { url: "/samtaler/", navn: "Samtaler" },
      { url: "/forklart/", navn: "Spørretimen Forklart" },
      { url: "/temaer/", navn: "Temaer" },
      { url: "/temaer/okonomi/", navn: "Økonomi" },
      { url: "/gjester/", navn: "Gjester" },
      { url: "/sok/", navn: "Søk" },
    ],
  },
  {
    tittel: "Om og kontakt",
    lenker: [
      { url: "/om/", navn: "Om Spørretimen" },
      { url: "/jan-sindre-heltne/", navn: "Jan Sindre Heltne" },
      { url: "/foredrag/", navn: "Foredrag" },
      { url: "/spaltene/", navn: "Spaltene" },
      { url: "/kontakt/", navn: "Kontakt" },
      { url: "/kontakt/#foreslaa-gjest", navn: "Foreslå gjest" },
      { url: "/samarbeid/", navn: "Annonsering og samarbeid" },
    ],
  },
];

const FOOTER_JURIDISK = [
  { url: "/personvern/", navn: "Personvern" },
  { url: "/redaksjonelle-prinsipper/", navn: "Redaksjonelle prinsipper" },
];

module.exports = { SITE, HOVEDMENY, FOOTER_MENYER, FOOTER_JURIDISK };
