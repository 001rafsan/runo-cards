// 3-2-5 (তিন-দুই-পাঁচ) for three players and 7-8 (সাত-আট) for two: fixed trick targets, 30 cards (7 to A, without 7♣ 7♦).
// The seat with the biggest target picks the trump after seeing its first five cards.
import { deck, sortHand, endDeal, bn, SUIT_SIGN, SUIT_BN } from './core.js';
import { playCard, trickBot, follow } from './trick.js';

const RANKS = ['7', '8', '9', '10', 'J', 'Q', 'K', 'A'];
export default function targets({ id, name, en, n, goals }) {
  const per = 30 / n; // cards each
  // goals by seat after the dealer: the first gets the biggest target
  const goalOf = (g, p) => goals[(p - g.dealer - 1 + n) % n];
  return {
    id, name, en, min: n, max: n, def: n, modes: [3, 5, 7, 10], mode: 5, unit: 'দান', cards: `৩০টি (৭ থেকে টেক্কা, ৭♣ ৭♦ বাদে), প্রত্যেকে ${bn(per)}টি।`,
    short: `লক্ষ্য ${goals.map(bn).join('-')} পিঠ`,
    rules: [
      ['তাস', `${bn(n)} জন, ৩০টি তাস (৭ থেকে টেক্কা, চিড়িতন আর রুইতনের ৭ বাদ), প্রত্যেকে ${bn(per)}টি।`],
      ['লক্ষ্য', `বাটার পরের জন ${bn(goals[0])} পিঠ, ${goals.slice(1).map((x, i) => `তারপরের জন ${bn(x)}`).join(', ')} পিঠ তুলতে হবে। প্রতি দানে বাটার লোক বদলায়।`],
      ['তুরুপ', `যার লক্ষ্য ${bn(goals[0])}, সে প্রথম ৫টা তাস দেখে তুরুপ বাছে, তারপর বাকি তাস আসে। সে-ই প্রথম চাল দেয়।`],
      ['খেলা', 'চলতি রং থাকলে সেটাই দিতে হবে, না থাকলে যেকোনো তাস। তুরুপ সবার ওপরে।'],
      ['পয়েন্ট', 'লক্ষ্যের চেয়ে যত পিঠ বেশি তত পয়েন্ট যোগ, কম হলে তত বিয়োগ।'],
      ['জয়', 'সব দান শেষে যার পয়েন্ট বেশি।'],
    ],
    start(g) {
      const d = deck(g.rnd, { ranks: RANKS, drop: ['c7', 'd7'] }), chooser = (g.dealer + 1) % n;
      g.stock = d.slice(5 * n); g.hands = Array.from({ length: n }, (_, p) => sortHand(d.slice(p * 5, p * 5 + 5), RANKS));
      Object.assign(g, { goal: Array.from({ length: n }, (_, p) => goalOf(g, p)), won: Array(n).fill(0), trick: [], last: null, tricks: 0, trump: null, phase: 'trump', turn: chooser });
    },
    hide(s) { if (Array.isArray(s.stock)) s.stock = s.stock.length; },
    act(g, p, a) {
      if (g.turn !== p) return false;
      if (g.phase === 'trump') {
        if (a.t !== 'trump' || !['s', 'h', 'c', 'd'].includes(a.c)) return false;
        g.trump = a.c; g.hands.forEach((h, q) => { h.push(...g.stock.slice(q * (per - 5), (q + 1) * (per - 5))); sortHand(h, RANKS); }); g.stock = [];
        g.phase = 'play'; return { trump: a.c };
      }
      if (a.t !== 'play') return false;
      const res = playCard(g, p, a.id, { order: RANKS });
      if (res && g.tricks === per) endDeal(g, g.won.map((w, q) => w - g.goal[q]), { prize: 10 });
      return res;
    },
    think(g, p) {
      if (g.phase === 'trump') { const h = g.hands[p], score = c => h.filter(x => x.c === c).reduce((a, x) => a + 1 + RANKS.indexOf(x.v) / 4, 0); return { t: 'trump', c: ['s', 'h', 'c', 'd'].sort((a, b) => score(b) - score(a))[0] }; }
      return { t: 'play', id: trickBot(g, p, { order: RANKS, wants: (g, p) => g.won[p] < g.goal[p] + 1 }) };
    },
    ui(s, me) {
      const mine = s.turn === me && s.phase !== 'over';
      return {
        title: `দান ${bn(s.round)}/${bn(s.mode)}${s.trump ? ` · তুরুপ ${SUIT_SIGN[s.trump]}` : ''}`,
        lines: [`তোমার লক্ষ্য ${bn(s.goal[me])} পিঠ`], score: s.scores.map(x => bn(x)),
        seats: s.goal.map((x, p) => ({ badge: `${bn(s.won[p])}/${bn(x)}`, made: s.won[p] >= x })),
        prompt: !mine ? '' : s.phase === 'trump' ? 'প্রথম ৫টা তাস দেখে তুরুপ বাছো' : 'তাস দাও',
        buttons: mine && s.phase === 'trump' ? ['s', 'h', 'c', 'd'].map(c => ({ label: `${SUIT_SIGN[c]} ${SUIT_BN[c]}`, a: { t: 'trump', c } })) : [],
        playable: mine && s.phase === 'play' ? follow(s, me).map(x => x.id) : [], why: 'হাতে চলতি রং থাকলে সেটাই দিতে হবে',
      };
    },
    table: s => ({ trick: s.trick || [] }),
    end: s => ({ rows: s.scores.map((x, p) => ({ p, sub: `লক্ষ্য ${bn(s.goal[p])} · পিঠ ${bn(s.won[p])}`, value: `${s.got[p] >= 0 ? '+' : ''}${bn(s.got[p])} = ${bn(x)}` })) }),
  };
}
