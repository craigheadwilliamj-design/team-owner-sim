// Long-term world stability (spec 32.9 and 37.15): plays a save for decades with no owner input and reports what the
// league's buildings and their owners look like over time.
//   node scripts/stadium-longrun.js [seasons=40] [seeds=12345] [build=season-desk.html]
// Prints JSON: a row every 5 seasons (capacity, condition, modernity, designs, vacant buildings, AI owners' funds,
// naming values) and totals (new stadiums, renovations, relocations into existing buildings), plus timing and save size.
'use strict';
const path = require('path');
const { loadGame } = require('../test/harness');

const file = process.argv[4] ?? path.join(__dirname, '..', 'season-desk.html');
const NAMES = ['newSave', 'advance', 'cur', 'clubs', 'venueOf', 'homeOf', 'capacityOf', 'conditionOf', 'modernityOf',
  'namingValue', 'leasesAt', 'SCHEMA_VERSION', 'upgrade'];
const { api } = loadGame(file, { exportNames: NAMES });
const seasons = Number(process.argv[2] ?? 40);
const seeds = (process.argv[3] ?? '12345').split(',').map(Number);
const r1 = x => Math.round(x * 10) / 10;
const mean = xs => xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 0;

function snapshot(S) {
  const n = api.cur(S).number, year = 2025 + n, W = S.world;
  const homes = api.clubs.map(t => api.homeOf(S, t.id));
  const all = Object.values(W.stadiums);
  const caps = homes.map(st => api.capacityOf(st));
  const cond = homes.map(st => api.conditionOf(st));
  const designs = {};
  for (const st of homes) { const k = (st.components?.roof ?? '?') + '/' + (st.components?.quality?.hospitality ?? 'standard'); designs[k] = (designs[k] ?? 0) + 1; }
  const funds = W.aiFunds ? Object.entries(W.aiFunds).filter(([c]) => c !== S.club).map(([, f]) => f) : [];
  const naming = api.clubs.map(t => { try { return api.namingValue(S, t.id); } catch { return 0; } });
  return {
    season: n,
    capacity: { mean: Math.round(mean(caps)), min: Math.min(...caps), max: Math.max(...caps) },
    condition: { mean: r1(mean(cond)), min: r1(Math.min(...cond)), below45: cond.filter(c => c < 45).length },
    modernity: r1(mean(homes.map(st => api.modernityOf(st, year)))),
    homeAge: r1(mean(homes.map(st => year - (st.opened ?? year)))),
    designs,
    tiers: all.reduce((a, x) => (a[x.tier] = (a[x.tier] ?? 0) + 1, a), {}),
    activeVacant: all.filter(x => x.tier === 'active' && !api.leasesAt(W, x.id).length).length,
    orgTenants: Object.values(W.leases).filter(l => l.org).length,
    aiFunds: funds.length ? { cash: r1(mean(funds.map(f => f.cash))), debt: r1(mean(funds.map(f => f.debt))), maxDebt: r1(Math.max(...funds.map(f => f.debt))),
      overLimit: funds.filter(f => f.debt > (f.limit ?? Infinity) + .01).length } : null,
    naming: { mean: r1(mean(naming)), max: r1(Math.max(...naming)) },
  };
}

const out = { schema: api.SCHEMA_VERSION, seasons, runs: [] };
for (const seed of seeds) {
  const S = api.newSave(seed); S.club = 'club-06';
  const run = { seed, rows: [], perf: { advanceMs: [], saveKB: 0, loadMs: 0 } };
  for (let i = 0; i < seasons; i++) {
    const n = api.cur(S).number, t0 = process.hrtime.bigint();
    for (let g = 0; g < 80 && api.cur(S).number === n; g++) api.advance(S);
    run.perf.advanceMs.push(Math.round(Number(process.hrtime.bigint() - t0) / 1e6));
    if ((i + 1) % 5 === 0 || i === seasons - 1) run.rows.push(snapshot(S));
  }
  const json = JSON.stringify(S), t1 = process.hrtime.bigint();
  try { api.upgrade(JSON.parse(json)); } catch (e) { run.loadError = e.message.slice(0, 200); }
  run.perf = { meanAdvanceMs: Math.round(mean(run.perf.advanceMs)), maxAdvanceMs: Math.max(...run.perf.advanceMs),
    saveKB: Math.round(json.length / 1024), loadMs: Math.round(Number(process.hrtime.bigint() - t1) / 1e6) };
  const ev = S.events.reduce((a, e) => (a[e.type] = (a[e.type] ?? 0) + 1, a), {});
  run.totals = Object.fromEntries(['aiHomeBuild', 'aiHomeBallot', 'clubRelocated', 'aiRenovation', 'aiMovedIn', 'aiTenantSigned']
    .map(k => [k, ev[k] ?? 0]));
  const news = S.league.news.map(x => x.text);
  run.news = { renovations: news.filter(x => / renovate /.test(x)).length, tenants: news.filter(x => /-year lease at /.test(x)).length,
    moveIns: news.filter(x => / open season \d+ at /.test(x)).length };
  const ages = S.events.filter(e => e.type === 'aiHomeBuild' && e.age != null).map(e => e.age).sort((a, b) => a - b);
  run.announceAge = ages.length ? { n: ages.length, min: ages[0], median: ages[ages.length >> 1], max: ages.at(-1), list: ages.join(',') } : null;
  // Age of each building when its club left it for a new one at home: the replacement age.
  const W = S.world, left = [];
  for (const st of Object.values(W.stadiums)) for (const h of st.history) if (h.kind === 'out' && !h.temporary && h.club && st.opened) {
    const next = Object.values(W.stadiums).find(x => x.id !== st.id && x.marketId === st.marketId && x.opened === 2025 + h.season && x.history.some(y => y.kind === 'in' && y.club === h.club && y.season === h.season));
    if (next) left.push({ age: 2025 + h.season - st.opened, simBuilt: st.opened > 2026 });
  }
  const stats = xs => { xs = [...xs].sort((a, b) => a - b); return xs.length ? { n: xs.length, min: xs[0], median: xs[xs.length >> 1], max: xs.at(-1), list: xs.join(',') } : null; };
  run.replaceAge = stats(left.map(x => x.age));
  run.replaceAgeSimBuilt = stats(left.filter(x => x.simBuilt).map(x => x.age)); // buildings the simulation itself built: the steady state
  run.opened = Object.values(S.world.stadiums).filter(st => st.opened && st.opened > 2026 && !st.temporary).length;
  run.homesBuiltSince = api.clubs.filter(t => (api.homeOf(S, t.id).opened ?? 0) > 2026).length;
  out.runs.push(run);
}
console.log(JSON.stringify(out, null, 1));
