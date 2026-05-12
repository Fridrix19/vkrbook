(function () {
  "use strict";

  function initTabs() {
    const block = document.querySelector(".vt-typo-static");
    if (!block || block.dataset.tabsReady === "true") return;

    const title = block.querySelector(".vt-typo-static__title");
    const headings = Array.from(block.querySelectorAll(".vt-typo-static__env"));
    const lists = Array.from(block.querySelectorAll(".vt-typo-static__list"));
    if (!title || headings.length === 0 || headings.length !== lists.length) return;

    const tabs = document.createElement("div");
    tabs.className = "vt-typo-static__tabs";
    tabs.setAttribute("role", "tablist");
    tabs.setAttribute("aria-label", "Среда применения");

    const groups = headings.map(function (heading, i) {
      return { heading: heading, list: lists[i] };
    });

    groups.forEach(function (group, i) {
      const tab = document.createElement("button");
      tab.type = "button";
      tab.className = "vt-typo-static__tab";
      tab.setAttribute("role", "tab");
      tab.setAttribute("data-vt-typo-tab", String(i));
      tab.setAttribute("aria-selected", i === 0 ? "true" : "false");
      tab.setAttribute("tabindex", i === 0 ? "0" : "-1");
      tab.textContent = group.heading.textContent || ("Вкладка " + (i + 1));
      tabs.appendChild(tab);
    });

    title.insertAdjacentElement("afterend", tabs);

    const tabEls = Array.from(tabs.querySelectorAll(".vt-typo-static__tab"));

    function activate(idx) {
      tabEls.forEach(function (tab, i) {
        const active = i === idx;
        tab.setAttribute("aria-selected", active ? "true" : "false");
        tab.setAttribute("tabindex", active ? "0" : "-1");
      });

      groups.forEach(function (group, i) {
        const active = i === idx;
        if (active) {
          group.heading.style.display = "";
          group.list.style.display = "grid";
          group.heading.removeAttribute("hidden");
          group.list.removeAttribute("hidden");
        } else {
          group.heading.style.display = "none";
          group.list.style.display = "none";
          group.heading.setAttribute("hidden", "");
          group.list.setAttribute("hidden", "");
        }
      });
    }

    tabEls.forEach(function (tab, i) {
      tab.addEventListener("click", function () {
        activate(i);
      });
    });

    activate(0);
    block.dataset.tabsReady = "true";
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initTabs);
  } else {
    initTabs();
  }
})();
