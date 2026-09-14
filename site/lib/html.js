/* =========================================================
   SPØRRETIMEN – små hjelpefunksjoner for HTML
   ========================================================= */

function esc(tekst) {
  if (tekst === null || tekst === undefined) return "";
  return String(tekst)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/* Tekst til bruk inne i et JSON-LD-felt */
function jsonLd(objekt) {
  return JSON.stringify(objekt, null, 2).replace(/</g, "\\u003c");
}

function formaterDato(iso) {
  if (!iso) return "";
  const [ar, mnd, dag] = iso.split("-").map(Number);
  const maneder = [
    "januar", "februar", "mars", "april", "mai", "juni",
    "juli", "august", "september", "oktober", "november", "desember",
  ];
  return `${dag}. ${maneder[mnd - 1]} ${ar}`;
}

/* Fjerner tomme elementer og slår sammen */
function join(deler, skille = "\n") {
  return deler.filter(Boolean).join(skille);
}

/* Kutter tekst til metabeskrivelse uten å dele et ord */
function kort(tekst, maks = 155) {
  const rein = String(tekst || "").replace(/\s+/g, " ").trim();
  if (rein.length <= maks) return rein;
  return rein.slice(0, rein.lastIndexOf(" ", maks - 1)).trim() + "…";
}

/* Enkel slug for søkeindeks og ankere */
function slugify(tekst) {
  return String(tekst)
    .toLowerCase()
    .replace(/[æ]/g, "ae")
    .replace(/[ø]/g, "o")
    .replace(/[å]/g, "a")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

module.exports = { esc, jsonLd, formaterDato, join, kort, slugify };
