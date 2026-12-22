// node src/engine.test.js — whole matches between bots, checking the rules at every move
import { Game, think, applyMove, seeded, viewFor, adopt, roundPoints, SUITS } from './engine.js';
const ok = (c, m) => { if (!c) { console.error('FAIL', m); process.exit(1); } };

let rounds = 0, tricks = 0;
for (let s = 1; s <= 400; s++) {
  const rnd = seeded(s), g = new Game({ rnd, rounds: 1 + (s % 5), strict: s % 2 === 0 });
  ok(g.hands.every(h => h.length === 13 && h.some(x => x.c === 's')), 'deal');
  ok(new Set(g.hands.flat().map(x => x.c + x.v)).size === 52, 'one deck');
  for (let guard = 0; guard < 5000 && !g.over; guard++) {
    if (g.phase === 'over') { ok(applyMove(g, 0, { t: 'deal' }), 'next round'); continue; }
    const p = g.turn, a = think(g, rnd);
    if (a.t === 'play') {
      const lead = g.lead, card = g.hands[p].find(x => x.id === a.id);
      if (lead && g.hands[p].some(x => x.c === lead)) ok(card.c === lead, 'must follow suit');
      if (g.strict && lead && card.c !== lead && g.hands[p].some(x => x.c === 's')) ok(card.c === 's', 'strict: must trump');
      const other = g.hands[(p + 1) % 4][0]; if (other) ok(!applyMove(g, p, { t: 'play', id: other.id }), 'card from another hand');
    }
    ok(!applyMove(g, (p + 1) % 4, a), 'out of turn refused');
    const before = g.tricks; ok(applyMove(g, p, a), 'bot move legal'); if (g.tricks > before) tricks++;
    if (g.phase === 'over') {
      rounds++; ok(g.won.reduce((x, y) => x + y, 0) === 13, '13 tricks');
      ok(g.got.every((x, q) => x === roundPoints(g.bids[q], g.won[q])), 'scoring');
    }
  }
  ok(g.over && g.winner === g.scores.indexOf(Math.max(...g.scores)), 'match ends with the top score');
  // a seat's view never shows another hand, and works as a game on the phone
  const h = new Game({ rnd: seeded(s + 9000) }), v = viewFor(h, 2);
  ok(Array.isArray(v.hands[2]) && v.hands.every((x, q) => q === 2 || x === 13), 'view hides other hands');
  ok(!JSON.stringify(v).includes('"rnd"'), 'no random state in view');
  const a = adopt(v); ok(a.hands[0].length === 13 && a.hands[0][0].c === 'x', 'adopt makes backs');
}
ok(roundPoints(3, 5) === 32 && roundPoints(4, 2) === -40, 'points');
console.log(`OK ${rounds} rounds, ${tricks} tricks`);
