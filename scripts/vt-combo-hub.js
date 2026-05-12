(function () {
  "use strict";

  function setHidden(el, hidden) {
    if (!el) return;
    if (hidden) el.setAttribute("hidden", "");
    else el.removeAttribute("hidden");
  }

  function initHub(root) {
    const tierTabs = Array.from(root.querySelectorAll('[data-vt-combo-tier1="true"]'));
    const panels = Array.from(root.querySelectorAll('[data-vt-combo-panel="tier1"]'));
    if (tierTabs.length < 2 || panels.length < 2) return;

    const physicalPanel = panels[0];
    const digitalPanel = panels[1];

    function ensureSectionTitle(panel, text, kind) {
      let title = panel.querySelector(".vt-combo-hub__section-title");
      if (!title) {
        title = document.createElement("p");
        title.className = "ui-label vt-colors-group-label vt-combo-hub__section-title";
        panel.insertBefore(title, panel.firstChild);
      }
      title.textContent = text;
      title.setAttribute("data-vt-combo-kind", kind);
    }

    // No tabs layout: show both physical and digital blocks.
    root.querySelectorAll(".vt-combo-hub__variant-row").forEach(function (el) {
      el.setAttribute("hidden", "");
    });
    root.querySelectorAll(".vt-combo-hub__tier-digital-modes").forEach(function (el) {
      el.setAttribute("hidden", "");
    });
    root.querySelectorAll(".vt-combo-hub__tier1").forEach(function (el) {
      el.setAttribute("hidden", "");
    });
    root.querySelectorAll('[data-vt-combo-digital-mode-panel="true"]').forEach(function (el, idx) {
      setHidden(el, idx !== 0);
    });

    // Build separate section blocks with local headings.
    ensureSectionTitle(physicalPanel, "Физический контент", "physical");
    ensureSectionTitle(digitalPanel, "Цифровой контент", "digital");

    digitalPanel.classList.add("vt-combo-hub__panel--digital");

    // Show all 6 physical + all 8 digital cards at once.
    physicalPanel.querySelectorAll('[data-vt-combo-physical-panel="true"]').forEach(function (el) {
      el.removeAttribute("hidden");
    });
    digitalPanel.querySelectorAll('[data-vt-combo-allowed-panel="true"]').forEach(function (el) {
      el.removeAttribute("hidden");
    });
    digitalPanel.querySelectorAll('[data-vt-combo-forbidden-panel="true"]').forEach(function (el) {
      el.setAttribute("hidden", "");
    });

    physicalPanel.removeAttribute("hidden");
    digitalPanel.removeAttribute("hidden");

    let toggleBtn = root.querySelector(".vt-combo-hub__toggle-digital");
    if (!toggleBtn) {
      toggleBtn = document.createElement("button");
      toggleBtn.type = "button";
      toggleBtn.className = "vt-combo-hub__toggle-digital";
    }
    function placeToggle(expanded) {
      // Closed state: button sits under "Физический контент".
      // Open state: button migrates under expanded "Цифровой контент".
      if (expanded) {
        digitalPanel.appendChild(toggleBtn);
      } else {
        physicalPanel.appendChild(toggleBtn);
      }
    }

    function setDigitalExpanded(expanded) {
      root.classList.toggle("vt-combo-hub--digital-open", expanded);
      toggleBtn.textContent = expanded ? "Скрыть" : "Показать для других носителей";
      toggleBtn.setAttribute("aria-expanded", expanded ? "true" : "false");
      placeToggle(expanded);
    }

    setDigitalExpanded(false);
    toggleBtn.addEventListener("click", function () {
      const isOpen = root.classList.contains("vt-combo-hub--digital-open");
      setDigitalExpanded(!isOpen);
      window.requestAnimationFrame(function () {
        window.dispatchEvent(new Event("resize"));
      });
    });

    window.requestAnimationFrame(function () {
      window.dispatchEvent(new Event("resize"));
    });
  }

  function boot() {
    document.querySelectorAll("[data-vt-combo-hub]").forEach(initHub);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
