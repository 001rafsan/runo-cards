// Rummy (রামি, 13 cards) and Marriage (ম্যারেজ, 21 cards, simplified). Draw from the deck or the open pile, then throw one card away.
// Make melds: runs of one suit (pure = no wild card) and sets of one rank. A turned-up card's rank is wild, and so are printed jokers.
import { deck, sortHand, endDeal, bn, short, take, isWild, points, bestMelds } from './core.js';

const RV = v => ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'].indexOf(v);
export default function rummy({ id, name, en, marriage }) {
  const K = marriage ? 21 : 13, CAP = marriage ? 100 : 80;
  const need = marriage ? { needPure: 3, needRuns: 3, sizes: [3] } : { needPure: 1, needRuns: 2, sizes: [3, 4, 5] };
  const memo = { key: '' };
  const valid = (hand, wild) => { const b = bestMelds(hand, wild, need); return b.left === 0 && b.melds.length > 0 ? b : null; };
  // a quick measure of how useful a card is in a hand: near neighbours in its suit and others of its rank
  const links = (h, x, wild) => isWild(x, wild) ? 9 : h.reduce((a, y) => a + (y === x ? 0 : isWild(y, wild) ? .6 : y.v === x.v && y.c !== x.c ? 1 : y.c === x.c && Math.abs(RV(y.v) - RV(x.v)) === 1 ? 1.2 : y.c === x.c && Math.abs(RV(y.v) - RV(x.v)) === 2 ? .5 : 0), 0);
  // the card to discard so that the remaining hand declares (or null)
  function finisher(h, wild, avoid) {
    const b = bestMelds(h, wild, need); if (b.rest.length > 2) return null;
    for (const id of b.rest.length ? b.rest : h.map(x => x.id)) { if (id === avoid) continue; if (valid(h.filter(x => x.id !== id), wild)) return id; }
    return null;
  }
  return {
    id, name, en, min: 2, max: marriage ? 5 : 6, def: marriage ? 3 : 4, modes: [3, 5, 7, 10], mode: 5, unit: 'দান',
    cards: marriage ? '৩ প্যাকেট তাস (১৫৬টি), প্রত্যেকে ২১টি।' : '২ প্যাকেট তাস আর ৪টা জোকার, প্রত্যেকে ১৩টি।',
    short: marriage ? '২১ তাসে ৭টা মেল্ড, ৩টা খাঁটি রান' : '১৩ তাসে রান আর সেট সাজাও',
    rules: [
      ['তাস', marriage ? 'তিন প্যাকেট তাস, ২ থেকে ৫ জন, প্রত্যেকে ২১টি।' : 'দুই প্যাকেট তাস আর ৪টা জোকার, ২ থেকে ৬ জন, প্রত্যেকে ১৩টি।'],
      ['জোকার', 'বাটার পর একটা তাস উল্টে রাখা হয়: ওই সংখ্যার সব তাস জোকার (ওয়াইল্ড), যেকোনো তাসের বদলে বসে।' + (marriage ? '' : ' ছাপা জোকারও ওয়াইল্ড।')],
      ['পালা', 'নিজের পালায় ডেক থেকে বা খোলা পাইল থেকে একটা তাস নাও, তারপর একটা তাস ফেলো। পাইল থেকে নেওয়া তাসটাই আবার ফেলা যায় না।'],
      ['মেল্ড', 'রান: একই রঙের পরপর ৩ বা বেশি তাস (A-2-3 বা Q-K-A চলে)। জোকার ছাড়া রান হলো খাঁটি রান। সেট: একই সংখ্যার ৩-৪টা আলাদা রঙের তাস।'],
      ['ডিক্লেয়ার', marriage ? 'একটা তাস ফেলে বাকি ২১টা দিয়ে ৩ তাসের ৭টা মেল্ড হলে ডিক্লেয়ার করো; অন্তত ৩টা খাঁটি রান লাগবে। (আসল ম্যারেজের ছোট রূপ।)' : 'একটা তাস ফেলে বাকি ১৩টা সব মেল্ডে বসলে ডিক্লেয়ার করো। অন্তত ২টা রান লাগবে, তার একটা খাঁটি।'],
      ['ড্রপ', `তাস টানার আগে ড্রপ করা যায়: প্রথম পালায় ২০, পরে ৪০ পয়েন্ট।`],
      ['পয়েন্ট', `যে ডিক্লেয়ার করে সে ০ পায়, বাকিরা মেল্ডে না বসা তাসের পয়েন্ট (ছবি আর টেক্কা ১০, জোকার ০), সর্বোচ্চ ${bn(CAP)}। সব দান শেষে যার পয়েন্ট সবচেয়ে কম, সে জেতে।`],
    ],
    start(g) {
      const d = deck(g.rnd, marriage ? { decks: 3 } : { decks: 2, jokers: 2 });
      g.hands = Array.from({ length: g.n }, (_, p) => sortHand(d.slice(p * K, p * K + K)));
      let rest = d.slice(g.n * K), cut = rest.shift(); while (cut.c === 'j') { rest.push(cut); cut = rest.shift(); }
      Object.assign(g, { deck: rest, pile: [rest.shift()], cut, wild: cut.v, phase: 'draw', turn: (g.dealer + 1) % g.n, dropped: Array(g.n).fill(0), moves: Array(g.n).fill(0), picked: null, melds: null, declarer: -1, shuffles: 0 });
    },
    act(g, p, a) {
      if (g.turn !== p || (g.phase !== 'draw' && g.phase !== 'discard')) return false;
      const h = g.hands[p];
      if (g.phase === 'draw') {
        if (a.t === 'drop') { g.dropped[p] = g.moves[p] ? 40 : 20; this.pass(g, p); return { drop: p }; }
        if (a.t !== 'draw') return false;
        let card;
        if (a.from === 'pile') { if (!g.pile.length) return false; card = g.pile.pop(); g.picked = card.id; }
        else { if (!g.deck.length) { if (++g.shuffles > 2) { this.finish(g, -1, null); return { draw: 'deck', stuck: true }; } const top = g.pile.pop(); g.deck = g.pile; g.pile = [top]; for (let i = g.deck.length - 1; i > 0; i--) { const j = Math.floor(g.rnd() * (i + 1)); [g.deck[i], g.deck[j]] = [g.deck[j], g.deck[i]]; } }
          if (!g.deck.length) return false; card = g.deck.shift(); g.picked = null; }
        h.push(card); g.phase = 'discard'; return { draw: a.from === 'pile' ? 'pile' : 'deck', card: a.from === 'pile' ? card : undefined };
      }
      if ((a.t !== 'discard' && a.t !== 'declare') || a.id === g.picked || !h.some(x => x.id === a.id)) return false;
      if (a.t === 'declare') { const left = h.filter(x => x.id !== a.id); const m = valid(left, g.wild); if (!m) return false; g.pile.push(take(h, a.id)); return this.finish(g, p, m); }
      const card = take(h, a.id); g.pile.push(card); g.moves[p]++; this.pass(g, p); return { discard: card };
    },
    pass(g, p) {
      const live = [...Array(g.n).keys()].filter(q => !g.dropped[q]);
      if (live.length === 1) return this.finish(g, live[0], { melds: [], left: 0 });
      let q = p; do q = (q + 1) % g.n; while (g.dropped[q]); g.turn = q; g.phase = 'draw'; g.picked = null;
    },
    finish(g, w, m) {
      // w < 0: the deck ran out too often, nobody declared; everyone counts what is left
      g.declarer = w; g.melds = g.hands.map((h, q) => q === w ? m.melds : bestMelds(h, g.wild, need).melds);
      const got = g.hands.map((h, q) => q === w ? 0 : g.dropped[q] ? g.dropped[q] : Math.min(CAP, bestMelds(h, g.wild, need).left));
      endDeal(g, got, { low: true, prize: 1 }); g.turn = -1; return { declare: w };
    },
    think(g, p, rnd) {
      const h = g.hands[p], top = g.pile.at(-1);
      if (g.phase === 'draw') {
        if (!g.moves[p] && rnd() < .04 && h.filter(x => links(h, x, g.wild) < .5).length > K * .6) return { t: 'drop' };
        if (!top) return { t: 'draw', from: 'deck' };
        if (isWild(top, g.wild)) return { t: 'draw', from: 'pile' };
        const before = bestMelds(h, g.wild, need), after = bestMelds([...h, top], g.wild, need);
        return { t: 'draw', from: after.rest.length <= before.rest.length && after.left < before.left + points(top) - 2 ? 'pile' : 'deck' };
      }
      const fin = finisher(h, g.wild, g.picked); if (fin !== null) return { t: 'declare', id: fin };
      const b = bestMelds(h, g.wild, need), loose = h.filter(x => b.rest.includes(x.id) && x.id !== g.picked && !isWild(x, g.wild));
      const cands = loose.length ? loose : h.filter(x => x.id !== g.picked && !isWild(x, g.wild));
      const worst = (cands.length ? cands : h.filter(x => x.id !== g.picked)).map(x => [x, links(h, x, g.wild) * 10 - points(x) * .4 + rnd() * .5]).sort((a, b) => a[1] - b[1])[0][0];
      return { t: 'discard', id: worst.id };
    },
    ui(s, me, local = {}) {
      const mine = s.turn === me, hand = Array.isArray(s.hands[me]) ? s.hands[me] : [], top = s.pile?.at(-1);
      // the meld search is slow for 22 cards; the screen asks often, so remember the last hand
      const key = hand.map(x => x.id).join() + s.wild + s.picked + s.phase + mine;
      if (memo.key !== key) { memo.key = key; memo.b = hand.length ? bestMelds(hand, s.wild, need) : { melds: [], rest: [] }; memo.fin = mine && s.phase === 'discard' ? finisher(hand, s.wild, s.picked) : null; }
      const b = memo.b, fin = local.declare !== false ? memo.fin : null;
      const kind = { pure: 'খাঁটি রান', run: 'রান', set: 'সেট', trial: 'সেট' };
      const buttons = [];
      if (mine && s.phase === 'draw') { buttons.push({ label: 'ডেক থেকে নাও', a: { t: 'draw', from: 'deck' }, main: true }); if (top) buttons.push({ label: `পাইল থেকে ${short(top)}`, a: { t: 'draw', from: 'pile' } }); buttons.push({ label: `ড্রপ (${bn(s.moves[me] ? 40 : 20)})`, a: { t: 'drop' } }); }
      if (fin !== null) buttons.push({ label: `ডিক্লেয়ার (${short(hand.find(x => x.id === fin))} ফেলে)`, a: { t: 'declare', id: fin }, main: true });
      return {
        title: `দান ${bn(s.round)}/${bn(s.mode)} · জোকার: ${s.wild === 'A' ? 'টেক্কা' : s.wild} (${short(s.cut)}) · পাইল ${top ? short(top) : '—'}`,
        lines: [...b.melds.map(m => `${kind[m.t]}: ${m.ids.map(id => short(hand.find(x => x.id === id))).join(' ')}`), b.rest.length ? `বাকি: ${b.rest.map(id => short(hand.find(x => x.id === id))).join(' ')} (${bn(b.left)} পয়েন্ট)` : ''].filter(Boolean),
        score: s.scores.map(x => bn(x)),
        seats: s.hands.map((h, q) => ({ badge: s.dropped[q] ? 'ড্রপ' : `${bn(Array.isArray(h) ? h.length : h)} তাস`, made: q === s.declarer })),
        prompt: !mine ? '' : s.phase === 'draw' ? 'একটা তাস নাও: ডেক না পাইল?' : 'একটা তাস ফেলো',
        buttons, playable: mine && s.phase === 'discard' ? hand.filter(x => x.id !== s.picked).map(x => x.id) : [], why: 'পাইল থেকে নেওয়া তাসটাই এখনই ফেলা যায় না',
        tap: 'discard', order: [...b.melds.flatMap(m => m.ids), ...b.rest],
      };
    },
    table: s => ({ trick: [], pile: s.pile?.length ? [s.pile.at(-1)] : [], deck: typeof s.deck === 'number' ? s.deck : s.deck?.length, cut: s.cut }),
    end: s => ({ rows: s.scores.map((x, p) => ({ p, sub: p === s.declarer ? 'ডিক্লেয়ার!' : s.dropped[p] ? 'ড্রপ' : `${bn(s.melds?.[p]?.length || 0)}টা মেল্ড`, value: `+${bn(s.got[p])} = ${bn(x)}` })), goal: 'যার পয়েন্ট সবচেয়ে কম, সে এগিয়ে।' }),
  };
}
