(function () {
  "use strict";

  function relocateMeta() {
    const section = document.querySelector(".vt-font-licenses-content");
    if (!section) return;

    const meta = section.querySelector(".vt-font-licenses-meta");
    const firstColumn = section.querySelector(".vt-font-specimen-column:first-child");
    if (!meta || !firstColumn) return;

    const firstCopy = firstColumn.querySelector(".vt-font-licenses-copy");
    if (firstCopy) {
      firstCopy.insertAdjacentElement("afterend", meta);
    } else {
      firstColumn.appendChild(meta);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", relocateMeta);
  } else {
    relocateMeta();
  }
})();
