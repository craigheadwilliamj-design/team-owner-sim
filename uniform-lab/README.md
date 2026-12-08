# Uniform Lab

A proof of concept for rebuilding Gridiron Empire's uniforms on layered 2D equipment art, with a developer-only
**Template Studio** for authoring templates and a **player preview** that draws with the exact same renderer.
It covers the front-facing jersey only. The game's uniform designer, its saves and its 32 franchises are untouched:
nothing in `season-desk.html` changed, and the lab only reads the game's uniforms (to compare against them).

```
npm run lab        # then open http://localhost:8137/uniform-lab/studio.html  (and designer.html)
npm run lab:check  # pixel and end-to-end checks in headless Chromium (needs Playwright)
```

The pages also work from GitHub Pages (`/uniform-lab/studio.html`), but nothing in the game links to them.

## Why replace the current renderer

Today every uniform piece is an SVG string built in `season-desk.html` on a 100×170 frame: each shape is a constant
path, every option is a branch in the drawing code (`cuffArt`, `kitPattern`, `KIT_COLLARS`…), placement is
hand-tuned numbers spread through the functions, and the left/right sides are often written out twice. Adding an
option means writing code, the art cannot be better than hand-written paths at 100 units wide, and there is no way
to place or check things visually. Numbers are stroked skeletons, so outlines are approximations of a font.

## Architecture

Three kinds of data, and one renderer:

| Piece | Where | Who changes it |
|---|---|---|
| Equipment art: transparent PNG layers on a fixed frame | `art/jersey-front/*.png` | an artist (placeholders made by `tools/make-jersey-art.js`) |
| Template: frame, color slots, regions and masks, design elements, pattern presets | `templates/jersey-front.json` | the developer, in the studio |
| Design: a color per slot, preset swaps, the number, what is hidden | `*.design.json`, `data/franchise-jerseys.json` | the player (later, the save) |
| Renderer | `src/render.js` (+ `src/model.js`) | code |

`src/model.js` is pure (no DOM) so it runs in Node for tests: validation, matrices, path geometry and editing
operations, design normalization. `src/render.js` is a Canvas 2D pipeline. `src/studio.js` is the editor.

### Coordinate system

Every template has a fixed **frame** (the jersey's is 1024×1024) with a vertical mirror **axis** (`axisX: 512`).
Everything is placed in frame units: art of any resolution is stretched onto the frame (the silhouette and
linework ship at 2048², the soft shading at 1024²), so art can be redrawn at a higher resolution without touching
a single coordinate. Each view of each piece of equipment (jersey front, back, side; helmet left…) gets its own
template with its own frame.

- **Regions** are recolorable areas. Each names a color slot and a mask: either an editable **path** in frame units
  (the sleeves and collar) or an **art layer's alpha** (the torso uses the silhouette). A region with `mirror: true`
  is the path plus its reflection across the axis; only one side is ever stored.
- **Elements** each have a transform `{x, y, width, height, rotation, flipX}` (x, y is the box center). Shapes and
  patterns are paths in the element's **unit box** (0…1 each way), so moving, resizing, rotating and flipping the
  element carries them along. `mirror: true` draws the element again through the reflection matrix, so the right
  sleeve's stripes are a transform of the left's, never a second copy. `clip` limits an element to a region.
- Element types: `pattern` (an instance of a reusable preset), `shape` (a one-off polygon/Bézier path), `number`
  (a number anchor), `logo` (a logo anchor) and `image` (imported raster art, optionally tinted to a slot).
- **Pattern presets** are sets of unit-box shapes, each on a color **channel** (`a`, `b`…). An instance maps
  channels to slots, so the same preset recolors independently wherever it is used. Any drawn shape can be saved as
  a preset.
- Paths are `{closed, nodes: [{x, y, ix, iy, ox, oy}]}`: in/out handles make cubic Béziers, no handles make
  straight segments, so polygons and curves are the same thing.

### Render order

1. Regions, in list order, each filling its mask with its slot color.
2. Elements, in list order, each clipped to its region and drawn again mirrored if asked.
3. Blended art: shading (`multiply`), highlights (`screen`) — so folds and pad shadows fall across stripes and
   numbers like real fabric.
4. Everything is cut to the silhouette's alpha, so no mask or element can paint off the garment (masks can be drawn
   loosely past the edge, which makes them much easier to edit).
5. Linework (seams, stitching, the edge) on top.

### Numbers

A number element is a box, a font, a fill slot and a list of outlines. The glyph run is laid out once
(`numberLayout`), then each outline is a `strokeText` of the very same glyphs at the same positions (outermost
first, each twice the width of everything inside it, since a stroke straddles the glyph edge), then `fillText`.
Fill and outlines therefore come from identical glyph geometry and cannot drift. The run is fitted uniformly inside
the box with the outlines inside it too, never squashed (which would thin the outlines unevenly). Fonts ship in
`fonts/` (Graduate and Big Shoulders Display, both SIL OFL) and load through the FontFace API.

### Template Studio (`studio.html`, developer only)

Konva is used only for interaction. The picture is always `UniformRender.render` painted into one canvas; Konva puts
an invisible proxy box over each element for picking, dragging and the transform handles, plus point editing and
guides. Edits write the template data and the data is rendered again, so the studio cannot show something the
player would not see.

- Layers: elements and regions with visibility, lock and order; art layers with blend, opacity and replace.
- Transform handles (move, resize, rotate with 15° snaps), numeric X/Y/W/H/rotation, flip, mirror, clip, opacity.
- Point editing for region masks, shapes and presets: drag points and Bézier handles (paired unless Alt), double-
  click a point for corner/curve, double-click the outline to add a point (the curve is split exactly), Delete to
  remove. The mirrored side is shown as a dashed ghost.
- Pen tool: click for corners, drag for curves, close on the first point or Enter.
- Snapping to the axis, the frame and other elements' and masks' edges and centers, with guides (Alt bypasses).
- Undo/redo (Ctrl+Z / Ctrl+Shift+Z), duplicate, delete, nudge with arrows.
- Number anchors (font, fill, any number of outlines, corner style, tracking) and logo anchors.
- Raster import as an element, recolorable by tint; replacing an art layer with a new PNG.
- Color slots (optionally allowed to be empty in a design), pattern preset library, save a shape as a preset.
- Save/Load template and design JSON; an automatic local copy; Reset back to the repository's template.

### Player preview (`designer.html`)

Uses only `model.js` and `render.js`. Pick any of the 32 clubs and a set: its current uniforms (exported read-only
by `tools/export-franchise-jerseys.js` into `data/franchise-jerseys.json`) are mapped onto the jersey-front
template, shown next to what the game draws today, and every slot, preset, the number and optional elements can be
changed. With "Use the studio's working copy" it renders the template being edited in the studio.

## Verifying

- `npm test` runs the game's suite and then `test/uniform-lab.js` (model, geometry, template and export data).
- `npm run lab:check` renders in Chromium and checks pixels: stripes and sleeves are mirror-symmetric (also after
  moving, rotating, resizing and flipping), the number's bands run outline 2, outline 1, fill at the set widths,
  recoloring the sleeves changes pixels only inside the sleeve mask, and a saved and reloaded template renders
  identical pixels. It then drives the studio with real mouse and keyboard input through every proof-of-concept
  requirement, and finally does the same on an emulated phone with real touch events (`tools/check-mobile.js`):
  the layout fits, panels switch as tabs, one finger drags, two fingers pinch-zoom without moving what the first
  finger touched, and the pen and point editing work from the bar above the canvas.

## On phones

Under 860px wide the studio puts the canvas on top and its two side panels in Layers / Properties tabs below;
tapping a layer opens its properties. Pinch zooms and two fingers pan. Handles and point markers grow on touch
screens, and while drawing or editing points a bar above the canvas carries the actions a desktop gets from keys
(Close shape, Undo point, Delete point, Done). The player preview stacks, with the jersey pinned at the top while
the controls scroll.

## Known gaps and next steps

- The art is a procedural placeholder. Real artwork drops in file for file on the same frame.
- A design can swap a pattern's preset, but the instance keeps its box, so a chevron put where the stripes were
  lies along the cuff instead of standing upright. Presets probably want their own default placement per template.
- Not in this template yet: the old designer's collar styles, yoke, body patterns (pinstripe, camo, fade, hex),
  chest and sleeve logos as separate anchors, number fonts as player choices. Each is template data now, not code.
- Raster masks (`mask.type: art`) work for any art layer; a dedicated mask-painting tool does not exist.
- Imported images are stored as data URLs inside the template; large ones belong in `art/` as files.
- Integrating into the game: the renderer and model would be inlined into `season-desk.html` by the build, kits
  would gain a design per template (a save schema bump with a migration from today's fields, much like the
  mapping in `tools/export-franchise-jerseys.js`), and the game would render to canvases (or cached images) where
  it now inlines SVG.
