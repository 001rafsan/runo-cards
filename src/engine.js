// Call Bridge (কল ব্রিজ): four players, 52 cards, spades always trump. Pure rules: no screen, no network.
// The same file runs in the browser (bots, offline play) and on the server (the real online game).
export const SUITS = ['s', 'h', 'c', 'd'], RANKS = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];
export const MIN_BID = 1, MAX_BID = 8;
const rank = v => RANKS.indexOf(v);
export function seeded(seed) { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const order = (a, b) => SUITS.indexOf(a.c) - SUITS.indexOf(b.c) || rank(b.v) - rank(a.v); // in hand: by suit, high first
// points in tenths: a made call is worth the call, each extra trick a tenth; a missed call costs the call
export const roundPoints = (bid, won) => won >= bid ? bid * 10 + (won - bid) : -bid * 10;
export const fmt = t => (t < 0 ? '-' : '') + Math.floor(Math.abs(t) / 10) + (Math.abs(t) % 10 ? '.' + Math.abs(t) % 10 : '');

export class Game {
  // rounds: how many deals make a match; strict: a player out of the led suit must trump if they can
  constructor({ n = 4, rnd = Math.random, rounds = 5, strict = false } = {}) {
    Object.assign(this, { n: 4, rnd, rounds, strict, scores: [0, 0, 0, 0], round: 0, dealer: Math.floor(rnd() * 4), over: false, winner: -1, history: [] });
    this.deal();
  }
  deal() {
    if (this.over) return false;
    const R = this.rnd, cards = [];
    for (const c of SUITS) for (const v of RANKS) cards.push({ c, v });
    for (let i = cards.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [cards[i], cards[j]] = [cards[j], cards[i]]; }
    cards.forEach((x, i) => { x.id = i; }); // ids follow the shuffle, so an id says nothing about the card
    this.round++; this.dealer = (this.dealer + 1) % 4;
    this.hands = [0, 1, 2, 3].map(p => cards.slice(p * 13, p * 13 + 13).sort(order));
    // a hand without a single spade is thrown in and dealt again, as most tables play
    if (this.hands.some(h => !h.some(x => x.c === 's'))) { this.round--; this.dealer = (this.dealer + 3) % 4; return this.deal(); }
    Object.assign(this, { bids: [null, null, null, null], won: [0, 0, 0, 0], trick: [], last: null, tricks: 0, phase: 'bid', turn: (this.dealer + 1) % 4, gained: 0, prize: 0, roundWinner: -1, got: null });
    return true;
  }
  get lead() { return this.trick[0]?.card.c ?? null; }
  canBid(p, b) { return this.phase === 'bid' && this.turn === p && Number.isInteger(b) && b >= MIN_BID && b <= MAX_BID; }
  bid(p, b) {
    if (!this.canBid(p, b)) return false;
    this.bids[p] = b; this.turn = (p + 1) % 4;
    if (this.bids.every(x => x !== null)) { this.phase = 'play'; this.turn = (this.dealer + 1) % 4; }
    return true;
  }
  legal(p) {
    const h = this.hands[p], lead = this.lead; if (!lead) return h.slice();
    const follow = h.filter(x => x.c === lead); if (follow.length) return follow;
    if (this.strict) { const sp = h.filter(x => x.c === 's'); if (sp.length) return sp; }
    return h.slice();
  }
  canPlay(p, id) { return this.phase === 'play' && this.turn === p && this.legal(p).some(x => x.id === id); }
  // the card that takes the trick so far: the highest spade, else the highest card of the led suit
  best(trick = this.trick) {
    let b = null; for (const t of trick) { const x = t.card;
      if (!b) { b = t; continue; } const y = b.card;
      if (x.c === y.c ? rank(x.v) > rank(y.v) : x.c === 's') b = t; }
    return b;
  }
  play(p, id) {
    if (!this.canPlay(p, id)) return false;
    const h = this.hands[p], i = h.findIndex(x => x.id === id), card = h.splice(i, 1)[0];
    this.trick.push({ p, card });
    if (this.trick.length < 4) { this.turn = (p + 1) % 4; return { card }; }
    const w = this.best().p; this.won[w]++; this.tricks++;
    this.last = { w, cards: this.trick.slice() }; this.trick = []; this.turn = w;
    if (this.tricks === 13) this.finish();
    return { card, took: w };
  }
  finish() {
    const got = this.bids.map((b, p) => roundPoints(b, this.won[p]));
    got.forEach((x, p) => { this.scores[p] += x; });
    this.got = got; this.history.push({ bids: this.bids.slice(), won: this.won.slice(), got });
    this.roundWinner = got.indexOf(Math.max(...got)); this.phase = 'over';
    if (this.round >= this.rounds) { this.over = true; this.winner = this.scores.indexOf(Math.max(...this.scores)); }
    else this.winner = this.roundWinner;
    this.gained = Math.max(0, got[this.winner]); this.prize = Math.round(Math.max(10, this.gained * 4));
  }
  snapshot() { const { rnd, ...s } = this; return JSON.parse(JSON.stringify(s)); }
  static fromSnapshot(s, rnd = Math.random) { const g = Object.create(Game.prototype); Object.assign(g, JSON.parse(JSON.stringify(s)), { rnd }); return g; }
}

// what seat p may know: own hand, the table, everyone's calls and counts; never another hand
export function viewFor(g, p) {
  const s = g.snapshot(), open = g.phase === 'over';
  return { ...s, hands: s.hands.map((h, q) => q === p || open ? h : h.length) };
}
// a view rebuilt into a game on the phone: hidden cards are backs ({ c: 'x' })
export function adopt(s) {
  const hands = s.hands.map((h, q) => Array.isArray(h) ? h : Array.from({ length: h }, (_, i) => ({ id: 1000 + q * 20 + i, c: 'x', v: 'x' })));
  return Game.fromSnapshot({ ...s, hands });
}

// ---- bots
// tricks a hand should take: aces, guarded kings and queens, and long spades
export function estimate(h) {
  let t = 0; const by = c => h.filter(x => x.c === c), sp = by('s');
  for (const c of SUITS) {
    const s = by(c), has = v => s.some(x => x.v === v), n = s.length;
    if (has('A')) t += c === 's' ? 1 : .95; if (has('K') && n >= 2) t += c === 's' ? .9 : .7; if (has('Q') && n >= 3) t += c === 's' ? .7 : .35;
    if (c !== 's' && n <= 1 && sp.length >= 3) t += n ? .45 : .8; // short side suit: room to trump
  }
  t += Math.max(0, sp.length - 3) * .75; if (sp.some(x => x.v === 'J') && sp.length >= 4) t += .3;
  return t;
}
export function think(g, rnd = Math.random) {
  const p = g.turn, h = g.hands[p];
  if (g.phase === 'bid') return { t: 'bid', n: Math.max(MIN_BID, Math.min(MAX_BID, Math.round(estimate(h) * 1.18 + .1 + (rnd() - .5) * .4))) };
  if (g.phase !== 'play') return null;
  const legal = g.legal(p), need = g.won[p] < g.bids[p], low = a => a.slice().sort((a, b) => rank(a.v) - rank(b.v) + (a.c === 's') * 20 - (b.c === 's') * 20)[0];
  const high = a => a.slice().sort((a, b) => rank(b.v) - rank(a.v))[0];
  if (!g.trick.length) { // leading
    if (need) { const aces = legal.filter(x => x.v === 'A' && x.c !== 's'); if (aces.length) return { t: 'play', id: aces[0].id }; }
    const side = legal.filter(x => x.c !== 's'); return { t: 'play', id: low(side.length ? side : legal).id };
  }
  const b = g.best(), beats = x => g.best([...g.trick, { p, card: x }]).card === x, winners = legal.filter(beats);
  const lastToPlay = g.trick.length === 3;
  if (need && winners.length) { // win as cheaply as the seat allows
    const pick = lastToPlay || winners.some(x => x.c === 's' && b.card.c !== 's') ? low(winners) : high(winners);
    return { t: 'play', id: pick.id };
  }
  return { t: 'play', id: low(legal).id };
}

// One move by seat p; false if not allowed. 'deal' starts the next round (anyone may ask once a round is over).
export function applyMove(g, p, a) {
  if (!a || typeof a.t !== 'string') return false;
  if (a.t === 'deal') return g.phase === 'over' && !g.over ? g.deal() : false;
  if (a.t === 'bid') return g.bid(p, a.n);
  if (a.t === 'play') return g.play(p, a.id);
  return false;
}
// a move from the network, reduced to known fields
export function sanitize(m) {
  const t = String(m?.t || ''); if (t === 'bid') return { t, n: m.n | 0 }; if (t === 'play') return { t, id: m.id | 0 }; return null;
}
// how long a move takes to watch, before the next player's clock starts
export function waitFor(g, a, res) { return a.t === 'deal' ? 2600 : a.t === 'bid' ? 600 : res?.took !== undefined ? (g.phase === 'over' ? 3200 : 1900) : 650; }
export const GAME = { id: 'cards', min: 4, max: 4, modes: [3, 5, 7, 10], mode: 5 };
// the room server's way in: a new match for a table, with the room's rule set
export const VARIANTS = ['normal', 'strict'];
export const create = ({ rnd, rules, mode }) => new Game({ rnd, strict: rules === 'strict', rounds: mode || 5 });
