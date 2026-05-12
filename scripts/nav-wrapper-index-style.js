(function () {
  "use strict";

  var STYLE_ID = "nav-wrapper-index-style";
  var CLIP_NS = "http://www.w3.org/2000/svg";
  var BASE_W = 352;
  var BASE_H = 416;
  var SVG_VERSION = "hand-v1";
  var paths = [
    "M1.4 2.2 C19 -3.1, 43 8.4, 71 1.7 C99 -4.6, 127 10.1, 155 2.4 C183 -5.4, 211 10.7, 240 1.8 C269 -5.1, 299 10.5, 329 2.1 C338 -0.4, 344.2 0.7, 349.1 2.4 C345.3 35.2, 353.9 68.4, 347.2 102.2 C340.9 135.4, 354.4 169, 347.1 202.6 C340.3 236.1, 354 269.9, 347.4 303.7 C341.5 337.8, 353.7 371.6, 346.9 402.6 C320.5 406.4, 293.1 421.2, 264.5 413.5 C236.5 405.9, 207.4 421.3, 178.9 413 C150.2 404.8, 120 420.5, 91 413.4 C62.3 406.4, 31.5 421.2, 2.2 414 C6.4 380.7, -1.9 348.9, 2.3 316.2 C6.2 284.5, -1.8 252.6, 2 220.2 C5.7 188.5, -1.2 156.5, 1.7 124 C4.4 92.2, -0.9 60.1, 1.3 27.8 C2.1 16.2, 0.5 8.6, 1.4 2.2 Z",
    "M1.1 1.8 C24 -2.7, 50 9.7, 80 1.2 C109 -6, 139 11.4, 169 1.5 C199 -5.6, 228 10.9, 258 1.4 C287 -5.5, 317 9.6, 348.7 2 C344.4 33.6, 353.6 65.8, 347.9 99.7 C342.4 132.7, 354 166.6, 347.3 200.4 C340.9 233.4, 353.7 267.6, 347 301.2 C341.2 334.9, 353.9 368.7, 347.2 401 C344.8 407.1, 347.6 410, 348 412.6 C319 406.9, 289.3 420.6, 259.4 413 C230 405.5, 200.1 421.5, 169.8 412.6 C140.3 403.9, 109.3 420.9, 79.3 413.3 C49.4 405.8, 18.3 420.3, 2 411.2 C6.9 378.4, -1.8 346.3, 2.1 313.8 C6 282, -2 249.7, 2 217.4 C5.8 185.4, -1.3 153.4, 1.9 120.8 C4.7 89.1, -1.2 57.5, 1.2 24.9 C1.9 15.5, 0.2 7.5, 1.1 1.8 Z",
    "M1.8 2.5 C29 -4.1, 58 10.3, 89 1.6 C120 -7, 151 12.2, 182 2.1 C213 -6.3, 244 12.8, 275 1.7 C304 -5.7, 330 8.5, 349.2 2.8 C345.6 36.9, 354.1 71.2, 347 106.1 C340.3 140.4, 354.5 175, 346.8 209.8 C339.8 244.3, 353.1 279.2, 347.6 314 C342.5 348.6, 352.7 382.6, 346.5 407.1 C317.6 404.8, 287.9 421.7, 257.7 413.2 C227.8 404.7, 197 421, 167 412.8 C136.5 404.5, 104.9 421.4, 74.2 413 C43.6 404.6, 13.1 419.1, 2.4 410.4 C7.5 376.2, -2 343.1, 2.2 309.4 C6.2 276.3, -2.1 243, 2 209.2 C5.9 176.1, -1.5 143, 1.8 109.1 C4.8 75.8, -1 42.7, 1.4 10.8 C1.8 6.9, 1.2 4.2, 1.8 2.5 Z",
    "M1.3 2.1 C20 -2.4, 44 7.9, 73 1.4 C101 -4.4, 129 10.2, 159 2.6 C188 -5.1, 217 11.7, 247 1.8 C276 -5.6, 306 10.8, 336 1.5 C341.9 0.1, 346 0.9, 349.1 2.3 C346.2 36.1, 353.4 70.2, 348 104.5 C342.8 138.2, 353.8 172.5, 347.9 206.5 C342.1 239.7, 354 274, 347.1 308.2 C341 342.6, 353.5 377.1, 346.8 405.5 C322.2 408.8, 296.6 420.6, 269.9 413.7 C243.5 406.9, 216.3 420.8, 189.4 412.7 C162.7 404.7, 134.3 420.7, 107 413.5 C79.7 406.2, 50.3 420.6, 2.1 414 C6.1 380.8, -1.9 349.3, 2.3 316.4 C6.1 284.7, -1.7 253, 1.8 220.5 C5.2 188.7, -1.1 156.9, 1.6 124.1 C4.3 92.2, -1 60.1, 1.2 27.7 C2 16.2, 0.6 8.3, 1.3 2.1 Z",
    "M1 1.7 C26 -3.8, 55 10.7, 87 1.3 C118 -7.7, 149 13.2, 181 1.7 C212 -7, 244 13.5, 276 1.5 C306 -5.9, 332 7.7, 349 2.2 C345.1 34.3, 353.8 66.9, 347.1 100.8 C340.8 134.2, 354.2 168.3, 347 202.7 C340.2 236.4, 353.5 270.9, 347.8 305.1 C342.5 338.8, 352.5 372.5, 346.7 402.7 C319.4 405.7, 290.7 421.7, 261.4 413.3 C232.7 405.1, 202.8 421.1, 173.7 412.9 C144.3 404.5, 113.6 421.6, 84 413 C54.6 404.4, 23.3 420.1, 2 411.4 C6.8 378.4, -2.1 346.6, 2.1 313.7 C6.1 281.7, -2 249.6, 1.9 217 C5.5 184.8, -1.3 152.8, 1.7 120 C4.4 88.1, -1 56, 1.2 23.6 C1.7 14.4, 0.2 7.1, 1 1.7 Z",
    "M1.6 2.4 C22 -3.5, 48 9.4, 78 1.8 C108 -5.7, 137 11.8, 168 2.3 C198 -5.2, 228 12.6, 259 1.7 C289 -6.1, 319 11.1, 348.9 2.6 C345.4 37.2, 353.9 72, 347.1 107.6 C340.7 142.2, 354.6 177.2, 346.9 212.7 C339.9 247.4, 353.3 282.8, 347.7 318.3 C342.3 353.4, 352.8 387.9, 346.4 409.8 C318.9 403.8, 290.6 421.6, 261.7 413 C233 404.5, 203.2 421.1, 174 412.6 C144.4 404.1, 113.5 421.5, 83.2 412.9 C53.4 404.4, 22.1 420.7, 2.3 410.6 C7 376.5, -1.8 343.4, 2.4 308.7 C6.3 275.4, -1.8 242.1, 2 208 C5.6 174.4, -1.2 141.1, 1.8 106.6 C4.6 72.7, -0.9 39, 1.6 8.4 C1.9 5.8, 1.1 4, 1.6 2.4 Z",
    "M1.2 2 C18 -2.8, 41 8.6, 69 1.5 C97 -4.7, 125 10.8, 154 2.7 C183 -4.9, 212 11.8, 242 1.9 C271 -5.8, 301 11.3, 332 1.6 C339 -0.4, 344.5 0.9, 349 2.2 C346.4 35.4, 353.4 68.9, 348.2 102.9 C343 136.2, 353.7 170.2, 347.8 204.1 C342 237.1, 354.1 271, 347 305 C340.8 339.3, 353.7 373.7, 346.9 405.7 C321 407, 294.5 420.8, 267 413.5 C239.7 406.1, 211.4 420.9, 183.8 412.9 C156.2 405, 127.1 420.6, 99 413.2 C71 405.9, 40.9 420.4, 2.1 413.9 C5.8 380.6, -1.9 348.8, 2.2 316 C5.9 284.5, -1.7 252.8, 1.9 220.3 C5.2 188.5, -1.2 156.8, 1.6 124.2 C4.3 92.3, -1 60.4, 1.2 28 C2 16.6, 0.5 8.9, 1.2 2 Z",
    "M1.7 2.6 C27 -4.5, 57 11.3, 89 1.9 C121 -8, 153 13.7, 185 2.4 C217 -7.2, 249 13.9, 281 1.9 C310 -5.2, 334 8.1, 349.1 2.9 C345.7 37.1, 354.1 71.7, 347.1 107 C340.5 141.5, 354.5 176.5, 346.9 212 C339.9 246.7, 353 282, 347.5 317.2 C342.2 352.5, 352.9 387.1, 346.2 409.9 C319.1 403.8, 291 421.7, 261.9 413 C233.1 404.4, 203.2 421.2, 173.9 412.5 C144.1 403.7, 113 421.7, 82.4 412.9 C52.4 404.4, 20.9 420.7, 2.2 410.5 C7.1 376.4, -1.8 343.1, 2.3 308.6 C6.3 275.2, -1.9 241.8, 2 207.7 C5.7 174, -1.2 140.6, 1.8 106 C4.6 72.3, -0.9 38.7, 1.7 8.8 C2 5.9, 1.2 4.2, 1.7 2.6 Z"
  ];

  function ensureStyle() {
    if (document.getElementById(STYLE_ID)) return;
    var style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent =
      ".hand-drawn-tiles-defs{position:absolute;width:0;height:0;overflow:hidden;pointer-events:none;}" +
      ".line-vertical-left,.line-vertical-right,.line-hor,.opening-hor-top,.opening-hor-bot,.line-horizontal-top{display:none!important;}" +
      ".nav-wrapper>.nav-tile>a.tile.hand-drawn-tile{position:relative;overflow:hidden;isolation:isolate;clip-path:var(--hand-clip-path);-webkit-clip-path:var(--hand-clip-path);background:transparent!important;color:#111111!important;box-shadow:0 14px 36px rgba(44,34,26,.12);transition:transform .35s cubic-bezier(.35,0,.2,1),box-shadow .35s cubic-bezier(.35,0,.2,1),filter .35s cubic-bezier(.35,0,.2,1);}" +
      ".nav-wrapper>.nav-tile>a.tile.hand-drawn-tile::before{content:'';position:absolute;inset:0;background:radial-gradient(circle at 20% 18%,rgba(255,255,255,.32),transparent 34%),linear-gradient(180deg,rgba(255,255,255,.12),rgba(0,0,0,.04));mix-blend-mode:soft-light;pointer-events:none;z-index:0;}" +
      ".nav-wrapper>.nav-tile>a.tile.hand-drawn-tile:hover,.nav-wrapper>.nav-tile>a.tile.hand-drawn-tile:focus-visible{background:transparent!important;color:#111111!important;transform:translate3d(0,-6px,0) rotate(var(--hand-tilt-hover,0deg));box-shadow:0 20px 44px rgba(44,34,26,.2);filter:brightness(1.02);}" +
      ".nav-wrapper>.nav-tile>a.tile.hand-drawn-tile:focus-visible{outline:none;}" +
      ".nav-wrapper>.nav-tile>a.tile.hand-drawn-tile .tile-title,.nav-wrapper>.nav-tile>a.tile.hand-drawn-tile>div{position:relative;z-index:1;}" +
      ".nav-wrapper>.nav-tile>a.tile.hand-drawn-tile .tile-title{color:#111111!important;}" +
      ".nav-wrapper>.nav-tile>a.tile.hand-drawn-tile>:not(.hand-drawn-frame):not(.tile-title){filter:none;}" +
      ".hand-drawn-frame{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:3;overflow:visible;}" +
      ".hand-drawn-frame path{fill:none;stroke:#000;stroke-width:1;stroke-linecap:round;stroke-linejoin:round;vector-effect:non-scaling-stroke;}";
    document.head.appendChild(style);
  }

  function applyTileBrandImages() {
    var inPagesDir = /\/pages\//i.test(window.location.pathname);
    var prefix = inPagesDir ? "../" : "./";
    var items = [
      { selector: ".strategy-visual-square", file: "Univend.png" },
      { selector: ".voice-tone-visual-container", file: "Visualstyle.png" },
      { selector: ".logo-visual-square", file: "odormlenie.png" },
      { selector: ".typography-visual-square", file: "Typortaph.png" },
      { selector: ".iconography-visual-square", file: "micro.png" },
      { selector: ".color-visual-square", file: "prod.png" },
      { selector: ".imagery-visual-square", file: "postprod.png" },
      { selector: ".motion-visual-container", file: "information.png" }
    ];

    items.forEach(function (item) {
      document.querySelectorAll(item.selector).forEach(function (node) {
        node.style.backgroundImage = "url('" + prefix + "mainimg/" + item.file + "')";
        node.style.backgroundPosition = "center";
        node.style.backgroundRepeat = "no-repeat";
        node.style.backgroundSize = "contain";
        node.style.position = "relative";
        node.style.overflow = "hidden";
        Array.prototype.forEach.call(node.children, function (child) {
          child.style.opacity = "0";
          child.style.pointerEvents = "none";
        });
      });
    });
  }

  function applyTileTitles() {
    var labels = {
      tilecolor: "Продакшн",
      tileimagery: "Постпродакшн",
      tilemotion: "Информация"
    };

    Object.keys(labels).forEach(function (id) {
      var tile = document.getElementById(id);
      if (!tile) return;
      var title = tile.querySelector(".tile-title");
      if (title) title.innerHTML = labels[id];
    });
  }

  function applyPageTitles() {
    var path = (window.location.pathname || "").toLowerCase();
    var pageTitle = "";

    if (path.indexOf("/color.html") !== -1) pageTitle = "Продакшн";
    if (path.indexOf("/imagery.html") !== -1) pageTitle = "Постпродакшн";
    if (path.indexOf("/motion.html") !== -1) pageTitle = "Информация";
    if (!pageTitle) return;

    var openingTitle = document.querySelector(".opening .title-wrapper .tile-title");
    if (openingTitle) openingTitle.innerHTML = pageTitle;

    var navPageTitle = document.querySelector(".nav-page-title");
    if (navPageTitle) navPageTitle.textContent = pageTitle;

    var homeLogoText = document.querySelector(".home-logo.home-logo-text");
    if (homeLogoText) homeLogoText.textContent = pageTitle;
  }

  function ensureDefsRoot() {
    var defsRoot = document.querySelector(".hand-drawn-tiles-defs");
    if (defsRoot) return defsRoot;
    defsRoot = document.createElementNS(CLIP_NS, "svg");
    defsRoot.setAttribute("class", "hand-drawn-tiles-defs");
    defsRoot.setAttribute("aria-hidden", "true");
    defsRoot.setAttribute("focusable", "false");
    defsRoot.appendChild(document.createElementNS(CLIP_NS, "defs"));
    document.body.appendChild(defsRoot);
    return defsRoot;
  }

  function createClipPath(defs, id, pathData) {
    var clipPath = document.createElementNS(CLIP_NS, "clipPath");
    clipPath.setAttribute("id", id);
    clipPath.setAttribute("clipPathUnits", "objectBoundingBox");
    var path = document.createElementNS(CLIP_NS, "path");
    path.setAttribute("d", pathData);
    path.setAttribute("transform", "scale(" + 1 / BASE_W + " " + 1 / BASE_H + ")");
    clipPath.appendChild(path);
    defs.appendChild(clipPath);
  }

  function ensureBorderSvg(tile, pathData) {
    var svg = tile.querySelector(".hand-drawn-frame");
    if (!svg) {
      svg = document.createElementNS(CLIP_NS, "svg");
      svg.setAttribute("class", "hand-drawn-frame");
      svg.setAttribute("viewBox", "0 0 " + BASE_W + " " + BASE_H);
      svg.setAttribute("preserveAspectRatio", "none");
      svg.setAttribute("aria-hidden", "true");
      svg.appendChild(document.createElementNS(CLIP_NS, "path"));
      tile.appendChild(svg);
    }
    svg.querySelector("path").setAttribute("d", pathData);
  }

  function applyHandDrawnTiles() {
    var tiles = document.querySelectorAll(".nav-wrapper > .nav-tile > a.tile");
    if (!tiles.length) return;
    ensureStyle();
    applyTileBrandImages();
    applyTileTitles();
    applyPageTitles();
    var defsRoot = ensureDefsRoot();
    var defs = defsRoot.querySelector("defs");

    tiles.forEach(function (tile, index) {
      var pathData = paths[index % paths.length];
      var clipId = "hand-tile-clip-" + index;
      var computed = window.getComputedStyle(tile);

      if (!defs.querySelector("#" + clipId)) {
        createClipPath(defs, clipId, pathData);
      }

      tile.classList.add("hand-drawn-tile");
      tile.dataset.handVersion = SVG_VERSION;
      tile.style.setProperty("--hand-clip-path", "url(#" + clipId + ")");
      tile.style.setProperty("--tile-base-color", computed.backgroundColor);
      tile.style.setProperty("--tile-text-color", computed.color);
      tile.style.setProperty("--hand-tilt-hover", index % 2 === 0 ? "-0.85deg" : "0.85deg");
      ensureBorderSvg(tile, pathData);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", applyHandDrawnTiles);
  } else {
    applyHandDrawnTiles();
  }
  window.addEventListener("load", applyHandDrawnTiles);
  window.addEventListener("resize", applyHandDrawnTiles);
  setTimeout(applyHandDrawnTiles, 150);
  setTimeout(applyHandDrawnTiles, 800);
})();
