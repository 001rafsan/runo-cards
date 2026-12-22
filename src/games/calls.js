// Call Bridge (কল ব্রিজ) and Call Break (কল ব্রেক): four players, 52 cards, spades always trump, call your tricks.
// Call Break adds the hard rules: beat the trick if you can, trump when out of the suit, over-trump when you can.
import { deck, sortHand, RANKS, endDeal, fmt10, bn, SUIT_SIGN } from './core.js';
import { playCard, trickBot, bestOf, ledSuit } from './trick.js';

const r = v => RANKS.indexOf(v);
export const points = (bid, won) => won >= bid ? bid * 10 + (won - bid) : -bid * 10; // tenths
// tricks a hand should take: aces, guarded kings and queens, long spades, short side suits
export function estimate(h) {
  let t = 0; const by = c => h.filter(x => x.c === c), sp = by('s');
  for (const c of ['s', 'h', 'c', 'd']) {
    const s = by(c), has = v => s.some(x => x.v === v), n = s.length;
    if (has('A')) t += c === 's' ? 1 : .95; if (has('K') && n >= 2) t += c === 's' ? .9 : .7; if (has('Q') && n >= 3) t += c === 's' ? .7 : .35;
    if (c !== 's' && n <= 1 && sp.length >= 3) t += n ? .45 : .8;
  }
  return t + Math.max(0, sp.length - 3) * .75 + (sp.some(x => x.v === 'J') && sp.length >= 4 ? .3 : 0);
}
function hardLegal(g, p) {
  const h = g.hands[p], lead = ledSuit(g); if (!lead) return h.slice();
  const best = bestOf(g.trick, 's').card, f = h.filter(x => x.c === lead);
  if (f.length) { if (best.c === 's' && lead !== 's') return f; const hi = f.filter(x => r(x.v) > r(best.v)); return hi.length ? hi : f; }
  const sp = h.filter(x => x.c === 's'); if (!sp.length) return h.slice();
  if (best.c !== 's') return sp; const hi = sp.filter(x => r(x.v) > r(best.v)); return hi.length ? hi : h.slice();
}
const softLegal = (g, p) => { const h = g.hands[p], lead = ledSuit(g); if (!lead) return h.slice(); const f = h.filter(x => x.c === lead); return f.length ? f : h.slice(); };

export default function calls({ id, name, en, hard }) {
  const legal = hard ? hardLegal : softLegal, MAX = 8;
  return {
    id, name, en, min: 4, max: 4, def: 4, modes: [3, 5, 7, 10], mode: 5, unit: 'রাউন্ড', cards: '৫২টি, প্রত্যেকে ১৩টি করে।',
    short: hard ? 'বড় তাস দিতেই হবে, কাটতেই হবে' : 'ডাকো, পিঠ তোলো, ইস্কাপন তুরুপ',
    rules: [
      ['তাস', '৫২টি তাস, চারজন, প্রত্যেকে ১৩টি। কারো হাতে একটাও ইস্কাপন না থাকলে আবার বাটা হয়।'],
      ['ডাক', 'বাটার পর একে একে সবাই বলে কত পিঠ তুলবে, ১ থেকে ৮।'],
      ['খেলা', 'যে রং চালা হয় হাতে থাকলে সেটাই দিতে হবে। ইস্কাপন সবসময় তুরুপ, সবচেয়ে বড় ইস্কাপন বা চলতি রঙের সবচেয়ে বড় তাস পিঠ জেতে।'],
      ...(hard ? [['কড়া নিয়ম', 'চলতি রঙে পারলে আগের চেয়ে বড় তাস দিতে হবে। রং না থাকলে ইস্কাপন দিয়ে কাটতেই হবে, পারলে আগের ইস্কাপনের চেয়ে বড়টা দিয়ে।']] : [['কাটা', 'রং না থাকলে যেকোনো তাস দেওয়া যায়, চাইলে ইস্কাপন দিয়ে কাটো।']]),
      ['পয়েন্ট', 'ডাকের সমান বা বেশি পিঠ পেলে ডাকের সমান পয়েন্ট, বাড়তি প্রতি পিঠে ০.১। কম পেলে পুরো ডাক মাইনাস।'],
      ['জয়', 'সব রাউন্ড শেষে যার পয়েন্ট সবচেয়ে বেশি।'],
    ],
    fmt: fmt10,
    start(g) {
      for (;;) { const d = deck(g.rnd); g.hands = [0, 1, 2, 3].map(p => sortHand(d.slice(p * 13, p * 13 + 13))); if (g.hands.every(h => h.some(x => x.c === 's'))) break; }
      Object.assign(g, { bids: [null, null, null, null], won: [0, 0, 0, 0], trick: [], last: null, tricks: 0, trump: 's', phase: 'bid', turn: (g.dealer + 1) % 4 });
    },
    act(g, p, a) {
      if (a.t === 'bid') {
        const b = a.n | 0; if (g.phase !== 'bid' || g.turn !== p || b < 1 || b > MAX) return false;
        g.bids[p] = b; g.turn = (p + 1) % 4; if (g.bids.every(x => x !== null)) { g.phase = 'play'; g.turn = (g.dealer + 1) % 4; }
        return { bid: b };
      }
      if (a.t !== 'play') return false;
      const res = playCard(g, p, a.id, { legal, trump: () => 's' });
      if (res && g.tricks === 13) endDeal(g, g.bids.map((b, q) => points(b, g.won[q])), { prize: .4 });
      return res;
    },
    think(g, p, rnd) {
      if (g.phase === 'bid') return { t: 'bid', n: Math.max(1, Math.min(MAX, Math.round(estimate(g.hands[p]) * 1.18 + .1 + (rnd() - .5) * .4))) };
      return { t: 'play', id: trickBot(g, p, { legal, trump: () => 's', wants: (g, p) => g.won[p] < g.bids[p] }) };
    },
    ui(s, me) {
      const mine = s.turn === me && s.phase !== 'over', lead = s.trick[0]?.card.c;
      const tip = Array.isArray(s.hands[me]) ? Math.max(1, Math.min(MAX, Math.round(estimate(s.hands[me]) * 1.18 + .1))) : 3;
      return {
        title: `রাউন্ড ${bn(s.round)}/${bn(s.mode)} · তুরুপ ♠${lead ? ` · চলছে ${SUIT_SIGN[lead]}` : ''}`,
        score: s.scores.map(x => bn(fmt10(x))),
        seats: s.bids.map((b, p) => ({ badge: b === null ? (s.phase === 'bid' ? '…' : '') : `${bn(s.won[p])}/${bn(b)}`, made: b !== null && s.won[p] >= b })),
        prompt: !mine ? '' : s.phase === 'bid' ? `কত পিঠ ডাকবে? হাত দেখে ${bn(tip)} মনে হচ্ছে` : 'তাস দাও',
        buttons: mine && s.phase === 'bid' ? Array.from({ length: MAX }, (_, i) => ({ label: bn(i + 1), a: { t: 'bid', n: i + 1 }, main: i + 1 === tip })) : [],
        playable: mine && s.phase === 'play' ? legal(s, me).map(x => x.id) : [],
        why: hard ? 'চলতি রং থাকলে সেটাই, পারলে বড়টা; না থাকলে ইস্কাপন' : 'হাতে চলতি রং থাকলে সেটাই দিতে হবে',
      };
    },
    table: s => ({ trick: s.trick }),
    end: s => ({ rows: s.scores.map((x, p) => ({ p, sub: `ডাক ${bn(s.bids[p])} · পিঠ ${bn(s.won[p])}`, value: `${s.got[p] >= 0 ? '+' : ''}${bn(fmt10(s.got[p]))} = ${bn(fmt10(x))}` })) }),
  };
}
