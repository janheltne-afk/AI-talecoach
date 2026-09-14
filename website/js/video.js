/* =========================================================
   SPØRRETIMEN – videoinnbygging
   =========================================================
   Videoen lastes fra YouTube først når besøkende faktisk
   trykker på avspilling. Det gir raskere sidelasting, og
   ingen kontakt med YouTube for dem som bare leser teksten.
   ========================================================= */

(function () {
  "use strict";

  document.querySelectorAll(".video-innbygging").forEach(function (boks) {
    var knapp = boks.querySelector(".video-start");
    if (!knapp) return;

    knapp.addEventListener("click", function () {
      var id = boks.dataset.videoId;
      if (!id) return;

      var ramme = document.createElement("iframe");
      ramme.src =
        "https://www.youtube-nocookie.com/embed/" +
        encodeURIComponent(id) +
        "?autoplay=1&rel=0";
      ramme.title = boks.dataset.videoTittel || "Video";
      ramme.allow =
        "accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture";
      ramme.allowFullscreen = true;
      ramme.loading = "lazy";
      ramme.referrerPolicy = "strict-origin-when-cross-origin";

      boks.innerHTML = "";
      boks.appendChild(ramme);
      boks.classList.add("lastet");

      if (window.Sporretimen && window.Sporretimen.track) {
        window.Sporretimen.track("video_play", {
          content_id: boks.dataset.sporId,
          video_id: id,
        });
      }
    });
  });
})();
