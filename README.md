# Cloth Designer — product page

This repository holds only the description page of **Cloth Designer**, a sewing pattern and GPU cloth add-on for Blender 4.5 LTS, 5.2 LTS and 5.3 (Windows, NVIDIA GPU). It does not contain the add-on.

Live page: https://blenderprocedural.github.io/cloth-designer/

## Embedding

The store description shows the page in an iframe:

```html
<iframe src="https://blenderprocedural.github.io/cloth-designer/?v=5"
        style="border:0;display:block;width:100%;aspect-ratio:832/19703"
        loading="lazy" title="Cloth Designer"></iframe>
```

Raise the `?v=` number when the page changes: GitHub Pages caches files for about ten minutes.

Inside a frame (or with `?embed=1`) the page is laid out 832 px wide and zoomed to the frame width, so its height is
always 832 : 19703 and the iframe's `aspect-ratio` fits it at any column width; the frame never scrolls.

Inside a frame, `assets/embed.js` opens links in a new tab and posts `{type: "cloth-designer-height", height}` to the parent page, so a host that listens can size the frame.

## Contents

- `index.html`, `assets/` — the page, its style and scripts (`loops.js` plays the silent loops when they come into view)
- `docs.html` — the documentation; `release.js` — the version, zip name and size both pages show
- `embed-preview.html` — the page inside an 832 px column, as the store shows it: measure the iframe's height here
- `media/` — silent loops with poster frames: `ui_*.mp4` are recordings of the Blender window (with `ui_*.gif`
  copies, 640 px wide, for places that take no video), the others are cut from the promo film;
  `promo_film.mp4` is the film (a minute and a half) and `tutorial_film.mp4` the four-minute tutorial the page plays
- `images/` — interface pictures and the two gallery walls; `images/store/` — the store's featured and gallery images (2:1)

The dark studio pictures are Cycles renders of garments simulated with the add-on. The fabric scans in them are CC0
textures from Poly Haven and are not part of the add-on.

© BlenderProcedural. All rights reserved.
