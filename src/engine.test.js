// node src/engine.test.js — whole matches between bots in every game, checking the rules and the views at every move
import { GAMES, create, think, applyMove, seeded, viewFor, adopt, sanitize, fit, gameOf } from './engine.js';
import { meldType, setRank, bestMelds } from './games/core.js';
const ok = (c, m) => { if (!c) { console.error('FAIL', m); process.exit(1); } };

// ---- a few rule checks by hand
const C = (s) => s.split(' ').map((x, i) => ({ id: i, c: x.at(-1), v: x.slice(0, -1) }));
ok(meldType(C('5h 6h 7h'), '2') === 'pure', 'pure run');
ok(meldType(C('Qs Ks As'), '2') === 'pure', 'Q-K-A run');
ok(meldType(C('As 2s 3s'), '9') === 'pure', 'A-2-3 run');
ok(meldType(C('5h 9c 7h'), '9') === 'run', 'run with a wild');
ok(meldType(C('8h 8c 8s'), '2') === 'trial', 'set');
ok(meldType(C('8h 8h 8s'), '2') === null, 'set with the same suit twice');
ok(meldType(C('8h 9c 10s'), '2') === null, 'mixed suits');
ok(setRank(C('Ah Ad Ac'))[0] === 6 && setRank(C('2s 3s 4s'))[0] === 5 && setRank(C('Ks Kd 4c'))[0] === 2, 'set ranks');
ok(bestMelds(C('5h 6h 7h 8c 8d 8s 2c 3c 4c Js Qs Ks Ah'), 'x').left === 10, 'best melds leave the ace');
ok(sanitize({ t: 'play', id: 3, evil: 1 }).evil === undefined && sanitize({ t: '<x>' }) === null && sanitize({ t: 'sets', groups: [[1, 'a'], 3] }).groups[0][1] === -1, 'sanitize');
ok(fit('hazari', 9).size === 4 && fit('78', 4).size === 2 && fit('rummy', 0).size === 4 && fit('hazari', 4, 3).mode === 1000, 'fit');

let deals = 0, moves = 0;
for (const M of GAMES.filter(m => !process.env.ONLY || process.env.ONLY.split(",").includes(m.id))) {
  const t0 = Date.now(); let gdeals = 0;
  for (let n = M.min; n <= M.max; n++) for (let s = 1; s <= (M.id === 'marriage' ? 4 : 12); s++) {
    const rnd = seeded(s * 31 + n), mode = M.modes[s % M.modes.length], g = create({ n, rnd, rules: M.id, mode: M.modes.length > 2 ? M.modes[0] : mode });
    ok(g.n === n && g.kind === M.id, `${M.id} size`);
    for (let guard = 0; guard < 20000 && !g.over; guard++) {
      if (g.phase === 'over') { ok(applyMove(g, -1, { t: 'deal' }), `${M.id} deal`); continue; }
      const p = g.turn; ok(p >= 0 && p < n, `${M.id} turn ${p} phase ${g.phase}`);
      // every seat's view: no other hand, ui and table draw without throwing
      if (guard % (M.id === 'rummy' || M.id === 'marriage' ? 25 : 3) === 0) for (let q = 0; q < n; q++) {
        const v = viewFor(g, q); ok(v.rnd === undefined, 'no rnd in view');
        v.hands.forEach((h, k) => ok(k === q || !Array.isArray(h), `${M.id} hand ${k} leaked to ${q}`));
        const a = adopt(v), u = M.ui(a, q, {}); ok(u && typeof u.title === 'string' && Array.isArray(u.score), `${M.id} ui`);
        for (const id of u.playable || []) ok(Array.isArray(a.hands[q]) && a.hands[q].some(x => x.id === id), `${M.id} playable not in hand`);
        M.table(a);
      }
      { const copy = { ...JSON.parse(JSON.stringify({ ...g, rnd: 0 })), rnd: seeded(1) }; ok(!applyMove(copy, (p + 1) % n, think(copy, copy.rnd)), `${M.id} out of turn`); }
      const a = think(g, rnd); ok(a, `${M.id} bot had nothing (${g.phase})`);
      const before = JSON.stringify(g.scores);
      ok(applyMove(g, p, sanitize(a)), `${M.id} bot move refused ${JSON.stringify(a)} phase ${g.phase}`); moves++;
      if (g.phase === 'over') { deals++; gdeals++; ok(g.got && g.got.length === n && JSON.stringify(g.scores) !== before || g.got.every(x => x === 0), `${M.id} scores`);
        const v = viewFor(g, 0), e = M.end(adopt(v)); ok(e.rows.length === n, `${M.id} end rows`); ok(g.winners.length >= 1 && g.winners.every(w => w >= 0 && w < n), `${M.id} winners`); }
    }
    ok(g.over, `${M.id} n=${n} seed ${s}: match never ended (round ${g.round}, phase ${g.phase})`);
  }
  console.log(`${M.id.padEnd(10)} ${String(gdeals).padStart(4)} deals  ${Date.now() - t0} ms`);
}
ok(gameOf('nope').id === 'bridge', 'unknown game');
console.log(`OK ${GAMES.length} games, ${deals} deals, ${moves} moves`);
