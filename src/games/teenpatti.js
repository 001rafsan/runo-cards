// Three Cards (তিন তাস / Teen Patti): 2 to 6 players, three cards each, table chips (not coins) in the pot.
// Blind players bet the stake, those who have seen their cards bet double. Fold, call, raise or ask for a show.
import { deck, sortHand, endDeal, bn, setRank, cmpRank, SET_BN } from './core.js';

const BOOT = 10, CAP = 64 * BOOT;
const alive = g => g.status.map((x, p) => x !== 'packed' ? p : -1).filter(p => p >= 0);
const cost = (g, p) => (g.status[p] === 'seen' ? 2 : 1) * g.stake;
function nextLive(g, p) { do p = (p + 1) % g.n; while (g.status[p] === 'packed'); return p; }
function settle(g, winner, why) {
  const got = g.paid.map((x, p) => (p === winner ? g.pot : 0) - x);
  g.why = why; g.win = winner; endDeal(g, got, { prize: .2 }); g.turn = -1;
  return { win: winner, why };
}
function strength(h) { const r = setRank(h); return r[0] * 20 + (r[1] || 0); } // 20..132

export default {
  id: 'teenpatti', name: 'তিন তাস', en: '3 Cards', min: 2, max: 6, def: 4, modes: [3, 5, 7, 10], mode: 5, unit: 'দান', cards: '৫২টি, প্রত্যেকে ৩টি।',
  short: 'ব্লাইন্ড, দেখা, চাল, শো',
  rules: [
    ['শুরু', `প্রত্যেকে ${bn(BOOT)} চিপ পটে দেয় (বুট), তারপর ৩টা করে তাস। চিপগুলো টেবিলের চিপ, তোমার কয়েন না।`],
    ['ব্লাইন্ড আর দেখা', 'না দেখে খেললে (ব্লাইন্ড) চালে স্টেকের সমান দিতে হয়; তাস দেখলে দ্বিগুণ।'],
    ['চাল', '"চাল" মানে স্টেক দিয়ে থাকা, "বাড়াও" মানে স্টেক দ্বিগুণ করে দেওয়া, "প্যাক" মানে ছেড়ে দেওয়া।'],
    ['শো', `দুজন বাকি থাকলে দেখা খেলোয়াড় "শো" চাইতে পারে, তখন দুজনের তাস মেলানো হয়। পট ${bn(CAP)} হলে বাকি সবার শো হয়।`],
    ['তাসের মান', 'বড় থেকে ছোট: ট্রিও (তিনটা এক), রঙের রান, রান, এক রং, জোড়া, বড় তাস।'],
    ['জয়', 'শেষে যে টিকে থাকে বা শো-তে যার তাস বড়, পুরো পট তার। সব দান শেষে যার চিপ বেশি।'],
  ],
  start(g) {
    const d = deck(g.rnd); g.hands = Array.from({ length: g.n }, (_, p) => sortHand(d.slice(p * 3, p * 3 + 3)));
    Object.assign(g, { status: Array(g.n).fill('blind'), paid: Array(g.n).fill(BOOT), pot: BOOT * g.n, stake: BOOT, phase: 'bet', turn: (g.dealer + 1) % g.n, moves: 0, why: '', win: -1 });
  },
  hide(s, p, open) { if (!open && s.status[p] === 'blind') s.hands[p] = s.hands[p].length; },
  act(g, p, a) {
    if (g.phase !== 'bet' || g.turn !== p) return false;
    if (a.t === 'see') { if (g.status[p] !== 'blind') return false; g.status[p] = 'seen'; return { see: p }; } // seeing does not end the turn
    if (a.t === 'pack') {
      g.status[p] = 'packed'; const live = alive(g);
      if (live.length === 1) return settle(g, live[0], 'বাকিরা প্যাক করেছে');
      g.turn = nextLive(g, p); return { pack: p };
    }
    if (a.t === 'chaal' || a.t === 'raise') {
      if (a.t === 'raise') g.stake = Math.min(g.stake * 2, 16 * BOOT);
      const c = cost(g, p); g.paid[p] += c; g.pot += c; g.moves++;
      if (g.pot >= CAP || g.moves > 40) { // the pot is full: everyone still in shows
        const live = alive(g); let best = live[0]; for (const q of live) if (cmpRank(setRank(g.hands[q]), setRank(g.hands[best])) > 0) best = q;
        return settle(g, best, 'পট ভরে গেছে, সবার শো');
      }
      g.turn = nextLive(g, p); return { [a.t]: c };
    }
    if (a.t === 'show') {
      const live = alive(g); if (live.length !== 2 || g.status[p] !== 'seen') return false;
      const c = cost(g, p); g.paid[p] += c; g.pot += c; const o = live.find(q => q !== p);
      return settle(g, cmpRank(setRank(g.hands[p]), setRank(g.hands[o])) > 0 ? p : o, 'শো');
    }
    return false;
  },
  think(g, p, rnd) {
    const st = g.status[p], live = alive(g);
    if (st === 'blind') { if (g.moves >= g.n * (1 + rnd() * 2) || rnd() < .25) return { t: 'see' }; return { t: 'chaal' }; }
    const s = strength(g.hands[p]) + rnd() * 14;
    if (live.length === 2 && s > 62 && g.moves > 3) return { t: 'show' };
    if (s < 36 && g.stake > BOOT) return { t: 'pack' };
    if (s < 28 && rnd() < .5) return { t: 'pack' };
    if (s > 70 && g.stake < 4 * BOOT) return { t: 'raise' };
    return { t: 'chaal' };
  },
  ui(s, me) {
    const mine = s.turn === me && s.phase === 'bet', st = s.status[me], live = s.status.filter(x => x !== 'packed').length, c = (st === 'seen' ? 2 : 1) * s.stake;
    const buttons = !mine ? [] : [
      ...(st === 'blind' ? [{ label: 'তাস দেখো', a: { t: 'see' } }] : []),
      { label: `চাল ${bn(c)}`, a: { t: 'chaal' }, main: true }, { label: `বাড়াও ${bn(c * 2)}`, a: { t: 'raise' } },
      ...(live === 2 && st === 'seen' ? [{ label: 'শো', a: { t: 'show' } }] : []), { label: 'প্যাক', a: { t: 'pack' } }];
    const mineCards = Array.isArray(s.hands[me]) && s.hands[me].every(x => x.c !== 'x') ? s.hands[me] : null; // blind: only backs
    return {
      title: `দান ${bn(s.round)}/${bn(s.mode)} · পট ${bn(s.pot)} চিপ · স্টেক ${bn(s.stake)}`,
      lines: mineCards && s.phase === 'bet' ? [`তোমার তাস: ${SET_BN[setRank(mineCards)[0]]}`] : [],
      score: s.scores.map(x => bn(x)),
      seats: s.status.map((x, p) => ({ badge: { blind: 'ব্লাইন্ড', seen: 'দেখা', packed: 'প্যাক' }[x] + ` · ${bn(s.paid[p])}`, made: x !== 'packed' })),
      prompt: mine ? (st === 'blind' ? 'ব্লাইন্ড খেলো, নাকি তাস দেখবে?' : 'চাল দাও, বাড়াও, নাকি প্যাক?') : '', buttons, playable: [],
    };
  },
  table: () => ({ trick: [] }),
  end: s => ({ rows: s.scores.map((x, p) => ({ p, sub: `${SET_BN[setRank(s.hands[p])[0]]}${s.status[p] === 'packed' ? ' · প্যাক' : ''}`, value: `${s.got[p] >= 0 ? '+' : ''}${bn(s.got[p])} = ${bn(x)}` })),
    goal: `${s.why}। পট ছিল ${bn(s.pot)} চিপ।` }),
};
