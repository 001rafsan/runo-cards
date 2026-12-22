// Bluff (ব্লাফ / চিটিং): put cards face down and say what they are. Anyone next in turn may call you a liar.
// The first to get rid of every card (and survive the call) wins the deal.
import { deck, sortHand, endDeal, bn, take, RANKS, RANK_BN } from './core.js';

const RN = v => RANK_BN[v] || bn(v);
export default {
  id: 'bluff', name: 'ব্লাফ', en: 'Bluff', min: 3, max: 6, def: 4, modes: [3, 5, 7, 10], mode: 5, unit: 'দান', cards: '৫২টি, সবার মধ্যে ভাগ।',
  short: 'উল্টো তাস ফেলো, মিথ্যা ধরো',
  rules: [
    ['তাস', '৩ থেকে ৬ জন, সব তাস ভাগ করে দেওয়া হয়।'],
    ['চাল', 'যে শুরু করে, সে একটা সংখ্যা বলে (যেমন "তিনটা সাত") আর ১ থেকে ৪টা তাস উল্টো করে পাইলে রাখে। সত্যি না মিথ্যা, কেউ দেখে না।'],
    ['পরের জন', 'পরের জন একই সংখ্যা বলে আরও তাস রাখতে পারে, পাস করতে পারে, অথবা আগের জনকে "মিথ্যা!" বলে ধরতে পারে।'],
    ['ধরা', 'ধরলে আগের জনের তাসগুলো খোলা হয়। মিথ্যা হলে সে পুরো পাইল তুলে নেয়, আর যে ধরেছে সে নতুন চাল দেয়। সত্যি হলে যে ধরেছে সে-ই পুরো পাইল নেয়, আর সত্যিবাদী নতুন চাল দেয়।'],
    ['পাস', 'সবাই পাস করে শেষ চাল যার, তার কাছে ফিরে এলে পাইল বাদ যায় আর সে নতুন সংখ্যা দিয়ে চাল দেয়।'],
    ['জয়', 'সব তাস শেষ করে পরের জনের ধরা থেকে বেঁচে গেলে দান জেতা। বাকিদের হাতে যত তাস, তত পয়েন্ট; সব দান শেষে কম পয়েন্ট যার, সে জেতে।'],
  ],
  start(g) {
    const d = deck(g.rnd); g.hands = Array.from({ length: g.n }, () => []); d.forEach((x, i) => g.hands[i % g.n].push(x)); g.hands.forEach(h => sortHand(h));
    Object.assign(g, { pile: [], claim: null, rank: null, passes: 0, phase: 'play', turn: (g.dealer + 1) % g.n, reveal: null, done: -1 });
  },
  hide(s) { if (s.phase !== 'over') s.pile = s.pile.length; return s; },
  next(g, p) { return (p + 1) % g.n; },
  act(g, p, a) {
    if (g.phase !== 'play' || g.turn !== p) return false;
    const h = g.hands[p];
    if (a.t === 'call') {
      if (!g.claim || g.claim.p === p) return false;
      const shown = g.pile.slice(-g.claim.n), lie = shown.some(x => x.v !== g.rank), loser = lie ? g.claim.p : p;
      g.reveal = { cards: shown, liar: g.claim.p, caller: p, lie, rank: g.rank };
      g.hands[loser].push(...g.pile); sortHand(g.hands[loser]); g.pile = [];
      if (!lie && g.done === g.claim.p) return this.win(g, g.claim.p); // told the truth with the last cards
      g.done = -1; g.claim = null; g.rank = null; g.passes = 0; g.turn = lie ? p : g.reveal.liar;
      if (!g.hands[g.turn].length) g.turn = this.next(g, g.turn);
      return { call: p, lie, took: loser };
    }
    if (g.done >= 0 && g.done !== p) return this.win(g, g.done); // nobody called the empty hand
    if (a.t === 'pass') {
      if (!g.claim) return false;
      g.passes++; g.turn = this.next(g, p);
      if (g.turn === g.claim.p) { g.pile = []; g.claim = null; g.rank = null; g.passes = 0; g.reveal = null; return { pass: p, cleared: true }; }
      return { pass: p };
    }
    if (a.t !== 'claim') return false;
    const ids = Array.isArray(a.ids) ? [...new Set(a.ids)] : [];
    if (ids.length < 1 || ids.length > 4 || !ids.every(id => h.some(x => x.id === id))) return false;
    if (!g.rank) { if (!RANKS.includes(a.rank)) return false; g.rank = a.rank; }
    for (const id of ids) g.pile.push(take(h, id));
    g.claim = { p, n: ids.length }; g.passes = 0; g.reveal = null;
    if (!h.length) g.done = p;
    g.turn = this.next(g, p); return { claim: p, n: ids.length, rank: g.rank };
  },
  win(g, w) { g.done = w; endDeal(g, g.hands.map((h, q) => q === w ? 0 : h.length), { low: true, prize: 2 }); g.turn = -1; return { win: w }; },
  think(g, p, rnd) {
    const h = g.hands[p], mine = v => h.filter(x => x.v === v);
    if (g.claim) {
      const have = mine(g.rank).length, impossible = have + g.claim.n > 4;
      if (impossible || g.done === g.claim.p || (g.claim.n >= 3 && rnd() < .35) || rnd() < .12) return { t: 'call' };
      if (have) return { t: 'claim', ids: mine(g.rank).slice(0, 4).map(x => x.id) };
      if (rnd() < .45 && h.length > 1) { const junk = h.slice().sort((a, b) => mine(a.v).length - mine(b.v).length)[0]; return { t: 'claim', ids: [junk.id] }; }
      return { t: 'pass' };
    }
    const groups = RANKS.map(v => mine(v)).filter(x => x.length).sort((a, b) => b.length - a.length);
    const pick = groups[0], extra = h.length > pick.length && rnd() < .3 ? h.find(x => x.v !== pick[0].v) : null;
    return { t: 'claim', rank: pick[0].v, ids: [...pick.slice(0, extra ? 3 : 4), ...(extra ? [extra] : [])].map(x => x.id) };
  },
  ui(s, me, local = {}) {
    const mine = s.turn === me && s.phase === 'play', hand = Array.isArray(s.hands[me]) ? s.hands[me] : [];
    const pile = typeof s.pile === 'number' ? s.pile : s.pile.length, rank = s.rank || local.rank;
    const buttons = [];
    if (mine && s.claim && s.claim.p !== me) buttons.push({ label: 'মিথ্যা!', a: { t: 'call' }, main: true });
    if (mine && s.claim) buttons.push({ label: 'পাস', a: { t: 'pass' } });
    if (mine && !s.rank) for (const v of RANKS) buttons.push({ label: RN(v), local: { rank: v }, on: local.rank === v });
    const r = s.reveal;
    return {
      title: `দান ${bn(s.round)}/${bn(s.mode)} · পাইলে ${bn(pile)}টা তাস${s.rank ? ` · চলছে: ${RN(s.rank)}` : ''}`,
      lines: [s.claim ? `শেষ চাল: ${bn(s.claim.n)}টা ${RN(s.rank)}` : '', r ? `${r.lie ? 'মিথ্যা ধরা পড়েছে!' : 'সত্যি ছিল!'} (${r.cards.map(x => x.v).join(' ')})` : ''].filter(Boolean),
      score: s.scores.map(x => bn(x)),
      seats: s.hands.map((h, q) => ({ badge: `${bn(Array.isArray(h) ? h.length : h)} তাস`, made: s.claim?.p === q })),
      prompt: !mine ? '' : !s.rank ? (rank ? `১-৪টা তাস বাছো, বলবে "${RN(rank)}"` : 'কোন সংখ্যা বলবে? বাছো') : `${RN(s.rank)} বলে তাস রাখো, পাস করো, না ধরবে?`,
      buttons, playable: [],
      pick: mine && rank ? { min: 1, max: 4, ids: hand.map(x => x.id), buttons: [{ label: `"${RN(rank)}" বলে রাখো`, t: 'claim', extra: s.rank ? {} : { rank } }] } : null,
    };
  },
  table: s => ({ trick: [], pile: Array.from({ length: Math.min(6, typeof s.pile === 'number' ? s.pile : s.pile.length) }, (_, i) => ({ id: 9000 + i, c: 'x', v: 'x' })) }),
  end: s => ({ rows: s.scores.map((x, p) => ({ p, sub: p === s.done ? 'সব তাস শেষ!' : `${bn(s.got[p])}টা তাস বাকি`, value: `+${bn(s.got[p])} = ${bn(x)}` })), goal: 'যার পয়েন্ট সবচেয়ে কম, সে এগিয়ে।' }),
};
