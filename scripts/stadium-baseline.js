// Measures the stadium overhaul's Phase A baselines (spec 36.1 and 35.10) on the current build.
//   node scripts/stadium-baseline.js [seasons=25] [seeds=11,12345,54321]
// Each seed starts a new save with Cincinnati (club-06) as the owner's club and advances whole seasons with
// no owner input (deadlines decide themselves). It prints JSON: per-season owner finances and game-day
// figures, league-wide stadium counts and stadium events, and timing, save size and load time.
'use strict';
const path = require('path');
const { loadGame } = require('../test/harness');

const NAMES = ['venueOf', 'newSave', 'advance', 'cur', 'clubs', 'upgrade', 'gate', 'leaseRent', 'ownedUpkeep', 'stadiumCost',
  'designOf', 'PROJECTS', 'RECEIPT_LINES', 'EXPENSE_LINES', 'SCHEMA_VERSION'];
const { api } = loadGame(path.join(__dirname, '..', 'season-desk.html'), { exportNames: NAMES });

const seasons = Number(process.argv[2] ?? 25);
const seeds = (process.argv[3] ?? '11,12345,54321').split(',').map(Number);
const STADIUM_EVENTS = ['stadiumOpened', 'homeStadiumOpened', 'aiHomeBuild', 'aiHomeBallot', 'homeBuildAnnounced',
  'homeBuildDelayed', 'homeBuildWithdrawn', 'buildDelayed', 'relocated', 'clubRelocated', 'relocationFiled',
  'relocationVote', 'namingEnded', 'stadiumHonored'];
const r1 = x => Math.round(x * 10) / 10;
const mean = xs => xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 0;

function seasonRow(S, n) {
  const F = S.finance, rows = F.ledger.filter(e => e.season === n);
  const lines = {};
  for (const e of rows) for (const [k, v] of Object.entries(e.lines)) lines[k] = (lines[k] ?? 0) + v;
  const receipts = api.RECEIPT_LINES.reduce((a, k) => a + (lines[k] ?? 0), 0);
  const expenses = -api.EXPENSE_LINES.reduce((a, k) => a + (lines[k] ?? 0), 0);
  const leases = api.clubs.map(t => api.venueOf(S, t.id)), W = S.world, st = Object.values(W.stadiums ?? {});
  const gates = api.clubs.map(t => api.gate(S, t.id));
  const own = api.gate(S, S.club);
  return {
    season: n,
    owner: {
      receipts: r1(receipts), expenses: r1(expenses), result: r1(receipts - expenses),
      lines: Object.fromEntries(Object.entries(lines).map(([k, v]) => [k, r1(v)])),
      ownerCash: r1(F.ownerCash), clubCash: r1(F.clubCash), debt: r1(F.debt),
      rent: api.leaseRent(api.venueOf(S, S.club)), naming: F.naming.status === 'signed' ? F.naming.deal.annual : 0,
      stadiumProjects: F.projects.filter(p => api.PROJECTS.find(d => d.id === p.id)?.group === 'stadium')
        .map(p => p.id + ':' + p.status),
      gate: { attendance: Math.round(own.attendance), tickets: r1(own.tickets), premium: r1(own.premium),
        concessions: r1(own.concessions), parking: r1(own.parking) },
    },
    league: {
      avgAttendance: Math.round(mean(gates.map(g => g.attendance))),
      avgTicketsPerGame: r1(mean(gates.map(g => g.tickets))),
      avgPremiumPerGame: r1(mean(gates.map(g => g.premium))),
      avgRent: r1(mean(leases.map(l => api.leaseRent(l)))),
      avgCapacity: Math.round(mean(leases.map(l => l.capacity))),
      conditions: leases.reduce((a, l) => (a[l.condition] = (a[l.condition] ?? 0) + 1, a), {}),
      owned: leases.filter(l => l.owned).length, temporary: leases.filter(l => l.temporary).length,
      markets: W.markets.length, sites: Object.keys(W.sites).length,
      stadiums: Object.fromEntries(['active', 'dormant', 'historical'].map(k => [k, st.filter(x => x.tier === k).length])),
    },
  };
}

const out = { schema: api.SCHEMA_VERSION, seasons, runs: [] };
for (const seed of seeds) {
  const S = api.newSave(seed); S.club = 'club-06';
  const run = { seed, perSeason: [], perf: [] };
  for (let i = 0; i < seasons; i++) {
    const n = api.cur(S).number, t0 = process.hrtime.bigint();
    for (let guard = 0; guard < 80 && api.cur(S).number === n; guard++) api.advance(S);
    const ms = Number(process.hrtime.bigint() - t0) / 1e6;
    const json = JSON.stringify(S);
    // A save that fails validation on load is reported, not fatal, so the run can go on measuring.
    const t1 = process.hrtime.bigint(); let loadError = null;
    try { api.upgrade(JSON.parse(json)); } catch (e) { loadError = e.message.slice(0, 160); }
    const loadMs = Number(process.hrtime.bigint() - t1) / 1e6;
    const tiers = Object.values(S.world.stadiums).reduce((a, x) => (a[x.tier] = (a[x.tier] ?? 0) + 1, a), {});
    run.perf.push({ season: n, stadiums: tiers, advanceMs: Math.round(ms), saveKB: Math.round(json.length / 1024), loadMs: Math.round(loadMs),
      events: S.events.length, ledger: S.finance.ledger.length, ...(loadError ? { loadError } : {}) });
    if (i < 3 || i === seasons - 1 || (i + 1) % 10 === 0) run.perSeason.push(seasonRow(S, n));
  }
  const ev = S.events.filter(e => STADIUM_EVENTS.includes(e.type));
  run.stadiumEvents = ev.reduce((a, e) => (a[e.type] = (a[e.type] ?? 0) + 1, a), {});
  out.runs.push(run);
}
out.statics = {
  stadiumCost: Object.fromEntries(['value', 'standard', 'showpiece'].map(d => [d, api.stadiumCost({ maxSeats: 90000 }, d)])),
  designs: Object.fromEntries(['value', 'standard', 'showpiece'].map(d => [d, api.designOf(d)])),
  stadiumProjects: api.PROJECTS.filter(p => p.group === 'stadium')
    .map(p => ({ id: p.id, cost: typeof p.cost === 'number' ? p.cost : 'varies', recurring: p.recurring, build: p.build, tags: p.tags })),
};
console.log(JSON.stringify(out, null, 1));
