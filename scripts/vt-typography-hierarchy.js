(function () {
  "use strict";

  function mapWeightLabel(label) {
    if (label === "Bold") return "700";
    if (label === "SemiBold") return "600";
    if (label === "Regular") return "400";
    return "300";
  }

  function mapFamilyLabel(label) {
    // Project has only two shipped faces: Bold and Light.
    if (label === "Bold" || label === "SemiBold") return '"Gros Ventre Bold", Arial, sans-serif';
    return '"Gros Ventre Light", Arial, sans-serif';
  }

  function buildRows(items) {
    return items
      .map(function (item) {
        const weight = mapWeightLabel(item.weightLabel);
        const family = mapFamilyLabel(item.weightLabel);

        return (
          '<li class="vt-typo-hierarchy__row">' +
          '<div class="vt-typo-hierarchy__sample-wrap">' +
          '<p class="vt-typo-hierarchy__sample" style="font-family:' +
          family +
          " !important;font-style:normal;font-weight:" +
          weight +
          " !important;font-size:" +
          item.sizePt +
          "pt !important;color:#3C3744;line-height:.9;\">" +
          item.role +
          "</p>" +
          "</div>" +
          '<div class="vt-typo-hierarchy__meta">' +
          '<p class="vt-typo-hierarchy__spec">Gros Ventre ' +
          item.weightLabel +
          ", " +
          item.sizePt +
          "pt</p>" +
          '<p class="vt-typo-hierarchy__color">#3C3744</p>' +
          "</div>" +
          "</li>"
        );
      })
      .join("");
  }

  function buildPanel(title, key, items, isActive) {
    return (
      '<section class="vt-typo-hierarchy__panel"' +
      (isActive ? "" : ' hidden') +
      ' data-vt-typo-panel="' +
      key +
      '">' +
      '<h4 class="vt-typo-hierarchy__group-title">' +
      title +
      "</h4>" +
      '<ul class="vt-typo-hierarchy__list">' +
      buildRows(items) +
      "</ul>" +
      "</section>"
    );
  }

  function buildBlock() {
    const desktop = [
      { role: "Заголовок 1", weightLabel: "Bold", sizePt: 206 },
      { role: "Заголовок 2", weightLabel: "SemiBold", sizePt: 46 },
      { role: "Подзаголовок 1", weightLabel: "Light", sizePt: 36 },
      { role: "Подзаголовок 2", weightLabel: "SemiBold", sizePt: 32 },
      { role: "Кнопки и стоимость товаров", weightLabel: "SemiBold", sizePt: 24 },
      { role: "Подзаголовок 3", weightLabel: "SemiBold", sizePt: 20 },
      { role: "Основной текст", weightLabel: "Light", sizePt: 18 },
      { role: "Подписи", weightLabel: "Regular", sizePt: 14 },
    ];

    const mobile = [
      { role: "Заголовок 1", weightLabel: "Bold", sizePt: 69 },
      { role: "Заголовок 2", weightLabel: "SemiBold", sizePt: 45 },
      { role: "Подзаголовок 1", weightLabel: "Light", sizePt: 36 },
      { role: "Подзаголовок 2", weightLabel: "SemiBold", sizePt: 24 },
      { role: "Кнопки и стоимость товаров", weightLabel: "SemiBold", sizePt: 18 },
      { role: "Подзаголовок 3", weightLabel: "SemiBold", sizePt: 18 },
      { role: "Основной текст", weightLabel: "Light", sizePt: 16 },
      { role: "Подписи", weightLabel: "Regular", sizePt: 14 },
    ];

    const digital = [
      { role: "Заголовок 1", weightLabel: "Bold", sizePt: 103 },
      { role: "Заголовок 2", weightLabel: "Bold", sizePt: 72 },
      { role: "Текст в стикере", weightLabel: "SemiBold", sizePt: 45 },
      { role: "Подзаголовок 1", weightLabel: "SemiBold", sizePt: 44 },
      { role: "Подзаголовок 2", weightLabel: "SemiBold", sizePt: 32 },
      { role: "Основной текст", weightLabel: "Light", sizePt: 24 },
    ];

    return (
      '<section id="vt-typo-hierarchy" class="vt-typo-hierarchy" aria-label="Иерархия типографики">' +
      '<h3 class="vt-typo-hierarchy__title">Иерархия типографики: заголовки, основной текст, подписи</h3>' +
      '<div class="vt-typo-hierarchy__tabs" role="tablist" aria-label="Тип среды">' +
      '<button type="button" class="vt-typo-hierarchy__tab" role="tab" aria-selected="true" tabindex="0" data-vt-typo-tab="desktop">Сайт (десктоп)</button>' +
      '<button type="button" class="vt-typo-hierarchy__tab" role="tab" aria-selected="false" tabindex="-1" data-vt-typo-tab="mobile">Сайт (мобильная версия)</button>' +
      '<button type="button" class="vt-typo-hierarchy__tab" role="tab" aria-selected="false" tabindex="-1" data-vt-typo-tab="digital">Цифровой контент</button>' +
      "</div>" +
      '<div class="vt-typo-hierarchy__panels">' +
      buildPanel("Сайт (десктоп)", "desktop", desktop, true) +
      buildPanel("Сайт (мобильная версия)", "mobile", mobile, false) +
      buildPanel("Цифровой контент", "digital", digital, false) +
      "</div>" +
      "</section>"
    );
  }

  function injectStyles() {
    if (document.getElementById("vt-typo-hierarchy-styles")) return;
    const style = document.createElement("style");
    style.id = "vt-typo-hierarchy-styles";
    style.textContent =
      ".vt-typo-hierarchy{display:grid;gap:20px;padding-top:32px}" +
      ".vt-typo-hierarchy__title{margin:0;font-size:clamp(1.125rem,1.8vw,1.5rem);line-height:32px;letter-spacing:.02em;text-transform:uppercase;color:var(--text--text-primary,#1e1919)}" +
      ".vt-typo-hierarchy__tabs{display:flex;flex-wrap:wrap;gap:8px}" +
      ".vt-typo-hierarchy__tab{margin:0;font:inherit;font-size:.95rem;line-height:1.2;letter-spacing:.02em;background:transparent;border:1px solid rgba(17,17,17,.2);padding:8px 12px;cursor:pointer;color:#3C3744}" +
      ".vt-typo-hierarchy__tab[aria-selected='true']{background:#3C3744;color:#fff;border-color:#3C3744}" +
      ".vt-typo-hierarchy__panel[hidden]{display:none!important}" +
      ".vt-typo-hierarchy__group-title{margin:0 0 10px;font-size:1rem;line-height:32px;font-weight:500;color:var(--text--text-primary,#1e1919)}" +
      ".vt-typo-hierarchy__list{list-style:none;margin:0;padding:0;display:grid;gap:0}" +
      ".vt-typo-hierarchy__row{display:grid;grid-template-columns:minmax(0,1fr) minmax(220px,300px);gap:32px;align-items:start;padding:0;border:none;background:transparent}" +
      ".vt-typo-hierarchy__sample-wrap{min-width:0;overflow:hidden}" +
      ".vt-typo-hierarchy__sample{margin:0;white-space:nowrap;letter-spacing:-.04em}" +
      ".vt-typo-hierarchy__meta{display:grid;gap:0;align-content:start;padding-top:.15em}" +
      ".vt-typo-hierarchy__spec,.vt-typo-hierarchy__color{margin:0;color:#3C3744}" +
      ".vt-typo-hierarchy__spec{font-family:'Gros Ventre Light','Atlasgrotesk Web',Arial,sans-serif;font-size:1rem;line-height:1.15}" +
      ".vt-typo-hierarchy__color{font-size:.84rem;line-height:1.3;color:rgba(60,55,68,.8)}" +
      "@media (max-width:991px){.vt-typo-hierarchy{padding-top:24px;gap:14px}.vt-typo-hierarchy__row{grid-template-columns:minmax(0,1fr);gap:6px;padding-bottom:14px}.vt-typo-hierarchy__meta{padding-top:0}}";
    document.head.appendChild(style);
  }

  function initTabs(root) {
    const tabs = Array.from(root.querySelectorAll("[data-vt-typo-tab]"));
    const panels = {
      desktop: root.querySelector('[data-vt-typo-panel="desktop"]'),
      mobile: root.querySelector('[data-vt-typo-panel="mobile"]'),
      digital: root.querySelector('[data-vt-typo-panel="digital"]'),
    };

    function activate(key) {
      tabs.forEach(function (tab) {
        const active = tab.getAttribute("data-vt-typo-tab") === key;
        tab.setAttribute("aria-selected", active ? "true" : "false");
        tab.setAttribute("tabindex", active ? "0" : "-1");
      });
      Object.keys(panels).forEach(function (panelKey) {
        if (!panels[panelKey]) return;
        if (panelKey === key) panels[panelKey].removeAttribute("hidden");
        else panels[panelKey].setAttribute("hidden", "");
      });
    }

    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        activate(tab.getAttribute("data-vt-typo-tab"));
      });
    });
  }

  function init() {
    if (document.getElementById("vt-typo-hierarchy")) return;
    const section = document.querySelector(".vt-font-licenses-content");
    if (!section) return;

    const anchor = section.querySelector(".vt-font-specimens-row");
    if (!anchor) return;

    injectStyles();
    anchor.insertAdjacentHTML("afterend", buildBlock());
    initTabs(section);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
