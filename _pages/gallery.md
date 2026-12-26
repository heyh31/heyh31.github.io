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
  body > footer,
  #back-to-top,
  .post > .post-header,
  .al-lightbox-caption,
  .photo-gallery [hidden] {
    display: none !important;
  }

  body { padding-bottom: 0; }

  @layer components {
    body > .container[role="main"] {
      max-width: none !important;
      margin: 0 !important;
      padding: 0;
    }
  }

  .photo-gallery {
    --gap: 12px;
  }

  .gallery-modes {
    display: flex;
    align-items: center;
    padding: 2px;
    border-radius: 8px;
    background: color-mix(in srgb, var(--global-text-color) 6%, transparent);
  }

  .gallery-modes button {
    display: grid;
    place-items: center;
    width: 34px;
    height: 32px;
    border: 0;
    border-radius: 6px;
    padding: 0;
    background: transparent;
    color: color-mix(in srgb, var(--global-text-color) 65%, transparent);
    cursor: pointer;
  }

  .gallery-modes button:hover {
    color: var(--global-hover-color);
  }

  .gallery-modes button[aria-pressed="true"] {
    background: var(--global-bg-color);
    color: var(--global-theme-color);
    box-shadow: 0 1px 3px rgb(0 0 0 / 14%);
  }

  .gallery-modes button:focus-visible {
    outline: 2px solid var(--global-theme-color);
    outline-offset: 1px;
  }

  /* Keep both layouts accessible when the main navigation collapses. */
  @media (min-width: 576px) {
    .gallery-modes { order: 1; margin-left: 12px; }
  }

  @media (max-width: 575.98px) {
    .gallery-modes { margin-left: auto; }
    #navbar .navbar-toggler-main { margin-left: 4px; padding-right: 0; }
  }

  .photo-wall figure {
    margin: 0;
    min-width: 0;
    min-height: 0;
  }

  .photo-wall a,
  .photo-wall img {
    display: block;
    width: 100%;
    height: auto;
    border-radius: 6px;
  }

  .photo-wall a {
    background: color-mix(in srgb, currentColor 5%, transparent);
    cursor: zoom-in;
  }

  .photo-gallery[data-view="masonry"] .photo-wall {
    max-width: var(--max-content-width, 930px);
    padding: var(--gap) 15px 0;
    margin: 0 auto;
    column-count: 3;
    column-gap: var(--gap);
  }

  .photo-gallery[data-view="masonry"] figure {
    break-inside: avoid;
    margin-bottom: var(--gap);
  }

  .photo-gallery[data-view="masonry"] img:not([width]) {
    aspect-ratio: auto 3 / 2;
  }

  .photo-gallery[data-view="collage"] .photo-wall {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
  }

  .photo-gallery[data-view="collage"] figure {
    aspect-ratio: 1;
  }

  .photo-gallery[data-view="collage"] .photo-wall :is(a, img) {
    height: 100%;
    border-radius: 0;
    object-fit: cover;
  }

  .gallery-copyright {
    padding: 40px 15px;
    color: var(--global-text-color-light, #777);
    font-size: 12px;
    text-align: center;
    margin: 0;
  }

  .gallery-empty {
    display: grid;
    place-items: center;
    min-height: 65svh;
    margin: 0;
  }

  @media (max-width: 800px) {
    .photo-gallery[data-view="collage"] .photo-wall { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  }

  @media (max-width: 768px) {
    .photo-gallery { --gap: 8px; }
    .photo-gallery[data-view="masonry"] .photo-wall { column-count: 2; }
  }
</style>

<div class="photo-gallery" data-view="collage">
  <div class="gallery-modes" role="group" aria-label="Gallery layout" hidden>
    <button type="button" data-mode="masonry" aria-pressed="false" aria-label="Masonry" title="Masonry">
      <svg aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor">
        <path d="M0 0h7v9H0zM9 0h7v5H9zM0 11h7v5H0zM9 7h7v9H9z"/>
      </svg>
    </button>
    <button type="button" data-mode="collage" aria-pressed="true" aria-label="Collage" title="Collage">
      <svg aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor">
        <path d="M0 0h4v4H0zM6 0h4v4H6zM12 0h4v4h-4zM0 6h4v4H0zM6 6h4v4H6zM12 6h4v4h-4zM0 12h4v4H0zM6 12h4v4H6zM12 12h4v4h-4z"/>
      </svg>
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
  <p class="gallery-empty" hidden>No photographs available.</p>
  <p class="gallery-copyright">
    © {{ site.time | date: "%Y" }} Yuhang He. All photographs are copyrighted. Please do not reproduce or use them without permission.
  </p>
</div>

<script>
  (() => {
    const gallery = document.querySelector(".photo-gallery");
    const navbar = document.getElementById("navbar");
    const controls = gallery.querySelector(".gallery-modes");
    const modes = [...controls.querySelectorAll("[data-mode]")];
    const wall = gallery.querySelector(".photo-wall");
    const empty = gallery.querySelector(".gallery-empty");
    const preference = "gallery.layout";
    const url = new URL(window.location.href);

    // Shuffle once before the theme's lightbox registers the links.
    const figures = [...wall.children];
    for (let i = figures.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [figures[i], figures[j]] = [figures[j], figures[i]];
    }
    wall.append(...figures);

    function setView(mode) {
      gallery.dataset.view = mode;
      modes.forEach((button) => button.setAttribute("aria-pressed", button.dataset.mode === mode));
    }

    let saved = url.searchParams.get("view");
    if (!saved) {
      try {
        saved = localStorage.getItem(preference);
      } catch {
        // Storage can be disabled in private browsing.
      }
    }
    setView(saved === "masonry" ? "masonry" : "collage");
    navbar?.querySelector(".navbar-toggler")?.before(controls);
    controls.hidden = false;

    modes.forEach((button) => {
      button.addEventListener("click", () => {
        const mode = button.dataset.mode;
        if (gallery.dataset.view === mode) return;

        // Keep a visible photo in view when switching partway down the page.
        const top = navbar?.getBoundingClientRect().bottom ?? 0;
        const anchor = window.scrollY > 0 && [...wall.children].find((figure) => {
          const bounds = figure.getBoundingClientRect();
          return bounds.bottom > top + 12 && bounds.top < window.innerHeight;
        });
        setView(mode);
        if (anchor) window.scrollBy(0, anchor.getBoundingClientRect().top - top);

        url.searchParams.set("view", mode);
        if (url.protocol !== "file:") history.replaceState(history.state, "", url);
        try {
          localStorage.setItem(preference, mode);
        } catch {
          // The view still persists in the URL.
        }
      });
    });

    empty.hidden = figures.length > 0;
    for (const figure of figures) {
      const image = figure.querySelector("img");
      const removePhoto = () => {
        // The lightbox retains its list of links, even after a figure is removed.
        figure.querySelector("a").removeAttribute("data-lightbox");
        figure.remove();
        empty.hidden = wall.childElementCount > 0;
      };
      image.addEventListener("error", removePhoto, { once: true });
      if (image.complete && !image.naturalWidth) removePhoto();
    }
  })();
</script>
