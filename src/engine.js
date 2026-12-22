// RUNO Cards: one engine for fifteen card games. Each game lives in src/games/ and fills in the same few hooks;
// this file deals the rounds, keeps the scores and is what the room server and the phone both talk to.
import { seeded, hideFor, backs, clone } from './games/core.js';
import calls from './games/calls.js';
import twentynine from './games/twentynine.js';
import sets from './games/sets.js';
import teenpatti from './games/teenpatti.js';
import targets from './games/targets.js';
import judgement from './games/judgement.js';
import mendikot from './games/mendikot.js';
import donkey from './games/donkey.js';
import rummy from './games/rummy.js';
import bluff from './games/bluff.js';

export { seeded };
export const GAMES = [
  calls({ id: 'bridge', name: 'কল ব্রিজ', en: 'Call Bridge' }),
  calls({ id: 'callbreak', name: 'কল ব্রেক', en: 'Call Break', hard: true }),
  twentynine({ id: '29', name: 'টুয়েন্টি নাইন', en: '29', minBid: 16 }),
  twentynine({ id: '28', name: 'টুয়েন্টি এইট', en: '28', minBid: 14 }),
  sets({ id: 'hazari', name: 'হাজারি', en: '1000', n: 4, min: 4, max: 4, sizes: [3, 3, 3, 4], hazari: true }),
  sets({ id: 'ninecards', name: 'নাইন কার্ড', en: '9 Cards', n: 4, min: 2, max: 5, sizes: [3, 3, 3] }),
  teenpatti,
  targets({ id: '325', name: '৩-২-৫', en: '3-2-5', n: 3, goals: [5, 3, 2] }),
  targets({ id: '78', name: '৭-৮', en: '7-8', n: 2, goals: [8, 7] }),
  rummy({ id: 'rummy', name: 'রামি', en: 'Rummy' }),
  bluff,
  rummy({ id: 'marriage', name: 'ম্যারেজ', en: 'Marriage', marriage: true }),
  judgement, mendikot, donkey,
];
const BY = Object.fromEntries(GAMES.map(m => [m.id, m]));
export const gameOf = id => BY[id] || GAMES[0];
export const VARIANTS = GAMES.map(m => m.id);
// all sizes and lengths any game allows; the room server narrows them with fit()
export const GAME = { id: 'cards', min: 2, max: 6, modes: [...new Set(GAMES.flatMap(m => m.modes))].sort((a, b) => a - b), mode: 5 };
export function fit(rules, size, mode) {
  const m = gameOf(rules);
  return { min: m.min, max: m.max, size: Math.min(m.max, Math.max(m.min, size | 0 || m.def)), mode: m.modes.includes(+mode) ? +mode : m.mode, modes: m.modes, def: m.def };
}

// a new match. The state is plain JSON plus g.rnd (never sent anywhere).
export function create({ n, rnd = Math.random, rules, mode }) {
  const M = gameOf(rules), f = fit(M.id, n, mode);
  const g = { kind: M.id, n: f.size, mode: f.mode, round: 0, dealer: -1, scores: Array(f.size).fill(0), history: [], over: false, winner: -1, winners: [], rnd };
  deal(g); return g;
}
function deal(g) {
  const M = gameOf(g.kind); g.round++; g.dealer = (g.dealer + 1) % g.n; g.got = null; g.winners = []; g.winner = -1;
  for (const k of ['trick', 'last', 'pile', 'deck', 'stock', 'secret', 'reveal']) delete g[k];
  M.start(g); return { deal: g.round };
}
// one move by seat p (-1: the table itself); false if not allowed
export function applyMove(g, p, a) {
  if (!a || typeof a.t !== 'string') return false;
  if (a.t === 'deal') return g.phase === 'over' && !g.over ? deal(g) : false;
  if (g.phase === 'over' || p < 0 || p >= g.n) return false;
  return gameOf(g.kind).act(g, p, a) || false;
}
export function think(g, rnd = Math.random) { if (g.phase === 'over' || g.turn < 0) return null; return gameOf(g.kind).think(g, g.turn, rnd); }
// what seat p may know
export function viewFor(g, p) { const M = gameOf(g.kind), { rnd, ...rest } = g; void rnd; return hideFor(rest, p, M.hide ? (s, q, open) => M.hide(s, q, open) : undefined); }
// a view turned back into a game on the phone: hidden cards become backs
export function adopt(s, rnd = Math.random) { return Object.assign(backs(clone(s)), { rnd }); }
export const snapshot = g => { const { rnd, ...s } = g; void rnd; return clone(s); };

// a move as everyone else at the table may see it (29's trump choice stays secret)
export function publicMove(g, a) { const M = gameOf(g?.kind); return M.hideMove ? M.hideMove(a) : a; }
// a move from the network, reduced to the fields a game can use
const ID = x => Number.isInteger(x) && x >= 0 && x < 100000 ? x : -1;
export function sanitize(m) {
  const t = String(m?.t || '').slice(0, 12); if (!/^[a-z]+$/.test(t)) return null;
  const a = { t };
  if ('n' in m) a.n = m.n | 0;
  if ('id' in m) a.id = ID(m.id);
  if (Array.isArray(m.ids)) a.ids = m.ids.slice(0, 8).map(ID);
  if (typeof m.c === 'string') a.c = m.c.slice(0, 2);
  if (typeof m.rank === 'string') a.rank = m.rank.slice(0, 2);
  if (typeof m.from === 'string') a.from = m.from === 'pile' ? 'pile' : 'deck';
  if (Array.isArray(m.groups)) a.groups = m.groups.slice(0, 8).map(x => Array.isArray(x) ? x.slice(0, 8).map(ID) : []);
  return a;
}
// how long a move takes to watch before the next player's clock starts
export function waitFor(g, a, res) {
  if (a.t === 'deal') return 2600;
  if (g.phase === 'over') return 3200;
  if (res?.took !== undefined) return 1900;
  if (res?.call !== undefined || res?.show) return 2200;
  return a.t === 'play' || a.t === 'claim' || a.t === 'discard' ? 650 : 600;
}
