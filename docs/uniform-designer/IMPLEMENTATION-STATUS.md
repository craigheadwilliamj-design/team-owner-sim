# Implementation status
## In the game (December 17, 2026)
The Gridiron Uniform Lab v0.23 is ported into `season-desk.html` and replaces the old designer and renderer.
- **Engine.** The `UNI` block holds the lab's garment art (helmet, jersey, pants, socks and cleats), fonts and spot galleries. It runs without a DOM: number glyph boxes, helmet boxes and garment boxes are measured ahead of time in Chrome and stored as constants. `UNI.figure` returns the SVG body for a set. In a pixel comparison with the lab's own DOM renderer, the only differences were 0–9 pixels of anti-aliasing per 120,000.
- **Data.** Each set is `{name, helmet, jersey, pants, socks}` in the lab's shape. A set is valid only if cleaning it changes nothing (`UNI.setOk`): known designs, color slots (`p s a w k g`) or hex values, and numbers within range. Jersey numbers are stored in the set (`jersey.num`).
- **Editor.** The Brand page and Customize teams share the spot editor. It has piece tabs and collapsible sections, spot cards with Add / Change / ✕, gallery tabs with hover try-on, color chips with a custom color, fine-tune sliders, dragging the number, wordmark and logo on the figure, undo and redo, and alternates (add, name, copy the home helmet, drop).
- **Saves.** Schema 75 (`migrateV74`) converts designed uniforms in brand records to the new spots. The nearest equivalents are listed in `V74_KIT`. Old sleeve logos are dropped. A chevron is dropped when the set also has a yoke, because both use the shoulder spot.
- **Not done.** No back or side views. The helmet backlog and feature-library proposals below are still proposals. The approved front silhouette in `templates/` and the stripe study in `patterns/` are archived unchanged. The game draws the lab's own jersey art.
- **Tests.** `test/run.js` covers the uniform tests and the v74→v75 upgrade (fixture `test/fixtures/v74-save.json`, made by `test/make-v74-fixture.js`). `npm run lab:export` now maps the new fields onto the jersey-front template.

## Approved in conversation
Flat vector direction, VaporFlex reference, front silhouette, contoured cuff stripe study, seam termination correction, independent color channels including five-band triple stripe. User reported multicolor demonstration worked great; not proof of production integration.

## Repository audit
Repo: craigheadwilliamj-design/team-owner-sim. Inspected main, head observed f4f3dcbb7e2acad5c4b9fb3de11f446fddd6d013 during archive attempt. Existing renderer in season-desk.html, approximately lines 5890–6319 at audit; identifiers KIT_SHAPES, HELMET_ART, KIT_DIGITS, kitCtx, kitHelmetSide/Front/Back, kitJersey, cuffArt, kitPants, kitSvg, kitSheetHtml, kitDesignerHtml, kitInput. Line numbers may drift. kitSvg uses combined 74×170 viewBox; kitSheetHtml uses three 172-wide SVG rows and 1.25 helmet scale. Editor adds drop shadow and mobile row filtering. Both share equipment functions. Add exact kitSvg gameday preview and test relative scale, placement, mirroring. Numbers use stroked skeletons; side detail rectangles; cuffArt uses bars/triangles and one trim color; helmet decals share placement and thick rounded outlines. Uniform Lab is separate, front only, Canvas + Konva with placeholder PNG layers; its real-font approach is worth borrowing, not a mandate to migrate. See uniform-lab/README.md.

## Sponsorship patch — implemented 2026-12-17
The jersey patch (`patchSvg` in the game's ported renderer, front only, wearer's left chest) draws the sponsor's patch
logo from `sponsorLogo` (the 'patch' variant, 116×54), scaled to fill the patch's 24×11 spot at (104, 34). Placement,
size and every other piece of jersey geometry are unchanged; the old white tag with the sponsor's first word is gone.
Hand-drawn patch art in `SPONSOR_ART` replaces the generated logo. The standalone Uniform Lab has no patch element.

## Next steps
1. Verify editor/display parity visually.
2. Map approved front geometry into production coordinate system while preserving data and interfaces.
3. Approve back/side geometry and shoulder loop/yoke studies.
4. Refine helmet decals and remaining equipment; improve glyph outlines and pattern variety in small steps.
5. Run npm test and browser visual comparisons; verify migrations, custom channels and existing saves; follow normal build workflow for generated index.html.

## Limitations
No production files modified, no game tests run. Archive playground is reconstructed from accepted chat code with seam correction; not a pixel capture. Back/side/helmet/pants geometry and exploratory pattern artwork are not approved. GitHub write returned 403 through both tree and contents APIs; archive supplied locally instead.
