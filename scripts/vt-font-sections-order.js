(function () {
  "use strict";

  function removeIntervals(content) {
    var intervals = content.querySelectorAll(
      ".vt-font-details__block--intervals, .vt-font-intervals"
    );
    intervals.forEach(function (node) {
      if (node && node.parentElement) node.remove();
    });

    var details = content.querySelector(".vt-font-details");
    if (details && !details.children.length) {
      details.remove();
    }
  }

  function init() {
    var content = document.querySelector(".vt-font-licenses-content");
    if (!content || content.dataset.fontSectionsReady === "true") return;

    removeIntervals(content);

    var title = content.querySelector(".vt-font-licenses-title");
    var specimensRow = content.querySelector(".vt-font-specimens-row");
    if (title && specimensRow && title.nextElementSibling !== specimensRow) {
      title.insertAdjacentElement("afterend", specimensRow);
    }

    var typoBlock = content.querySelector(".vt-typo-static");
    if (specimensRow && typoBlock && specimensRow.nextElementSibling !== typoBlock) {
      specimensRow.insertAdjacentElement("afterend", typoBlock);
    }

    content.dataset.fontSectionsReady = "true";
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
