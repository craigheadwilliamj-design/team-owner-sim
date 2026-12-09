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

### 6.4 Phase A gaps still to close

Spec Phase A asks for deliverables this audit does not have yet:

- A dependency map of stadium-related callers across franchise, market,
  construction, relocation, improvements, finance, naming, governance,
  scheduling, history, AI, migration and UI (39.3).
- An economic baseline across the 36.1 list (revenue, expenses, stadium
  costs, rent, improvement returns, sponsorship, debt service, AI build
  frequency, attendance, prices, premium, concessions, parking). Today only
  the seeded season total ($130.0M result on $543M receipts) is recorded.
- A performance baseline for 10, 25, 50 and 100 seasons: advance time, save
  size, load time (35.10).
- A risk assessment.

### 6.5 Questions Part II leaves open

None that block Phase B. Two belong to later phases and are noted here so they
are not lost:

- **Debt ceiling versus property financing** (13.1). Whether stadium loans sit
  outside the club debt ceiling is a Phase G decision.
- **Who owns a legacy stadium.** The 100% public default above is an
  engineering assumption, consistent with today's rent model. A different
  split (for example partial club ownership of some AI stadiums) would change
  finances, so it waits for Phase G.

