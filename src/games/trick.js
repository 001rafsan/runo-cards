// Trick-taking pieces shared by Call Bridge, Call Break, 29, 28, 3-2-5, 7-8, Judgement, Mendikot and Donkey.
import { take, RANKS } from './core.js';

// the play that takes the trick: the highest trump if a trump is in it, else the highest of the led suit
export function bestOf(trick, trump, order = RANKS) {
  let b = null; const r = v => order.indexOf(v);
  for (const t of trick) { if (!b) { b = t; continue; } const x = t.card, y = b.card;
    if (x.c === y.c ? r(x.v) > r(y.v) : trump && x.c === trump) b = t; }
  return b;
}
export const ledSuit = g => g.trick[0]?.card.c ?? null;
// must follow the led suit if possible
export function follow(g, p) { const h = g.hands[p], lead = ledSuit(g); if (!lead) return h.slice(); const f = h.filter(x => x.c === lead); return f.length ? f : h.slice(); }

// play a card into the trick. opts.legal(g, p): allowed cards; opts.trump(g): the trump suit now (or null);
// opts.order: rank order; opts.size: cards in a full trick (default: everyone). Returns { card, took?, trick? }
export function playCard(g, p, id, { legal = follow, trump = g => g.trump, order = RANKS, size } = {}) {
  if (g.phase !== 'play' || g.turn !== p || !legal(g, p).some(x => x.id === id)) return false;
  const card = take(g.hands[p], id); g.trick.push({ p, card });
  if (g.trick.length < (size || g.n)) { g.turn = (p + 1) % g.n; return { card }; }
  const cards = g.trick, w = bestOf(cards, trump(g), order).p;
  g.won[w]++; g.tricks = (g.tricks || 0) + 1; (g.taken ??= Array.from({ length: g.n }, () => []))[w].push(...cards.map(t => t.card));
  g.last = { w, cards }; g.trick = []; g.turn = w;
  return { card, took: w, trick: cards };
}

// a simple card bot: wants: does this seat want the trick? Wins cheaply when it wants to, sheds low otherwise.
export function trickBot(g, p, { legal = follow, trump = g => g.trump, order = RANKS, wants = () => true, value = () => 0 } = {}) {
  const ok = legal(g, p), r = x => order.indexOf(x.v) + (x.c === trump(g) ? 20 : 0) + value(x) * .5;
  const low = a => a.slice().sort((a, b) => r(a) - r(b))[0], high = a => a.slice().sort((a, b) => r(b) - r(a))[0];
  const want = wants(g, p);
  if (!g.trick.length) { // leading: a sure top card when chasing tricks, else something small
    if (want) { const tops = ok.filter(x => x.v === order.at(-1) && x.c !== trump(g)); if (tops.length) return tops[0].id; }
    const side = ok.filter(x => x.c !== trump(g)); return low(side.length ? side : ok).id;
  }
  const beats = x => bestOf([...g.trick, { p, card: x }], trump(g), order).card === x, winners = ok.filter(beats);
  const last = g.trick.length === g.n - 1, partner = g.teams ? g.trick.some(t => t.p % 2 === p % 2 && bestOf(g.trick, trump(g), order).p === t.p) : false;
  if (want && winners.length && !partner) return (last || winners.some(x => x.c === trump(g)) ? low(winners) : high(winners)).id;
  if (partner && g.teams) { const safe = ok.filter(x => !beats(x)); const give = (safe.length ? safe : ok).slice().sort((a, b) => value(b) - value(a) || r(a) - r(b)); return give[0].id; }
  return low(ok).id;
}
