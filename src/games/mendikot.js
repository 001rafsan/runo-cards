// Mendikot (মেন্ডিকট): four players in two teams, 52 cards. Win the tens!
// The trump is "cut trump": the suit of the first card someone plays when they cannot follow becomes the trump.
import { deck, sortHand, endDeal, bn, SUIT_SIGN } from './core.js';
import { playCard, trickBot, follow, ledSuit } from './trick.js';

const team = p => p % 2;
export default {
  id: 'mendikot', name: 'মেন্ডিকট', en: 'Mendikot', min: 4, max: 4, def: 4, modes: [3, 5, 7, 10], mode: 5, unit: 'দান', cards: '৫২টি, প্রত্যেকে ১৩টি।', teams: true,
  short: 'দুই দল, ১০গুলো জেতো',
  rules: [
    ['দল', 'চারজন দুই দলে, মুখোমুখি দুজন এক দল। ৫২টি তাস, প্রত্যেকে ১৩টি।'],
    ['তুরুপ', 'শুরুতে তুরুপ নেই। প্রথম যে চলতি রং দিতে পারে না, সে যে তাস দেয় তার রং-ই তুরুপ হয়ে যায়।'],
    ['খেলা', 'চলতি রং থাকলে সেটাই দিতে হবে। তুরুপ ঠিক হওয়ার পর তুরুপ সবার ওপরে।'],
    ['জয়', 'যে দল ৩টা বা ৪টা ১০ জেতে, তারা দান জেতে। দুই দলেরই ২টা করে হলে যারা ৭টা বা বেশি পিঠ নেয় তারা জেতে।'],
    ['পয়েন্ট', 'দান জিতলে ১, চারটা ১০-ই জিতলে (মেন্ডিকট) ২, সব ১৩ পিঠ জিতলে ৩।'],
  ],
  start(g) {
    const d = deck(g.rnd); g.hands = [0, 1, 2, 3].map(p => sortHand(d.slice(p * 13, p * 13 + 13)));
    Object.assign(g, { trump: null, won: [0, 0, 0, 0], tens: [0, 0], trick: [], last: null, tricks: 0, phase: 'play', turn: (g.dealer + 1) % 4, result: '' });
  },
  act(g, p, a) {
    if (a.t !== 'play' || g.turn !== p || g.phase !== 'play') return false;
    const lead = ledSuit(g), card = g.hands[p].find(x => x.id === a.id);
    if (card && lead && !g.trump && card.c !== lead && !g.hands[p].some(x => x.c === lead)) g.trump = card.c; // the first cut sets the trump
    const res = playCard(g, p, a.id); if (!res) return false;
    if (res.took !== undefined) g.tens[team(res.took)] += res.trick.filter(t => t.card.v === '10').length;
    if (g.tricks === 13) {
      const tw = [g.won[0] + g.won[2], g.won[1] + g.won[3]], w = g.tens[0] > 2 ? 0 : g.tens[1] > 2 ? 1 : tw[0] >= 7 ? 0 : 1;
      const k = tw[w] === 13 ? 3 : g.tens[w] === 4 ? 2 : 1; g.result = k === 3 ? 'সব পিঠ!' : k === 2 ? 'মেন্ডিকট! চারটা ১০-ই' : `${bn(g.tens[w])}টা ১০`;
      endDeal(g, [0, 1, 2, 3].map(q => team(q) === w ? k : 0), { teams: true, prize: 25 });
      g.winners = [w, w + 2];
    }
    return res;
  },
  think(g, p) { return { t: 'play', id: trickBot({ ...g, teams: true }, p, { value: x => x.v === '10' ? 5 : 0 }) }; },
  ui(s, me) {
    const mine = s.turn === me && s.phase === 'play';
    return {
      title: `দান ${bn(s.round)}/${bn(s.mode)} · তুরুপ ${s.trump ? SUIT_SIGN[s.trump] : 'এখনো ঠিক হয়নি'}`,
      lines: [`১০: তোমরা ${bn(s.tens[team(me)])} · ওরা ${bn(s.tens[1 - team(me)])}`], score: s.scores.map(x => bn(x)),
      seats: [0, 1, 2, 3].map(p => ({ badge: `${bn(s.won[p])} পিঠ`, made: team(p) === team(me) })),
      prompt: mine ? 'তাস দাও' : '', buttons: [], playable: mine ? follow(s, me).map(x => x.id) : [], why: 'হাতে চলতি রং থাকলে সেটাই দিতে হবে',
    };
  },
  table: s => ({ trick: s.trick || [] }),
  end: s => ({ rows: [0, 1, 2, 3].map(p => ({ p, sub: `${bn(s.won[p])} পিঠ`, value: `+${bn(s.got[p])} = ${bn(s.scores[p])}` })), goal: s.result }),
};
