(function () {
  "use strict";

  function initEmbed() {
    var rulesBlock = document.querySelector(".vt-sticker-rules");
    if (!rulesBlock) return;

    var existing = document.querySelector(".vt-sticker-service");
    if (existing) return;

    var section = document.createElement("section");
    section.className = "vt-sticker-service";
    section.setAttribute("aria-label", "Свой сервис");

    section.innerHTML =
      '<h3 class="vt-sticker-service__title">Свой сервис</h3>' +
      '<div class="vt-sticker-service__description-grid">' +
      '  <p class="vt-sticker-service__description">Для упрощения работы с графикой разработан инструмент, который позволяет загрузить любую иллюстрацию и преобразовать её в стикер в фирменном стиле УниВенд (с обводкой и peel-эффектом).</p>' +
      '  <p class="vt-sticker-service__description vt-sticker-service__description--right">Использование инструмента обязательно при создании новых стикеров, чтобы сохранить единый визуальный стиль бренда и всех его графических элементов.</p>' +
      '</div>' +
      '<div class="vt-sticker-service__frame-wrap">' +
      '  <iframe src="https://sticker-peel.vercel.app/" title="Sticker Peel Tool" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="clipboard-read; clipboard-write"></iframe>' +
      "</div>";

    rulesBlock.insertAdjacentElement("afterend", section);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initEmbed);
  } else {
    initEmbed();
  }
})();
