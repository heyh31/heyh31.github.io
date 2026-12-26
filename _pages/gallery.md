---
layout: page
title: Gallery
permalink: /gallery/
nav: true
nav_order: 4
images:
  lightbox2: true
---

<style>
  .post > .post-header,
  .al-lightbox-caption,
  .photo-gallery [hidden] {
    display: none;
  }

  .gallery-toolbar,
  .gallery-modes,
  .gallery-modes button,
  .gallery-stage button {
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .gallery-toolbar {
    position: sticky;
    top: 57px;
    z-index: 10;
    background: var(--global-bg-color);
    justify-content: space-between;
    padding: 10px 0 14px;
    margin-top: -24px;
  }

  .gallery-modes {
    padding: 3px;
    border-radius: 10px;
    background: color-mix(in srgb, currentColor 6%, transparent);
  }

  .photo-gallery button {
    border: 0;
    background: none;
    color: inherit;
    cursor: pointer;
    padding: 0;
    font: inherit;
  }

  .gallery-modes button {
    gap: 7px;
    min-height: 36px;
    padding: 0 14px;
    border-radius: 8px;
    font-size: 0.875rem;
    font-weight: 400;
    color: color-mix(in srgb, currentColor 72%, transparent);
  }

  .gallery-modes svg {
    width: 16px;
    height: 16px;
    fill: currentColor;
  }

  .gallery-modes button[aria-pressed="false"]:hover {
    color: var(--global-text-color);
  }

  .gallery-modes [aria-pressed="true"] {
    color: var(--global-theme-color);
    background: var(--global-bg-color);
    box-shadow: 0 1px 4px rgb(0 0 0 / 14%);
    font-weight: 500;
  }

  .gallery-count {
    font-variant-numeric: tabular-nums;
    font-size: 0.85rem;
    color: color-mix(in srgb, currentColor 72%, transparent);
  }

  .photo-gallery {
    --gap: 12px;
  }

  .photo-wall {
    gap: var(--gap);
  }

  .photo-wall figure {
    min-width: 0;
    min-height: 0;
    margin: 0;
  }

  .photo-wall a,
  .photo-wall img {
    display: block;
    width: 100%;
    height: 100%;
    border-radius: 6px;
    object-fit: cover;
  }

  .photo-wall a {
    background: color-mix(in srgb, currentColor 5%, transparent);
    cursor: zoom-in;
  }

  .photo-gallery[data-view="masonry"] .photo-wall {
    column-count: 3;
  }

  .photo-gallery[data-view="masonry"] figure {
    break-inside: avoid;
    margin-bottom: var(--gap);
  }

  .photo-gallery[data-view="masonry"] :is(a, img) {
    height: auto;
  }

  .photo-gallery[data-view="masonry"] img:not([width]) {
    aspect-ratio: auto 3 / 2;
  }

  .photo-gallery[data-view="grid"] .photo-wall {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }

  .photo-gallery[data-view="grid"] figure {
    aspect-ratio: 1;
  }

  .photo-gallery[data-view="mosaic"] .photo-wall {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    grid-auto-rows: min(24vw, 220px);
  }

  .photo-gallery[data-view="mosaic"] figure:is(:nth-child(12n+1), :nth-child(12n+8)) {
    grid-column: span 2;
    grid-row: span 2;
  }

  .photo-gallery[data-view="mosaic"] figure:nth-child(12n+1):last-child {
    grid-column: 1 / -1;
  }

  .gallery-stage {
    position: relative;
    margin-bottom: 14px;
  }

  .gallery-stage .gallery-zoom {
    width: 100%;
    height: clamp(200px, 100svh - 285px, min(65svh, 620px));
    border-radius: 6px;
    overflow: hidden;
    background: color-mix(in srgb, currentColor 4%, transparent);
    cursor: zoom-in;
    touch-action: pan-y pinch-zoom;
  }

  .gallery-zoom img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }

  .gallery-stage .gallery-arrow {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    width: 40px;
    height: 40px;
    background: rgb(0 0 0 / 48%);
    color: white;
    border-radius: 50%;
  }

  .gallery-stage .gallery-arrow:hover {
    background: rgb(0 0 0 / 76%);
  }

  .gallery-arrow[data-step="-1"] { left: 8px; }
  .gallery-arrow[data-step="1"] { right: 8px; }

  .photo-gallery[data-view="filmstrip"] .photo-wall {
    display: flex;
    gap: 8px;
    overflow-x: auto;
    scrollbar-width: thin;
    padding: 4px;
    overscroll-behavior-x: contain;
  }

  .photo-gallery[data-view="filmstrip"] figure {
    flex: 0 0 64px;
    height: 52px;
  }

  .photo-gallery[data-view="filmstrip"] a:not([aria-current]) {
    opacity: 0.65;
    cursor: pointer;
  }

  .photo-gallery[data-view="filmstrip"] a:hover {
    opacity: 1;
  }

  .photo-gallery[data-view="filmstrip"] a[aria-current] {
    outline: 2px solid var(--global-theme-color);
    outline-offset: 2px;
  }

  .gallery-copyright {
    margin: 1.75rem 0 0;
    color: var(--global-text-color-light, #828282);
    font-size: 0.82rem;
    text-align: center;
  }

  @media (max-width: 768px) {
    .photo-gallery { --gap: 8px; }
    .photo-gallery[data-view="masonry"] .photo-wall { column-count: 2; }
    .photo-gallery[data-view="grid"] .photo-wall { grid-template-columns: repeat(3, minmax(0, 1fr)); }
    .gallery-modes button { padding: 0 9px; }
  }

  @media (max-width: 530px) {
    .gallery-toolbar { margin-top: -36px; padding: 8px 0 10px; }
    .gallery-modes { width: 100%; }
    .gallery-modes button { flex: 1; flex-direction: column; gap: 3px; min-height: 47px; padding: 0; font-size: 0.75rem; }
    .gallery-count { position: absolute; width: 1px; height: 1px; overflow: hidden; }
    .gallery-stage .gallery-zoom { height: min(53svh, 110vw); }
    .photo-gallery[data-view="filmstrip"] figure { flex-basis: 52px; height: 44px; }
    .photo-gallery[data-view="mosaic"] .photo-wall { grid-auto-rows: 31vw; }
  }
</style>

<div class="photo-gallery" data-view="masonry">
  <div class="gallery-toolbar" hidden>
    <div class="gallery-modes" role="group" aria-label="Gallery layout">
      <button type="button" data-mode="masonry" aria-pressed="true">
        <svg aria-hidden="true" viewBox="0 0 16 16"><path d="M1 1h6v8H1zM9 1h6v4H9zM1 11h6v4H1zM9 7h6v8H9z"/></svg>
        Masonry
      </button>
      <button type="button" data-mode="grid" aria-pressed="false">
        <svg aria-hidden="true" viewBox="0 0 16 16"><path d="M1 1h6v6H1zM9 1h6v6H9zM1 9h6v6H1zM9 9h6v6H9z"/></svg>
        Grid
      </button>
      <button type="button" data-mode="mosaic" aria-pressed="false">
        <svg aria-hidden="true" viewBox="0 0 16 16"><path d="M1 1h9v9H1zM12 1h3v4h-3zM12 7h3v3h-3zM1 12h4v3H1zM7 12h8v3H7z"/></svg>
        Mosaic
      </button>
      <button type="button" data-mode="filmstrip" aria-pressed="false">
        <svg aria-hidden="true" viewBox="0 0 16 16"><path d="M1 1h14v9H1zM1 12h4v3H1zM6 12h4v3H6zM11 12h4v3h-4z"/></svg>
        Filmstrip
      </button>
    </div>
    <span class="gallery-count" aria-live="polite"></span>
  </div>
  <div class="gallery-stage" hidden>
    <button type="button" class="gallery-zoom" aria-label="Open full-size photo"><img alt=""></button>
    <button type="button" class="gallery-arrow" data-step="-1" aria-label="Previous photo">
      <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><path d="m15 5-7 7 7 7"/></svg>
    </button>
    <button type="button" class="gallery-arrow" data-step="1" aria-label="Next photo">
      <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 5 7 7-7 7"/></svg>
    </button>
  </div>
  <div class="photo-wall">
    {% for photo in site.data.gallery %}
      <figure>
        <a
          href="{{ photo.full | escape }}"
          data-lightbox="photography"
          data-title="{{ photo.caption | default: photo.alt | escape }}"
        >
          <img
            src="{{ photo.thumb | escape }}"
            {% if photo.width and photo.height %}
              width="{{ photo.width }}"
              height="{{ photo.height }}"
            {% endif %}
            alt="{{ photo.alt | escape }}"
            loading="lazy"
            decoding="async"
          >
        </a>
      </figure>
    {% endfor %}
  </div>
</div>

<p class="gallery-copyright">
  © {{ site.time | date: "%Y" }} Yuhang He. All photographs are copyrighted. Please do not reproduce or use them without permission.
</p>

<script>
  (() => {
    const gallery = document.querySelector(".photo-gallery");
    const toolbar = gallery.querySelector(".gallery-toolbar");
    const modes = [...toolbar.querySelectorAll("[data-mode]")];
    const count = toolbar.querySelector(".gallery-count");
    const stage = gallery.querySelector(".gallery-stage");
    const zoom = stage.querySelector(".gallery-zoom");
    const preview = zoom.querySelector("img");
    const wall = gallery.querySelector(".photo-wall");
    const photos = [...wall.querySelectorAll("a")];
    const preference = "gallery.layout";
    let current;

    // Set the order once, before the theme's lightbox registers the links.
    for (let i = photos.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [photos[i], photos[j]] = [photos[j], photos[i]];
    }
    wall.append(...photos.map((link) => link.parentElement));

    function select(link) {
      current?.removeAttribute("aria-current");
      current = link;
      stage.hidden = gallery.dataset.view !== "filmstrip" || !link;
      count.textContent = photos.length + (photos.length === 1 ? " photo" : " photos");
      if (stage.hidden) return;

      const image = link.querySelector("img");
      preview.src = image.src;
      preview.alt = image.alt;
      link.setAttribute("aria-current", "true");
      count.textContent = (photos.indexOf(link) + 1) + " / " + photos.length;
      const item = link.getBoundingClientRect();
      const rail = wall.getBoundingClientRect();
      wall.scrollLeft += item.left - rail.left - (rail.width - item.width) / 2;
    }

    function setView(mode) {
      gallery.dataset.view = mode;
      modes.forEach((button) => button.setAttribute("aria-pressed", button.dataset.mode === mode));
      select(current || photos[0]);
    }

    const url = new URL(window.location.href);
    let saved = url.searchParams.get("view");
    if (!saved) {
      try {
        saved = localStorage.getItem(preference);
      } catch {
        // Storage can be disabled in private browsing.
      }
    }
    toolbar.hidden = false;
    setView(modes.some((button) => button.dataset.mode === saved) ? saved : "masonry");

    modes.forEach((button) => {
      button.addEventListener("click", () => {
        const mode = button.dataset.mode;
        if (gallery.dataset.view === mode) return;

        // Keep a visible photograph in view when switching halfway down the gallery.
        const top = toolbar.getBoundingClientRect().bottom;
        const scrolled = stage.hidden && wall.getBoundingClientRect().top < top - 10;
        if (scrolled) {
          current = photos.find((link) => link.getBoundingClientRect().bottom > top + 16) || current;
        }
        const fromFilm = !stage.hidden;
        setView(mode);
        if (current && (scrolled || fromFilm)) {
          const target = stage.hidden ? current : stage;
          window.scrollBy(0, target.getBoundingClientRect().top - top);
        }
        url.searchParams.set("view", mode);
        history.replaceState(history.state, "", url);
        try {
          localStorage.setItem(preference, mode);
        } catch {
          // The view still persists in the URL.
        }
      });
    });

    // Reuse the original anchors as a thumbnail rail. The selected photo still opens in the lightbox.
    wall.addEventListener("click", (event) => {
      const link = event.target.closest("a");
      if (!link || stage.hidden || link === current) return;
      event.preventDefault();
      event.stopPropagation();
      select(link);
    }, true);
    zoom.addEventListener("click", () => current?.click());

    function step(delta) {
      if (!current) return;
      select(photos[(photos.indexOf(current) + delta + photos.length) % photos.length]);
    }
    stage.querySelectorAll("[data-step]").forEach((button) => {
      button.addEventListener("click", () => step(Number(button.dataset.step)));
    });
    document.addEventListener("keydown", (event) => {
      if (stage.hidden || document.body.classList.contains("al-lightbox-open") || event.altKey || event.metaKey || event.ctrlKey) return;
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        step(event.key === "ArrowLeft" ? -1 : 1);
      }
    });

    let startX;
    zoom.addEventListener("touchstart", (event) => {
      startX = event.touches.length === 1 ? event.touches[0].clientX : null;
    }, { passive: true });
    zoom.addEventListener("touchend", (event) => {
      if (startX == null) return;
      const distance = event.changedTouches[0].clientX - startX;
      if (Math.abs(distance) > 45) {
        event.preventDefault();
        step(distance > 0 ? -1 : 1);
      }
      startX = null;
    });

    for (const link of [...photos]) {
      const image = link.querySelector("img");
      const removePhoto = () => {
        const index = photos.indexOf(link);
        if (index < 0) return;
        photos.splice(index, 1);
        link.removeAttribute("data-lightbox");
        link.parentElement.remove();
        select(link === current ? photos[index] || photos[0] : current);
      };
      image.addEventListener("error", removePhoto, { once: true });
      if (image.complete && !image.naturalWidth) removePhoto();
    }
  })();
</script>
