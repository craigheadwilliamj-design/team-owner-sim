# Stadium overhaul: repository audit and phase plan

Status: audit only. No game code has changed. The overhaul spec received so far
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
  - `PROJECTS` `opens` hooks: `expand` sets `capacity += 6000`, and `renovate`
    sets `condition = 'Modern'` and extends `yearsLeft`.
  - Naming: `processNaming` and `processRivalNaming` rename the stadium, and so
    do expiry, honoring (`honoredSeason`), inheriting and the new-year unname.
  - `newLeagueYear` (~7930) shortens `yearsLeft` on every lease.
  - `migrateV50`-era code (~10403) rewrites names, `opened` and `capacity`.
- **Condition never ages.** It is set from age once in `makeWorld`, set to
  `'Modern'` on opening or renovation, and `'Temporary'` for borrowed homes.
  Nothing moves a building from Modern to Worn over time.
- **`owned` is a flag on the lease**, true only for the owner's own home builds
  that took no public money. AI clubs never own their buildings.
- **`S.stadium` is the owner's relocation and site desk**, not a stadium. It
  holds visits, studies, knowledge (leak facts), talks, land, the application,
  the home build and the city mood. Despite its name, it stays as it is.
- **Stadium improvements live in `S.finance.projects`**, with `group:'stadium'`
  (`upgrade`, `suites`, `plaza`, `expand`, `renovate`). Their effects are read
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
Spec 5.2 gives them site rosters. Giving them sites changes their gameplay
eligibility, so this also needs a decision.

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
- Old buildings are kept: a relocation or home build creates a new stadium and
  marks the old one `retired` (or leaves it `operational` with no tenant), so
  historical names survive.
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

**Phase 7 onward: stadium finances and multi-tenancy** (spec section 12 and
beyond, still to be read).

## 5. Open questions for the owner

1. ~~Memphis~~: resolved by the amendment (kept, four sites, one slot).
2. Should Hampton Roads, Milwaukee and Raleigh become relocation markets with
   sites?
3. The rest of the spec, from 12.1 on, is needed before the phase plan is final,
   especially the finance and multi-tenant sections, which shape Phase 1's
   `owners` and stadium finance fields.
4. In Phase 1, should a vacated stadium stay `operational` and empty (available
   to a future tenant), or retire right away as today's behavior implies?
