// Donkey (গাধা): 3 to 6 players, all 52 cards dealt. Get rid of your cards; the last one holding cards is the donkey.
// Follow suit. If everyone follows, the trick is thrown away. If someone cannot follow, the trick stops at once
// and whoever played the highest card of the led suit picks the whole trick up into their hand.
import { deck, sortHand, endDeal, bn, take, RANKS, SUIT_SIGN } from './core.js';
import { ledSuit } from './trick.js';

const r = v => RANKS.indexOf(v);
const active = g => g.hands.map((h, p) => h.length ? p : -1).filter(p => p >= 0);
function nextIn(g, p) { for (let k = 1; k <= g.n; k++) { const q = (p + k) % g.n; if (g.hands[q].length && !g.trick.some(t => t.p === q)) return q; } return -1; }
export default {
  id: 'donkey', name: 'গাধা', en: 'Donkey', min: 3, max: 6, def: 4, modes: [3, 5, 7, 10], mode: 5, unit: 'দান', cards: '৫২টি, সবার মধ্যে ভাগ।',
  short: 'তাস শেষ করো, শেষজন গাধা',
  rules: [
    ['তাস', '৩ থেকে ৬ জন, সব তাস ভাগ করে দেওয়া হয়। ইস্কাপনের টেক্কা যার, সে প্রথম চাল দেয়।'],
    ['খেলা', 'চলতি রং থাকলে সেটাই দিতে হবে। সবাই একই রং দিলে পিঠটা বাদ যায়, আর যার তাস সবচেয়ে বড় সে পরের চাল দেয়।'],
    ['কাটা', 'কারো কাছে চলতি রং না থাকলে সে যেকোনো তাস দিয়ে কাটে। তখনই পিঠ থামে, আর চলতি রঙের সবচেয়ে বড় তাস যে দিয়েছে, পুরো পিঠটা তার হাতে যায়। সে-ই পরের চাল দেয়।'],
    ['শেষ', 'যার তাস শেষ, সে বেঁচে গেল। সবার শেষে যার হাতে তাস থাকে, সে গাধা।'],
    ['পয়েন্ট', 'প্রতি দানে গাধা ১ পয়েন্ট পায়। সব দান শেষে যার পয়েন্ট সবচেয়ে কম, সে জেতে।'],
  ],
  start(g) {
    const d = deck(g.rnd); g.hands = Array.from({ length: g.n }, () => []); d.forEach((x, i) => g.hands[i % g.n].push(x)); g.hands.forEach(h => sortHand(h));
    const first = g.hands.findIndex(h => h.some(x => x.c === 's' && x.v === 'A'));
    Object.assign(g, { trick: [], last: null, out: [], phase: 'play', turn: first, first: true, donkey: -1 });
  },
  legal(g, p) { const h = g.hands[p]; if (g.first) return h.filter(x => x.c === 's' && x.v === 'A'); const lead = ledSuit(g); if (!lead) return h.slice(); const f = h.filter(x => x.c === lead); return f.length ? f : h.slice(); },
  act(g, p, a) {
    if (a.t !== 'play' || g.phase !== 'play' || g.turn !== p || !this.legal(g, p).some(x => x.id === a.id)) return false;
    g.first = false; const lead = ledSuit(g), card = take(g.hands[p], a.id); g.trick.push({ p, card });
    const cut = !!lead && card.c !== lead;
    const best = () => g.trick.filter(t => t.card.c === g.trick[0].card.c).sort((x, y) => r(y.card.v) - r(x.card.v))[0].p;
    const others = nextIn(g, p);
    if (!cut && others >= 0) { g.turn = others; return { card }; }
    // the trick is over: thrown away if everyone followed, picked up on a cut
    const w = best(), cards = g.trick; g.last = { w, cards }; g.trick = [];
    if (cut) { g.hands[w].push(...cards.map(t => t.card)); sortHand(g.hands[w]); }
    g.hands.forEach((h, q) => { if (!h.length && !g.out.includes(q)) g.out.push(q); });
    const left = active(g);
    if (left.length <= 1) { g.donkey = left[0] ?? p; endDeal(g, g.hands.map((_, q) => q === g.donkey ? 1 : 0), { low: true, prize: 10 }); return { card, took: w, trick: cards, cut, pick: cut }; }
    g.turn = g.hands[w].length ? w : nextIn({ ...g, trick: [] }, w);
    return { card, took: w, trick: cards, cut, pick: cut, gone: !cut };
  },
  think(g, p) {
    const ok = this.legal(g, p), lead = ledSuit(g), h = g.hands[p];
    if (lead && !h.some(x => x.c === lead)) return { t: 'play', id: ok.slice().sort((a, b) => r(b.v) - r(a.v))[0].id }; // cut with the biggest card
    // following: duck under the current best so someone else picks up; lead the suit you are shortest in
    if (lead) { const top = Math.max(...g.trick.filter(t => t.card.c === lead).map(t => r(t.card.v))), under = ok.filter(x => r(x.v) < top); return { t: 'play', id: (under.length ? under.sort((a, b) => r(b.v) - r(a.v))[0] : ok.sort((a, b) => r(a.v) - r(b.v))[0]).id }; }
    const by = c => h.filter(x => x.c === c).length, short = ok.slice().sort((a, b) => by(a.c) - by(b.c) || r(a.v) - r(b.v)); return { t: 'play', id: short[0].id };
  },
  ui(s, me) {
    const mine = s.turn === me && s.phase === 'play', lead = s.trick?.[0]?.card.c;
    return {
      title: `দান ${bn(s.round)}/${bn(s.mode)}${lead ? ` · চলছে ${SUIT_SIGN[lead]}` : ''}`,
      lines: s.out.length ? [`বেঁচে গেছে: ${s.out.length}জন`] : [], score: s.scores.map(x => bn(x)),
      seats: s.hands.map((h, p) => ({ badge: s.out.includes(p) ? 'বেঁচে গেছে' : `${bn(Array.isArray(h) ? h.length : h)} তাস`, made: s.out.includes(p) })),
      prompt: mine ? (s.first ? 'ইস্কাপনের টেক্কা দিয়ে শুরু করো' : 'তাস দাও') : '', buttons: [],
      playable: mine ? this.legal(s, me).map(x => x.id) : [], why: 'হাতে চলতি রং থাকলে সেটাই দিতে হবে',
    };
  },
  table: s => ({ trick: s.trick || [] }),
  end: s => ({ rows: s.scores.map((x, p) => ({ p, sub: p === s.donkey ? 'গাধা!' : `${bn(s.out.indexOf(p) + 1)} নম্বরে বের`, value: `${bn(s.got[p])} = ${bn(x)}` })), goal: 'যার গাধা-পয়েন্ট সবচেয়ে কম, সে এগিয়ে।' }),
};
