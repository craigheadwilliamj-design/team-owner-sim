# Working on Team Owner Sim

- `season-desk.html` is the only source file. It is written for the Claude
  artifact viewer (no doctype or head of its own). After editing it, run
  `npm run build` to regenerate `index.html` for GitHub Pages, and commit both.
  The build also writes `kit-lab.html` (source `tools/kit-lab.html`, plus the
  game's `KIT-RENDER` block); commit it too.
- Uniform options drawn as art live in the `KIT_ART` table. When the user
  pastes a Kit Lab export, save it to a file and run
  `npm run kit-art -- <file>`: it checks the export and rewrites the table.
  Shipped keys must stay (saves hold them).
- Run `npm test` before committing. The harness (`test/harness.js`) loads the
  page script in Node with a stub DOM; tests use `owned(seed)` for a seeded
  save with Cincinnati (club-06) as the owner's club.
- Changing the save shape: bump `SCHEMA_VERSION`, add `migrateVn`, and add a
  fixture made by the previous build (`test/make-v*-fixture.js`) plus a test
  that the old save upgrades.
- Randomness is seeded from the save (`rngFor(S.rng)`); never use
  `Math.random` in game logic.
- All text that reaches `innerHTML` goes through `esc()`.
- Design notes: the game follows the owner's design bible (kept outside the
  repository).
