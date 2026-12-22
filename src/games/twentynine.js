// 29 (টুয়েন্টি নাইন) and 28 (টুয়েন্টি এইট): four players in two teams (you and the one opposite), 32 cards.
// Rank J 9 A 10 K Q 8 7; points J 3, 9 2, A 1, 10 1 (28 in all). The highest caller picks a hidden trump.
import { deck, sortHand, endDeal, bn, SUIT_SIGN, SUIT_BN } from './core.js';
import { playCard, trickBot, ledSuit } from './trick.js';

export const ORDER = ['7', '8', 'Q', 'K', '10', 'A', '9', 'J'];
export const PTS = { J: 3, 9: 2, A: 1, 10: 1 };
const pts = x => PTS[x.v] || 0, team = p => p % 2;
const trumpNow = g => g.shown ? g.trump : null;
function legal(g, p) {
  const h = g.hands[p], lead = ledSuit(g); if (!lead) return h.slice();
  const f = h.filter(x => x.c === lead); if (f.length) return f;
  if (g.must === p && g.trump) { const t = h.filter(x => x.c === g.trump); if (t.length) return t; } // asked for the trump: must play one
  return h.slice();
}
function strength(h) { // a rough worth of a hand, for the bot's calls and its trump
  const by = c => h.filter(x => x.c === c); let best = null, bs = -1;
  for (const c of ['s', 'h', 'c', 'd']) { const s = by(c), v = s.length * 2 + s.reduce((a, x) => a + pts(x), 0); if (v > bs) { bs = v; best = c; } }
  return { suit: best, value: h.reduce((a, x) => a + pts(x) * 1.2, 0) + bs * .9 };
}

export default function twentynine({ id, name, en, minBid }) {
  return {
    id, name, en, min: 4, max: 4, def: 4, modes: [3, 5, 7, 10], mode: 5, unit: 'দান', cards: '৩২টি (৭ থেকে টেক্কা), প্রত্যেকে ৮টি।', teams: true,
    short: `দুই দল, লুকানো তুরুপ, ডাক ${bn(minBid)}–২৮`,
    rules: [
      ['দল', 'চারজন দুই দলে, মুখোমুখি দুজন এক দল। ৩২টি তাস (৭ থেকে টেক্কা)।'],
      ['তাসের মান', 'বড় থেকে ছোট: গোলাম, ৯, টেক্কা, ১০, সাহেব, বিবি, ৮, ৭। পয়েন্ট: গোলাম ৩, ৯ ২, টেক্কা ১, ১০ ১, মোট ২৮।'],
      ['ডাক', `প্রথমে সবাই ৪টা তাস পায়। একে একে ডাকো (${bn(minBid)} থেকে ২৮) বা পাস। সবচেয়ে বড় ডাক যার, সে নিজের হাতের একটা রং গোপনে তুরুপ বানায়। তারপর আরো ৪টা করে তাস।`],
      ['তুরুপ দেখানো', 'যার হাতে চলতি রং নেই, সে "তুরুপ দেখাও" চাপতে পারে। তুরুপ খোলার পর থেকে তুরুপ সবার ওপরে, আর যে দেখতে চেয়েছে তার হাতে তুরুপ থাকলে সেটাই দিতে হবে।'],
      ['জোড়া', 'তুরুপের সাহেব-বিবি এক হাতে থাকলে আর তুরুপ খুললে: ডাকা দলের হলে লক্ষ্য ৪ কমে, অন্য দলের হলে ৪ বাড়ে।'],
      ['পয়েন্ট', 'ডাকা দল লক্ষ্যের সমান বা বেশি পয়েন্ট তুললে দলের +১, না পারলে −১।'],
      ['জয়', 'সব দান শেষে যে দলের পয়েন্ট বেশি।'],
    ],
    start(g) {
      const d = deck(g.rnd, { ranks: ORDER });
      g.stock = d.slice(16); g.hands = [0, 1, 2, 3].map(p => sortHand(d.slice(p * 4, p * 4 + 4), ORDER));
      Object.assign(g, { bid: 0, bidder: -1, passed: [false, false, false, false], trump: null, shown: false, must: -1, pair: 0, target: 0, won: [0, 0, 0, 0], tpts: [0, 0], trick: [], last: null, tricks: 0, phase: 'bid', turn: (g.dealer + 1) % 4 });
    },
    hideMove: a => a.t === 'trump' ? { t: 'trump' } : a,
    hide(s, p, open) { if (!open && !s.shown && p !== s.bidder) s.trump = null; if (Array.isArray(s.stock)) s.stock = s.stock.length; },
    act(g, p, a) {
      if (g.turn !== p) return false;
      if (g.phase === 'bid' && (a.t === 'bid' || a.t === 'pass')) {
        if (a.t === 'bid') { const b = a.n | 0; if (b < Math.max(minBid, g.bid + 1) || b > 28) return false; g.bid = b; g.bidder = p; } else g.passed[p] = true;
        const live = [0, 1, 2, 3].filter(q => !g.passed[q]);
        if (live.length === 0) { g.bid = minBid; g.bidder = g.dealer; }
        if (live.length <= 1 && g.bidder >= 0) { g.phase = 'trump'; g.turn = g.bidder; return { [a.t]: a.n | 0 }; }
        do g.turn = (g.turn + 1) % 4; while (g.passed[g.turn]);
        return { [a.t]: a.n | 0 };
      }
      if (g.phase === 'trump' && a.t === 'trump') {
        if (!g.hands[p].some(x => x.c === a.c)) return false;
        g.trump = a.c; g.target = g.bid;
        g.hands.forEach((h, q) => { h.push(...g.stock.slice(q * 4, q * 4 + 4)); sortHand(h, ORDER); }); g.stock = [];
        const k = g.hands.findIndex(h => h.some(x => x.c === g.trump && x.v === 'K') && h.some(x => x.c === g.trump && x.v === 'Q'));
        g.pairAt = k; g.phase = 'play'; g.turn = (g.dealer + 1) % 4; return { trump: true };
      }
      if (g.phase !== 'play') return false;
      if (a.t === 'reveal') {
        const lead = ledSuit(g); if (g.shown || !lead || g.hands[p].some(x => x.c === lead)) return false;
        g.shown = true; g.must = p;
        if (g.pairAt >= 0) { g.pair = team(g.pairAt) === team(g.bidder) ? -4 : 4; g.target = Math.max(minBid - 2, Math.min(28, g.bid + g.pair)); }
        return { reveal: g.trump, pair: g.pair };
      }
      if (a.t !== 'play') return false;
      const res = playCard(g, p, a.id, { legal, trump: trumpNow, order: ORDER });
      if (!res) return false;
      if (res.took !== undefined) { g.must = -1; g.tpts[team(res.took)] += res.trick.reduce((s, t) => s + pts(t.card), 0); }
      if (g.tricks === 8) {
        const made = g.tpts[team(g.bidder)] >= g.target, d = made ? 1 : -1;
        endDeal(g, [0, 1, 2, 3].map(q => team(q) === team(g.bidder) ? d : 0), { teams: true, prize: 30 });
        if (g.winners) g.winners = made ? [g.bidder % 2, g.bidder % 2 + 2] : [(g.bidder + 1) % 2, (g.bidder + 1) % 2 + 2];
      }
      return res;
    },
    think(g, p, rnd) {
      if (g.phase === 'bid') { const v = strength(g.hands[p]).value * 1.6 + minBid - 1 + rnd() * 2, next = Math.max(minBid, g.bid + 1); return next <= Math.min(28, v) && !(g.bidder >= 0 && team(g.bidder) === team(p) && g.bid >= minBid + 2) ? { t: 'bid', n: next } : { t: 'pass' }; }
      if (g.phase === 'trump') return { t: 'trump', c: strength(g.hands[p]).suit };
      const lead = ledSuit(g);
      if (!g.shown && lead && !g.hands[p].some(x => x.c === lead) && g.trick.some(t => team(t.p) !== team(p)) && g.trick.reduce((a, t) => a + pts(t.card), 0) >= 1 && rnd() < .8) return { t: 'reveal' };
      return { t: 'play', id: trickBot({ ...g, teams: true }, p, { legal, trump: trumpNow, order: ORDER, value: pts }) };
    },
    ui(s, me) {
      const mine = s.turn === me && s.phase !== 'over', lead = s.trick?.[0]?.card.c, hand = Array.isArray(s.hands[me]) ? s.hands[me] : [];
      const tr = s.shown || s.bidder === me ? (s.trump ? SUIT_SIGN[s.trump] : '') : s.bidder >= 0 ? '?' : '';
      const buttons = [];
      if (mine && s.phase === 'bid') { buttons.push({ label: 'পাস', a: { t: 'pass' } }); for (let b = Math.max(minBid, s.bid + 1); b <= 28; b++) buttons.push({ label: bn(b), a: { t: 'bid', n: b } }); }
      if (mine && s.phase === 'trump') for (const c of ['s', 'h', 'c', 'd']) if (hand.some(x => x.c === c)) buttons.push({ label: `${SUIT_SIGN[c]} ${SUIT_BN[c]}`, a: { t: 'trump', c }, main: true });
      if (mine && s.phase === 'play' && !s.shown && lead && !hand.some(x => x.c === lead)) buttons.push({ label: 'তুরুপ দেখাও', a: { t: 'reveal' }, main: true });
      return {
        title: `দান ${bn(s.round)}/${bn(s.mode)}${s.bidder >= 0 ? ` · ডাক ${bn(s.bid)}${s.target && s.target !== s.bid ? `→${bn(s.target)}` : ''}` : ''}${tr ? ` · তুরুপ ${tr}` : ''}`,
        lines: s.phase === 'play' || s.phase === 'over' ? [`দলের পয়েন্ট: তোমরা ${bn(s.tpts[team(me)])} · ওরা ${bn(s.tpts[1 - team(me)])}`] : [],
        score: s.scores.map(x => bn(x)),
        seats: [0, 1, 2, 3].map(q => ({ badge: q === s.bidder ? `ডাক ${bn(s.bid)}` : s.phase === 'bid' && s.passed[q] ? 'পাস' : s.phase === 'play' ? `${bn(s.won[q])} পিঠ` : '', made: team(q) === team(me) })),
        prompt: !mine ? '' : s.phase === 'bid' ? 'ডাকো বা পাস দাও' : s.phase === 'trump' ? 'গোপনে তুরুপ বাছো' : s.must === me ? 'তুরুপ খুলেছে, তুরুপ থাকলে সেটাই দাও' : 'তাস দাও',
        buttons, playable: mine && s.phase === 'play' ? legal(s, me).map(x => x.id) : [],
        why: 'হাতে চলতি রং থাকলে সেটাই দিতে হবে',
      };
    },
    table: s => ({ trick: s.trick || [] }),
    end: s => ({ rows: [0, 1, 2, 3].map(p => ({ p, sub: `${team(p) === team(s.bidder) ? 'ডাকা দল' : 'অন্য দল'} · ${bn(s.won[p])} পিঠ`, value: `${s.got[p] > 0 ? '+' : ''}${bn(s.got[p])} = ${bn(s.scores[p])}` })),
      goal: `ডাকা দলের লক্ষ্য ${bn(s.target)}, পেয়েছে ${bn(s.tpts[team(s.bidder)])} পয়েন্ট। তুরুপ ছিল ${SUIT_BN[s.trump] || ''}।` }),
  };
}
