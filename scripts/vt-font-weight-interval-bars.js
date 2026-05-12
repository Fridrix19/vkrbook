(function () {
  "use strict";

  var CYRILLIC_SAMPLE = "Аа Бб Вв Гг Дд Ее Ёё Жж Зз Ии Йй Кк Лл Мм Нн Оо Пп Рр Сс Тт Уу Фф Хх Цц Чч Шш Щщ Ъъ Ыы Ьь Ээ Юю Яя";
  var LATIN_SAMPLE = "Aa Bb Cc Dd Ee Ff Gg Hh Ii Jj Kk Ll Mm Nn Oo Pp Qq Rr Ss Tt Uu Vv Ww Xx Yy Zz";
  var NUMBER_SAMPLE = "0123456789";
  var WEIGHTS = [
    { title: "Gros Ventre (Bold)", cls: "bold" },
    { title: "Gros Ventre (SemiBold)", cls: "semibold" },
    { title: "Gros Ventre (Regular)", cls: "regular" },
    { title: "Gros Ventre (Light)", cls: "light" }
  ];

  function createSampleLine(text) {
    var p = document.createElement("p");
    p.className = "vt-font-weight-card__line";
    p.textContent = text;
    return p;
  }

  function init() {
    var block = document.querySelector(".vt-font-details__block--weights");
    if (!block || block.dataset.weightsReady === "true") return;

    block.setAttribute("aria-label", "НАЧЕРТАНИЯ");
    block.innerHTML = "";

    var subtitle = document.createElement("h3");
    subtitle.className = "vt-font-subtitle";
    subtitle.textContent = "НАЧЕРТАНИЯ";
    block.appendChild(subtitle);

    var grid = document.createElement("div");
    grid.className = "vt-font-weights-grid";

    WEIGHTS.forEach(function (item) {
      var card = document.createElement("article");
      card.className = "vt-font-weight-card vt-font-weight-card--" + item.cls;

      var title = document.createElement("h4");
      title.className = "vt-font-weight-card__title";
      title.textContent = item.title;

      var sample = document.createElement("div");
      sample.className = "vt-font-weight-card__sample";
      sample.appendChild(createSampleLine(CYRILLIC_SAMPLE));
      sample.appendChild(createSampleLine(CYRILLIC_SAMPLE));
      sample.appendChild(createSampleLine(LATIN_SAMPLE));
      sample.appendChild(createSampleLine(LATIN_SAMPLE));
      sample.appendChild(createSampleLine(NUMBER_SAMPLE));
      sample.appendChild(createSampleLine(NUMBER_SAMPLE));

      card.appendChild(title);
      card.appendChild(sample);
      grid.appendChild(card);
    });

    block.appendChild(grid);
    block.dataset.weightsReady = "true";
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
