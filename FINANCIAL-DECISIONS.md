# Financial decisions · Build 06.4

## What every owner should be able to answer

Before committing, show the current deal, what changes, who pays, when payment starts and how long the obligation lasts. Compare viable alternatives, including leaving things alone. Show consequences the simulator actually applies. Explain who benefits and who bears the cost. Separate firm quotes, estimated returns and unknown outcomes. Where the decision is reversible, explain how. Keep routine reviews inside the control that opened them.

For new actions, the Desk, department, inbox and player profile must agree. Choose a common review or an existing equivalent. A change of funding source inside a draft is only a draft. Choosing to spend or delegating authority requires informed approval.

## Inventory of owner controls

The baseline is commit 1bfbdf7 on owner-dashboard. These ratings describe the player interface, not the sophistication of the underlying model. Green means the owner can compare material terms and consequences before proceeding. Yellow means the player still needs an adjacent report, the outcome depends on a later choice, or advice remains limited. Red means an immediate action with insufficient comparison. A review by itself does not earn a green rating.

| Decision and entry points | Before | 06.4 | What the player can check |
|---|---|---|---|
| Ticket prices, all sections, including Desk | Yellow | Green | 06.4.1 · All tier edits share one inline forecast with market prices, attendance, visitor share, event costs and mood. Apply together or reset before advancing. |
| General and premium parking, premium allocation | Yellow | Green | Rate or share, home game receipts, attendance, service and sentiment |
| Concessions, all menu prices and suppliers | Yellow | Green | Sliders now open the same supplier comparison as the Desk. Costs, volume, margins, last home game and mood |
| Player dining, kitchen and meal charges | Red | Green | Annual bill, player contributions, net result, recruiting and injury modifiers |
| Owner vs credit line for operating losses | Red | Green | Funding order, cash and debt capacity, example annual interest |
| Facility construction, equipment, rehab, development, family, analytics, plane, science and refresh | Yellow | Green | Compare investments, current and future upkeep, one-time funding, annual interest at full draw, time and effects |
| Boards, suites, parking plaza, seats and standard renovation | Yellow | Green | Same funding review as facilities. Building improvements stay behind on departure |
| Custom renovations and district development | Yellow | Yellow | Funding, work time or occupancy, projected net and parking displacement. Seat closures, low and high cases and payback use the planner. Compare different designs in the planner |
| New stadium, site, roof and public/private financing | Green | Green | Existing project workspace and final approval show site cost certainty, funding, vote, opening, lease and ownership |
| City request, negotiation, renovation grant, retention and withdrawal | Yellow | Green | Ask, immediate goodwill, commitments, competing terms and loss of trust |
| Scouting visits and site studies | Yellow | Yellow | Timing, verification, exposure. No direct fee. The review shows itinerary, priority and discretion. Political response remains uncertain |
| Acquire, cancel and sell land | Yellow | Green | Owner balance, purchase commitment and resale haircut |
| Relocation, stay or temporary home, withdrawal | Yellow | Yellow | Existing comparison and filing, reserved vs sunk amounts, crowd risk, temporary rent and capacity. Future demand remains uncertain |
| Construction decisions, overrun payer, overtime | Yellow | Green | Staff default, cost, payer, delays or range, seats and mood where applicable |
| Buy, sell, mortgage, sell a stake or buy back | Yellow | Green | Cash, share, rent, building debt, club borrowing and ownership exposure |
| Mothball, reopen, sell or demolish former property | Yellow | Yellow | Upkeep, proceeds, debt, demolition and control. Future disposition risk remains in the history report |
| Contested municipal claims | Yellow | Green | Compare settlement with legal fees, loss probability, worst case and local sentiment without revealing verdict |
| Game staffing, maintenance and event strategy | Red | Green | Select alternatives in place. Review net gate, service, upkeep, wear or booking forecasts |
| Operator, policy presets, allowed sports, minimum rent, maximum term, automated tenants and partners | Red | Yellow | Authority, limits, bundled changes and operator fee. Future agreements vary |
| Tenant solicitation, management proposals, lease buyout | Yellow | Green | Duration, rent, expected venue net, occupied dates or termination payment |
| Major event bid and withdrawal | Yellow | Green | Conditional receipts, hospitality and operating costs, guarantee and net |
| Venue partner packages | Yellow | Yellow | Annual range and binding authority. Management still picks the buyer |
| Stadium name and jersey sponsor mandates | Yellow | Green | Floor, term, exclusions and automatic signing authority |
| Stadium, jersey and facility agreements | Green | Green | Existing offer windows compare applicable bids, terms, reputation and goodwill |
| Commemorative stadium name and paid rebranding | Yellow | Green | New name, immediate sentiment, applicable expense, sponsorship effect and existing art warning |
| Broadcast bid, withdrawal and market locks | Yellow | Yellow | Annual fee, full term, expected net, live bids and pass implications. See market report for audience dynamics |
| Signings, negotiations, extensions, outstanding offers, GM contract proposals | Yellow | Green | Existing and proposed salary, guarantees, bonus source, term, charge and available cap |
| Restructure, franchise tag, untag, fifth year and salary prepayment | Yellow | Yellow | Bonus conversion, room, guaranteed option or next year amount. Multi-year cap projections remain in Contracts |
| Player release | Green | Green | Existing release review covers guarantees and split dead money |
| Trades and GM trade approvals | Yellow | Green | Incoming and outgoing players, picks, contract and cap effect from the owner's side |
| Draft selection, next pick by GM, remaining picks by GM | Red | Green | Slot compensation, bonuses, cap exposure, draft slot commitments and option eligibility |
| Practice promotions, releases and filling vacancies | Red | Green | Slots and practice vs minimum pay, cap effect |
| Hire or fire front office staff and coaches | Yellow | Yellow | Annual salary and buyout before hire, existing dismissal confirmation. The review compares other salary asks. Compare interview answers in the search |
| Delegating contracts, roster moves, trades and dollar thresholds | Red | Yellow | Current and proposed authority. Future deals depend on staff decisions |

## Scope and known limits

* Dollar figures in the simulation are stored in millions. Game-day estimates use the weekly ledger's rounding, visitor share and event expense. They exclude season-wide overhead. Building returns can differ from the club's ownership share.
* Planning selectors, nonbinding negotiation edits, the bonus payer selection, interview questions, scouting assignments, search filters, alert preferences, purely sporting lineup choices, setup and commissioner edits do not independently authorize spending. Existing transaction reviews remain at the commitment point.
* Simulated staff, delegated actions, automatic obligations and advancing the calendar continue to run under existing authority. There is no approval prompt for every payroll debit. Standing instructions govern delegated risk.
* The game uses current simulation effects and contextual guidance. It does not model a separate finance executive with hidden competence, a new reputation system or new deal types in this build.
* Manual QA still needed for native dialog focus, Escape, long names, narrow screens, and every route that can open a second review over a negotiation or project. Automated checks use a DOM stub and cannot certify layout.

## Implementation and regression standard

1. Implement a read-only quote in `financialQuote` and register the trigger in `costButtons`, `costIds`, `costInputs` or the dynamic field handling in `startMoney`. For a specialized flow, document its equivalent review here. Keep all actual mutations in the original validated action.
2. Reuse the simulation's functions, units, funding constraints and interest rates. Never advance the live random stream or expose secret results. For uncertain choices show a range and explicitly state what can go wrong.
3. Support going back without changing the save. Keep uncommitted values out of persistence. Recheck the revision and confirm the chosen alternative exactly once.
4. Test direct controls as well as shortcuts. Compare the save before and after cancel, then compare the accepted result against the quote. Add a regression test for a stale proposal, missing funds or hidden information as applicable.
5. Run `ONLY="financial boundary" node test/run.js` and `ONLY="decision review" node test/run.js` with the repository fixtures, rebuild with `node scripts/build.js`, and check the packaged standalone with embedded team art. Verify layout and keyboard navigation in a browser.

## Build verification

The standalone passed 63 selected simulation and interaction tests, including 12 new financial review tests. The local runner skipped loading legacy save fixtures and excluded migration tests. Run `node test/financial-matrix.cjs` to repeat 1,024 read-only quote checks across the 32 clubs. The local Chromium executable was unavailable, so live browser layout and keyboard behavior remain unverified.
