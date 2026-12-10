# Stadium overhaul: repository audit and phase plan

Status: audit only. No game code has changed. Part II of the spec (sections
12.2 to 39) arrived on 2026-12-09 and is reviewed in section 6. Its phases A to
M replace the numbered phases in section 4. The overhaul spec received so far
breaks off partway through section 12.1 (stadium financial ownership). Sections
12.1 onward are not reviewed here.

Audited at commit `ac5b56c` (main after PR #48). `SCHEMA_VERSION` is **53**.

## 1. The spec's section 3 audit, checked

The structures and functions in the spec all exist. Several of them are `const`
arrow functions rather than `function` declarations (for example `siteById`,
`marketById`, `designOf`, `designSeats`, `stadiumCost`, `homeSite`,
`ownedUpkeep`, `leaseRent`, `projectDef`, `projectCost`, `newStadiumState`), so
search for the name, not for `function name(`. `signNaming` does not exist under
that name.

Findings the spec does not mention:

- **A lease record is the stadium.** `S.world.leases[clubId]` holds
  `{stadium (display name), opened, capacity, design, yearsLeft, condition,
  parking, owned?, temporary?}`. There is no stadium id. 56 references read or
  write it.
- **Places that write a lease** (every one has to move to the new store):
  - `makeWorld` builds the starting leases.
  - Line ~3992 handles a relocation's new lease.
  - Line ~4070 handles a temporary home's lease.
  - `openHomeStadium` (~4262) and `openAiHomeStadiums` (~4368) open new buildings.
  - `PROJECTS` `opens` hooks: `seats` sets `capacity += 6000`, and `renovation`
    sets `condition = 'Modern'` and extends `yearsLeft`.
  - Naming: `processNaming` and `processRivalNaming` rename the stadium, and so
    do expiry, honoring (`honoredSeason`), inheriting and the new-year unname.
  - `newLeagueYear` (~7930) shortens `yearsLeft` on every lease.
  - `migrateV50`-era code (~10403) rewrites names, `opened` and `capacity`.
- **Condition never ages.** It is set from age once in `makeWorld`, set to
  `'Modern'` on opening or renovation, and `'Temporary'` for borrowed homes.
  Nothing moves a building from Modern to Worn over time.
- **`owned` is a flag on the lease**, true for a home build (the owner's or an
  AI club's, in `openAiHomeStadiums`) that took no public money. In the
  measured runs (section 7.2) 5 to 9 of 32 clubs own their stadium by season
  25, and 28 by season 100.
- **`S.stadium` is the owner's relocation and site desk**, not a stadium. It
  holds visits, studies, knowledge (leak facts), talks, land, the application,
  the home build and the city mood. Despite its name, it stays as it is.
- **Stadium improvements live in `S.finance.projects`**, with `group:'stadium'`
  (`upgrade`, `suites`, `plaza`, `seats`, `renovation`). Their effects are read
  through `effectActive(S, id)` inside `gate()`, for the owner's club only.
  `gate()` also leans on `designOf(lease.design).premium/concessions` and on the
  `Modern/Worn/Temporary` condition multipliers.
- **Leagues' Cup hosting** (`cupHost`) reads the host club's lease. Fixed future
  commitments in `CUP_HOSTS` are keyed by club. Once stadiums have ids, a host
  commitment means "that club's stadium in that year". That stays true after a
  stadium change only through the `'new'` rule already present.

## 2. Market roster reconciliation

There are 30 home markets (`HOME_METRO`) and 26 open markets (`OPEN_MARKETS`),
56 in all. Every market in the spec is present. Five carry legacy ids or names:

| Spec market | Current id | Note |
|---|---|---|
| Boston | `new-england` | id stays; site roster is Boston-area |
| Charlotte | `carolina` | id stays |
| Minneapolis | `minnesota` | id stays |
| Nashville | `tennessee` | id stays |
| Phoenix | `arizona` | id stays |
| Montréal | `montreal` | display name lacks the accent |

**Memphis** (`memphis`) was added as an open relocation market in save v53
(`V52_MARKETS`). The Memphis amendment confirms it: the market keeps its id and
eligibility, has one NGA slot, and gets four curated sites:

- Midtown — Liberty Park. Strong sporting heritage and collegiate tenancy
  potential.
- Downtown — Pinch District.
- North Memphis — Firestone District.
- Southaven, Mississippi — I-55 Corridor. Its own state and municipal
  jurisdiction. This means a site's jurisdiction, and the officials who
  negotiate public money for it, cannot be assumed from its market.

**Eligibility gap:** `hampton-roads`, `milwaukee` and `raleigh` are open
markets without `relocation: true`. Today they have no officials and no sites.
Spec 5.2 gives them site rosters. **Decided (owner, 2026-12-09):** all three
become relocation markets, with officials and curated sites, in Phase 2. They
were left out in save v13 as broadcast-only markets, not for balance reasons.
They are not added in Phase 1, because adding markets changes the random draws
in `makeWorld`, and a seed would then build a different league. Existing saves
gain them by migration (the loop near line 10482 already adds missing
relocation markets). Their `INITIAL_RIGHTS` holders do not change.

The two-club markets match the spec exactly: New York, Los Angeles, Mexico City,
Chicago, San Francisco and Toronto.

## 3. Site model today versus the spec

- Relocation markets get two generated offers (`SITE_KINDS.downtown/edge`).
  Each has a random name, acres, `maxSeats`, `parking`, `publicOffer`,
  `infraEstimate/True`, an optional hidden issue, a sponsor official and an
  expiry. **The site and the offer are one object.** When an offer expires or
  is taken, the "site" goes with it. `addSites` mints `-2` and `-3` suffixed ids
  when a market comes back.
- Home rebuilds use three fixed `HOME_SITES` (`nextdoor`, `downtown`,
  `interstate`) with no persistent identity.
- Spec 5.5 needs a split: a permanent `site` and a temporary `offer` that
  references it. The hidden facts (infrastructure, issues) belong to the site,
  so they persist. The money, deadline and sponsor belong to the offer. The
  knowledge system (`S.stadium.knowledge[].siteId`) currently keys on the
  offer's id, so it has to be remapped during migration.

## 4. Proposed phase order

> **Superseded by spec section 38.** The spec's implementation phases A to M
> replace this list. See section 6 for the mapping and the revised Phase B
> scope. This section is kept for its call-site detail.

Each phase ships on its own: its own schema bump, migration, fixture and tests.
`npm test` stays green, and gameplay stays the same unless the phase says
otherwise.

**Phase 1: stadium entity and tenancy (architecture only, no behavior change).**
- Add `S.world.stadiums` keyed by a stable id: `{id, marketId, siteId|null,
  name (permanent), displayName, opened, retired, status, capacity, design,
  condition, parking, owners: [{kind, id, share}], history: []}`.
- `S.world.leases[clubId]` becomes a tenancy: `{stadiumId, yearsLeft,
  temporary?}`. `owned` is derived from `owners`.
- Rewrite all 56 call sites to go through `homeOf(S, clubId)` (the stadium) and
  `tenancyOf(S, clubId)`. **Recommendation: no legacy projection object.** The
  number of sites is small enough to convert directly, which avoids a second
  mutable copy (spec 4.6).
- Old buildings are kept as persistent assets (see section 5, "Vacated
  stadiums"). A relocation or home build creates a new stadium. The old one
  is never retired or demolished automatically. In Phase 1 it moves to the
  `dormant` tier with status `available` and records the season it was last
  active. Nothing decides its future yet, so finances do not move.
- Each stadium carries a simulation `tier` (`active`, `dormant`,
  `historical`), a `status` (`operational`, `available`, `repurposed`,
  `mothballed`, `abandoned`, `demolished`, `retired`), `lastActive` (the
  season of its last full simulation), `maintenance`, and a `disposition`
  slot (null in Phase 1) for a pending demolition or redevelopment decision.
  Routine weekly and yearly loops (for example `newLeagueYear`) run over
  active stadiums only.
- Migration v53 to v54 mints stadium ids from the leases, in club order, so
  seeds stay deterministic. Test: a v53 fixture upgrades, and a seeded season
  produces identical finances before and after the phase.

**Phase 2: persistent sites versus offers, and the curated site database.**
- `S.world.sites` becomes permanent geography, and `S.world.offers` holds the
  expiring municipal offers.
- Add the handcrafted roster from spec 5.3, plus the Memphis amendment, with
  the standardized attributes from 5.4. The numbers are placeholders flagged
  for a balancing pass.
- Each site carries its own jurisdiction (`state`, `country`, municipality)
  and the officials who sponsor its offers. Today the officials belong to the
  market (`market.officials`, a city one and a region one). Cross-border
  sites like Southaven, Hammond, East Rutherford, Newport, Kansas City (KS),
  Landover and National Harbor need officials of their own jurisdiction, so
  officials have to move from the market level to the jurisdiction level.
- `HOME_SITES` is replaced by the home market's own sites. The existing stadium
  occupies one of them.
- Migrate existing offers onto the nearest curated site, and remap knowledge
  facts.

**Phase 3: component model and cost engine (data only).**
- Add zones, levels, roof, surface, hospitality and amenities as data, plus the
  unit-cost table and quality tiers held in one constants block.
- Express `value`, `standard` and `showpiece` as component presets. Calibrate so
  that each preset's total lands within a few percent of today's
  `stadiumCost()`, so AI affordability does not move.
- Seat capacity is summed from components. Derive `gate()`'s premium and
  concession inputs from inventory, matched against today's numbers in tests.

**Phase 4: unified projects.** New builds, home builds, AI builds and the
`group:'stadium'` `PROJECTS` become one project record that points at a
stadium. Spending follows progress, and committed and spent money are tracked
separately. Contractors are added. The existing packages stay as presets.

**Phase 5: designer and renovation UI.** Proposals, validation (errors versus
warnings), auto-sizing, and renovation that loads the current components.

**Phase 6: lifecycle.** Per-component condition and modernity, maintenance
policy, backlog, and the capital forecast. This replaces the static
Modern/Serviceable/Worn condition.

**Phase 7: departures and vacated stadiums.** Departure negotiations, municipal
disposition decisions, the outcomes from section 5, lazy catch-up for dormant
stadiums, and existing stadiums as relocation and expansion options (occupy,
renovate, lease temporarily, buy, or demolish and replace). It needs Phase 2
(a stadium occupies a site), Phase 6 (lazy deterioration) and stadium debt from
the finance sections, so its exact place may move once 12.1 onward is read.

**Phase 8 onward: stadium finances and multi-tenancy** (spec section 12 and
beyond, still to be read).

## 5. Open questions for the owner

1. ~~Memphis~~: resolved by the amendment (kept, four sites, one slot).
2. ~~Hampton Roads, Milwaukee, Raleigh~~: decided by the owner on 2026-12-09.
   All three become relocation markets with sites in Phase 2 (section 2).
3. The rest of the spec, from 12.1 on, is needed before the phase plan is final,
   especially the finance and multi-tenant sections, which shape Phase 1's
   `owners` and stadium finance fields. **Decided (owner, 2026-12-09): Phase 1
   waits** until the owner supplies sections 12.1 onward and they are reviewed
   here.
4. ~~Vacated stadiums~~: decided by the owner on 2026-12-09. See "Vacated
   stadiums" below.

### Vacated stadiums (owner's ruling, 2026-12-09)

A stadium a franchise leaves stays a persistent physical asset. It is never
retired or demolished automatically. Its future depends on ownership,
condition, remaining tenants, operating costs, redevelopment potential and
demolition feasibility.

**Outcomes:** remain operational (other tenants and events continue); remain
available (maintained, no anchor tenant, open to temporary tenancy, relocating
or expansion franchises, collegiate programs and others); repurposed (another
sport, reduced capacity, other uses); sold or transferred (to a municipality,
investor, sporting organization or other party); mothballed (closed, minimal
maintenance while the owner decides); abandoned (vacant and deteriorating,
rare: only when demolition is too expensive, politically complicated, legally
disputed or otherwise impractical); demolished (removed, land freed for
redevelopment after any remediation).

**Departure negotiations** can cover demolition costs, remaining stadium debt,
lease termination, transfer of the property, land and redevelopment rights,
environmental remediation, public contributions toward demolition, historical
preservation, and continued operation until a replacement tenant is found. The
municipality may ask the departing franchise to contribute to demolition,
especially for a publicly financed stadium. A stadium the player owns stays
under the player's authority, subject to contracts and regulation. A
municipally owned stadium's future is the city's call.

**Municipal AI** weighs continued operation against demolition and
redevelopment, using condition, remaining useful life, maintenance cost,
potential tenants, other event demand, demolition cost, land value,
redevelopment potential, sporting heritage and outstanding obligations.
Abandonment is exceptional, never the default.

**Relocation:** vacant stadiums are considered when franchises choose a
destination. A relocating or expansion franchise may occupy, renovate, lease
temporarily while building, buy, or demolish and replace an existing stadium
where ownership and development rights allow. Not every move needs a new build.

**Records:** every former stadium keeps its identity, history, physical
condition, ownership history and financial obligations until its disposition
is resolved. Retired and demolished stadiums stay in the historical database
forever. Routine municipal decisions are automatic. The player is involved
only with an ownership interest, contractual obligation, financial exposure, or
a chance to intervene.

**Simulation tiers.** Former stadiums must not slow down long careers.

- *Active:* hosts an NGA franchise, carries a player ownership or financial
  interest, or is part of an active development project. Full operational and
  financial simulation.
- *Dormant:* none of the above. Keeps identity and location, ownership,
  configuration and capacity, last known condition, date of last active
  simulation, maintenance status, availability, external tenants, pending
  demolition or redevelopment decisions, and history. No weekly simulation.
  External events and tenants are folded into maintenance and operational
  status, with no event schedules, staff or ledgers. When it becomes relevant
  again (relocation, acquisition, temporary tenancy, renovation, expansion),
  elapsed deterioration, maintenance effects and value change are computed
  lazily and it reactivates. Municipal decisions happen on departure, at
  scheduled disposition events, or when someone shows interest, never as a
  weekly sweep.
- *Historical:* demolished or permanently retired. Records only, no
  processing.

## 6. Spec Part II review (sections 12.2 to 39)

Received 2026-12-09. Part II says its later clarifications (inactive stadiums,
demolition negotiations, market additions) win over Part I. They match the
decisions in section 5.

### 6.1 Phase mapping

| Spec phase | Scope | Old audit phase |
|---|---|---|
| A | Audit and architectural plan | this document (gaps in 6.4) |
| B | Persistent property foundation | 1, widened (6.2) |
| C | Markets and sites, incl. Memphis, Milwaukee, Hampton Roads, Raleigh | 2 |
| D | Component model, derived capacity, land use | 3, first half |
| E | Cost engine and designer | 3 second half, 5 |
| F | Construction and renovation, unified projects | 4 |
| G | Property finances, ownership, financing, valuation | 8 |
| H | Game-day economics, deterioration, maintenance | 6 |
| I | Multi-tenancy, external organizations, leases | 8 |
| J | Events, bidding, naming, commercial development | new |
| K | Sales, retirement, disposition, demolition, reactivation, history | 7 |
| L | Delegation and management experience | new |
| M | AI completion, long-career tests, final balancing | new |

### 6.2 What Part II changes in Phase B

- **Leases are their own entities** (16.1). The plan keyed a tenancy by club
  (`S.world.leases[clubId]`). The spec wants a stable lease id, a stadium id
  and a tenant id, and a stadium may hold several leases. Phase B therefore
  stores leases by lease id, with an index from club to its current lease.
  Only the fields in use today are filled (dates, years left, temporary);
  rent terms and the rest arrive in Phases G and I.
- **Owners are entities, not just clubs** (14.1, 14.2). An ownership interest
  names an owner entity, a property, a percentage, control rights and
  distribution rights. Phase B adds a light owner registry: clubs, the
  player, and one public owner per market or jurisdiction. Every existing
  leased stadium migrates to 100% public ownership, and the player's own
  builds that took no public money migrate to 100% player ownership. The old
  `owned` flag becomes derived from these interests and keeps choosing
  between `ownedUpkeep` and `leaseRent`, so ownership has a real financial
  effect from day one (39.9 rules out ownership fields that do nothing).
- **Shared stadiums are one asset** (34.6). Today `shareHome` gives a club
  that moves into a two-club market a temporary lease that copies the
  incumbent's stadium name and capacity. Phase B points both leases at one
  stadium. College stadiums from `TEMP_HOMES` and `tempHome` become stadium
  assets owned by an external organization, in the dormant tier once no NGA
  club plays there.
- **Left-behind buildings already exist in a weak form.** A vacated market
  stores `leftBehind: {stadium, capacity}` and `tempHome` reuses it. Phase B
  replaces that copy with a reference to the dormant stadium.
- **No site yet.** Spec 35.5 wants every stadium on a valid site. Sites
  arrive in Phase C, so Phase B leaves `siteId` null and the integrity check
  allows that until then.
- **Integrity checks** (35.5 to 35.7): every lease points at a stadium, every
  active franchise has a venue, ownership shares total 100% at most, no
  interest is duplicated. These run in tests and on load.
- **Migration from several versions** (34.9): the v54 migration is tested
  from v53 and from at least one much older fixture, through the existing
  migration chain.
- **Acceptance criteria** are spec 39.6, including dormant stadiums being
  skipped by recurring processing and the deployment build being updated.

### 6.3 Data ownership in Phase B (spec 39.4)

| Data | Authoritative home |
|---|---|
| Stadium identity, name, display name, opened | stadium |
| Capacity | stadium (derived from components after Phase D) |
| Condition | stadium |
| Site occupancy | stadium `siteId` (Phase C) |
| Land ownership | site (Phase C) |
| Stadium ownership | ownership interests on the stadium |
| Lease duration, temporary flag | lease |
| Tenant rights | lease |
| Naming rights | stadium (agreement), as today's naming code writes it |
| Construction projects | project record (unified in Phase F) |
| Property debt | Phase G |
| Historical records | stadium `history` plus the existing league record |

### 6.4 Phase A gaps

Closed in section 7 (dependency map, economic and performance baselines, risk
assessment).

### 6.5 Questions Part II leaves open

None that block Phase B. Two belong to later phases and are noted here so they
are not lost:

- **Debt ceiling versus property financing** (13.1). Whether stadium loans sit
  outside the club debt ceiling is a Phase G decision.
- **Who owns a legacy stadium.** The 100% public default above is an
  engineering assumption, consistent with today's rent model. A different
  split (for example partial club ownership of some AI stadiums) would change
  finances, so it waits for Phase G.

## 7. Phase A completion

Measured at `ac5b56c` (schema 53). Clean baseline (39.2): working tree clean,
`npm test` passes (375 game tests, 20 uniform-lab tests), and `npm run check`
reports `index.html` up to date.

### 7.1 Dependency map (39.3)

Every function below reads or writes `S.world.leases`, unless marked. 52
functions in all. Phase B has to move each one onto `homeOf` and
`tenancyOf`, or onto the lease and stadium stores directly.

| Area | Functions |
|---|---|
| World setup and markets | `makeWorld`, `addSites` (leftBehind), `tempHome`, `shareHome` |
| Relocation (owner and AI) | `moveClub`, `relocationCosts`, `relocationWorks`, `relocationPanel`, `aiMoveCandidates`, `aiRelocations`, `setBridge` (build), `retentionOffer`, `resolveOffer` |
| Construction and home builds | `processBuilds`, `delayBuilds`, `homeBuildCosts`, `homeBuildBlock`, `homeBuildConfirmHtml`, `announceHomeBuild`, `openHomeStadium`, `aiHomeNeed`, `aiHomeBuilds`, `aiBallotLean`, `openAiHomeStadiums`, `newStadiumSection` |
| Improvements | `PROJECTS` hooks (`seats`, `renovation`), `projectCost`, `projectBlock`, `processProjects` |
| Game day and finance | `gate`, `gameDaySales`, `afterHomeGame`, `weekLines` (rent), `financesView`, `guaranteedOwed`, `contractsView` |
| City and politics | `cityPanel`, `cityLeverage`, `cityBlock`, `processCity` |
| Naming | `namingValue`, `signSponsorTalks`, `collapseSponsor`, `processRivalNaming`, `inheritNaming`, `ageRivalNaming`, `honorBlock`, `honorStadium`, `namingPanel`, `honorPanel` |
| League year | `newLeagueYear` (years left), `seasonReview` |
| Scheduling and Leagues' Cup | `cupHost`, `cupOf`, `finalLabel`, `playPostseasonRound`, `newSave` (read `CUP_HOSTS`, not leases) |
| History and display | `clubStadiumText`, `historyBody`, `stadiumView`, `stadiumParts` |
| Migration and validation | `migrateV3`, `migrateV46`, `migrateV50` (`CUP_HOSTS`), `validateSave` |

`S.stadium` (the owner's site desk) is touched by about 70 more functions
(visits, studies, talks, land, applications, home build, city mood). Phase B
leaves that object alone. Phase C reworks it around persistent sites.

Records that carry stadium names into history: `stadiumOpened`,
`homeStadiumOpened`, `relocated`, `clubRelocated`, `aiHomeBuild`,
`stadiumHonored`, `namingEnded`. They store display names, not ids, so
history survives migration as it is. New records should add the stadium id.

### 7.2 Economic baseline (36.1)

Script: `node scripts/stadium-baseline.js [seasons] [seeds]`. A new save with
Cincinnati (club-06) as the owner's club advances whole seasons with no owner
input. Figures are $M per season for the owner's club, over seeds 11, 12345
and 54321.

| Measure | Season 1 | Season 10 | Season 25 |
|---|---|---|---|
| Receipts | 510 to 527 | 513 to 547 | 514 to 532 |
| Expenses | 450 to 460 | 476 to 525 | 719 to 783 |
| Result | +59 to +73 | -12 to +55 | -187 to -262 |
| Tickets | 39 to 50 | 42 to 61 | 43 to 52 |
| Suites and club seats | 45 to 50 | 45 to 62 | 45 to 56 |
| Concessions (net) | 7 to 9 | 8 to 11 | 8 to 9 |
| Parking | 5 to 7 | 6 to 8 | 6 to 7 |
| Stadium rent | 7.4 to 9.4 | same | same |
| Debt service | 23 to 27 | 16 to 20 | 17 to 49 |
| Club debt | 177 to 243 | 68 to 134 | 0 to 818 |
| Owner cash | 470 to 743 | 1,411 to 1,721 | 2,981 to 3,679 |

League-wide, season 1: average attendance about 54,000, average capacity
67,000 to 68,000, average rent $9.1M to $9.5M, average ticket take $6.1M and
premium take $6.0M per home game. Stadium conditions start 8 Modern, 16
Serviceable, 8 Worn. No naming deal was signed in any run without owner input.

Stadium costs today: a 90,000-seat site costs $720M (value), $1,010M
(standard) or $1,515M (showpiece). Improvements: video boards and concourses
$60M, suites $95M, plaza $40M, upper deck $160M (+6,000 seats), renovation
priced per lease.

AI construction frequency: 13 to 16 AI home builds and one relocation per 25
seasons (45 builds and 4 relocations over 100 seasons for seed 12345).

**Pre-existing economic drift (not caused by the overhaul).** Receipts are
flat in nominal terms, while the salary cap grows 4% a year (`CAP_GROWTH`).
A hands-off owner's expenses pass receipts around season 10 and reach about
$95 billion a season by season 100. Spec 36.11 (inflation) needs this settled
before stadium economics are calibrated. It belongs to Phase M, or earlier if
the owner wants.

### 7.3 Performance baseline (35.10)

Seed 12345, one process, Node 22. "Advance" is the wall time to play one full
season including the offseason. "Load" is `upgrade()` on the parsed save.

| Season | Advance | Save size (JSON) | Load | Events | Ledger rows |
|---|---|---|---|---|---|
| 1 | 0.9 s | 0.9 MB | 14 ms | 60 | 20 |
| 10 | 1.9 s | 2.1 MB | 29 ms | 571 | 237 |
| 25 | 2.4 s | 3.4 MB | 44 ms | 1,534 | 632 |
| 50 | 2.6 s | 5.3 MB | 77 ms | 3,018 | 1,227 |
| 100 | 2.0 s | 9.0 MB | 133 ms | 5,880 | 2,397 |

Advance time levels off after about season 10. Save size grows about 80 KB a
season, mostly events and the weekly ledger. Saves are gzipped when the
browser supports it. Budget proposed for the overhaul: season advance within
10% of these figures, and stadium data adding no more than 5 KB a season.
Stadium counts at season 100: 32 active (one per club), 58 sites, 29 markets.
Today there are no dormant or historical stadiums, because left-behind
buildings are not kept.

**Pre-existing load failure (not caused by the overhaul).** From season 28 on,
a hands-off save fails validation on load: "invalid player record", players
aged over 60. Players who sit in the free-agent pool at the new league year
age (`S.fa.pool` age++) but skip `developPlayers`, so they never retire or
decline, and they are signed again later. For example, safety Curtis Bishop
(seed 11) is 61 and rated 85 in season 28. Long-career tests beyond about 27
seasons cannot round-trip a save until this is fixed. It is a player-system
fix and outside the overhaul (spec 39.10), so it is reported, not changed.

### 7.4 Risk assessment

| Risk | Phase | Mitigation |
|---|---|---|
| A lease call site is missed, so behavior changes quietly | B | Remove `S.world.leases[clubId]` outright so stale reads fail; the seeded-season finance test pins results exactly |
| Migration consumes RNG or reorders draws | B | Mint ids in club order with no RNG; the seeded test compares a migrated save with a fresh one |
| Shared and temporary homes become duplicate stadiums | B | Match by `sharedWith` and `leftBehind`, not by name; integrity check for duplicates |
| History breaks on names | B | Keep display names in records; add ids only to new records |
| Dormant stadiums still get processed | B | Loops iterate an active index; test counts touches |
| Adding markets shifts seeds | C | Done in Phase C with its own migration; new-save seeds change by design and the fixtures say so |
| Officials move from market to jurisdiction | C | Remap ids in migration; keep the old ids as aliases for one version |
| Component presets drift from today's costs | D, E | Calibrate presets to within a few percent of `stadiumCost()`; test AI build frequency stays in the 7.2 range |
| Double-counting improvement bonuses | D, F | Convert completed projects into components and drop the `effectActive` path in the same change |
| Stadium finance lets owners bypass debt rules | G | Decide the debt-ceiling question (6.5) before Phase G starts |
| The existing economic drift distorts calibration | G, M | Settle inflation (7.2) before balancing stadium returns |
| Save size grows with ledgers and events | G to K | Annual aggregation (35.4); stay inside the 7.3 budget |
| Long-career tests can't reload after season 27 | M | Fix the free-agent aging bug first (7.3) |


## 8. Phase B report (persistent property foundation)

Save format v56 (main was at v55 after the free-agent and constant-dollar
fixes).

**Implemented.**
- `world.stadiums`: every stadium is an asset with a stable id
  (`stadium-N`), market, site (null until Phase C), physical data, simulation
  tier, lifecycle status, last active season, maintenance status, an empty
  disposition slot, ownership interests and a short history.
- `world.leases` holds occupancy agreements by lease id (`lease-N`): stadium,
  tenant, start, years left, and the temporary and stay-until terms.
  `world.homes` points each club at its current lease. A stadium can hold
  several leases.
- `world.entities` holds owners: a city government per market, clubs, and
  organizations (the colleges and other venues clubs borrow).
- A club that moves or builds a new home ends its lease. The old building
  stays, goes dormant with status `available`, and records when it was last
  active. A left-behind building is a reference to that stadium, and the next
  club to need a temporary home in that city moves into it.
- A club borrowing a two-club rival's stadium leases the same building; it
  is no longer a copy.
- Integrity checks (`propertyProblems`) run on every load: valid references,
  one current lease per club, shares totalling 100%, tenanted stadiums active.

**Preserved.** Every existing path reads a club's home through `venueOf`, a
stateless view over the stadium and the lease (the transitional
representation spec 39.4 asks to document). It returns the old record's
fields, so rent, upkeep, gate, naming, improvements, renovation, the
Leagues' Cup, relocation and home builds behave as before. A temporary
tenant still plays as `Temporary` with no design premium or parking share.
The `owned` flag is now worked out from ownership (100% held by the tenant
club) and still chooses upkeep over rent.

**Migration.** `migrateV55` builds the stores from the old lease records in
club order with no randomness, then left-behind buildings, then borrowed
homes (matched to a stadium of that name in the same city, else an
organization's). New leagues use the same function, so a new save and an
upgraded one get the same ids.

**Tests.** Six new tests, and the old upgrade tests read v56 homes in the old shape. Among them: a v55 fixture
(a club moved, one building left behind, one borrowed home, two club-owned
stadiums) upgrades with every club's home reading exactly as before; the v3
fixture upgrades through the whole chain; a dormant stadium is byte-for-byte
unchanged a season later; and two seasons played on this build and on main's
match as whole saves. `npm test`: 385 game tests and 20 uniform-lab tests
pass.

**Known limitations.** Dormant stadiums are never disposed of yet (Phase K),
so their number grows with AI home builds (about 19 after 30 seasons). Their
records are small and nothing scans them on a schedule. A stadium has one
name; permanent versus commercial names are Phase J. Completed improvements
still live in `S.finance.projects` and reset when the owner's club leaves a
building, as before (Phase D or F).

**Next:** Phase C, persistent sites and the curated site roster, including
Hampton Roads, Milwaukee and Raleigh.


## 9. Phase C report (markets and sites)

Save format v57.

**Implemented.**
- `world.sites`: permanent land, keyed `marketId/slug`, from a curated roster
  (`SITE_ROSTER`): 206 sites in 56 markets, every club market and every open
  market. Each has a name, municipality, region, country, a class (urban core,
  established sports district, brownfield, waterfront, suburban, greenfield),
  acres, a seat limit, a true infrastructure cost, an optional hidden issue,
  and a state: available, reserved (a build is waiting on it) or occupied.
  Physical facts are drawn once per save from the site's class with the
  save's own site stream, so the same save always has the same Downsview.
- The spec 5.4 ratings (`siteRatings`, 21 of them, 0 to 100) are derived from
  the class per save and never stored. Only three feed the game so far:
  transit (the label the compare table shows), tailgating (parking terms)
  and public funding (the size of an offer). The rest wait for the systems
  that use them (spec 39.9: nothing is wired that does nothing).
- `world.offers`: the temporary offers, two per market at a time, carrying the
  terms (public money, the city's infrastructure estimate, parking, land
  terms, sponsor, deadline, what the owner has verified). Offer ids are the
  site id, numbered when the land has had offers before. The game reads an
  offer through `offersOf`/`offerById`, a view that adds the site's facts and
  refuses writes to them (the transitional representation spec 39.4 asks to
  document). Clearing holdouts by buying all the land changes the site.
- Visits, studies, knowledge facts, land holdings, talks and applications
  still key on the offer id, so they carry over untouched; what they learn
  about the land is about the site.
- Land across a state or provincial line has its own officials: the town's
  mayor and that state's governor, met the first time an offer is made there
  (Southaven, Hammond, Newport, Kansas City KS, the Meadowlands, Landover,
  National Harbor, Woodbridge, Naucalpan, Tlalnepantla).
- Occupancy: a relocation build reserves its land at the vote, and the
  stadium that opens there occupies it and records `siteId`. All 32 record
  homes stand on curated roster sites (`HOME_STADIUM_SITES`), and a building
  left behind keeps its site. A stadium built at home goes next door (the old
  building's site), or onto the first free downtown or edge site in the city.
- Hampton Roads, Milwaukee and Raleigh are relocation markets, each with a
  borrowed college home. Memphis keeps its id and eligibility, with the four
  amendment sites (Liberty Park, Pinch District, Firestone District,
  Southaven MS).
- New offers draw from the save's own site stream, never the league's, so
  later changes to land and offers do not reshuffle seasons.
- Integrity: `validateSave` checks every site and offer, that offers point at
  land the save has, and that stadiums stand on known sites.

**Migration (v56 to v57).** Every old offer keeps its id and terms and is
placed on an unused roster site of the same kind in its market, which takes
on the facts the offer had (acres, seats, true infrastructure cost, hidden
issue), so nothing the owner learned changes. Offers still on the table
claim land first, and a record home's land is used last. A market that had
more offers than its roster has land puts the oldest taken ones on land
already used. A build in progress reserves its site; a stadium opened on an
offer gets the site; record homes, including left-behind ones, get theirs;
the three new markets open with two offers each. No game randomness is used.
Older saves still migrate through the generators they were made with
(`legacyWorldMarket` and friends), frozen for that purpose.

**Economics.** A carried-over save plays out its season to the cent on both
builds (test). New saves differ from main because the world is drawn
differently; over four seasons on seeds 11, 12345 and 54321 the owner's
mean result is $87.2M against main's $89.0M, inside seed-to-seed spread, and
season-1 receipts are within 3%. Saves grow by about 85 KB once (the site
table), with no growth per season; season advance time is unchanged within
noise.

**Tests.** Seven new tests (new-league roster and occupancy, ratings and the
read-only view, reservation and occupancy through a build, home builds, the
v56 fixture upgrade, an over-full market, a carried-over season). Older
upgrade tests compare offers with their land's facts, without the names and
transit labels the roster replaced. `npm test`: 390 game tests and 20
uniform-lab tests pass.

**Known limitations.**
- Migrated offers take the roster site's name rather than the old generated
  one; past events keep the names they were written with.
- A home build's seat limit, acreage and costs still come from the three
  `HOME_SITES` templates; the roster site only records where it went. The
  site is chosen when the stadium opens, not reserved at the vote.
- Stadiums built at home before v57 have no site (nothing recorded where
  they went).
- Site values are first-pass class ranges; spec 38 calls for dedicated
  verification and balancing (Phase M).
- Officials are still per market plus the cross-border additions; a full
  jurisdiction model is not in this phase.

**Next:** Phase D, the component-based stadium model.


## 10. Phase D report (component-based stadium model)

Save format v58.

**Implemented.**
- Every stadium is built from parts (`stadium.components`): seating in eight
  zones (two sidelines, two end zones, four corners) on four levels (lower
  bowl, club level, middle deck, upper deck); a structure (foundation, the
  seats it can carry, roof supports); a roof (open air, partial, canopy,
  fixed translucent, dome, retractable); a playing field (grass, hybrid,
  turf; heating; drainage); hospitality (suites, club lounges); football
  rooms (locker rooms, officials, medical); amenities (concessions grade,
  restroom fixtures, gates); technology (video boards and concourses); and
  the land outside (plaza, parking).
- Capacity is the sum of the seats (`capacityOf`); a stadium no longer
  stores a capacity number, and the club's view cannot set one. Club seats
  sit inside the seat count, so premium inventory is never added twice.
- Layouts follow how buildings grow (spec 6.3): two grandstands, a
  horseshoe, four stands, a single-tier bowl, then middle and upper decks.
  The shape is described from the parts (`stadiumShape`).
- The three designs are presets of parts (spec 6): Value builds a light
  structure with 85 suites, Standard 100 suites on a standard structure,
  Showpiece 135 suites, expanded concessions, a retractable roof and a
  reinforced structure. The record homes carry their real roofs and fields
  (Superdome, the retractable roofs in Houston, Indianapolis, Dallas,
  Atlanta and Arizona, and so on).
- Money follows the parts: premium revenue from suites and lounges,
  concessions from the concessions grade, and the boards, concourses and
  plaza (`componentEffects`). The game no longer reads the old project flags
  or design multipliers for this.
- Improvements are parts of the building: finishing boards and concourses,
  the premium levels or the plaza installs the part, and it stays with the
  building when the club leaves. A building that already has a part cannot
  be sold it again. The upper deck adds seats to the sidelines and needs a
  structure that can carry them, which replaces the old flat 82,000 ceiling
  (record homes keep exactly that ceiling).
- Land use (spec 7): the stadium's footprint from its levels (decks stack,
  so 80,000 seats take far less than twice the land of 40,000), plus plaza
  and parking. Parking is sized to the land the site leaves.
- Design checks (spec 7.1, `stadiumChecks`): blocking errors (too big for
  the site, more seats than the structure carries, a roof without supports,
  no playing surface, missing locker rooms, an upper deck with no stand
  under it) and warnings (short restrooms, little parking, no room for
  another deck). The plaza is blocked on a site with no room for it.
- The Stadium page has a "The building" section: shape, seats by level and
  zone, club seats and suites, roof, field and fittings, land use against
  the site, structure, and warnings.

**Preserved.** Finances are unchanged to the cent: a save carried over from
main's v57 build plays two seasons identically as a whole save (test), and
the baseline seeds (11, 12345, 54321) give the same owner results season by
season. Saves grow about 35 KB once.

**Migration (v57 to v58).** Each stadium's parts are laid out from the seats,
design and land it had; record homes get their roofs and fields; the
owner's finished improvements become parts of the building the club plays
in. No randomness. Fixture `test/fixtures/v57-save.json` (seed 5757: all
four stadium improvements built, a building left behind).

**Tests.** Five new tests (parts and capacity for every club, presets and
checks, improvements staying with the building, the v57 upgrade, two
seasons to the cent against main). Tests that set a capacity now rebuild the
building's parts. `npm test`: 395 game and 20 uniform-lab tests pass.

**Partially implemented or deferred.**
- Roof, field, rooms, restrooms and gates are modeled and checked but move
  no money yet: weather, field wear, event compatibility and throughput are
  game-day and events work (phases H to J).
- Seat attributes beyond level and zone (seat width, legroom, steepness,
  accessibility, supporter sections) are not modeled.
- There is no designer yet; parts come from presets and improvements. The
  designer and the cost engine are Phase E.
- Home builds are not checked against their site's land (their acreage
  still comes from the `HOME_SITES` templates).
- Technology has a grade but does not age yet (Phase H maintenance).

**Next:** Phase E, the cost engine and the design interface.

## 11. Phase E report (cost engine and designer)

Save format v59.

**Implemented.**
- Component costs (spec 8.1, `costEstimate`): the stands priced per 1,000
  seats by level (decks dearer than the lower bowl), the seats and their
  finish, concourses and amenities (expanded concessions cost a quarter
  more), suites and club lounges, the roof (from a partial roof to a
  retractable one), the field, video boards, plaza and parking, then
  architects, permits and contingency as shares of the hard costs. The
  estimate comes back line by line.
- Quality tiers (spec 8.2): economy, standard, enhanced, premium and luxury,
  set separately for structure, seating, hospitality and technology. Each
  multiplies its own part's price. The structure's tier sets the foundation
  (economy is light, enhanced and up reinforced); premium technology brings
  modern boards. A stadium's seating and hospitality finish is stored on the
  building (`components.quality`).
- Site and market modifiers (spec 8.3): ground conditions (brownfield 1.08,
  waterfront 1.06, greenfield 0.97) and a local construction index from the
  metro size, cheaper in Mexico (0.88) and a little dearer in Canada (1.05).
  Land and the city's site work are priced with the site and never scaled.
- Calibration (spec 8.4): a standard 60,000-seat stadium on plain ground in
  an average market still costs $650M; every other price follows from the
  parts. Against the old flat formula, on plain ground: value 453 vs 460,
  standard 650 vs 650, showpiece 1,043 vs 975 at 60,000 seats; 617 / 831 /
  1,277 vs 615 / 865 / 1,300 at 78,000. Very large bowls now cost less than
  the old straight line (a 90,000-seat site: $940M vs $1,010M).
- Designs are specs: name, the preset it started from, a seat target or
  fill the site, roof, field, suites, concessions, plaza and the four
  quality tiers. The three presets are specs. What fans and sponsors make
  of a building (opening mood, naming value) now comes from its roof and
  finishes (`prestigeOf`), which gives the presets exactly their old values.
- Saved design proposals (spec 9.5): up to eight on the stadium file, kept
  by name (saving the same name updates it). Every Build picker (home build
  and relocation) lists them after the presets. A filed plan, ballot or
  build keeps a copy, so editing the design later does not change it.
  Validation refuses unknown roofs, tiers, seat targets out of range, and
  names left blank.
- The designer (spec 9): a "Stadium designs" section on the Stadium page.
  Start from a preset or a saved design, change any part or tier, price it
  at any of the home sites or the relocation site in focus, and see seats,
  cost, years to open, opening mood, naming value, the line-by-line bill and
  the architects' checks (`stadiumChecks`). A design that fails a check
  cannot be kept.
- Naming rights read the building: a domed or roofed home is worth 8 to 10%
  more to a sponsor than an open-air one.

**Behavior changes (intended).** New stadiums cost what their market and
ground say: Toronto builds dearer than before, Mexico City cheaper, and the
biggest bowls cost a little less. AI home builds and relocations price the
same way, so their public money and choices can differ from main's in long
games. A save carried over from main's v58 build plays two seasons with the
owner's books identical (test), and the baseline seeds (11, 12345, 54321)
give identical owner and league finances and the same stadium events over
ten seasons: the hands-off owner never builds, and AI construction in those
seeds is unaffected in that window.

**Migration (v58 to v59).** Each stadium's seating and hospitality finish
comes from the design it was built to (record homes: standard). The stadium
file gets an empty list of saved designs. Builds under way keep their preset
key. No randomness. Fixture `test/fixtures/v58-save.json` (seed 5858: owner
improvements, an AI home build under way).

**Tests.** Eight new tests: calibration and part prices, market and ground
modifiers, quality and prestige, saved designs (limits, updates, building
from one, a filed copy surviving edits, validation, round trip), a saved
design at home, the designer page (pricing, checks, escaping, saving), the
v58 upgrade, and two seasons against main. A failing deepEqual on large
values now prints the first differing paths instead of a diff that could
kill the run. `npm test`: 403 game and 20 uniform-lab tests pass.

**Partially implemented or deferred.**
- Complexity modifiers beyond the roof and foundations (unusual shapes,
  phased construction, cantilevers) are not modeled.
- Automatic sizing is the seat target clamped to the site; there is no
  solver that trades decks against land.
- Home sites (next door, downtown, the interstate) have no ground class and
  are not checked against acreage, as in Phase D.
- Renovations and additions are still the improvement projects; pricing
  them through the cost engine belongs with Phase F (unified construction and renovation projects).
- Financing and politics are unchanged: public shares, ballots, league
  votes and debt work on the new price exactly as they did on the old one.

**Next:** Phase F, construction and renovation as unified projects (section 12).

## 12. Phase F report (construction and renovation)

Save format v60.

**Implemented.**
- Unified development projects (`S.world.projects`). Every piece of
  stadium construction is one record:
  - Kinds: a new stadium (relocation build, a build at home, or an AI
    club's build at home) or a renovation of a standing building.
  - Each record carries its stage, actions, budget, spending, funding,
    schedule, seats closed and slips.
  - New-stadium build records keep their plan and name their project
    (`projectId`). The integrity check refuses a build with no live project.
  - Finished and cancelled projects stay listed for three seasons. After
    that, the stadium's history keeps them.
- Stages: approval (a ballot), construction, complete or cancelled.
  - A withdrawn plan or a lost ballot cancels its project.
  - The opening completes it and records the new stadium's id.
- Progressive spending (spec 13.4):
  - Renovations spend week by week, once, in step with the schedule. Owner
    or club money is set aside at approval.
  - Borrowing is approved at the start but drawn as the work is done.
    Undrawn approved borrowing counts against the league limit from day
    one (`debtRoom`), so commitments reduce what is available.
  - New stadiums record what they have spent at each league year. How they
    are paid is unchanged (see deferred).
- Schedules and delays:
  - Renovations run in weeks, offseason included. New stadiums run in
    seasons, with the forecast opening on the project.
  - A renovation slips about 30% of the time, by 2 to 6 weeks. This is
    settled when it starts, from the project's own stream, so the league's
    luck is untouched. The budget's contingency covers it, and the owner is
    told.
  - New-stadium slips (unchanged rules) update the project's forecast.
- Renovation actions (spec 33.8, 37.6, `RENOVATION_ACTIONS`):
  - The actions: reinforce the structure, take out or add an upper deck,
    replace the seats at a quality tier, add or replace a roof, replace the
    field, change the suite count, a club lounge, boards and concourses,
    expanded concessions, a fan plaza, and general renovation.
  - `renovationPlan` applies them in a fixed order to a copy of the
    building, so reinforcing in the same plan lets it carry a roof or a deck.
  - Each action is priced in the building's market and closes the seats it
    takes out of use.
  - The plan is checked with the Phase D rules: a roof needs supports, a
    deck needs structure, the site's land limits what fits.
- Component dates: parts record when they were installed
  (`components.installed`).
  - Replacing a part sets its year; kept parts keep theirs.
  - General renovation modernizes the building without resetting its age.
- Temporary restrictions (spec 22.5):
  - Seats closed by work under way leave the operating capacity
    (`operatingCapacity`), which is what tickets, premium seating and
    game-day sales read. The building's capacity is unchanged.
  - Closures end with the work.
- Improvements are renovation packages:
  - The upgrade, suites, plaza, upper-deck and renovation improvements are
    now fixed-price bundles of actions run as projects.
  - The upper deck closes 3,000 seats while it is built, and general
    renovation about one seat in fifteen.
  - A package installs its part once, when the work finishes.
- The Stadium page:
  - A Projects section shows stage, spent against budget, the forecast,
    slips and seats closed.
  - A Renovate planner shows the building now and after (kept, changed,
    removed), the seats open meanwhile, the price line by line, weeks and
    checks, and starts the work with club cash, borrowing or the owner's
    money. One custom renovation runs at a time.

**Preserved.**
- A save carried over from main's v59 build, with two improvements under
  construction (one borrowed for), plays two seasons with the owner's
  ledger and books identical (test).
- The baseline seeds (11, 12345, 54321) give identical owner and league
  finances and the same stadium events over ten seasons. Saves grow about
  5 KB.

**Behavior changes (intended).** These apply to projects started from now on:
- Borrowing for stadium improvements is drawn as the work goes, so it costs
  less interest during construction.
- Improvements can slip a few weeks.
- The upper deck and general renovation close seats while they run.

**Migration (v59 to v60).**
- Every stadium under way gets a project, with its spending so far by its
  schedule.
- The owner's stadium improvements under construction become renovation
  projects with their weeks done. They are already paid in full, close
  nothing and never slip, so they finish exactly when they would have.
- Parts record the year the building opened, or unknown. No randomness.
- Fixture `test/fixtures/v59-save.json`: seed 5959, an AI home build under
  way, and video boards (owner's money) and the upper deck (borrowed) under
  construction.

**Tests.**
- Nine new tests:
  - Plans and structural rules.
  - A renovation from start to finish (money set aside, seats closed,
    spending once, kept parts unchanged, age kept).
  - Slips from the project's own stream.
  - Progressive borrowing and cancellation.
  - Packages as projects.
  - New-stadium stages, slips and opening.
  - Projects for AI builds, and the page.
  - The v59 upgrade.
  - Two seasons against main.
- `npm test`: 412 game and 20 uniform-lab tests pass.

**Partially implemented or deferred.**
- New stadiums are still paid when they are approved: owner money and
  borrowing are set aside at filing or announcement, as before. Drawing
  their financing as they are built belongs with Phase G (project financing,
  property-backed loans).
- Cost overruns beyond contingency, rescoping a project mid-build and
  suspending construction are not modeled. A slip uses the contingency
  only.
- Renovations are only for the owner's club. AI capital planning
  (renovate, expand, replace) is Phase M.
- Component condition and wear by part (repairs that restore a part) wait
  for Phase H, deterioration and maintenance. General renovation still
  works on the building's condition.
- The relocation application before the league vote is not a project
  stage. The build becomes a project when the owners approve it.
- Event-specific capacity (concert stages, closed decks for soccer) is
  Phase J.

**Next:** Phase G, property finances and ownership.

## 13. Phase G report (property finances and ownership)

Save format v61.

**Implemented.**
- Separate stadium books (spec 12, 13.1). A building the owner's club holds a
  stake in keeps its own books (`stadium.books`, the last five seasons): rent
  in, upkeep, loan interest and principal, renovation spending, sale proceeds,
  and what it passed to each owner.
  - The franchise's ledger still shows the rent it pays. The building's
    surplus after upkeep and loan service goes to its owners by share, and the
    club's share comes back as a new receipt line, "Property income". Rent
    the club pays its own building is never counted twice.
  - A building the club only leases is the city's (or a college's) business;
    its books are not kept. A plain lease's ledger looks exactly as before.
- Rent by ownership (`rentFor`):
  - Owned outright: upkeep plus the building's loan payments.
  - Shared with an investor: a fair market rent, never less than upkeep plus
    loan payments, so the investor's share is real money.
  - Leased: the lease rent, as before.
- Property loans (spec 13.3, `S.world.loans`). Loans secured on the building,
  not on the club:
  - Up to 60% of cost, at the league rate plus a point, over 25 years.
  - A construction loan is drawn as the build spends, adds its interest once a
    season while building, and becomes a mortgage (fixed annual payment) when
    the stadium opens.
  - They sit outside the league's club debt limit; the club pays them through
    its rent, so the league still sees what they cost.
- New stadiums paid as they are built (deferred from Phase F, spec 13.4):
  - A home build no longer borrows when it is announced. Club borrowing is
    approved then and drawn week by week as the project spends, counting
    against `debtRoom` from the start.
  - A home build can be paid with a property loan (the new funding option),
    with the owner covering the rest.
  - A relocation borrows nothing at filing. If the owners approve it, the
    non-stadium costs (fee, moving) are borrowed then and the stadium share is
    drawn as the building goes up. A withdrawn or rejected plan has nothing to
    pay back.
- Valuation (spec 14.4, `propertyValue`): 60% replacement cost (from the
  Phase E cost engine) less age and wear, plus 40% capitalized net operating
  income at 8%, plus a heritage premium for buildings over 40, plus land.
  What a building cost does not set its value; a renovation adds less than it
  costs, because the building keeps its age.
- Ownership deals (spec 14.3, `propertyDeals`/`propertyDeal`), one a season,
  not while moving, building or renovating:
  - Buy the home building from the city that owns it outright (alone in it),
    at a 10% premium, with club cash, borrowing, the owner's money, or a
    property mortgage for 60% with the owner covering the rest.
  - Sell it back to the city at 85% of value and lease back for 30 years.
    Loans on the building are repaid from the price.
  - Sell a 25% or 49% stake to a private investor (a new entity kind) at 90%
    of equity. The club keeps control.
  - Buy the investor back out at a 10% premium.
  - Buying and selling straight back always loses money.
- Internal transfers (spec 13.5): owner money put into a property deal is
  recorded as a capital contribution, as for other capital projects.
- The Stadium page has a Property section: owners and shares, estimated value,
  debt, the club's equity and rent, loans, the building's books this season,
  the maintenance reserve it should carry (1% of replacement), and the deals
  open now with their prices or why they are closed.

**Preserved.**
- Saves carried over from main's v60 build play two seasons with identical
  owner ledgers and books (existing carry-over tests, now through v61).
- The baseline seeds (11, 12345, 54321) give identical owner and league
  finances and the same stadium events over ten seasons.

**Behavior changes (intended).** These apply to plans made from now on:
- Home builds and relocations draw their borrowing as they are built, so they
  carry less interest before opening.
- Owning the home building replaces the lease rent with upkeep and loan
  payments.

**Migration (v60 to v61).**
- Empty loan registry; books for buildings the owner's club already owns.
- A relocation application or home build filed under v60 already borrowed in
  full; it is marked `paid.upfront`, so a refund still repays it and nothing
  is drawn twice.
- No randomness.
- Fixture `test/fixtures/v60-save.json`: seed 6060, an owner with a worn
  building who has announced a ballot home build (25% public, mixed funding,
  $306M borrowed up front under v60).

**Tests.**
- Seven new tests: valuation, buy and sell (round trip loses money), investor
  stakes and property income, a stadium loan from construction to mortgage,
  a relocation paid as it is built, the v60 upgrade, and two seasons of a
  carried-over save with property.
- `npm test`: 419 game and 20 uniform-lab tests pass.

**Partially implemented or deferred.**
- The owner as a personal property holder (owning the building outside the
  club) and a franchise sale that keeps the property wait for Phase K (sales
  and disposition).
- The building's books carry rent and costs only. Non-football events and
  stadium operating revenue lines belong with Phases H (game-day economics)
  and J (events).
- Capital forecasts and return estimates for a plan, and property financial
  distress (missed loan payments, foreclosure), are not modeled.
- AI clubs do not trade property; that is Phase M.
- Maintenance reserve is shown, not funded. Deterioration and the reserve's
  use are Phase H.

**Next:** Phase H, game-day economics, deterioration and maintenance.

## 14. Phase H report (game-day economics, deterioration, maintenance)

Save format v62.

**Decision.** Buildings never aged before this phase, so wear has to move money
to mean anything. Phase H changes seeded finances by design: season 1 stays
within about 1.5% of main's receipts, and the drift after that is measured
below. (Offered to William as a choice; this was the recommended option.)

**Implemented.**
- Component wear (spec 37.10, `stadium.wear`). Each part (structure, seats,
  roof, field, suites and lounges, concessions/restrooms/gates, boards and
  systems, plaza and parking) has a condition from 0 to 100.
  - Parts lose condition each season they are used: faster for open-air seats
    and structure, faster in a building two clubs share, faster or slower with
    the maintenance policy.
  - The condition word (Modern, Serviceable, Worn) now follows from the parts
    (72 and 45 are the cut-offs) instead of being fixed when the building
    opened.
  - Only active buildings age, once a season at the rollover. A dormant
    building is brought up to date once, when it is next used
    (`catchUpWear`), never week by week.
- Maintenance policies (spec 25.1). Reactive, balanced or proactive, set by
  whoever controls the building:
  - Reactive: upkeep x0.65, parts wear 1.6x as fast, nothing is repaired until
    it fails.
  - Balanced: upkeep as before; a part below 45 is repaired to 70.
  - Proactive: upkeep x1.5, parts wear at 0.55x; a part below 65 is repaired
    to 85.
  - Buildings that were Worn under a city or college start reactive (that is
    why they are worn); everything else starts balanced.
  - Repairs cost a share of replacing the part, per point restored. The owner
    pays: the club pays its share of a building it holds a stake in (capital
    log and the building's books), and the city pays for its own.
- Deferred maintenance. A part below 30 can fail at the rollover: an emergency
  repair at twice the planned price, a notice to the owner, and the part back
  at 50. Seats below 20 shut some sections as unsafe until repaired; they leave
  operating capacity like construction closures.
- Repair versus replacement. A general renovation repairs every part to 90 and
  leaves install dates alone. Replacing a part (seats, roof, field, suites,
  boards, concessions, plaza) sets it to 100 and to this year.
- Modernity (`modernityOf`). Each part's age against its useful life (boards
  15 years, suites 25, seats 30, structure 70 and so on), weighted towards
  what fans and buyers notice. It is separate from condition: repairs keep a
  building working, only replacement makes it current. It moves premium
  demand.
- Ticket inventory from seats (spec 22.1). Lower sideline, lower end zone and
  corners, middle deck, upper sideline and upper ends come from the seating
  components. Club seats are sold as hospitality, not tickets. Seats closed by
  work or by unsafe seating come off proportionally.
- Premium from physical inventory (spec 22.6, `premiumSales`). Suites and club
  seats sell to the market's demand. That depends on the metro, modernity,
  hospitality finish, winning and mood, so overbuilt suites sit empty. A better
  finish draws more buyers and charges more. Lounges, modern boards and
  condition still lift it.
- Concession throughput (spec 22.7, 23.2). The stands serve a set number of
  sales per seat (more with expanded concessions), times staffing, less when
  the concessions are worn. Past that, sales are lost and a crowd that waits
  sours a little.
- Parking from constructed spaces (spec 22.8). Spaces are the building's own
  acres (140 a car-acre) plus lots and garages nearby under agreement. A
  downtown site's transit rating takes cars off the road, so a transit stadium
  needs fewer spaces and loses no fans for lacking them. Old buildings keep
  exactly the spaces they had. New downtown builds get nearby garages worth
  15% of their seats.
- Event expenses (spec 22.9, `eventCost`). Opening the building for a game
  costs a base plus a cost per fan, times staffing, plus utilities under a
  roof. This replaces the flat $2.5M.
- Staffing policy (spec 25.2): economy, standard, premium or demand-responsive.
  It changes service capacity, game-day cost and fans' mood.
- Capital forecast (spec 13.7, `capitalForecast`). A rolling ten-year list
  under the current policy: planned repairs, likely failures, parts reaching
  the end of their useful life, the lease ending and loan payments, with who
  pays. These are labelled as staff estimates.
- Investment evaluation (spec 13.6, `renovationReturns`). The renovation
  planner shows the expected change to a season's takings and upkeep, a
  pessimistic to optimistic range, payback years, and the change in building
  value.
- The president's briefing (spec 26.4, `stadiumAdvice`). Unsafe seats, badly
  worn parts, reactive upkeep running a building down, concession lines
  turning fans away, empty suites, and a dated building, worst first.
- The Stadium page has an "Upkeep and game day" section: the briefing, each
  part's condition and how up to date it is, the maintenance policy (or who
  maintains it), staffing, the last home game (suites and club seats sold,
  sales served and lost, parking used, the cost of opening), and the forecast.

**Measured (baseline seeds 11, 12345, 54321, ten seasons, against main v61).**
- Season 1 owner result: +4.1, -1.4 and -4.0 ($M). Receipts: +0.2%, -1.2%
  and -1.4%.
- Seasons 2, 3 and 10 stay within $8M of main a season. Receipts stay within
  about 2%.
- Ticket money rises (more lower-bowl seats than the old fixed shares).
  Premium is about level. Parking falls by about a quarter where transit
  carries fans. Game-day costs fall (they follow the crowd).
- The league's condition counts and every stadium event match main over ten
  seasons. Wear is gradual: a building takes years to change word.
- Speed is the same. Saves grow about 9 KB.

**Migration (v61 to v62).**
- Every building gets parts' condition from its word (Modern 88, Serviceable
  62, Worn 38), brought up to date as of this season.
- Maintenance as above. The old placeholder `routine` is replaced.
- Off-site lots so that each building keeps exactly the parking it had.
- The owner's staffing starts at standard. No randomness.
- Fixture `test/fixtures/v61-save.json`: seed 6161, Cincinnati owning its
  building with a mortgage (bought in season 2).

**Tests.**
- Eight new tests:
  - Wear, condition against modernity, repair against replacement, and shared
    use.
  - Maintenance policy: who sets it, what it costs and how fast it wears.
  - Deferred maintenance: failures, emergency repairs and unsafe seats.
  - Dormant buildings: skipped at the rollover, caught up exactly once.
  - Game day from inventory, suite vacancy, concession lines, parking and event
    costs.
  - Forecast, returns, advice and the page.
  - The v61 upgrade.
  - Two seasons from a v61 save.
- Carry-over tests for v57 to v61 saves now check that every line of the
  owner's books outside game day matches to the cent, and that game-day
  takings stay close.
- The showpiece payback band widens to 8 to 32 years, since its extra suites
  sell only as far as the market wants them.
- `npm test`: 427 game and 20 uniform-lab tests pass.

**Partially implemented or deferred.**
- Season tickets, renewal rates and waiting lists (22.3), and automated
  pricing philosophies (22.2), wait for Phase L (delegation).
- Event types other than football and their economics wait for Phase J.
- Weather and climate beyond roof cover, certified capacity from safety
  standards, and inspections are Phase I/L territory (spec 27).
- Home-field advantage, player experience and prestige as separate metrics
  (23.3 to 23.6) are not modeled. Atmosphere still comes from fill and mood.
- Other clubs' buildings wear and are kept balanced. AI capital planning is
  Phase M.
- Legacy buildings record their parts as installed the year they opened, so
  old ones read as very dated. A renovation history for them is not known.
- AI clubs' premium in the league average reads higher than before (about
  $0.7M a game). It is not on anyone's books.

**Next:** Phase I, tenancy and multipurpose venues.

## 15. Phase I report (tenancy and multipurpose venues)

Save format v63.

**Implemented.**
- Outside organizations (spec 15.5, 29.3, `world.orgs`). These are light
  commercial profiles: soccer clubs, college programs, minor-league football
  and rugby sides in about 40 markets.
  - Each has a name, sport, level, market, crowd, financial strength,
    prestige, games a year, where it plays and its status. There are no
    rosters, staff, standings or results.
  - College programs reuse the draft's college list rather than a second
    database. Soccer and minor-league names are fictional.
  - They are drawn from the save's own stream, so every load of a save has the
    same organizations and the league's luck is untouched.
  - All start in their own grounds ('own'). Some are looking for a home, and
    the rest run out of their ground in a given season.
- Permanent multi-tenancy (15.1, 16.1). A building holds any number of leases:
  NGA clubs' and organizations'. An organization's lease carries its own terms
  (preset, rent, the building's shares of tickets, concessions and parking,
  games, priority), separate from the stadium's identity.
- Recruitment and negotiation (15.3, 15.4, 16.2, 16.3).
  - Only the building's controlling owner signs tenants.
  - Three contract presets: fixed rent, standard (rent, 10% of tickets, half
    of concessions, all parking) and partnership (low rent, bigger cuts).
  - Lease length follows the sport: soccer 5 to 15 years, college 5 to 20,
    minor league 2 to 6, rugby 2 to 5.
  - What a tenant weighs: whether it needs a home, the market, capacity
    against its crowd (a cavernous bowl suits a small crowd less), condition,
    transit, and cost against what it can pay.
  - It has a reserve it never states. An offer it rejects says why and, if
    partnership terms would work, says so. One offer a season to each
    organization.
- Field and room requirements (17.1, 17.3, 15.6).
  - Soccer and rugby need a wide field.
  - Organizations with their own locker needs require a home room each,
    beyond the NGA club's.
  - Two new renovations: widening the field (it takes about a third of the
    lower corner seats) and a second home locker room. They open the building
    to tenants and guarantee nothing. The planner and the panel say so.
- Scheduling priority (16.5). The NGA club's dates come first. A building has
  40 event dates a season, and a tenant whose games do not fit is refused.
- Event configurations (17.6). Management picks the seats an event uses: lower
  bowl only, upper decks closed, or the full stadium, by the expected crowd.
  This sets the operating cost.
- Revenue allocation (16.2, 22.10). A tenant's season brings its rent plus the
  building's cut of its game-day money (crowd times price and spend times
  shares). Less comes off for what the building bears: lights, field and
  soccer/football changeovers (the tenant staffs its own games). It reaches the
  building's books weekly as `tenants`, and the club's share comes back as
  property income.
- Temporary shared venues. A club borrowing a building the owner's club holds
  a stake in pays it rent while it is there, and stops when it leaves.
- Tenant financial stability (29.4). Once a season organizations' strength
  and crowds move.
  - The weak can fold, which ends the lease with its rent unpaid.
  - Leases are announced the season before they end, then renew or end.
  - A big, strong soccer club leaves for a ground of its own.
- Termination (16.7). The owner can end a lease early for half the rent still
  owed. A departing tenant never removes the building. Its lease goes to the
  stadium's history.
- Wear (18.6). Tenants' games add to the building's use, weighted by sport.
- Revenue concentration (29.5). The Tenants section shows each payer's share
  of the building's money and flags one that leans on a single payer.
- The Stadium page has a Tenants section: who is in the building and on what
  terms, the season each brings after costs, an early-release button, the
  field, rooms and dates, and the market's prospective tenants with why each
  would not come, or an offer button with a preset.

**Preserved.**
- The baseline seeds give identical owner and league finances and the same
  stadium events over ten seasons (no organization is a tenant until the
  owner signs one).
- A v62 save plays two seasons with the owner's ledger identical to the cent.
- Saves grow about 17 KB.

**Migration (v62 to v63).** The market's organizations are added from the
save id, all in their own grounds, with an empty offer log. No randomness from
the game's stream. Fixture `test/fixtures/v62-save.json`: seed 6262, owner's
building bought with a mortgage.

**Tests.**
- Eight new tests:
  - Light profiles, drawn from the save, using one college database.
  - Recruiting: only the owner signs; field and room needs; a settled club
    declines; one offer a season.
  - Several tenants, the calendar, event setups and wear.
  - Tenant money through the books and the revenue mix.
  - Notices, renewal or departure, folding, early release, and the building
    staying.
  - A borrowing club's rent.
  - The v62 upgrade.
  - Two seasons from a v62 save.
- `npm test`: 435 game and 20 uniform-lab tests pass.

**Partially implemented or deferred.**
- Organizations do not approach the owner by themselves yet (15.7). The
  prospects list stands in. Delegated recruitment mandates are Phase L.
- Custom lease terms beyond the presets (attendance rent, escalators,
  guarantees, capital contributions, branding rights) are not offered.
- Concerts, one-off events and bidding are Phase J. Event configurations exist
  only for tenants' games.
- AI clubs do not recruit tenants, and organizations do not move into city
  buildings by themselves (Phase M).
- NGA co-tenancy between two clubs in one building, beyond temporary sharing,
  is not offered to the owner as a deal.
- A second NGA club playing in an owner-held building pays the city-style
  rent; negotiating its lease is not modeled.

**Next:** Phase J, events and commercial development.


## 16. Phase J report (events and commercial development)

**What changed (save v64).**
- Routine events (spec 18). A building the club holds a stake in can book
  concerts, festivals, neutral-site college games, shows and community days.
  - The owner picks a venue strategy: football first (the default, nothing
    booked), conservative, balanced or aggressive.
  - Management books a whole season at once from the building's own stream
    (`bookEvents`). The same building, season and strategy always book the same
    dates. Before the first game a change books this season; after, the next.
  - Records are compact: one row per kind a season on `stadium.events`.
  - Promoters run the shows. The building keeps a rental fee, a cut of the
    gross, half the concessions and its parking, and pays to convert the field
    and open the gates (`routineTake`). A concert's ticket money is never the
    building's profit.
  - Events sit on the calendar. Games and festivals on the grass take field
    dates (`busyDays`); everything counts against the weather's event dates
    (16 open-air, 30 under a roof). Events wear the field by their real use
    (`eventUse`, added to `tenantUse`).
  - Their money reaches the building's books (`events`) and comes back to the
    club as property income. Community days lift the home crowd's mood a little.
- Major event bidding (spec 19). `world.majors` holds hosting rights for
  seasons ahead: the Leagues' Cup, a college championship game, bowls, soccer
  tournament matches (every fourth season), soccer exhibitions, stadium concert
  residencies, and rugby and minor-league finals.
  - Each has mandatory requirements (seats, suites, a wide or grass field,
    condition, an NGA tenant for the Cup) and weighted criteria (capacity,
    quality, hospitality, market, transit, experience, rotation).
    A bid may count on renovations already approved (`plannedBuilding`).
  - The owner bids from the club's home with a guarantee (none, one or two
    steps) and an optional hospitality commitment. Both strengthen the bid
    and come out of the money.
  - Bids close a season after they open. The award goes to a stadium id, with
    a little seeded luck per candidate, so reopening a menu changes nothing.
    Light soccer grounds compete for soccer and rugby events.
  - Hosting pays by `majorTake`: the organizer's fee, concessions and parking,
    against staff days, any guarantee and any commitment. Small events are
    marginal by design.
  - Money goes to whoever runs the building: through its books when the club
    holds a stake, otherwise to the club on a new `events` ledger line (only
    the Cup can be bid for from a leased home).
  - Stadiums remember what they hosted (history `hosted`), which counts as
    experience in later bids.
- Leagues' Cup (19.6). Cups through LXV keep their recorded hosts
  (`CUP_HOSTS`). From the first Cup after those, hosting goes to bidding,
  announced three seasons ahead and awarded two ahead.
  - `cupHost` reads the award (`cupAward`): the building's first NGA tenant
    names the club, so a shared stadium hosts once.
  - A club leaving the building does not take the rights with it. If no club
    plays there any more, the old rule picks a replacement.
- Naming value (20.3). `namingValue` is multiplied by the building's
  commercial reach (`exposureOf`):
  - tenants' and events' crowds, with diminishing returns, up to +18%;
  - major events hosted or awarded within two seasons, up to +12%;
  - an entertainment district, +5%.
  A building that hosts nothing else is valued exactly as before.
- Stadium partners (20.5 and 20.6). Six packages belong to the building:
  presenting, hospitality, concessions and beverage, digital, transportation
  and entertainment district.
  - The owner sends a package to market. Management signs within its mandate,
    or nobody bites. One try a season per package, from a seeded stream.
  - Some packages have needs: 60 suites, modern boards, transit or a garage,
    a district.
  - A soccer tenant's own beverage sponsor cuts the concessions package's
    value by 15%.
  - Deals run three to five years, pay through the building's books
    (`partners`), and stay with the building if it is sold.
- Developments (spec 21). `world.developments` holds retail, restaurants,
  hotels, offices, a team store, entertainment venues, a museum and parking
  garages on the building's site, owned by the club's owner.
  - Land comes from the site's spare acres first, then from surface parking,
    which loses spaces, with a warning. A store and a museum are one each.
    Low expansion land is flagged.
  - Building takes a season. The money is paid on approval (club, owner or
    borrowing within `debtRoom`).
  - Occupancy follows from:
    - the site's ratings and the market;
    - the stadium's crowds, with diminishing returns;
    - its own kind next door;
    - convention centers, for hotels;
    - a district;
    - its condition, which slips 2 points a year.
  - A lease to an operator pays a steady share. Running it ourselves earns
    more when busy and less when not, with a seeded yearly swing.
  - Income goes to the club on a new `developments` ledger line. A garage adds
    2,500 spaces to the building (`outside.garages`).
- Entertainment districts (21.7). A district forms from what is built: three
  kinds of hospitality and entertainment plus a plaza. It lifts occupancy,
  events and reach, and opens the district partner package.
- Competing venues (29.1 and 29.2). `world.venues` holds light arenas,
  convention centers and soccer grounds per market, drawn from the save id.
  - Arenas take concerts.
  - Convention centers take shows and fill hotels.
  - Soccer grounds bid for soccer and rugby events.
- The Stadium page has an Events and business section with five cards:
  - the strategy and the season's events;
  - major events to bid for, with the hosting estimate;
  - partner packages;
  - developments, with a build form showing cost, occupancy and yield;
  - the market's other venues.

**Preserved.**
- The baseline seeds give identical owner and league finances and the same
  stadium events over ten seasons. Nothing moves money until the owner acts.
- The Cup's host changes for seasons after Cup LXV, now chosen by bidding.
  The host has no effect on any club's books.
- A v63 save plays two seasons with the owner's ledger identical to the cent.
- New ledger lines (`events`, `developments`) appear only when they carry
  money.
- Saves grow about 28 KB.

**Migration (v63 to v64).**
- Venues are added from the save id, with no developments and no partner
  tries.
- Future major events are announced.
- The Cups of the current and next season keep the old choice; later ones are
  open for bids.
- No randomness is taken from the game's stream.
- Fixture `test/fixtures/v63-save.json`: seed 6363, season 3, the owner's
  building bought with a mortgage.

**Tests.**
- 13 new tests:
  - strategy booking;
  - calendar, wear, arenas and books;
  - announcements, eligibility and non-rerollable awards;
  - bids, guarantees and hosting money;
  - Cup awards by stadium with the replacement rule;
  - Cup money from a leased home;
  - commercial reach;
  - partner packages;
  - developments, land, garages and districts;
  - venues;
  - the v63 upgrade;
  - two seasons from a v63 save.
- `npm test`: 447 game and 20 uniform-lab tests pass.

**Partially implemented or deferred.**
- Permanent versus commercial stadium names (20.4) and naming deals keyed to
  the stadium rather than the club's lease (20.2) are not refactored yet. The
  naming system still writes the lease's display name. A safe move needs every
  historical record checked, so it is left to Phase K with the other
  ownership-change consequences.
- International mega-events (World Cup, Olympics) are not offered. The
  catalogue is a table, so they can join as event kinds with geographic
  eligibility.
- AI owners do not book routine events or build developments (Phase M). They
  do compete for major events through their buildings.
- Selling a completed development, ground leases and joint development (21.4)
  are not offered.
- Competing venues do not yet affect tenant recruitment or rents (29.2).
- A franchise's own sponsors and the stadium's packages are not checked for
  category exclusivity against each other. Only the tenant beverage conflict
  is modeled.

**Next:** Phase K: sales, retirement, disposition, demolition, reactivation
and history.

## 17. Phase K report (lifecycle and history)

Run under William's standing approval of Dec 10 to finish Phases K to M back to
back, merging each PR once CI passes. Choices made without asking are marked
**Decided (recommended option)**.

**What changed (save v65).**
- Disposition (30.1 to 30.3, 30.8). When the last tenant leaves a building,
  `refreshTier` schedules a disposition event for the next season
  (`stadium.disposition {due, reason}`). `dispositionsYear` runs at the
  rollover and looks only at buildings with an event due. It never sweeps
  every inactive stadium.
  - The owner decides.
    - A city decides its own buildings (`cityDisposition`).
    - An AI club hands its former building to the city.
    - An organization keeps its own.
    - The owner's club decides for buildings it holds a stake in.
  - The city weighs (`keepScore`) condition, remaining life, heritage, and
    whether the market still has an NGA club. Against that it sets the
    building's land value and its demolition cost. A newer building on the same
    site means the old one comes down.
  - Outcomes:
    - kept available (reviewed again in five seasons);
    - repurposed for a seeking outside organization, with the upper deck
      removed for a small crowd;
    - sold to an investor;
    - mothballed (when heritage is high);
    - demolished;
    - rarely abandoned (only when demolition costs far more than the land is
      worth, and then only a quarter of the time).
  - Each decision is drawn from the building's own stream for that season.
    It is recorded in the building's history, and repeating it changes
    nothing.
  - In a 30-season hands-off run (seed 12345), 16 buildings were vacated.
    Nine were demolished, two repurposed, three mothballed, two kept
    available, and none abandoned.
- Demolition (30.5, 30.10). `demolitionCost` covers:
  - size;
  - roof (a dome costs 1.8 times as much, a retractable roof 1.9 times);
  - setting (urban 1.4, waterfront 1.2, brownfield 1.15);
  - remediation, on a fifth of buildings;
  - the local building index;
  - less salvage.
  A demolished building goes to the historical tier and its site becomes
  available. A market's left-behind pointer to it is cleared, and `tempHome`
  will not send a club to it. Nothing recurring touches it again.
- Departure negotiations (30.4). When a city takes down a public building the
  owner's club left within three seasons, it asks for 30% of the cost
  (`S.stadium.claims`).
  - The owner pays, or contests. Contesting costs $0.5M in legal fees and a
    little home mood, and the club loses in court half the time, paying the
    claim plus a quarter. That makes it a gamble, not a free pass.
  - **Decided (recommended option):** an unanswered claim is paid by the
    president at the next rollover, rather than left open indefinitely.
  - Lease exit payments stay in `relocationCosts`. Nothing is counted twice.
- Buildings the owner's club owns but no longer plays in (30.2). They stay
  active and the owner decides:
  - mothball;
  - reopen;
  - sell to the city, at 55% of value for the club's share, less debt;
  - demolish, paying the cost and getting the land's value back.
  - Each week they cost money: half the upkeep while open and empty, a fifth
    while mothballed, plus loans in full, less any tenants. This goes on a new
    conditional ledger line, `otherProperty`.
  - **Decided (recommended option):** before Phase K such a building cost
    nothing at all. It now carries its holding cost. This only affects saves
    where the owner built or bought a building and then left it.
- Reactivation (30.9). An empty building's catch-up wear depends on its
  status: mothballed 0.7, abandoned 2. It is applied once, when the building
  is used again or when its disposition comes due.
- History (31.1 and 31.2).
  - `stadium.permanentName` is kept apart from the sponsor's name. A naming
    deal only changes the display name, and every rename goes into the
    history. A commemorative name becomes the permanent name.
  - The capacity after each renovation is recorded.
  - `stadiumProfile` reads any building, in any tier, from its record alone.
- Heritage (31.3). `heritageOf` is built from:
  - seasons of football, from opening to the last NGA departure;
  - Cups hosted, worth 8 each;
  - other major events, worth 2 each.
  A new building starts at zero whatever it cost.
- Owner legacy (31.4). `S.legacy` counts:
  - buildings built, renovations, purchases and sales;
  - developments, tenants signed, major events and Cups hosted;
  - money that came back from property.
  `ownerLegacy` adds what was put in, from the capital log, and the property
  equity held now. Money spent and money returned are kept apart.
- The Stadium page has a Lifecycle and history section:
  - buildings we left, with their actions;
  - the city's claim;
  - a record for any stadium in the league;
  - our property record.

**Preserved.**
- Over ten seasons the baseline seeds give identical owner and league
  finances and the same stadium events. Only the league's count of buildings
  by tier changes, because cities now decide what happens to empty buildings.
- A v64 save plays two seasons with the owner's books the same outside game
  day.
- Saves grow by about 5 KB.

**Migration (v64 to v65).**
- Every building gets a permanent name. Where a naming deal applies, that is
  the deal's original name.
- Empty public and club-owned buildings get a disposition event next season.
- Claims start empty and the legacy counters start at zero.
- Fixture `test/fixtures/v64-save.json`: seed 6464, owner's building bought
  in season 2, balanced events.

**Tests.** 11 new tests:
- scheduled, deterministic decisions;
- what the city weighs, and replacement on the same site;
- demolition cost, site release, no further simulation, and `tempHome`;
- repurposing;
- claims (paid, contested, and settled when unanswered);
- former buildings;
- wear by status;
- names, profiles and heritage;
- legacy;
- the v64 upgrade;
- carry-over.

`npm test`: 458 game and 20 uniform-lab tests pass. One older test now allows
a dormant building's single scheduled disposition.

**Partially implemented or deferred.**
- Relocating and expansion clubs still build. Choosing an existing available
  stadium as a permanent home (30.7) belongs with AI completion in Phase M.
- Naming deals still live on the club side. A club that leaves keeps its deal
  with it, as before. Stadium-keyed naming contracts are not modeled.
- Investors who buy a building only hold it until its next review. They do
  not redevelop.
- Owner-initiated demolition on a building the club shares with a partner is
  blocked unless the club controls it.

**Next:** Phase L: management experience.

## 18. Phase L report (management experience)

Run under William's standing approval (see section 17).

**What changed (save v66).**
- Policies (spec 25). They are kept in `S.stadium.policy` until changed.
  - Five presets (25.8) set maintenance, staffing and the event strategy in
    one go:
    - football-focused;
    - traditional low-cost;
    - balanced commercial;
    - aggressive multipurpose;
    - premium hospitality.
    They also set which tenants management may sign and whether it sells
    partner packages.
  - Changing any single policy by hand makes the policy custom.
  - Only the building's controlling owner sets the building's policies.
    Game-day staffing stays the club's.
  - **Decided (recommended option):** the defaults for new and migrated saves
    change nothing. Management signs and sells nothing until the owner turns
    it on, so the finances of existing careers carry over to the cent.
- The executive (24.1 and 24.4). **Decided (recommended option):** no new
  staff position. The president stays the club's executive. Instead, a
  building can be run under contract by a venue management company
  (`stadium.operator`).
  - It charges $0.6M plus $15k per thousand seats a year, paid through the
    building's books (`operator`).
  - It runs the building better, through its real jobs and not as a revenue
    bonus:
    - about 10% less wear;
    - about 10% more events booked;
    - partner packages sold for about 5% more.
- Delegation (24.3, 24.5, 25.5). At the rollover, `managementYear` sells any
  free partner packages and offers a standard lease to the best-suited seeking
  organization of an allowed sport.
  - The mandate sets a minimum rent and a maximum term. Terms within it are
    signed. Terms outside it become a proposal (`S.stadium.proposals`) for the
    owner to sign or refuse.
  - A proposal lapses after a season.
- Exceptions (26.2 and 26.3). `stadiumIssues` lists what needs the owner,
  with four levels: action, warning, opportunity and note.
  - It draws on wear and failures, closed seats, concession lines, lease
    expirations, claims, proposals, bids closing this season, seeking tenants
    and half-empty developments.
  - `refreshAlerts` runs at the rollover. It reports a new warning or action
    once, reports again only if the issue gets worse, and drops resolved
    issues (`S.stadium.alerts`).
- Briefing (26.4). A Briefing section now opens the Stadium page. It shows:
  - seats open, condition, other tenants and money to the owners this season;
  - the open issues, by urgency;
  - projects under way;
  - links to each section (33.1);
  - the management policy controls.
  Proposals appear as approval cards (26.6) showing rent, term, money to the
  building, the risk and management's recommendation.
- Annual report (26.5). `propertyReport` is filed when the season is reviewed.
  The last five are kept. It covers:
  - the crowd through the gates and the number of events;
  - money in by source and money out by cost;
  - capital spending;
  - what passed to the owners;
  - value and debt;
  - tenants, partners and condition;
  - the next large capital items;
  - recommendations.

**Preserved.**
- The baseline seeds give identical owner and league finances over ten
  seasons.
- A v65 save plays two seasons with the owner's ledger identical to the cent.
- The new records are small. Alerts are one per open issue, and five reports
  are kept.

**Migration (v65 to v66).** Default policy, no alerts, proposals or reports.
Fixture `test/fixtures/v65-save.json` (seed 6565).

**Tests.** Seven new tests:
- presets, custom policies, and policies surviving a reload;
- the venue company's fee and effects;
- delegated partner sales, tenant signing within the mandate, and proposals
  outside it;
- alerts reported once, again only when worse, and dropped when resolved;
- the annual report;
- the v65 upgrade;
- carry-over.

`npm test`: 465 game and 20 uniform-lab tests pass. Baseline seeds (11, 12345,
54321) over 10 seasons: owner finances identical to Phase K.

**Partially implemented or deferred.**
- Commercial pricing policies (25.3) stay with the existing game-day pricing
  controls on the club side. They are not duplicated as building policies.
- Scheduling priorities (25.7) are fixed: NGA games first, then tenants, then
  events within the calendar.
- Financial authority thresholds for unbudgeted spending (25.6) are not
  separate settings. Repairs follow the maintenance policy, and capital work
  is always the owner's.

**Next:** Phase M: AI completion, long-career tests and final balancing.

## 19. Phase M report (AI ownership, long-run stability, final balancing)

Run under William's standing approval (see section 17).

**What changed (save v67).**
- AI owners' money (spec 32.5 and 32.6). Each AI club has a light property
  account in `S.world.aiFunds`: cash, debt, the year's income for property
  and what it spent.
  - Income comes from the market, from how modern the building is, and from
    tenants' rent on a building the club owns, less that building's upkeep.
  - At the rollover interest is charged at 5%, about 6% of the debt is
    repaid, and cash above three years' income goes to the owner.
  - Debt stays under the league ceiling ($450M) and eight years' income.
  - The account pays for:
    - repairs on a building the club owns;
    - its renovations;
    - its share of a new stadium;
    - the costs of a move.
  - **Decided (recommended option):** accounts open on first use. Old saves
    migrate with an empty account list and need nothing stored.
- AI designs (32.3). `aiDesign` prices three sizes of six philosophies with
  `costEstimate` and checks them with `stadiumChecks`, the owner's own tools.
  The six philosophies are:
  - economy venue;
  - traditional football stadium;
  - expandable stadium;
  - premium corporate venue;
  - multipurpose stadium;
  - shared professional venue.

  It keeps only designs the owner can pay for, then picks the best return on
  the owner's money. That choice is leaned by:
  - climate (cold markets want a roof);
  - a soccer club in the market;
  - the owner's tradition and taste for sponsors;
  - a little seeded taste of its own.

  AI builds at home and AI relocations both use it. The old random pick of
  three presets is gone.
- Public money (32.2 and 32.5). An owner that cannot carry its share asks the
  public for more (25% or 50%). If it still cannot pay, it waits.
  - **Decided (recommended option):** an owner asks for no more than it
    needs. A trial that let owners ask for more to afford a better building
    lost most ballots: only 3 to 4 stadiums opened in 40 seasons.
- Capital planning (32.4). `aiCapitalYear` runs at the new league year. Each
  AI owner looks at its building's needs:
  - repairs (condition under 55);
  - modernizing (modernity under 40: boards, concessions, better seats);
  - widening the field for a soccer club looking for a home;
  - a deck when the bowl is small for the market, or taking one out when it
    is far too big.

  The neediest that can pay start work, at most three a season across the
  league. A building then waits six seasons before its next renovation.
  - On a building the city owns, the city pays 40% and the lease runs ten
    years longer.
  - A building about to be replaced is left alone, and so is any building
    the owner's club plays in.
  - An owner that owns its building sets its maintenance policy from its
    means: proactive, balanced or reactive.
- Tenants (32.7). At the rollover, after the owner's own management has had
  its turn, an organization looking for a home may sign at an AI club's
  building in its market on standard terms, if it wants to (`aiTenantsYear`).
  Renewals and departures already ran for every lease (Phase I). AI buildings
  already competed for major events (Phase J).
- Moves into standing buildings (30.7). An AI club can ask the league to move
  into an empty stadium of 50,000 seats or more in a market with room. It
  qualifies when:
  - its lease is nearly up;
  - the new market is clearly bigger;
  - it can pay the fee, its old lease and a general renovation if the
    building has run down.

  After a yes vote the city is spoken for (`S.world.moveIns`). At the
  rollover the club takes a 20-year lease and the building comes back into
  use, with nothing built.
- Disposition (32.8). AI clubs' vacated buildings already go through Phase K.
- Stadium page: "Around the league" lists every rival's building with its
  age, condition, modernity, ownership and the work under way.

**Long-run stability (32.9, 37.15).** Measured with
`node scripts/stadium-longrun.js 40 <seeds>`, which plays 40 seasons with no
owner input. Seeds 12345, 11 and 54321, at season 41:

| | Before Phase M (seeds 12345, 11) | Phase M (12345, 11, 54321) |
|---|---|---|
| New homes opened in 40 seasons | 21, 21 | 17, 18, 12 |
| AI renovations | 0 | 39, 42, 35 |
| Tenants signed at AI buildings | 0 | 16, 0, 6 |
| Moves into standing buildings | 0 | 1, 0, 1 |
| Home modernity (mean, 0 to 100) | 20, 22 | 22, 26, 18 |
| Home condition (mean / worst) | 71 / 59, 72 / 60 | 72 / 52, 73 / 57, 70 / 57 |
| Mean / largest capacity | 68k / 76k | 65k / 83k, 66k / 76k, 67k / 83k |
| AI owners over their debt limit | n/a | 0 in every 5-season check |
| Active buildings with no tenant | 0 | 0 |
| Largest naming value | $25M | $22M, $23M, $22M |
| Time per season / save at 40 seasons | 1.7s / 4.6MB | 1.7 to 1.9s / 4.6MB |

Over the first 20 seasons modernity runs 28 to 37 under Phase M, against 11
to 22 before. Old buildings still date over 40 years, so replacement remains
the long-run answer.
- Design variety: AI owners now build economy venues, shared venues with
  canopies, multipurpose domes and the occasional premium venue. Six to
  seven kinds of roof and finish stand at once, against five before.
- No pathology from 32.9 shows up in these runs:
  - no impossible debt;
  - no rebuild waves (at most three AI builds at once, as before);
  - no runaway capacity;
  - no growing pile of active empty buildings (dormant ones are left to
    Phase K's dispositions);
  - no runaway sponsor values;
  - no buildings left to rot (the worst condition stays above 50 after
    season 20).

**Finances.** The owner's books are unchanged except the share of away gates
(`visitorShare`). Rivals now renovate, which moves their crowds. On the
baseline seeds over 10 seasons that is under $1M a season; season 1 is
identical.
- **Decided (recommended option):** accept this drift as the purpose of the
  phase. The carry-over test compares every other ledger line to the cent.

**Migration (v66 to v67).** Empty `aiFunds` and `moveIns`. Fixture
`test/fixtures/v66-save.json` (seed 6666).

**Tests.** 10 new tests:
- AI property accounts and repairs;
- AI designs: valid, affordable and varied;
- AI home builds with the owner's design and money, and an owner who cannot
  pay waits;
- capital planning, a few at a time, with the city's share and the longer
  lease;
- AI tenancy, never at the owner's building;
- a move into an empty stadium, through the rollover;
- the rivals panel;
- the v66 upgrade;
- carry-over;
- a 25-season stability run.

`npm test`: 475 game and 20 uniform-lab tests pass. Older tests updated:
- the AI relocation test now expects the AI's own design (its seats, and a
  season more for a covered roof);
- three carry-over tests (v62, v63, v65) now compare every ledger line except
  away gates.

**Partially implemented or deferred.**
- AI owners do not buy or sell buildings through `propertyDeal`, and do not
  start commercial developments. Their commercial income is aggregated into
  the account (32.6).
- Moves into standing buildings take leases only. Buying the building, and
  moving into a building the player's club owns (which would make the player
  a landlord to a rival), are left for later.
- Replacement pacing is unchanged from before Phase M (one AI build at a
  time, at most three under way). Seed 54321 ends 40 seasons with homes
  averaging 43 years old. Raising `AI_HOME_CHANCE` is the knob if William
  wants more rebuilding.

### 19.1 Follow-up: AI stadium replacement age (William, Dec 10)

William's answer to section 19's open question: AI owners should replace their stadiums with brand-new ones at about
25 to 35 years, with outliers as early as 20 and as late as 40. Richer owners and bigger markets should build new
sooner, for the appeal of a new building and not only because the old one wore out.

**What changed (no save change).**
- `aiReplaceAge(S, clubId)` gives each owner and building a replacement age.
  - It starts at 29 years.
  - About 3.5 years sooner for each step up in market size (the square root of the club's share of its metro).
  - Up to 3 years sooner for an owner with deep pockets, or later for one who is stretched (from `aiRoom`).
  - A little seeded luck of the building's own.
  - It is held between 20 and 40.
- A club announces about three seasons (`AI_HOME_LEAD`) before its building reaches that age, so the new stadium
  opens near it.
- Wear and a lease running out still bring a replacement forward, but only for a building at least 15 years old.
- Buildings an AI club owns outright are now replaced too. Before, they were never replaced.
- Pace: up to two announcements a year (was one), up to four under way at once (was three), and a 50% base chance
  (was 35%), which rises the longer a building is overdue.
- AI owners' property income rose (about $40M plus $24M per step of market size, from $30M plus $18M). With the
  old figure, most owners could only afford economy venues on a 30-year cycle, and 28 of 32 buildings ended up
  economy designs. Economy venues now also weigh less with owners in big markets.
- Renovations skip a building due for replacement within about five seasons.

**Measured** with `node scripts/stadium-longrun.js 90 <seed>`, counting only the replacement of stadiums the
simulation itself built (the league starts with many old buildings, cleared in the first 15 to 20 seasons):

| Seed | Replacements | Youngest | Median | Oldest | Most between |
|---|---|---|---|---|---|
| 12345 | 56 | 23 | 32 | 40 | 25 and 36 |
| 54321 | 55 | 21 | 31 | 50 | 25 and 37 |

- Typical replacement ages by market: New York, Washington and Carolina come out about 21 to 22 at the start,
  and Jacksonville and Green Bay 33 to 34.
- No AI owner went over its debt limit.
- Worst building condition stays above 50, and mean home age settles near 18 years.
- Three to four kinds of building stand at once in the long run. Premium and domed venues are rarer than in a real
  league; that is a possible later tuning.

**Finances.** More rival building changes away crowds more. Owner books on the baseline seeds over 10 seasons are
identical in season 1. On seeds 11 and 54321 they move by under $1M a season. On seed 12345 the league's path
diverged by season 10 (−$9.9M that season). That is the same kind of drift accepted in section 19.

**Tests.** 1 new test: replacement ages lie between 20 and 40, come sooner for big markets and rich owners, and a
sound building is replaced at its age. Updated tests:
- the 25-season stability run allows up to 28 new homes;
- the design test also looks at lower public shares;
- the AI home-build test expects an AI design's base;
- the shared two-club stadium test allows the incumbent to have moved into its own new building.

`npm test`: 476 game tests pass.
