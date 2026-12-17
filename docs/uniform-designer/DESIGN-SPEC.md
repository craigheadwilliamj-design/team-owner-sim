# Gridiron Empire — Uniform Designer master specification
Checkpoint: December 17, 2026. This is an art-direction archive, not production code.

## Approved decisions
- (Changed December 17, 2026; replaces "Retain the existing integrated SVG designer".) The game's uniform designer and drawing are replaced by the Gridiron Uniform Lab v0.23 engine and its spot editor, front view only. Every uniform in the game (Brand page, Customize teams, club pages, matchup cards) is drawn by that engine as SVG. Stripes and graphics go into named spots on each piece, with Add / Change / ✕ and a gallery whose designs can be tried on by hovering. Branding, sponsorship patches, uploaded logos (main and two secondaries), club colors plus custom colors, and the home / away / three alternate sets are kept. Old saves are converted to the new spots (save schema 75). No 3D or architecture overhaul.
- Flat vector art; UniMockups VaporFlex (https://unimockups.com/home/p/vaporflex-uniform-combo) is visual inspiration, not artwork to copy. Rounded padded shoulders, fitted sleeves, tapered torso, curved armpits, minimal seams, no textures or shading.
- Preserve the approved front silhouette in `templates/jersey-front.json`. Mirror sleeves around x=80. The sleeve seam must meet the cuff edge exactly, with the clipping boundary sharing its endpoint.
- Cuff stripes follow curved/angled cuff geometry, not generic horizontal or rotated rectangular bars. The approved study uses handcrafted quadratic curves; mathematically exact offset curves are not necessary if the appearance is retained.
- Every independently visible design element has an independent color channel. Triple stripe has five bands: upper stripe, upper separator, middle stripe, lower separator, lower stripe. Separators may default to sleeve color; stripes may default to old trim color. Preserve custom hex and club color references when integrating.
- Each pattern declares its own channels; controls are generated for the selected pattern. Thickness, spacing and position should not break contour alignment. Preserve existing pattern IDs and migrate old saves without discarding custom colors.
- Approve each piece of art visually before implementation; do not change unrelated geometry.

## Proposed feature library — not approved artwork
| Category | Candidates |
|---|---|
| Sleeves | Plain, solid cuff, single/double/triple, Northwestern (thin/thick/thin), asymmetric, organic tiger, checker, chevron |
| Shoulder stripes | Independent UCLA loops (single/double/triple), short, tapered, vintage multiple, decorative graphics |
| Shoulder panels | Full yoke, caps, angled panels, extended yoke, independent border/piping |
| Torso | Straight/tapered/curved side panels, piping, chest band, horizontal stripes, pinstripe, diagonal sash |
| Decorative graphics | Lightning, claws, feathers, flames, chevron, stars, optional transparent image import |
| Collar | V, crew, notch, retro; independent fill/inner/outer bands |
| Numbers | Genuine glyphs, fill, two outlines, size, front/rear placement, TV numbers (shoulders or sleeves) |
| Lettering | Chest wordmark (city/nickname/upload), nameplate, optional background |
| Logos | Chest/shoulder/sleeve, NGA shield, optional captain patch, existing sponsorship patch |

Shoulder panels, shoulder stripes, sleeve patterns and torso panels must be combinable independently. Candidate list is not an instruction to implement everything at once.

## Helmet research backlog — exploratory
Existing decals: horns, wings, bolt, flames, claws, stars. Shared placement and thick rounded strokes are unsuitable for shell-integrated art. Proposed 17 presets: ram curl/animal/bull horn; feathered/angular wing/traditional winged shell; emblem/crown/angular bolt; sweeping/angular flame; jagged claw scratches/full-shell tiger; single/triple/encircled/trailing stars. Distinguish centered emblems, shell-fitted decals and multi-view shell patterns; give each its own placement, scale, channels and applicable views. Real-world references: Vikings/Rams/Colorado State/Texans; Eagles/Oregon/Michigan; Chargers/Air Force; Birmingham Fire/Titans; Memphis/Bengals; Dallas/Tennessee tri-star. Use original artwork.

## Workflow
Discuss → prototype → approve → archive actual geometry and channel schema → targeted implementation → visual verification. Do not rely on conversational memory. Read IMPLEMENTATION-STATUS.md first. New art is reviewed in the standalone Uniform Lab first, then ported into the game's UNI block.
