(function () {
  "use strict";

  function removeWrap() {
    var wraps = document.querySelectorAll(".strat-4-rive-wrap");
    wraps.forEach(function (node) {
      if (node && node.parentElement) node.remove();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", removeWrap);
  } else {
    removeWrap();
  }
})();
