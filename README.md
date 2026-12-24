# Cloth Designer: product page

This repository holds only the description page of **Cloth Designer**, a sewing pattern and GPU cloth add-on for Blender 4.5 LTS, 5.2 LTS and 5.3 (Windows, Linux, Mac with Apple Silicon). It does not contain the add-on.

Live page: https://blenderprocedural.github.io/cloth-designer/

## Embedding

The store description shows the page in an iframe:

```html
<iframe src="https://blenderprocedural.github.io/cloth-designer/?v=12"
        style="border:0;display:block;width:100%;aspect-ratio:832/13671"
        loading="lazy" title="Cloth Designer"></iframe>
```

Raise the `?v=` number when the page changes: GitHub Pages caches files for about ten minutes.

Inside a frame (or with `?embed=1`) the page is laid out 832 px wide and zoomed to the frame width, so its height is
always 832 : 13671 and the iframe's `aspect-ratio` fits it at any column width; the frame never scrolls.

Inside a frame, `assets/embed.js` opens links in a new tab and posts `{type: "cloth-designer-height", height}` to the parent page, so a host that listens can size the frame.

## Contents

- `index.html`, `assets/`: the page, its style and scripts. `loops.js` plays the silent loops when they come into view,
  `page.js` drives the lesson player and its chapters, the pattern table and the window recordings, `pieces.js` the real pattern
  pieces of five outfits in centimetres
- `docs.html`: the documentation; `release.js`: the version, zip name and size both pages show
- `embed-preview.html`: the page inside an 832 px column, as the store shows it: measure the iframe's height here
- `media/`: silent loops with poster frames (`ui_*` are recordings of the Blender window, the others renders),
  and `email/`, the pictures of the launch email. The film and the two lessons are YouTube embeds
  (their ids are in `index.html`)
- `images/`: the wall of outfits; `images/store/`: the store's featured and gallery pictures (2:1)
- `fonts/`: Inter, under the SIL Open Font License 1.1

The dances are Cycles renders of garments simulated and baked with the add-on on motion capture. For them the simulated
meshes were smoothed and given photographed CC0 fabrics, extra stitch detail and a modelled buckle plate. Those, and the
dancers with their hair, shoes and sunglasses, are not part of the add-on. Made with AI.

© BlenderProcedural. All rights reserved.
