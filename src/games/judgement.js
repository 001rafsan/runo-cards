// Judgement (জাজমেন্ট): 3 to 6 players. Each deal has one card fewer; the trump turns ♠ ♦ ♣ ♥.
// Call exactly how many tricks you will take; the dealer may not make the calls add up to the cards in hand.
import { deck, sortHand, endDeal, bn, SUIT_SIGN } from './core.js';
import { playCard, trickBot, follow } from './trick.js';

const TRUMPS = ['s', 'd', 'c', 'h'];
const size = g => Math.max(1, Math.min(Math.floor(52 / g.n), g.mode - g.round + 1));
export default {
  id: 'judgement', name: 'জাজমেন্ট', en: 'Judgement', min: 3, max: 6, def: 4, modes: [3, 5, 7, 10], mode: 7, unit: 'দান', cards: '৫২টি; প্রথম দানে বাছা সংখ্যক তাস, প্রতি দানে একটা কম।',
  short: 'ঠিক যত পিঠ ডাকবে, ততই নিতে হবে',
  rules: [
    ['তাস', '৩ থেকে ৬ জন। প্রথম দানে যত দান বাছা হয়েছে তত তাস (সর্বোচ্চ যত দেওয়া যায়), প্রতি দানে একটা করে কম।'],
    ['তুরুপ', 'দান অনুযায়ী তুরুপ ঘোরে: ইস্কাপন, রুইতন, চিড়িতন, হরতন।'],
    ['ডাক', 'সবাই বলে ঠিক কতগুলো পিঠ নেবে (০ হতে পারে)। যে শেষে ডাকে সে এমন ডাক দিতে পারবে না যাতে সবার ডাক যোগ করলে হাতের তাসের সমান হয়।'],
    ['খেলা', 'চলতি রং থাকলে সেটাই দিতে হবে। তুরুপ সবার ওপরে।'],
    ['পয়েন্ট', 'ঠিক ডাকের সমান পিঠ নিলে ১০ + ডাক, না হলে ০।'],
    ['জয়', 'সব দান শেষে যার পয়েন্ট বেশি।'],
  ],
  start(g) {
    const k = size(g), d = deck(g.rnd); g.hands = Array.from({ length: g.n }, (_, p) => sortHand(d.slice(p * k, p * k + k)));
    Object.assign(g, { k, trump: TRUMPS[(g.round - 1) % 4], bids: Array(g.n).fill(null), won: Array(g.n).fill(0), trick: [], last: null, tricks: 0, phase: 'bid', turn: (g.dealer + 1) % g.n });
  },
  banned(g) { const left = g.bids.filter(b => b === null).length; if (left !== 1) return -1; return g.k - g.bids.reduce((a, b) => a + (b || 0), 0); },
  act(g, p, a) {
    if (g.turn !== p) return false;
    if (g.phase === 'bid') {
      const b = a.n | 0; if (a.t !== 'bid' || b < 0 || b > g.k || b === this.banned(g)) return false;
      g.bids[p] = b; g.turn = (p + 1) % g.n; if (g.bids.every(x => x !== null)) { g.phase = 'play'; g.turn = (g.dealer + 1) % g.n; }
      return { bid: b };
    }
    if (a.t !== 'play') return false;
    const res = playCard(g, p, a.id);
    if (res && g.tricks === g.k) endDeal(g, g.bids.map((b, q) => g.won[q] === b ? 10 + b : 0), { prize: 2 });
    return res;
  },
  think(g, p, rnd) {
    if (g.phase === 'bid') {
      const h = g.hands[p]; let e = 0; for (const x of h) { if (x.v === 'A') e += .9; else if (x.v === 'K') e += .55; else if (x.c === g.trump && ['Q', 'J', '10'].includes(x.v)) e += .45; else if (x.c === g.trump) e += .2; }
      let b = Math.max(0, Math.min(g.k, Math.round(e + (rnd() - .5) * .5))); if (b === this.banned(g)) b = b > 0 && rnd() < .5 ? b - 1 : Math.min(g.k, b + 1); if (b === this.banned(g)) b = Math.max(0, b - 1);
      return { t: 'bid', n: b };
    }
    return { t: 'play', id: trickBot(g, p, { wants: (g, p) => g.won[p] < g.bids[p] }) };
  },
  ui(s, me) {
    const mine = s.turn === me && s.phase !== 'over', ban = s.phase === 'bid' && mine ? this.banned(s) : -1;
    return {
      title: `দান ${bn(s.round)}/${bn(s.mode)} · ${bn(s.k)}টা তাস · তুরুপ ${SUIT_SIGN[s.trump]}`,
      lines: [`মোট ডাক ${bn(s.bids.reduce((a, b) => a + (b || 0), 0))}/${bn(s.k)}`], score: s.scores.map(x => bn(x)),
      seats: s.bids.map((b, p) => ({ badge: b === null ? (s.phase === 'bid' ? '…' : '') : `${bn(s.won[p])}/${bn(b)}`, made: b !== null && s.won[p] === b })),
      prompt: !mine ? '' : s.phase === 'bid' ? `ঠিক কতগুলো পিঠ নেবে?${ban >= 0 ? ` (${bn(ban)} বলা যাবে না)` : ''}` : 'তাস দাও',
      buttons: mine && s.phase === 'bid' ? Array.from({ length: s.k + 1 }, (_, b) => b).filter(b => b !== ban).map(b => ({ label: bn(b), a: { t: 'bid', n: b } })) : [],
      playable: mine && s.phase === 'play' ? follow(s, me).map(x => x.id) : [], why: 'হাতে চলতি রং থাকলে সেটাই দিতে হবে',
    };
  },
  table: s => ({ trick: s.trick || [] }),
  end: s => ({ rows: s.scores.map((x, p) => ({ p, sub: `ডাক ${bn(s.bids[p])} · পিঠ ${bn(s.won[p])}`, value: `+${bn(s.got[p])} = ${bn(x)}` })) }),
};
