(function () {
  "use strict";

  var IMAGES = [
    "./voicetone/img/IMG_9671.JPG",
    "./voicetone/img/IMG_9734.JPG",
    "./voicetone/img/IMG_9771.JPG",
    "./voicetone/img/IMG_9826.JPG",
    "./voicetone/img/IMG_9830.JPG",
    "./voicetone/img/IMG_9870.JPG",
    "./voicetone/img/IMG_9901.JPG",
    "./voicetone/img/IMG_9932.JPG",
    "./voicetone/img/IMG_0052.JPG",
    "./voicetone/img/IMG_0075.JPG"
  ];

  function createSection() {
    var section = document.createElement("section");
    section.className = "vt-photo-content";
    section.setAttribute("aria-label", "Фотоконтент");

    var title = document.createElement("h3");
    title.className = "vt-photo-content__title";
    title.textContent = "Фотоконтент";

    var description = document.createElement("p");
    description.className = "vt-photo-content__description";
    description.textContent =
      "Фотоконтент УниВенд направлен на демонстрацию продукта в реальной среде и формирование визуального доверия к бренду. Основной акцент делается на посадке футболки, качестве материала и простоте образа. В кадре используются студенты или модели, близкие к целевой аудитории бренда, без сложного стилизованного образа — внешний вид должен быть естественным и повседневным.";

    var carousel = document.createElement("div");
    carousel.className = "vt-photo-carousel";

    var viewport = document.createElement("div");
    viewport.className = "vt-photo-carousel__viewport";

    var track = document.createElement("div");
    track.className = "vt-photo-carousel__track";

    IMAGES.forEach(function (src, idx) {
      var slide = document.createElement("article");
      slide.className = "vt-photo-carousel__slide";

      var wrapper = document.createElement("div");
      wrapper.className = "t-store__card__imgwrapper";

      var img = document.createElement("img");
      img.className = "vt-photo-carousel__image js-product-img";
      img.src = src;
      img.alt = "Фотоконтент " + (idx + 1);
      img.loading = "lazy";
      img.decoding = "async";

      wrapper.appendChild(img);
      slide.appendChild(wrapper);
      track.appendChild(slide);
    });

    viewport.appendChild(track);

    var bullets = document.createElement("div");
    bullets.className = "vt-photo-carousel__bullets";
    bullets.setAttribute("role", "tablist");
    bullets.setAttribute("aria-label", "Навигация карусели");

    carousel.appendChild(viewport);
    carousel.appendChild(bullets);

    var lightbox = document.createElement("div");
    lightbox.className = "vt-photo-lightbox";
    lightbox.setAttribute("hidden", "");
    lightbox.innerHTML =
      '<button type="button" class="vt-photo-lightbox__close" aria-label="Закрыть галерею">×</button>' +
      '<button type="button" class="vt-photo-lightbox__nav vt-photo-lightbox__nav--prev" aria-label="Предыдущее фото">‹</button>' +
      '<img class="vt-photo-lightbox__image" alt="Фото в полном экране">' +
      '<button type="button" class="vt-photo-lightbox__nav vt-photo-lightbox__nav--next" aria-label="Следующее фото">›</button>';

    section.appendChild(title);
    section.appendChild(description);
    section.appendChild(carousel);
    section.appendChild(lightbox);

    return section;
  }

  function setupCarousel(section) {
    var track = section.querySelector(".vt-photo-carousel__track");
    var bulletsWrap = section.querySelector(".vt-photo-carousel__bullets");
    var lightbox = section.querySelector(".vt-photo-lightbox");
    if (!track || !bulletsWrap || !lightbox) return;
    if (lightbox.parentElement !== document.body) {
      document.body.appendChild(lightbox);
    }

    var slides = Array.prototype.slice.call(track.querySelectorAll(".vt-photo-carousel__slide"));
    if (!slides.length) return;

    var visible = 3;
    var current = 0;
    var maxIndex = Math.max(0, slides.length - visible);
    var offset = 0;
    var speedPxPerSecond = 34;
    var rafId = null;
    var lastTs = 0;
    var isHovered = false;
    var isLightboxOpen = false;
    var lightboxIndex = 0;
    var bullets = [];
    var lightboxImg = lightbox.querySelector(".vt-photo-lightbox__image");
    var lightboxClose = lightbox.querySelector(".vt-photo-lightbox__close");
    var lightboxPrev = lightbox.querySelector(".vt-photo-lightbox__nav--prev");
    var lightboxNext = lightbox.querySelector(".vt-photo-lightbox__nav--next");

    function getVisibleCount() {
      if (window.matchMedia("(max-width: 991px)").matches) return 2;
      return 3;
    }

    function getStep() {
      var first = slides[0];
      if (!first) return 0;
      var style = window.getComputedStyle(track);
      var gap = parseFloat(style.columnGap || style.gap || "0") || 0;
      return first.offsetWidth + gap;
    }

    function getMaxOffset() {
      return Math.max(0, getStep() * maxIndex);
    }

    function recalcBounds() {
      visible = getVisibleCount();
      maxIndex = Math.max(0, slides.length - visible);
      if (current > maxIndex) current = maxIndex;
      offset = getStep() * current;
      renderBullets();
    }

    function renderBullets() {
      bulletsWrap.innerHTML = "";
      bullets = [];
      for (var i = 0; i <= maxIndex; i += 1) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "vt-photo-carousel__bullet";
        b.setAttribute("role", "tab");
        b.setAttribute("aria-label", "Слайд " + (i + 1));
        b.setAttribute("aria-selected", i === current ? "true" : "false");
        b.addEventListener("click", (function (idx) {
          return function () {
            current = idx;
            offset = getStep() * current;
            update();
          };
        })(i));
        bulletsWrap.appendChild(b);
        bullets.push(b);
      }
    }

    function update() {
      var step = getStep();
      if (!step) return;
      var maxOffset = getMaxOffset();
      if (offset < 0) offset = 0;
      if (offset > maxOffset) offset = 0;

      current = Math.min(maxIndex, Math.max(0, Math.round(offset / step)));
      track.style.transform = "translateX(" + (-offset) + "px)";

      bullets.forEach(function (b, i) {
        b.setAttribute("aria-selected", i === current ? "true" : "false");
      });
    }

    function tick(ts) {
      if (!lastTs) lastTs = ts;
      var dt = (ts - lastTs) / 1000;
      lastTs = ts;

      if (!isHovered && !isLightboxOpen) {
        offset += speedPxPerSecond * dt;
      }

      update();
      rafId = window.requestAnimationFrame(tick);
    }

    function openLightbox(index) {
      lightboxIndex = index;
      var slide = slides[lightboxIndex];
      if (!slide || !lightboxImg) return;

      var target = slide.querySelector("img");
      var svgImage = slide.querySelector(".hand-photo-svg__image");

      var src =
        (svgImage &&
          (svgImage.getAttribute("href") ||
            svgImage.getAttributeNS("http://www.w3.org/1999/xlink", "href"))) ||
        (target && (target.currentSrc || target.src)) ||
        "";

      if (!src) return;
      lightboxImg.removeAttribute("src");
      lightboxImg.src = src;
      lightboxImg.alt = (target && target.alt) || "Фото";
      lightbox.removeAttribute("hidden");
      document.documentElement.style.overflow = "hidden";
      isLightboxOpen = true;
    }

    function closeLightbox() {
      lightbox.setAttribute("hidden", "");
      document.documentElement.style.overflow = "";
      isLightboxOpen = false;
      if (lightboxImg) {
        lightboxImg.removeAttribute("src");
      }
    }

    function stepLightbox(delta) {
      var next = lightboxIndex + delta;
      if (next < 0) next = slides.length - 1;
      if (next >= slides.length) next = 0;
      openLightbox(next);
    }

    recalcBounds();
    update();
    window.addEventListener("resize", function () {
      recalcBounds();
      update();
    });

    track.addEventListener("mouseenter", function () {
      isHovered = true;
    });
    track.addEventListener("mouseleave", function () {
      isHovered = false;
    });

    slides.forEach(function (slide, idx) {
      slide.addEventListener("click", function () {
        openLightbox(idx);
      });
    });

    lightboxClose.addEventListener("click", closeLightbox);
    lightboxPrev.addEventListener("click", function () {
      stepLightbox(-1);
    });
    lightboxNext.addEventListener("click", function () {
      stepLightbox(1);
    });
    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", function (event) {
      if (lightbox.hasAttribute("hidden")) return;
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") stepLightbox(-1);
      if (event.key === "ArrowRight") stepLightbox(1);
    });

    rafId = window.requestAnimationFrame(tick);
  }

  function init() {
    var service = document.querySelector(".vt-sticker-service");
    if (!service) return;
    if (document.querySelector(".vt-photo-content")) return;

    var section = createSection();
    service.insertAdjacentElement("afterend", section);
    setupCarousel(section);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
