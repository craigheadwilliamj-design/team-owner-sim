# Working on Team Owner Sim

- `season-desk.html` is the only source file. It is written for the Claude
  artifact viewer (no doctype or head of its own). After editing it, run
  `npm run build` to regenerate `index.html` for GitHub Pages, and commit both.
- Run `npm test` before committing. The harness (`test/harness.js`) loads the
  page script in Node with a stub DOM; tests use `owned(seed)` for a seeded
  save with Cincinnati (club-06) as the owner's club.
- Changing the save shape: bump `SCHEMA_VERSION`, add `migrateVn`, and add a
  fixture made by the previous build (`test/make-v*-fixture.js`) plus a test
  that the old save upgrades.
- Stadiums are assets in `S.world.stadiums`; clubs reach theirs through `world.homes` and `world.leases`. Read a
  club's home with `venueOf(S, clubId)` (or `homeOf` and `homeLease`); never index leases by club id.
- Land is permanent in `S.world.sites` (keyed `marketId/slug`, from `SITE_ROSTER`); offers on it are in
  `S.world.offers`. Read offers with `offersOf(S)` / `offerById(S, id)`, which add the site's facts; write physical
  facts to the site (`siteById`), never to an offer.
- A stadium is made of parts (`stadium.components`). Capacity is `capacityOf(st)`, the sum of its seats; change a
  building through its parts (`installPart`), and read what they do for the tenant with `componentEffects`.
- A design is a spec (`PRESET_SPECS`, or one the owner kept in `S.stadium.designs`); resolve a picker value with
  `designChoice(S,key)` and store the result, so later edits do not change a filed plan. Price new building with
  `costEstimate`/`stadiumCost`, never a flat formula.
- Construction is a development project in `S.world.projects` (stages, schedule, spending, closures). Renovations
  change a building through `RENOVATION_ACTIONS` (`renovationPlan`, `startRenovation`); sell seats against
  `operatingCapacity`, not `capacityOf`, and check borrowing room with `debtRoom` (it counts approved, undrawn debt).
- A building the club holds a stake in keeps its own books (`stadium.books`). Charge rent with `rentFor(S,clubId)`;
  `propertyWeek` passes the building's surplus to its owners and returns the club's share (`propertyIncome`). Property
  loans live in `S.world.loans` (secured on the building, outside `debtRoom`). Value a building with `propertyValue`,
  never its cost; ownership changes go through `propertyDeal`.
- Parts wear (`stadium.wear`, 0-100 each); the condition word follows from them (`conditionOf`/`conditionWord`), and
  modernity (`modernityOf`) comes from install dates. Age buildings only at the rollover (`ageStadiums`); a dormant
  one catches up once (`catchUpWear`). Repairs (`repairAll`) restore condition; replacement (`renewPart`) also resets
  the date. Game day reads the building: `ticketInventory`, `premiumSales`, `parkingSpacesOf`, `eventCost`.
- Outside organizations are light profiles in `S.world.orgs` (no rosters or results). A stadium can hold several
  leases; an organization's lease has `org:true` and `terms`. Sign with `offerLease`/`signTenant`, end with
  `endOrgLease`; tenants' money reaches the building through `tenantWeek`. Count use with `tenantUse`.
- Events and business (Phase J): a building's venue strategy and season of events are `stadium.events` (book with
  `bookEvents`, set with `setVenueStrategy`); major events are `S.world.majors`, awarded to stadium ids (`bidMajor`,
  `awardMajor`; the Cup reads `cupAward` before its old rule). Naming value includes `exposureOf`. Partner packages
  live on the stadium (`stadium.partners`), developments in `S.world.developments`, competing venues in
  `S.world.venues`. Ledger lines that only appear when they carry money are listed in `CONDITIONAL_LINES`.
- Lifecycle (Phase K): when the last tenant leaves, `refreshTier` schedules `stadium.disposition`; `dispositionsYear`
  decides due ones at the rollover (`cityDisposition`; `demolishStadium` moves a building to the historical tier and
  frees its site). A historical building gets no simulation. Keep `permanentName` apart from the display name
  (renames go into `history`); owner career counters are `S.legacy` (updated in `record`).
- Management (Phase L): `S.stadium.policy` (presets `applyPreset`, `setPolicy`) drives `managementYear` at the rollover;
  agreements outside the mandate become `S.stadium.proposals`. `stadium.operator==='company'` is a venue company (fee,
  less wear, more events). Exceptions come from `stadiumIssues`, deduplicated by `refreshAlerts`; `propertyReport` files
  the annual report at the season review.
- AI owners (Phase M): each AI club has a light property account (`S.world.aiFunds`, read with `aiFundOf`, spend with
  `aiSpend`, check `aiRoom`); `aiFundsYear` runs it at the rollover. AI designs come from `aiDesign` (philosophies in
  `AI_PHILOSOPHIES`, priced with `costEstimate`, checked with `stadiumChecks`); `aiCapitalYear` renovates a few AI
  buildings a season; AI clubs replace their homes around `aiReplaceAge` (20-40 years); `aiTenantsYear` signs tenants at AI buildings after the owner's management. AI moves into a
  standing building are `S.world.moveIns` (`scheduleMoveIn`, made by `processMoveIns` at the rollover).
  `node scripts/stadium-longrun.js [seasons] [seeds]` checks long-term stability.
- Ways out (relocation): a club may file once 75% of its lease term has run (`lease.term`, read with `leaseTerm`/
  `leaseUsed`) or its stadium is in the league's bottom quarter (`qualityRanking`, `stadiumQuality`); read both with
  `relocationOut`. Without one it pays `exitCost` (the buyout); a club that owns its building is always free. Nobody files
  before the 2027 league year. AI moves use the same outs. When a lease's years change, change its term with them.
- Talks with a city are term sheets (`S.stadium.deals`, keyed by site id; per-city `trust`/`patience` in
  `S.stadium.cities`, read with `cityMood`). `openTalks` → `counterDeal` (a dollar ask plus terms) → the city answers a week
  later (`answerDeal`, from `processTalks`), meeting the ask partway up to its hidden `walkAway`; terms raise that number
  (`termsValue`, ownership included), and taking a term back cuts the offer (`termsTaken`) → `signDeal` writes `site.publicOffer` and `site.terms` (lease years, fund,
  `ownership` city/shared/club, local, share) and holds the site for a year; `walkDeal` tears it up, `useDeal` when a
  build or filing uses it. Sites do not lapse. Builds take ownership from `site.terms.ownership`.
- A new league's stadiums and leases come from `STARTING_STADIUMS` (William's approved table: design, last renovation,
  owned, built for two, lease signed and term), read by `startingSpec`/`startingLease` in `makeWorld` and finished by
  `fitStartingStadium` (install dates and wear). `RECORD_BUILDS` and `REAL_HOMES` capacities/leases only serve old-save migrations.
- Roster economics (v76): pay follows its own steep curve (`salaryRaw2`, `SALARY_WEIGHT`; the league scale from
  `salaryScale`), so a lineup of 90s costs about twice the cap. Trades price picks by projected slot (`pickWorth`,
  `pickSlots`, `slotValue`) and stars with `starPremium`; AI clubs charge more for `franchiseIds` (`sellerPremium`) and
  contenders hold starters in season (`heldStarter`). Packages run to three picks (`pickPackage`; `S.offer.picks`).
  Players have a say: `stayVerdict` (a star wanting the market or a winner will not extend), `underpaid` stars get a
  `p.demand`, hold out from camp (`p.holdout`, out of the lineup) and ask for a trade after Week `HOLDOUT_WEEKS`;
  `reworkContract` pays them. Contracts signed before v76 never trigger a demand (`cap.agencySince`).
  Draft ceilings follow `ceilingAt` (a dozen 90+ potentials a class), which keeps the league's top end from draining.
  Over a long run, the count of 90+ players should hold near the starting league's.
  Aging: injury risk rises with age (`injuryAgeRisk`) and durability (`durabilityOf`, fixed from the id when a player has
  none); `p.missed` counts career weeks lost. Retirement is a yearly chance (`retireChance`: position allowances in
  `RETIRE_GRACE`, talent mostly for QBs, health, fringe and unsigned veterans), drawn from its own stream in
  `developPlayers`; a durable great player declines slower. Practice squads age the same way.
  League news about major players (`majorPlayer`: 85+ outside K/P/LS, or a QB 80+) carries a `major` tag (`majorTag`:
  injury, retire, holdout, demand, paid, request, surprise, trade, signing); `aroundLeague` puts the last four weeks on
  the desk (Around the league, at most four injuries). AI clubs pay demands by cutting through `aiMakeRoom` (never their
  QB for anyone else, nobody signed this offseason, dead money under 12% of the cap); one holdout a club at camp.
- Randomness is seeded from the save (`rngFor(S.rng)`); never use
  `Math.random` in game logic.
- All text that reaches `innerHTML` goes through `esc()`.
- Design notes: the game follows the owner's design bible (kept outside the
  repository).
- `uniform-lab/` is a separate proof of concept for layered-art uniforms (see its README): a Canvas renderer, a
  developer Template Studio (Konva) and a player preview, sharing `uniform-lab/src/model.js` and `render.js`. It
  does not touch `season-desk.html` or saves. `npm test` also runs `test/uniform-lab.js`; `npm run lab:check` runs
  its browser checks (Playwright). After changing the game's uniforms, rerun `npm run lab:export`.
- Uniforms are drawn by the `UNI` block in `season-desk.html` (the Uniform Lab v0.23 engine, DOM-free: glyph, helmet and
  garment boxes are measured constants). A set is `{name, helmet, jersey, pants, socks}`; it is valid when cleaning
  changes nothing (`UNI.setOk`, `kitsOk`). Draw with `kitSvg`; the designer edits drafts through `kitAction`/`kitInput`.
- `docs/uniform-designer/` is the source of truth for uniform designer art direction: read its DESIGN-SPEC.md,
  ART-STANDARDS.md and IMPLEMENTATION-STATUS.md before touching uniforms. Approved artwork (the front silhouette in
  `templates/`, the sleeve stripe study in `patterns/`) is preserved verbatim; the feature library and helmet backlog
  are proposals, not approved designs. Whenever a uniform designer change is implemented, update
  IMPLEMENTATION-STATUS.md and CHANGELOG.md (and the spec or standards if a decision changed).
