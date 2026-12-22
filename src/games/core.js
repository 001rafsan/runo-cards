// Shared pieces for every card game: decks, shuffling, hiding what a seat may not see, set ranking, melds.
// A game state is a plain object (JSON in, JSON out); g.rnd is a function and never leaves the machine.
export const SUITS = ['s', 'h', 'c', 'd'], RANKS = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];
export const SUIT_BN = { s: 'ইস্কাপন', h: 'হরতন', c: 'চিড়িতন', d: 'রুইতন', j: 'জোকার' }, SUIT_SIGN = { s: '♠', h: '♥', c: '♣', d: '♦', j: '★' };
export const RANK_BN = { J: 'গোলাম', Q: 'বিবি', K: 'সাহেব', A: 'টেক্কা' };
export const bn = x => String(x).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]);
export const cardName = c => c.c === 'j' ? 'জোকার' : `${SUIT_BN[c.c]} ${RANK_BN[c.v] || bn(c.v)}`;
export const short = c => c.c === 'j' ? '★' : SUIT_SIGN[c.c] + (c.v === '10' ? '10' : c.v);
export function seeded(seed) { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

// a shuffled deck; ranks: which ranks are in it, decks: how many packs, jokers: printed jokers per pack
export function deck(rnd, { ranks = RANKS, decks = 1, jokers = 0, drop = [] } = {}) {
  const cards = [];
  for (let d = 0; d < decks; d++) { for (const c of SUITS) for (const v of ranks) if (!drop.includes(c + v)) cards.push({ c, v }); for (let j = 0; j < jokers; j++) cards.push({ c: 'j', v: 'J' + j }); }
  for (let i = cards.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [cards[i], cards[j]] = [cards[j], cards[i]]; }
  cards.forEach((x, i) => { x.id = i; }); // ids follow the shuffle, so an id says nothing about the card
  return cards;
}
export const sortHand = (h, order = RANKS, suits = SUITS) => h.sort((a, b) => suits.indexOf(a.c) - suits.indexOf(b.c) || order.indexOf(b.v) - order.indexOf(a.v));
export const next = (g, p, k = 1) => (p + k) % g.n;
export const take = (h, id) => { const i = h.findIndex(x => x.id === id); return i < 0 ? null : h.splice(i, 1)[0]; };
export const clone = s => JSON.parse(JSON.stringify(s));

// what seat p may see. Hands of others become counts; the deck becomes a count; g.secret[q] is only for q.
// open: everything shows (the deal is over). extra: the game's own hiding.
export function hideFor(g, p, extra) {
  const s = clone(g), open = g.phase === 'over' || g.phase === 'show';
  if (!open) s.hands = s.hands.map((h, q) => q === p ? h : h.length);
  if (Array.isArray(s.deck)) s.deck = s.deck.length;
  if (s.secret) s.secret = s.secret.map((x, q) => q === p || open ? x : null);
  return extra ? extra(s, p, open) ?? s : s;
}
// a view rebuilt on the phone: hidden cards become backs with stable made-up ids
export function backs(s) {
  if (Array.isArray(s.hands)) s.hands = s.hands.map((h, q) => Array.isArray(h) ? h : Array.from({ length: h }, (_, i) => ({ id: 5000 + q * 60 + i, c: 'x', v: 'x' })));
  return s;
}

// ---- three-card sets (Teen Patti order): trio, pure run, run, colour, pair, high card
const TP = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];
export function setRank(cards) {
  const v = cards.map(x => TP.indexOf(x.v)).sort((a, b) => b - a), flush = cards.every(x => x.c === cards[0].c);
  let run = v[0] - v[1] === 1 && v[1] - v[2] === 1, top = v[0];
  if (!run && v[0] === 12 && v[1] === 1 && v[2] === 0) { run = true; top = 1.5; } // A-2-3 is a run, the lowest... above K-Q-J? kept just under A-K-Q
  if (v[0] === v[2]) return [6, v[0]];
  if (run && flush) return [5, top];
  if (run) return [4, top];
  if (flush) return [3, ...v];
  if (v[0] === v[1] || v[1] === v[2]) { const pair = v[1], kick = v[0] === v[1] ? v[2] : v[0]; return [2, pair, kick]; }
  return [1, ...v];
}
export const cmpRank = (a, b) => { for (let i = 0; i < Math.max(a.length, b.length); i++) { const d = (a[i] ?? -1) - (b[i] ?? -1); if (d) return d; } return 0; };
export const SET_BN = { 6: 'তিনটা এক', 5: 'রং-এর রান', 4: 'রান', 3: 'এক রং', 2: 'জোড়া', 1: 'বড় তাস' };
// best three of four (Hazari's last set): the strongest three, plus the fourth card as a tie-breaker
export function setRank4(cards) {
  let best = null; for (let i = 0; i < 4; i++) { const three = cards.filter((_, j) => j !== i), r = setRank(three); if (!best || cmpRank(r, best) > 0) best = [...r, TP.indexOf(cards[i].v)]; }
  return best;
}
// arrange a hand into sets of the given sizes, strongest first, by a quick greedy search
export function autoSets(hand, sizes) {
  const left = hand.slice(), out = [];
  for (const size of sizes.slice(0, -1)) {
    let best = null, bestR = null;
    const pick = (start, chosen) => {
      if (chosen.length === size) { const r = size === 4 ? setRank4(chosen) : setRank(chosen); if (!bestR || cmpRank(r, bestR) > 0) { best = chosen.slice(); bestR = r; } return; }
      for (let i = start; i < left.length; i++) { chosen.push(left[i]); pick(i + 1, chosen); chosen.pop(); }
    };
    pick(0, []); out.push(best.map(x => x.id)); for (const x of best) left.splice(left.indexOf(x), 1);
  }
  out.push(left.map(x => x.id));
  return out;
}

// ---- melds for rummy games: runs of one suit (A low or high) and sets of one rank; wild cards fill gaps
const RV = v => ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'].indexOf(v);
export const isWild = (x, wild) => x.c === 'j' || (wild && x.v === wild);
// is this group a valid meld? returns 'pure' (run without wilds), 'run', 'set', 'trial' or null
export function meldType(cards, wild) {
  if (cards.length < 3) return null;
  const w = cards.filter(x => isWild(x, wild)), plain = cards.filter(x => !isWild(x, wild));
  // a pure run may contain the wild rank in its own place
  const pureRun = list => { if (!list.every(x => x.c === list[0].c && x.c !== 'j')) return false; for (const hi of [false, true]) { const v = list.map(x => x.v === 'A' && hi ? 13 : RV(x.v)).sort((a, b) => a - b); if (v.every((x, i) => !i || x === v[i - 1] + 1)) return true; } return false; };
  if (pureRun(cards)) return 'pure';
  if (!plain.length) return 'set';
  if (plain.every(x => x.v === plain[0].v) && new Set(plain.map(x => x.c)).size === plain.length && cards.length <= 4) return cards.length === 3 && !w.length ? 'trial' : 'set';
  if (plain.every(x => x.c === plain[0].c)) for (const hi of [false, true]) {
    const v = plain.map(x => x.v === 'A' && hi ? 13 : RV(x.v)).sort((a, b) => a - b); if (new Set(v).size !== v.length) continue;
    const gaps = v.at(-1) - v[0] + 1 - v.length; if (gaps <= w.length) return 'run';
  }
  return null;
}
export const points = x => x.c === 'j' ? 0 : ['J', 'Q', 'K', 'A', '10'].includes(x.v) ? 10 : +x.v;
// best split of a hand into melds: the fewest leftover points. needPure: at least one pure run; needRuns: runs in all
export function bestMelds(hand, wild, { needPure = 1, needRuns = 2, sizes = [3, 4, 5] } = {}) {
  const cards = hand.slice(), n = cards.length; let best = { left: Infinity, melds: [], rest: cards };
  const groups = []; // every valid group up to 5 cards: by bitmask
  const idx = cards.map((_, i) => i);
  const combos = (k, start = 0, cur = []) => { if (cur.length === k) { const g = cur.map(i => cards[i]), t = meldType(g, wild); if (t) groups.push({ m: cur.reduce((a, i) => a | (1 << i), 0), t, ids: g.map(x => x.id) }); return; } for (let i = start; i < n; i++) { cur.push(i); combos(k, i + 1, cur); cur.pop(); } };
  if (n <= 22) for (const k of sizes) combos(k); void idx;
  groups.sort((a, b) => (b.t === 'pure') - (a.t === 'pure'));
  let steps = 0; const total = cards.reduce((a, x) => a + (isWild(x, wild) ? 0 : points(x)), 0);
  const go = (used, chosen, gi) => {
    if (++steps > 60000) return;
    const pure = chosen.filter(g => g.t === 'pure').length, runs = chosen.filter(g => g.t === 'pure' || g.t === 'run').length;
    if (pure >= needPure && runs >= needRuns) {
      let left = 0; cards.forEach((x, i) => { if (!(used & (1 << i)) && !isWild(x, wild)) left += points(x); });
      if (left < best.left) best = { left, melds: chosen.map(g => ({ t: g.t, ids: g.ids })), rest: cards.filter((_, i) => !(used & (1 << i))).map(x => x.id) };
    }
    for (let i = gi; i < groups.length; i++) if (!(groups[i].m & used)) { chosen.push(groups[i]); go(used | groups[i].m, chosen, i + 1); chosen.pop(); }
  };
  go(0, [], 0);
  if (best.left === Infinity) best = { left: Math.min(80, total), melds: [], rest: cards.map(x => x.id) };
  return best;
}

// a deal is finished: add up, decide the match. low: fewest points wins. target: the match also ends once someone reaches it.
// teams: seats p and p+2 share a score (winners lists both)
export function endDeal(g, got, { low = false, target = 0, teams = false, prize = 10 } = {}) {
  g.got = got; got.forEach((x, p) => { g.scores[p] += x; }); g.history.push({ round: g.round, got: got.slice() }); g.phase = 'over';
  const pick = a => a.indexOf(low ? Math.min(...a) : Math.max(...a));
  const done = g.round >= g.mode || (target > 0 && g.scores.some(s => s >= target));
  g.roundWinner = pick(got); g.over = done; g.winner = done ? pick(g.scores) : g.roundWinner;
  g.winners = teams ? [g.winner % 2, g.winner % 2 + 2] : [g.winner];
  g.gained = Math.max(0, Math.round(Math.abs(got[g.winner]))); g.prize = Math.max(10, Math.min(200, g.gained * prize));
}
export const fmt10 = t => (t < 0 ? '-' : '') + Math.floor(Math.abs(t) / 10) + (Math.abs(t) % 10 ? '.' + Math.abs(t) % 10 : '');
export const sign = x => (x > 0 ? '+' : '') + x;
