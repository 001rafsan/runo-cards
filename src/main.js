import '@fontsource/arimo/latin-700.css';
import '@fontsource/lilita-one/latin-400.css';
import '@fontsource/rajdhani/latin-600.css';
import '@fontsource/rajdhani/latin-700.css';
import '@fontsource/hind-siliguri/bengali-500.css';
import '@fontsource/hind-siliguri/bengali-600.css';
import '@fontsource/hind-siliguri/latin-500.css';
import '@fontsource-variable/onest';
import '@fontsource-variable/anek-bangla';
import './style.css';
import './intro.css';
import './login.css';
import { Game, think, adopt, estimate, fmt, MIN_BID, MAX_BID, VARIANTS, GAME } from './engine.js';
import { drawLogo, SUIT_NAME } from './cards.js';
import { CAST, CHARS, faceUrl } from './characters.js';
import { createScene, L } from './scene.js';
import { createIntro } from './intro.js';
import { createLogin } from './login.js';
import { createRooms } from './rooms.js';
import * as net from './net.js';
import * as sfx from './sound.js';
import { createVoice } from './voice.js';
import { createVoiceUI } from './voiceui.js';
import { createAccount } from './account.js';
import { installGuard } from './guard.js';
import './extra.css';
installGuard();

document.body.classList.add('booted', 'menu-on'); // logo and 0% are on screen while the table is painted

const $ = id => document.getElementById(id), bn = x => String(x).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]);
const KEY = 'runo-bridge', cfg = { mode: 5, speed: 1, sound: true, theme: 'arena', rules: 'normal', name: 'তুমি', char: 'shark', bots: {}, pic: null };
try { Object.assign(cfg, JSON.parse(localStorage.getItem(KEY)) || {}); } catch { /* first visit */ }
if (!CAST[cfg.char]) cfg.char = 'shark'; if (!GAME.modes.includes(+cfg.mode)) cfg.mode = GAME.mode; if (!VARIANTS.includes(cfg.rules)) cfg.rules = VARIANTS[0];
let rulesShown = null; // the rules page opens on the set being played, tabs flip between both
function rulesText(r = rulesShown || cfg.rules) { rulesShown = r; const d = $('d-rules'); d.dataset.r = r; d.querySelectorAll('.r-tabs button').forEach(b => b.classList.toggle('on', b.dataset.r === r)); }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(cfg)); } catch { note('ব্রাউজারে জায়গা কম, সেটিংস সেভ হয়নি'); } };
let noteT; const note = (t, ms = 3200) => { const e = $('note'); e.textContent = t; e.classList.add('on'); clearTimeout(noteT); noteT = setTimeout(() => e.classList.remove('on'), ms); };

const VN = { J: 'গোলাম', Q: 'বিবি', K: 'সাহেব', A: 'টেক্কা' }, cardName = c => `${SUIT_NAME[c.c]} ${VN[c.v] || bn(c.v)}`;
const N = 4; // Call Bridge is always four at the table
let G, S, me = 0, sel = -1, run = 0, input = null, busy = true, toastT, sweep = null;
let table = []; // who sits where, by engine seat: { name, char, bot }
let online = null; // { queue, wake, due, turnMs } while playing over the network
const at = p => (p - me + N) % N; // engine seat -> screen seat; you are always 0
const seatEl = p => $('seats').children[at(p)], name = p => p === me ? (online ? table[p].name : cfg.name) : table[p].name;
const sleep = ms => new Promise(r => setTimeout(r, ms / (online ? online.queue.length > 1 ? 2.5 : 1 : cfg.speed)));
const view = () => { const hands = []; G.hands.forEach((h, p) => { hands[at(p)] = h; }); return { hands, trick: G.trick.map(t => ({ s: at(t.p), card: t.card })), sweep }; };
const botName = c => cfg.bots[c] || CAST[c].name;
const localTable = n => [{ name: cfg.name, char: cfg.char }, ...CHARS.filter(c => c !== cfg.char).slice(0, n - 1).map(c => ({ name: botName(c), char: c, bot: true }))];

function toast(t, ms = 2000) { $('toast').innerHTML = ''; $('toast').append(Object.assign(document.createElement('span'), { textContent: t })); $('toast').classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => $('toast').classList.remove('on'), ms); }
function burst(t, color = '#fff') { const b = $('burst'); b.textContent = t; b.style.color = color; b.style.fontSize = t.length > 9 ? L.tall ? '104px' : '120px' : ''; b.classList.remove('go'); void b.offsetWidth; b.classList.add('go'); }
function emoImg(em, hd = false) {
  const hex = [...em].map(c => c.codePointAt(0).toString(16)).filter(h => h !== 'fe0f').join('-');
  const img = Object.assign(document.createElement('img'), { className: 'emo-img', alt: em, draggable: false, decoding: 'async',
    src: hd ? `https://cdn.jsdelivr.net/gh/iamcal/emoji-data@master/img-apple-160/${hex}.png` : `https://cdn.jsdelivr.net/npm/emoji-datasource-apple@15.1.2/img/apple/64/${hex}.png` });
  img.onerror = () => img.replaceWith(document.createTextNode(em)); return img;
}
function say(p, text, mood = '') { const e = seatEl(p).querySelector('.say'); if (mood === 'emo') e.replaceChildren(emoImg(text, true)); else e.textContent = text; e.className = 'say ' + mood; void e.offsetWidth; e.classList.add('go'); }

// ---- seats on screen
$('seats').append(...Array.from({ length: 7 }, (_, i) => { const d = document.createElement('div'); d.className = 'seat'; d.innerHTML = `${i ? '' : '<img alt="" hidden><video muted playsinline autoplay hidden></video>'}<div class="plate"><b></b><small>চাল দিচ্ছে</small><u></u></div><i class="count wide"></i><div class="say"></div>`; return d; }));
function layout() { // after a resize or a change of table
  const st = document.documentElement.style; for (const k of ['W', 'H', 'cx', 'cy', 'k']) st.setProperty('--' + k, L[k]); st.setProperty('--raise', S.raised + 'px');
  document.body.classList.toggle('tall', L.tall); document.body.classList.toggle('small', L.small);
  [...$('seats').children].forEach((el, i) => {
    const s = S.slots[i]; el.hidden = !s || !G || i >= N; if (!s) return; const w = Math.min(s.w, s.h * 1.05), x = s.x - w / 2, y = s.y - s.h, put = (q, X, Y) => { const e = el.querySelector(q); e.style.left = X - x + 'px'; e.style.top = Y - y + 'px'; };
    el.style.cssText = `left:${x}px;top:${y}px;width:${w}px;height:${s.h}px`; put('.plate', ...s.plate); put('.count', ...s.count);
    const b = el.querySelector('.say');
    if (i === 0) { b.style.top = '-22px'; b.style.left = w * .08 + 'px'; b.style.right = 'auto'; }
    else { b.style.top = Math.max(6 - y, s.h * .1) + 'px'; b.style.left = s.x < L.W * .62 ? w * .72 + 'px' : 'auto'; b.style.right = s.x < L.W * .62 ? 'auto' : w * .8 + 'px'; }
  });
}
function sit(players, mine) { table = players; me = mine; S.arrange(N); const cast = []; players.forEach((q, p) => { cast[at(p)] = q.char; }); S.chars.seat(cast, S.slots); S.chars.calm(); layout(); paintPics(); }
const reseat = () => { const cast = []; table.forEach((q, p) => { cast[at(p)] = q.char; }); S.chars.seat(cast, S.slots); };
function resized() { fit(); if (!G) return; S.raise(G.hands[me].length); reseat(); layout(); paintPics(); const v = view(); if (menu.open) v.hands[0] = []; S.sync(v, { sel, stagger: 0 }); }

const myTurn = () => !busy && G.turn === me && (G.phase === 'play' || G.phase === 'bid');
function hud() {
  if (S.raise(G.hands[me].length)) { reseat(); layout(); }
  G.hands.forEach((h, p) => {
    const el = seatEl(p), c = el.querySelector('.count'), on = G.turn === p && G.phase !== 'over'; el.hidden = false;
    c.textContent = G.bids[p] === null ? (G.phase === 'bid' ? '…' : '') : `${bn(G.won[p])}/${bn(G.bids[p])}`; c.title = 'পিঠ / ডাক';
    c.classList.toggle('made', G.bids[p] !== null && G.won[p] >= G.bids[p]);
    el.querySelector('.plate b').textContent = name(p);
    el.querySelector('.plate small').textContent = p === me ? (G.phase === 'bid' ? 'তোমার ডাক' : 'তোমার চাল') : G.phase === 'bid' ? 'ডাকছে' : 'চাল দিচ্ছে'; el.classList.toggle('on', on);
  });
  const sc = $('score'); sc.hidden = false;
  sc.innerHTML = `রাউন্ড <b>${bn(G.round)}/${bn(G.rounds)}</b>${G.lead ? ` · চলছে <b>${SUIT_NAME[G.lead]}</b>` : ''}<br>` + G.scores.map((x, p) => `${name(p)}: <b>${bn(fmt(x))}</b>`).join(' · ');
  S.turn(G.phase === 'over' ? -1 : at(G.turn), 1); paintClock();
}
let localClock = null; const TURN_MS = 30_000; // nobody may think longer than this offline
function paintClock() { // time left for the current player
  const k = online || localClock; document.querySelectorAll('.plate u').forEach(u => { u.className = ''; }); if (!k?.due || G.phase === 'over' || k.queue.length) return;
  const left = k.due - performance.now(), u = seatEl(G.turn).querySelector('u'); if (left <= 0 || table[G.turn].bot) return;
  void u.offsetWidth; u.style.animationDuration = k.turnMs + 'ms'; u.style.animationDelay = Math.min(0, left - k.turnMs) + 'ms'; u.className = 'run';
}
const legalNow = c => !!c && G.phase === 'play' && G.turn === me && G.canPlay(me, c.id);
function choose(i) { sel = i; const c = G.hands[me][i]; S.select(G.hands[me], i, myTurn() && legalNow(c)); }
const firstOk = () => G.hands[me].findIndex(legalNow);
async function redraw(opts) { if (sel >= G.hands[me].length) sel = -1; hud(); await S.sync(view(), { sel, ...opts }); }

let cancelAsk = null; // closes an open picker when the turn is taken away
function askBid() {
  const d = $('d-bid'), tip = Math.max(MIN_BID, Math.min(MAX_BID, Math.round(estimate(G.hands[me]) * 1.18 + .1)));
  $('bid-hint').textContent = `তোমার হাত দেখে মনে হচ্ছে ${bn(tip)} পিঠ হতে পারে`;
  $('bids').replaceChildren(...Array.from({ length: MAX_BID - MIN_BID + 1 }, (_, i) => { const n = MIN_BID + i, b = document.createElement('button'); b.type = 'button'; b.textContent = bn(n); b.dataset.n = n; b.className = n === tip ? 'tip' : ''; return b; }));
  return new Promise(res => {
    const end = v => { cancelAsk = null; if (d.open) d.close(); res(v); };
    cancelAsk = () => end(null); d.oncancel = e => { e.preventDefault(); };
    d.onclick = e => { const n = +e.target.closest?.('[data-n]')?.dataset.n; if (n) end(n); };
    d.showModal(); d.querySelector('.tip')?.focus();
  });
}

// ---- a round on this device, against bots
async function deal(live) {
  sel = -1; busy = true; sweep = null; S.clear(); S.chars.calm(); hud(); sfx.shuffle();
  const dealt = redraw({ stagger: .022 }); for (let i = 0; i < 52; i++) setTimeout(() => live() && i % 2 === 0 && sfx.card(), 200 + i * 22); await dealt;
}
const SAVE_KEY = 'runo-bridge-saved';
function saveGame() { if (online || !G || menu.open) return; try { localStorage.setItem(SAVE_KEY, JSON.stringify({ g: G.snapshot(), table, me, at: Date.now() })); } catch {} }
function clearSavedGame() { try { localStorage.removeItem(SAVE_KEY); } catch {} }
function loadSavedGame() {
  try { const raw = JSON.parse(localStorage.getItem(SAVE_KEY)); if (!raw?.g?.hands || !Array.isArray(raw.table)) return null;
    if (Date.now() - (raw.at || 0) > 86_400_000) { clearSavedGame(); return null; } return raw; } catch { return null; }
}
async function round(fresh = true) {
  const id = ++run, live = () => id === run;
  if (fresh) await deal(live); else { sel = -1; busy = true; S.clear(); S.chars.calm(); await redraw({ stagger: .01 }); }
  if (!live()) return; saveGame();
  while (live() && G.phase !== 'over') {
    const p = G.turn, act = p === me ? await human(live) : await bot(p, live); if (!live()) return; if (!act) continue;
    await perform(p, act, live); if (!live()) return; saveGame();
  }
  if (live()) { saveGame(); await sleep(500); if (live()) ending(); }
}
async function human(live) {
  busy = false; let late = false, timer = 0;
  if (!online) { // the table plays for you when time runs out (online the server keeps this clock)
    localClock = { due: performance.now() + TURN_MS, turnMs: TURN_MS, queue: [] };
    timer = setTimeout(() => { if (!live()) return; late = true; note('সময় শেষ, তোমার হয়ে চাল দেওয়া হলো'); cancelAsk?.(); input?.(think(G)); }, TURN_MS);
  }
  try {
    if (G.phase === 'bid') { hud(); let b = null; do b = await askBid(); while (b === null && live() && !late && !(online && online.queue.length)); busy = true; return b !== null ? { t: 'bid', n: b } : late ? think(G) : null; }
    hud(); const keep = sel >= 0 && legalNow(G.hands[me][sel]); choose(keep ? sel : firstOk());
    const act = await new Promise(res => { input = res; }); input = null; busy = true; return act;
  } finally { clearTimeout(timer); localClock = null; }
}
async function bot(p, live) { choose(-1); hud(); await sleep(G.phase === 'bid' ? 750 : 600 + Math.random() * 450); while (live() && document.querySelector('dialog[open]:not(#d-bid)')) await new Promise(r => setTimeout(r, 200)); return think(G); }
// Show one move: a local choice or an entry of the online log (e: the state after it, and what it revealed)
async function perform(p, a, live, e) {
  if (a.t === 'bid') {
    if (e) G = adopt(e.s); else if (!G.bid(p, a.n)) return;
    say(p, `${bn(a.n)} পিঠ`, a.n >= 5 ? 'joy' : ''); if (a.n >= 5) S.chars.act(at(p), 'joy', .8); sfx.tick(); hud(); await sleep(450); return;
  }
  if (a.t !== 'play') return;
  const lead = G.lead; let res;
  if (e) { res = e.x; G = adopt(e.s); } else res = G.play(p, a.id);
  if (!res?.card) { if (e) await redraw(); return; }
  const card = res.card, cut = card.c === 's' && lead && lead !== 's';
  S.chars.act(at(p), 'toss'); sel = -1; sfx.play();
  if (cut) { burst('কাট!', '#ffe51a'); sfx.special(); S.shake(.12); if (p !== me) say(p, 'কাট!', 'joy'); }
  if (res.took === undefined) { await redraw(); await sleep(220); return; }
  // the fourth card: show the whole trick, then it goes to whoever took it
  hud(); await S.sync({ ...view(), trick: G.last.cards.map(t => ({ s: at(t.p), card: t.card })) }, { sel: -1 }); if (!live()) return;
  await sleep(850); if (!live()) return;
  const w = res.took; say(w, w === me ? 'আমার পিঠ!' : 'পিঠ!', 'joy'); S.chars.act(at(w), 'joy', 1);
  if (G.bids[w] !== null && G.won[w] === G.bids[w]) { toast(`${name(w)} ডাক পূরণ করেছে!`); sfx.win?.(); }
  sweep = at(w); await redraw(); sweep = null; sfx.card(); await sleep(250);
}

// ---- a round over the network: the server's log decides, this device only shows it
async function onlineRound(fresh) {
  const id = ++run, live = () => id === run && !!online, next = () => new Promise(r => { online.wake = r; });
  if (fresh) await deal(live); else { busy = true; await redraw({ stagger: .01 }); }
  while (live()) {
    if (!online.queue.length) {
      if (G.phase === 'over') { hud(); if (!$('d-end').open) { await sleep(600); if (live() && !online.queue.length) ending(); } if (live() && !online.queue.length) await next(); continue; }
      if (G.turn !== me) { busy = true; choose(-1); hud(); if (!online.queue.length) await next(); continue; }
      const act = await human(live); if (!live()) return; if (!act) continue;
      busy = true; hud(); if (!net.send({ t: 'act', a: act })) toast('সংযোগ নেই, আবার যুক্ত হচ্ছে…', 4000); if (!online.queue.length) await next(); continue;
    }
    const e = online.queue.shift(), { p, a } = e; if (a.t === 'again') continue;
    if (a.t === 'deal') { if ($('d-end').open) $('d-end').close(); G = adopt(e.s); await deal(live); }
    else await perform(p, a, live, e);
  }
}
function feed(e) { if (!online) return; online.queue.push(e); const w = online.wake; online.wake = null; w?.(); if (input || cancelAsk) { const i = input; cancelAsk?.(); i?.(null); } }
const clockFrom = left => performance.now() + left;
net.on('start', async m => {
  run++; cancelAsk?.(); input = null; online = { queue: [], wake: null, due: clockFrom(m.left), turnMs: m.turnMs }; const mine = online;
  await started; if (login.open) { login.close(); while (login.open || menu.busy) await new Promise(r => setTimeout(r, 100)); }
  while (menu.open && menu.busy) await new Promise(r => setTimeout(r, 60));
  if (online !== mine) return; document.querySelectorAll('dialog[open]').forEach(d => d.close());
  const begin = () => { clearSavedGame(); G = adopt(m.s); S.setDeckStyle(m.rules); S.clear(); sit(m.seats, m.me); onlineRound(m.fresh); };
  if (menu.open) { arrive = begin; if (!await menu.play(m.mode)) begin(); } else begin();
});
net.on('act', m => { if (!online || !m.s) return; online.due = clockFrom(m.left); feed({ p: m.p, a: m.a, s: m.s, x: m.x }); });
net.on('no', () => feed({ p: me, a: { t: 'again' } }));
net.on('seat', m => { if (online && table[m.p]) { note(`${table[m.p].name} চলে গেছে, তার জায়গায় বট খেলছে`); table[m.p].bot = true; } });
net.on('room', m => { if (online) table.forEach((q, p) => { const x = m.players.find(y => y.uid && y.uid === q.uid); seatEl(p).classList.toggle('away', !!x && !x.on); }); });
net.on('down', () => { if (online) toast('সংযোগ গেছে, আবার যুক্ত হচ্ছে…', 60000); });
net.on('me', () => { if (online) setTimeout(() => { if (online && !rooms.room) { note('খেলাটা আর চলছে না'); toMenu(); } else $('toast').classList.remove('on'); }, 1500); label(); });
net.on('elsewhere', () => { note('অন্য ট্যাবে বা ফোনে এই অ্যাকাউন্ট খোলা হয়েছে'); if (online) toMenu(); });

// ---- your moves
function playSelected() {
  const c = G.hands[me][sel]; if (!c || !myTurn() || !input || G.phase !== 'play') return;
  if (!G.canPlay(me, c.id)) { sfx.no(); return toast(G.hands[me].some(x => x.c === G.lead) ? `হাতে ${SUIT_NAME[G.lead]} আছে, সেটাই দিতে হবে` : 'কড়া নিয়ম: স্পেড দিয়ে কাটতে হবে', 1600); }
  const done = input; input = null; done({ t: 'play', id: c.id });
}

function ending() {
  const w = G.winner, won = w === me, host = !online || rooms.host;
  if (!online && G.over) net.send({ t: 'solo', won });
  (won ? sfx.win : sfx.lose)(); S.chars.act(at(w), 'joy', 5); G.hands.forEach((h, p) => { if (p !== w && G.got[p] < 0) S.chars.act(at(p), 'cry', 2.5); }); say(w, G.over ? 'চ্যাম্পিয়ন!' : 'সেরা দান!', 'joy');
  $('d-end').querySelector('h2').textContent = G.over ? (won ? 'তুমি চ্যাম্পিয়ন!' : `${name(w)} চ্যাম্পিয়ন!`) : `রাউন্ড ${bn(G.round)} শেষ`;
  $('rows').replaceChildren(...G.scores.map((s, p) => [s, p]).sort((a, b) => b[0] - a[0]).map(([s, p]) => {
    const r = document.createElement('div'), i = document.createElement('i'), got = G.got[p]; r.className = 'row' + (p === w ? ' win' : ''); i.className = 'face'; i.style.backgroundImage = `url(${faceUrl(table[p].char)})`;
    const who = Object.assign(document.createElement('span'), { textContent: name(p) }); who.append(Object.assign(document.createElement('small'), { className: 'sub', textContent: `  ডাক ${bn(G.bids[p])} · পিঠ ${bn(G.won[p])}` }));
    r.append(i, who, Object.assign(document.createElement('span'), { textContent: `${got >= 0 ? '+' : ''}${bn(fmt(got))} = ${bn(fmt(s))}` })); return r;
  }));
  $('goal').textContent = G.over ? `${bn(G.rounds)} রাউন্ডের খেলা শেষ।` : `${bn(G.rounds)} রাউন্ডের মধ্যে ${bn(G.round)}টা শেষ।`;
  $('next').disabled = !host; $('next').textContent = !host ? 'হোস্ট পরের রাউন্ড শুরু করবে' : G.over ? 'আবার খেলি' : 'পরের রাউন্ড'; $('d-end').showModal();
}
$('d-end').oncancel = e => e.preventDefault();
$('next').onclick = () => { if (online) return net.send({ t: 'next' }); $('d-end').close(); if (G.over) newGame(cfg.mode); else { G.deal(); round(); } };
$('end-menu').onclick = () => { if (online) rooms.leave(); clearSavedGame(); toMenu(); };
function newGame(mode = cfg.mode) { document.querySelectorAll('dialog[open]').forEach(d => d.close()); cancelAsk?.(); input = null; clearSavedGame(); S.setDeckStyle(cfg.rules); G = new Game({ rounds: +mode, strict: cfg.rules === 'strict' }); sit(localTable(N), 0); round(); }
function resumeGame(saved) {
  document.querySelectorAll('dialog[open]').forEach(d => d.close()); cancelAsk?.(); input = null;
  G = Game.fromSnapshot(saved.g); cfg.mode = G.rounds; cfg.rules = G.strict ? 'strict' : 'normal'; save();
  S.setDeckStyle(cfg.rules); sit(saved.table, saved.me || 0); round(false);
}

// ---- pointer, touch and keyboard
const toRef = e => [e.clientX / L.k, e.clientY / L.k], gl = $('gl'), playing = () => G && !menu.open && !login.open; let down = null;
const fit = () => { const st = document.documentElement.style; for (const k of ['W', 'H', 'cx', 'cy', 'k']) st.setProperty('--' + k, L[k]); };
const under = e => S.pick(...toRef(e), G.hands[me].length, sel);
gl.addEventListener('pointermove', e => { if (e.pointerType !== 'touch') S?.look(e.clientX / innerWidth * 2 - 1, e.clientY / innerHeight * 2 - 1); if (!G || busy || (e.pointerType === 'touch' && !down)) return; const i = under(e); if (i >= 0 && i !== sel) { choose(i); sfx.tick(); } });
gl.addEventListener('pointerdown', e => {
  if (!G || busy) return; const i = under(e); if (i < 0) return; if (e.pointerType !== 'touch') { choose(i); return playSelected(); }
  down = { sel, y: e.clientY }; if (i !== sel) { choose(i); sfx.tick(); } // touch: slide to look, lift to play
});
addEventListener('pointerup', e => {
  if (!down) return; const d = down; down = null; if (!G || busy || e.pointerType !== 'touch') return; const up = d.y - e.clientY > 34, i = under(e);
  if (up || (i === sel && d.sel === sel)) playSelected(); // the first tap lifts a card, the second plays it
});
addEventListener('pointercancel', () => { down = null; });
addEventListener('pointerdown', sfx.unlock); addEventListener('keydown', sfx.unlock);
addEventListener('keydown', e => {
  if (!playing() || document.querySelector('dialog[open]') || e.target.closest?.('input,textarea') || e.target.closest?.('button,.target') && (e.key === 'Enter' || e.key === ' ')) return;
  const n = G.hands[me].length, k = e.key.toLowerCase();
  if (k === 'arrowright' || k === 'arrowleft') { if (!busy && n) { choose((Math.max(sel, 0) + (k === 'arrowright' ? 1 : n - 1)) % n); sfx.tick(); } }
  else if (k === 'enter' || k === ' ') { e.preventDefault(); playSelected(); }
  else if (k === 'escape') goBack();
});

// ---- in-game emoji & text chat (Apple-style emojis)
const EMOJIS = ['😂', '😀', '😍', '🥶', '🥴', '🥺', '💩', '😈', '🤡', '💀', '👺', '😡', '😱', '😭', '👻'];
const chatBar = $('chat-bar'), chatToggle = $('chat-toggle'), emoTray = $('emo-tray'), emoBtn = $('chat-emo'), chatIn = $('chat-in');
emoBtn.replaceChildren(emoImg('😀'));
let chatHideT = null;
function setChatOpen(open) {
  clearTimeout(chatHideT);
  chatBar.classList.toggle('up', !open);
  chatToggle.setAttribute('aria-expanded', String(open));
  if (!open) { emoTray.hidden = true; emoBtn.setAttribute('aria-expanded', 'false'); }
}
function autoCloseChat() {
  clearTimeout(chatHideT);
  chatHideT = setTimeout(() => { if (document.activeElement !== chatIn && emoTray.hidden) setChatOpen(false); }, 650);
}
chatToggle.onclick = e => { e.stopPropagation(); setChatOpen(true); };
function showChat(p, { emoji, text }) {
  if (!G || p < 0 || p >= N) return;
  say(p, emoji || text, emoji ? 'emo' : '');
  sfx.tick();
  if (emoji) S.chars.act(at(p), ['😭', '💀', '😱', '🥶', '🥺', '😡'].includes(emoji) ? 'cry' : 'joy', 1.4);
  else S.chars.act(at(p), 'toss');
}
function sendChat(payload) {
  if (online) net.send({ t: 'chat', ...payload });
  else showChat(me, payload);
  autoCloseChat();
}
emoTray.replaceChildren(...EMOJIS.map(em => {
  const b = Object.assign(document.createElement('button'), {
    type: 'button', title: em, ariaLabel: em,
    onclick: () => { emoTray.hidden = true; emoBtn.setAttribute('aria-expanded', 'false'); sendChat({ emoji: em }); },
  });
  b.append(emoImg(em));
  return b;
}));
emoBtn.onclick = e => { e.stopPropagation(); clearTimeout(chatHideT); setChatOpen(true); emoTray.hidden = !emoTray.hidden; emoBtn.setAttribute('aria-expanded', String(!emoTray.hidden)); };
document.addEventListener('pointerdown', e => {
  if (!e.target.closest?.('#chat-bar')) {
    if (!emoTray.hidden) { emoTray.hidden = true; emoBtn.setAttribute('aria-expanded', 'false'); }
    if (!chatBar.classList.contains('up')) setChatOpen(false);
  }
});
$('chat-form').onsubmit = e => {
  e.preventDefault(); const text = chatIn.value.trim(); if (!text) return;
  chatIn.value = ''; chatIn.blur(); sendChat({ text });
};
net.on('chat', m => {
  const p = m.p >= 0 ? m.p : table.findIndex(x => x.uid && x.uid === m.uid);
  if (p >= 0) showChat(p, m);
});

// ---- settings, photo, webcam
let stream = null;
function paintPics() { const [img, vid] = $('seats').children[0].querySelectorAll('img, video'); if (cfg.pic) img.src = cfg.pic; img.hidden = !cfg.pic || !!stream; vid.hidden = !stream; S.chars.hide(0, !!cfg.pic || !!stream); }
function people() {
  const mine = document.createElement('div'); mine.className = 'person'; const btn = (t, f) => Object.assign(document.createElement('button'), { textContent: t, onclick: f });
  mine.append(Object.assign(document.createElement('img'), { src: cfg.pic || faceUrl(cfg.char), alt: '' }), Object.assign(document.createElement('b'), { textContent: cfg.name }), btn('ছবি দাও', () => $('file').click())); if (cfg.pic) mine.append(btn('সরাও', () => { cfg.pic = null; save(); paintPics(); people(); label(); }));
  $('people').replaceChildren(mine, ...CHARS.filter(c => c !== cfg.char).map(c => { const d = document.createElement('div'); d.className = 'person'; const inp = Object.assign(document.createElement('input'), { value: botName(c), maxLength: 14, ariaLabel: 'বটের নাম' }); inp.onchange = () => { cfg.bots[c] = inp.value.trim() || CAST[c].name; inp.value = cfg.bots[c]; save(); }; d.append(Object.assign(document.createElement('img'), { src: faceUrl(c), alt: '' }), inp); return d; }));
}
$('file').onchange = async e => {
  const f = e.target.files[0]; e.target.value = ''; if (!f) return;
  try { const b = await createImageBitmap(f), s = Math.min(1, 480 / Math.min(b.width, b.height)), k = Object.assign(document.createElement('canvas'), { width: b.width * s, height: b.height * s }); k.getContext('2d').drawImage(b, 0, 0, k.width, k.height); cfg.pic = k.toDataURL('image/jpeg', .85); save(); paintPics(); people(); label(); } catch { note('ছবিটি খোলা গেল না'); }
};
function themes() { document.querySelectorAll('#themes button').forEach(b => { const on = b.dataset.theme === (S?.theme || cfg.theme); b.classList.toggle('on', on); b.setAttribute('aria-checked', on); }); }
function settings() { themes(); $('s-vol').value = Math.round((+(localStorage.getItem('runo-vol') ?? 1)) * 100); $('s-vol-v').textContent = $('s-vol').value + '%'; $('s-speed').value = cfg.speed; $('s-sound').checked = cfg.sound; $('s-cam').checked = !!stream; $('d-set').classList.toggle('net', !!online); people(); $('d-set').showModal(); }
$('gear').onclick = settings; $('s-close').onclick = $('s-back').onclick = () => $('d-set').close();
document.querySelectorAll('#themes button').forEach(b => { b.onclick = () => { cfg.theme = b.dataset.theme; save(); S.setTheme(cfg.theme); themes(); sfx.tick?.(); }; });
$('s-vol').oninput = e => { $('s-vol-v').textContent = e.target.value + '%'; try { localStorage.setItem('runo-vol', e.target.value / 100); } catch {} sfx.volume(e.target.value / 100); voice.setVolume(e.target.value / 100); talk.paint(); };
$('s-new').onclick = () => newGame(cfg.mode);
$('s-speed').onchange = e => { cfg.speed = +e.target.value; if (!online) S.setSpeed(cfg.speed); save(); };
$('s-sound').onchange = e => { cfg.sound = e.target.checked; sfx.mute(!cfg.sound); save(); };
$('s-cam').onchange = async e => {
  const v = $('seats').querySelector('video'); if (!e.target.checked) { stream?.getTracks().forEach(t => t.stop()); stream = null; return paintPics(); }
  try { stream = await navigator.mediaDevices.getUserMedia({ video: { width: 640, height: 640 } }); v.srcObject = stream; paintPics(); } catch { e.target.checked = false; note('ওয়েবক্যাম চালু করা গেল না'); }
};

net.connect(() => ({ name: cfg.name === 'তুমি' ? '' : cfg.name, char: cfg.char }));

// ---- start
$('cog').setAttribute('d', Array.from({ length: 32 }, (_, i) => { const a = (i + .5) / 32 * Math.PI * 2, r = i % 4 < 2 ? 45 : 34; return `${i ? 'L' : 'M'}${(50 + Math.cos(a) * r).toFixed(1)} ${(50 + Math.sin(a) * r).toFixed(1)}`; }).join('') + 'Z');
await Promise.all(['700 80px Arimo', '400 80px "Lilita One"', '700 40px Rajdhani', '300 80px "General Sans"'].map(f => document.fonts.load(f)));
{ const g = $('logo').getContext('2d'); g.translate(330, 205); g.scale(1.72, 1.72); drawLogo(g); }
sfx.mute(!cfg.sound); S = createScene(gl); S.setSpeed(cfg.speed); S.setTheme(cfg.theme); S.setDeckStyle(cfg.rules);
// Firebase loads in its own chunk once the table exists, so the first paint never waits for it
import('./firebase.js').then(m => m.fbWatch(profile => { if (profile) { cfg.name = profile.name; cfg.char = profile.char; save(); net.setFirebaseAuth(profile); } })).catch(() => {});

// ---- menu
let played = 0, arrive = null, ready; const started = new Promise(r => { ready = r; });
function stopGame() { run++; busy = true; online = null; $('score').hidden = true; cancelAsk?.(); input = null; sel = -1; S.setSpeed(cfg.speed); $('toast').classList.remove('on'); document.querySelectorAll('dialog[open]').forEach(d => d.close()); }
// A dealt table with no player's hand, seen through the menu's portal
function preview(mode) { S.setDeckStyle(cfg.rules); G = new Game({ rounds: +mode }); S.clear(); S.look(0, 0); sit(localTable(N), 0); S.turn(-1, 1); $('score').hidden = true; const v = view(); v.hands[0] = []; S.sync(v, { stagger: .006 }); }
const menu = createIntro({ S, mode: cfg.mode, rules: cfg.rules, news: () => net.net.cfg.news, onRules: r => { cfg.rules = r; save(); S.setDeckStyle(r); rulesText(); }, sound: sfx, preview, onMenu: stopGame, names: () => localTable(N).map(x => x.name),
  onPlay: n => { if (!arrive) { cfg.mode = n; save(); } }, onLogin: () => login.enter(),
  onArrive: n => { history.pushState({ in: 1 }, ''); S.shake(.45); if (arrive) { const f = arrive; arrive = null; S.setSpeed(1); f(); } else newGame(n); } });
const login = createLogin({ S, sound: sfx, note, local: () => cfg, onClose: () => menu.home(), onChange: m => { cfg.name = m.name; cfg.char = m.char; save(); label(); } });
const rooms = createRooms({ note, sound: sfx, size: () => N, mode: () => menu.size, rules: () => cfg.rules, min: 2, stepper: { key: 'mode', list: GAME.modes, label: n => `${n} রাউন্ড` } });
const voice = createVoice({ net: net.net, on: net.on, send: net.send, note, onChange: () => { talk?.paint(); roomMic(); } });
const talk = createVoiceUI({ voice, sound: sfx, note, online: () => !!rooms.room });
function roomMic() { const b = $('room-mic'); b.classList.toggle('on', voice.mic); b.innerHTML = voice.mic ? '<svg viewBox="0 0 24 24"><path d="M12 3.5a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0v-5a3 3 0 0 0-3-3z"/><path d="M6 11a6 6 0 0 0 12 0M12 17v3.5"/></svg>' : '<svg viewBox="0 0 24 24"><path d="M15 9.5v-3a3 3 0 0 0-5.6-1.5M9 9v2.5a3 3 0 0 0 4.6 2.5M6 11a6 6 0 0 0 9.5 4.9M12 17v3.5M4 4l16 16"/></svg>'; b.setAttribute('aria-label', voice.mic ? 'মাইক বন্ধ করো' : 'মাইক চালু করো'); }
$('room-mic').onclick = () => voice.toggleMic(); roomMic();
function clearProfile() { cfg.name = 'তুমি'; cfg.char = 'shark'; cfg.pic = null; save(); paintPics(); label(); if (menu.open && !menu.busy) menu.refresh(); }
const account = createAccount({ note, sound: sfx, net, onEdit: () => openLogin(), onRules: () => $('d-rules').showModal(), onTheme: () => settings(), onLogout: clearProfile, onClose: done => menu.home(done) });
async function openLogin() {
  await login.warm();
  if (menu.open) { history.pushState({ in: 1 }, ''); menu.visit(login.world); }
  else { S.world(login.world); document.body.classList.add('login-on'); login.enter(); }
}
function profile() {
  if (net.net.me?.user) { history.pushState({ in: 1 }, ''); menu.visit(null, () => account.open(), () => account.peek()); }
  else openLogin();
}
// the phone menu: one sheet with everything the top bar has on a wide screen
let sheetClosing = false;
function closeSheet(after) {
  const d = $('d-sheet'); if (!d.open || sheetClosing) return;
  sheetClosing = true; d.classList.add('closing');
  setTimeout(() => { d.classList.remove('closing'); if (d.open) d.close(); sheetClosing = false; after?.(); }, 290);
}
function sheet() {
  const d = $('d-sheet'); if (d.open || sheetClosing) return;
  const item = (icon, text, f, cls = '') => { const b = document.createElement('button'); b.type = 'button'; b.className = 'sh-item ' + cls; b.innerHTML = `<svg viewBox="0 0 24 24">${icon}</svg><span></span>`; b.querySelector('span').textContent = text; b.onclick = () => closeSheet(f); return b; };
  const me = net.net.me;
  $('sheet-list').replaceChildren(
    item('<path d="M7 4.5v15l12-7.5z"/>', 'টেবিলে খেলো', () => $('portal').click(), 'hot'),
    item('<path d="M12 5v14M5 12h14"/>', rooms.room ? 'আমার রুম' : 'রুম তৈরি', () => rooms.create()),
    item('<path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4M4 12h11M11 8l4 4-4 4"/>', 'জয়েন রুম', () => rooms.join()),
    item('<circle cx="12" cy="8.5" r="3.5"/><path d="M5.5 19.5a6.5 6.5 0 0 1 13 0"/>', me?.user ? `প্রোফাইল · ${me.name}` : 'লগ ইন / প্রোফাইল', profile),
    item('<path d="M5 4h14v16H5zM9 9h6M9 13h6M9 17h3"/>', 'নিয়ম', () => $('d-rules').showModal()),
    item('<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>', 'সেটিংস ও থিম', settings),
    item('<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/>', cfg.sound ? 'শব্দ বন্ধ করো' : 'শব্দ চালু করো', () => $('m-sound').click()),
    item('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>', 'ফুল স্ক্রিন', () => $('m-full').click()),
    ...(installAsk && !standalone() ? [item('<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>', 'অ্যাপ ইনস্টল করো', () => $('s-install').click())] : []),
    ...(me?.admin ? [item('<path d="M12 3 4 6v6c0 4.5 3.4 8.2 8 9 4.6-.8 8-4.5 8-9V6z"/>', 'অ্যাডমিন প্যানেল', () => { location.href = import.meta.env.BASE_URL + 'admin/'; }, 'admin')] : []));
  d.classList.remove('closing'); d.showModal();
}
$('m-menu').onclick = sheet; $('sh-x').onclick = () => closeSheet();
$('d-sheet').oncancel = e => { e.preventDefault(); closeSheet(); };
$('d-sheet').addEventListener('click', e => { if (e.target === $('d-sheet')) closeSheet(); }); // tap outside closes
function toMenu() { if (menu.open) return; online = null; clearSavedGame(); menu.back(); }
function goBack() { if (account.open_) return account.close(); if (login.open) return login.close(); if (!playing()) return; if (online) $('d-leave').showModal(); else toMenu(); }
$('l-stay').onclick = () => $('d-leave').close(); $('l-go').onclick = () => { $('d-leave').close(); rooms.leave(); toMenu(); };
$('back').onclick = goBack;
let leaving = 0; // the phone's own back button: close what is open, step back, and only leave the site on a second press
addEventListener('popstate', () => {
  const d = [...document.querySelectorAll('dialog[open]')].pop();
  if (d && d.id !== 'd-end' && d.id !== 'd-bid') { d.id === 'd-sheet' ? closeSheet() : d.close(); history.pushState({ in: 1 }, ''); return; }
  if (account.open_ || login.open || playing()) { if (online) history.pushState({ in: 1 }, ''); goBack(); return; }
  if (performance.now() - leaving > 2500) { leaving = performance.now(); history.pushState({ menu: 1 }, ''); note('বের হতে আবার Back চাপো'); } else history.back();
});
function label() {
  const signedIn = !!net.net.me?.user;
  $('m-name').textContent = signedIn ? net.net.me.name : cfg.name === 'তুমি' ? 'লগ ইন' : cfg.name;
  const av = $('m-who').querySelector('i'), src = cfg.pic || (signedIn || cfg.name !== 'তুমি' ? faceUrl(cfg.char) : '');
  av.style.backgroundImage = src ? `url("${src}")` : '';
  av.classList.toggle('has-avatar', !!src);
  av.classList.toggle('has-char', !cfg.pic && !!src);
  $('m-sound').classList.toggle('muted', !cfg.sound);
  $('m-sound').setAttribute('aria-label', cfg.sound ? 'শব্দ বন্ধ করো' : 'শব্দ চালু করো');
}
$('m-play').onclick = $('m-home').onclick = () => $('portal').click();
$('m-create').onclick = $('b-create').onclick = () => rooms.create(); $('m-join').onclick = $('b-join').onclick = () => rooms.join();
$('m-rules').onclick = $('s-rules').onclick = () => { $('d-set').close(); $('d-rules').showModal(); }; $('r-close').onclick = $('r-back').onclick = () => $('d-rules').close(); $('d-rules').querySelectorAll('.r-tabs button').forEach(b => { b.onclick = () => rulesText(b.dataset.r); }); $('d-rules').addEventListener('close', () => { rulesShown = null; rulesText(cfg.rules); }); rulesText();
$('m-set').onclick = settings; $('m-who').onclick = profile;
$('m-sound').onclick = () => { cfg.sound = !cfg.sound; sfx.mute(!cfg.sound); save(); label(); sfx.uno(); };
$('m-full').onclick = () => { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.().catch(() => {}); };
$('s-menu').onclick = () => { $('d-set').close(); goBack(); };
$('d-set').addEventListener('close', () => { label(); if (menu.open && !menu.busy) menu.refresh(); });
net.on('me', m => { if (m.user) { cfg.name = m.name; cfg.char = m.char; save(); } label(); if (menu.open && !menu.busy && m.user) menu.refresh(); });
net.on('logout', clearProfile);
if (net.net.me?.user) { cfg.name = net.net.me.name; cfg.char = net.net.me.char; save(); }
net.on('room', () => $('m-create').closest('.capsule').classList.add('live')); for (const t of ['left', 'closed', 'down']) net.on(t, () => $('m-create').closest('.capsule').classList.remove('live'));
net.on('news', m => { if (m.text) note('📣 ' + m.text, 6000); });
net.on('cfg', m => { menu.chip(); document.body.classList.toggle('maint', !!m.maintenance); }); // server news takes the chip; without news it names the mode
net.on('banned', () => note('তোমার অ্যাকাউন্ট বন্ধ করা হয়েছে, গেস্ট হিসেবে খেলছো'));
let sizing; addEventListener('resize', () => { fit(); clearTimeout(sizing); sizing = setTimeout(resized, 60); });
document.addEventListener('visibilitychange', () => { if (document.hidden) saveGame(); else if (online) net.send({ t: 'ping' }); });
addEventListener('pagehide', saveGame);
net.on('woke', () => { if (online) { stopGame?.(); menu.back(); note('৫ মিনিটের বেশি বাইরে ছিলে, তাই অনলাইন খেলা থেকে বের করে দেওয়া হয়েছে'); } });
fit(); label();
if (import.meta.env.DEV) window.__game = { get G() { return G; }, get me() { return me; }, get sel() { return sel; }, get busy() { return busy || menu.open; }, get online() { return online; }, S, L, menu, login, rooms, net, think };
await menu.preload(p => S.prewarm(p)); // audio starts suspended; the first click resumes it
// Every page has its own address: /play, /login, /profile, /rules, /settings, /room, /join. The bar follows what is on screen.
const DIALOG_PATH = { 'd-rules': '/rules', 'd-set': '/settings', 'd-voice': '/voice', 'd-leave': '/play' };
function pagePath() {
  const d = [...document.querySelectorAll('dialog[open]')].map(x => x.id === 'd-room' ? (rooms.view === 'join' ? '/join' : '/room') : DIALOG_PATH[x.id]).filter(Boolean).pop();
  return d || (account.open_ ? '/profile' : login.open ? '/login' : !menu.open ? '/play' : '/');
}
const BASE = import.meta.env.BASE_URL.replace(/\/+$/, '');
const fullPath = p => (p === '/' ? (BASE || '') + '/' : BASE + p);
function syncUrl() { const p = fullPath(pagePath()); if (location.pathname !== p) history.replaceState(history.state, '', p + location.search); }
const rawPath = location.pathname.startsWith(BASE) ? location.pathname.slice(BASE.length) : location.pathname;
const opening = rawPath.replace(/\/+$/, '') || '/';
ready(); setTimeout(() => login.warm(), 400); history.replaceState(null, '', fullPath('/') + location.search); history.pushState({ menu: 1 }, '');
setInterval(syncUrl, 250); addEventListener('popstate', () => setTimeout(syncUrl, 0));
async function enterPlay() {
  const saved = loadSavedGame();
  if (saved) {
    arrive = () => resumeGame(saved);
    if (!(await menu.play(saved.g.rounds))) resumeGame(saved);
    return;
  }
  // If refreshing an online game, give the WebSocket reconnect a brief moment to resume the room first
  for (let i = 0; i < 12 && !online; i++) await new Promise(r => setTimeout(r, 70));
  if (!online && menu.open) menu.play();
}
({ '/play': enterPlay, '/login': openLogin, '/profile': profile, '/rules': () => $('d-rules').showModal(), '/settings': settings, '/join': () => online_(() => rooms.join()), '/room': () => online_(() => rooms.create()) })[opening]?.();
async function online_(f) { for (let i = 0; i < 40 && !net.net.up; i++) await new Promise(r => setTimeout(r, 100)); f(); }
{ const code = new URLSearchParams(location.search).get('room'); if (code) { history.replaceState(null, '', location.pathname); if (!rooms.room) { for (let i = 0; i < 30 && !net.net.up; i++) await new Promise(r => setTimeout(r, 100)); rooms.join(code); } } else if (rooms.room && !online) rooms.lobby(); }
// ---- the app: install button, and the offline worker (only in the built site; the dev server reloads by itself)
let installAsk = null; const native = !!window.Capacitor?.isNativePlatform?.(), standalone = () => native || matchMedia('(display-mode: fullscreen), (display-mode: standalone)').matches || navigator.standalone;
const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
function installRow() { $('s-install-row').hidden = standalone() || (!installAsk && !ios); if (ios && !installAsk) { $('s-install').hidden = true; $('s-install-hint').textContent = 'Safari-তে শেয়ার বোতাম চাপো, তারপর "Add to Home Screen"'; } }
addEventListener('beforeinstallprompt', e => { e.preventDefault(); installAsk = e; installRow(); });
addEventListener('appinstalled', () => { installAsk = null; installRow(); note('RUNO ব্রিজ অ্যাপ ইনস্টল হয়েছে'); });
$('s-install').onclick = async () => { if (!installAsk) return; installAsk.prompt(); await installAsk.userChoice.catch(() => {}); installAsk = null; installRow(); };
installRow();
if (import.meta.env.PROD && !(native && location.hostname === 'localhost') && 'serviceWorker' in navigator) navigator.serviceWorker.register(import.meta.env.BASE_URL + 'sw.js', { scope: import.meta.env.BASE_URL }).then(() => navigator.serviceWorker.ready).then(r => r.active?.postMessage({ cache: performance.getEntriesByType('resource').map(e => e.name) })).catch(() => {});
// a touch shows the rising wave on buttons, the same as a mouse hover
addEventListener('pointerdown', e => { if (e.pointerType === 'mouse') return; const b = e.target.closest?.('button'); if (!b) return; b.classList.add('tap'); setTimeout(() => b.classList.remove('tap'), 650); }, { passive: true });

// a new version pushed to GitHub reaches everyone by itself: the page checks now and then and reloads at a calm
// moment (on the menu, nothing open), never in the middle of a game
if (import.meta.env.PROD) {
  let fresh = false;
  const calm = () => menu.open && !document.querySelector('dialog[open]') && !online;
  const check = async () => {
    if (!fresh) try { const v = await (await fetch(import.meta.env.BASE_URL + 'version.json?t=' + Date.now(), { cache: 'no-store' })).json(); fresh = !!v.b && v.b !== __BUILD__; } catch {}
    if (fresh && calm()) location.reload();
  };
  setInterval(check, 3 * 60_000); setInterval(() => { if (fresh && calm()) location.reload(); }, 5000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) check(); });
}
