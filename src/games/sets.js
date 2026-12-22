// Hazari (১০০০) and Nine Cards (নাইন কার্ড): everyone splits the hand into sets, then set 1 meets set 1, set 2 meets set 2...
// Set order (strongest first): three of a kind, a run in one suit, a run, one suit, a pair, high card.
import { deck, sortHand, endDeal, bn, setRank, setRank4, cmpRank, autoSets, SET_BN, short } from './core.js';

const honour = x => ['A', 'K', 'Q', 'J', '10'].includes(x.v) ? 10 : 5;
export default function sets({ id, name, en, n: def, min, max, sizes, hazari }) {
  const total = sizes.reduce((a, b) => a + b, 0);
  const rankOf = cards => cards.length === 4 ? setRank4(cards) : setRank(cards);
  return {
    id, name, en, min, max, def, modes: hazari ? [500, 1000] : [3, 5, 7, 10], mode: hazari ? 1000 : 5, unit: hazari ? 'পয়েন্ট' : 'দান',
    cards: hazari ? '৫২টি, চারজন, প্রত্যেকে ১৩টি।' : `প্রত্যেকে ৯টি তাস, ২ থেকে ${bn(max)} জন।`,
    short: hazari ? '১৩ তাসে ৪টা সেট, আগে ১০০০ পয়েন্ট' : '৯ তাসে ৩টা সেট সাজাও',
    rules: [
      ['তাস', hazari ? 'চারজন, প্রত্যেকে ১৩টি তাস। সাজাতে হয় ৩-৩-৩-৪ করে চারটা সেট।' : 'প্রত্যেকে ৯টি তাস পায়, সাজাতে হয় ৩টা করে তিনটা সেট।'],
      ['সেটের মান', 'বড় থেকে ছোট: তিনটা একই (ট্রিও), একই রঙে পরপর (রঙের রান), পরপর (রান), একই রং, জোড়া, বড় তাস।' + (hazari ? ' ৪ তাসের সেটে সেরা তিনটা ধরা হয়।' : '')],
      ['সাজানো', 'নিজের পালায় ৩টা তাস বেছে "সেট বানাও" চাপো, শেষ সেট নিজে থেকেই হয়। "অটো সাজাও" চাপলে সেরা ভাবে সাজিয়ে দেয়।'],
      ['মেলানো', 'সবাই সাজানোর পর প্রথম সেটের সঙ্গে প্রথম সেট, দ্বিতীয়ের সঙ্গে দ্বিতীয়, এভাবে মেলানো হয়। যার সেট বড়, সে ওই সেটের সব তাস জেতে।'],
      ['পয়েন্ট', hazari ? 'টেক্কা, সাহেব, বিবি, গোলাম, ১০ প্রতিটা ১০ পয়েন্ট, বাকিগুলো ৫ পয়েন্ট। এক দানে মোট ৩৬০।' : 'প্রতিটা জেতা সেটে ১ পয়েন্ট।'],
      ['জয়', hazari ? 'যে আগে ১০০০ (বা বাছা লক্ষ্য) পয়েন্টে পৌঁছায়।' : 'সব দান শেষে যার পয়েন্ট বেশি।'],
    ],
    start(g) {
      const d = deck(g.rnd); g.hands = Array.from({ length: g.n }, (_, p) => sortHand(d.slice(p * total, p * total + total)));
      Object.assign(g, { secret: Array(g.n).fill(null), ready: Array(g.n).fill(false), phase: 'arrange', turn: (g.dealer + 1) % g.n, wins: null });
    },
    act(g, p, a) {
      if (a.t !== 'sets' || g.phase !== 'arrange' || g.turn !== p) return false;
      const h = g.hands[p], groups = Array.isArray(a.groups) ? a.groups : [];
      const ids = groups.flat(); if (groups.length !== sizes.length || groups.some((x, i) => !Array.isArray(x) || x.length !== sizes[i]) || new Set(ids).size !== total || !ids.every(i => h.some(x => x.id === i))) return false;
      g.secret[p] = groups; g.ready[p] = true;
      if (g.ready.every(Boolean)) return this.show(g);
      g.turn = (p + 1) % g.n; return { ready: p };
    },
    show(g) {
      const card = (p, id) => g.hands[p].find(x => x.id === id), got = Array(g.n).fill(0), wins = [];
      sizes.forEach((_, i) => {
        let best = -1, br = null;
        for (let p = 0; p < g.n; p++) { const r = rankOf(g.secret[p][i].map(id => card(p, id))); const c = br ? cmpRank(r, br) : 1; if (c > 0) { best = p; br = r; } }
        const pool = g.secret.flatMap((s, p) => s[i].map(id => card(p, id)));
        got[best] += hazari ? pool.reduce((a, x) => a + honour(x), 0) : 1; wins.push({ p: best, kind: br[0] });
      });
      g.wins = wins; endDeal(g, got, { target: hazari ? g.mode : 0, prize: hazari ? .1 : 10 });
      if (hazari) g.over = g.scores.some(s => s >= g.mode); if (g.over) g.winner = g.scores.indexOf(Math.max(...g.scores));
      g.winners = [g.winner]; g.turn = -1; return { show: true };
    },
    think(g, p) { return { t: 'sets', groups: autoSets(g.hands[p], sizes) }; },
    ui(s, me, local = {}) {
      const mine = s.turn === me && s.phase === 'arrange', hand = Array.isArray(s.hands[me]) ? s.hands[me] : [];
      const draft = (local.draft || []).filter(gp => gp.every(id => hand.some(x => x.id === id))), used = draft.flat(), k = draft.length;
      const buttons = mine ? [{ label: 'অটো সাজাও', a: { t: 'sets', groups: autoSets(hand, sizes) }, main: !k }] : [];
      if (mine && k) buttons.push({ label: 'আবার সাজাও', local: { draft: [] } });
      const left = hand.filter(x => !used.includes(x.id));
      return {
        title: hazari ? `দান ${bn(s.round)} · লক্ষ্য ${bn(s.mode)}` : `দান ${bn(s.round)}/${bn(s.mode)}`,
        lines: draft.map((gp, i) => `সেট ${bn(i + 1)}: ${gp.map(id => short(hand.find(x => x.id === id))).join(' ')} · ${SET_BN[setRank(gp.map(id => hand.find(x => x.id === id)))[0]]}`),
        score: s.scores.map(x => bn(x)),
        seats: s.ready.map(r => ({ badge: s.phase === 'arrange' ? (r ? 'সাজানো' : '…') : '', made: r })),
        prompt: mine ? `সেট ${bn(k + 1)}: ${bn(sizes[k])}টা তাস বাছো` : '',
        buttons, playable: [],
        pick: mine && k < sizes.length - 1 ? { min: sizes[k], max: sizes[k], ids: left.map(x => x.id), buttons: [{ label: `সেট ${bn(k + 1)} বানাও`, draft: true }] } : null,
        order: [...used, ...left.map(x => x.id)],
        // the last set forms by itself: send everything
        send: mine && k === sizes.length - 1 ? { t: 'sets', groups: [...draft, left.map(x => x.id)] } : null,
      };
    },
    table: () => ({ trick: [] }),
    end(s) {
      return { rows: s.scores.map((x, p) => ({ p, sub: s.secret[p] ? s.secret[p].map(gp => gp.map(id => short(s.hands[p].find(c => c.id === id))).join('')).join(' | ') : '', value: `+${bn(s.got[p])} = ${bn(x)}` })),
        goal: s.wins.map((w, i) => `সেট ${bn(i + 1)}: ${SET_BN[w.kind]}`).join(' · ') };
    },
  };
}
