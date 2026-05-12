(function () {
  "use strict";

  function moveWeightsToFooter() {
    var footer = document.querySelector("footer");
    var weightsBlock = document.querySelector(".vt-font-details__block--weights");
    if (!footer || !weightsBlock) return;

    var mount = document.querySelector(".vt-footer-weights-mount");
    if (!mount) {
      mount = document.createElement("section");
      mount.className = "vt-footer-weights-mount";
      footer.appendChild(mount);
    }

    var heading = weightsBlock.querySelector(".vt-font-subtitle");
    if (heading) heading.textContent = "НАЧЕРТАНИЯ";

    mount.appendChild(weightsBlock);

    var licensesMeta = document.querySelector(".vt-font-licenses-meta");
    if (licensesMeta) mount.appendChild(licensesMeta);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", moveWeightsToFooter);
  } else {
    moveWeightsToFooter();
  }
  window.addEventListener("load", moveWeightsToFooter);
})();
