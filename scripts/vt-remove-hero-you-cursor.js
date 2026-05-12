(function () {
  "use strict";

  function removeYouCursorInHero() {
    var candidates = document.querySelectorAll(".opening .cursortag, .opening .cursor-anchor");
    if (!candidates.length) return;

    candidates.forEach(function (node) {
      var tag = node.classList.contains("cursortag") ? node : node.querySelector(".cursortag");
      if (!tag) return;

      var name = (tag.getAttribute("data-name") || "").trim().toLowerCase();
      var text = (tag.textContent || "").trim().toLowerCase();
      var isYou = name === "you" || text === "you";

      if (!isYou) return;

      var anchor = tag.closest(".cursor-anchor");
      if (anchor && anchor.parentElement) {
        anchor.remove();
      } else if (tag.parentElement) {
        tag.remove();
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", removeYouCursorInHero);
  } else {
    removeYouCursorInHero();
  }
})();
