// Every playing card, the back and the logo are painted on canvas, so they stay sharp at any size.
import * as THREE from 'three';
import { rng, spike } from './ink.js';
export { rng, spike };

export const CW = 384, CH = 595;
export const RED = '#d4142f', BLACK = '#16151a';
const INK = '#17161a', NUM = '"Arimo",Arial,Helvetica,sans-serif', LOGO = '"Lilita One",Impact,sans-serif';
export const WORD = 'RUNO', TAG = 'CARDS', TOP = 'DEAL IT!';
const canvas = (w, h) => Object.assign(document.createElement('canvas'), { width: w, height: h });
const face = () => { const k = canvas(CW, CH), g = k.getContext('2d', { willReadFrequently: true }); return [k, g]; };
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
export const isRed = c => c === 'h' || c === 'd';
export const SUIT_NAME = { s: 'ইস্কাপন', h: 'হরতন', c: 'চিড়িতন', d: 'রুইতন' };

function grunge(g, w, h, seed, n = 60) {
  const R = rng(seed); g.save(); g.fillStyle = g.strokeStyle = '#fff'; g.lineCap = 'round';
  for (let i = 0; i < n; i++) { g.globalAlpha = .1 + R() * .4; g.beginPath(); g.arc(R() * w, R() * h, .4 + R() * 1.5, 0, 7); g.fill(); }
  g.restore();
}
// a suit sign of height s, centred on (x, y)
export function suit(g, c, x, y, s) {
  g.save(); g.translate(x, y); g.scale(s / 100, s / 100); g.beginPath();
  if (c === 'h') { g.moveTo(0, 42); g.bezierCurveTo(-60, 0, -58, -46, -26, -48); g.bezierCurveTo(-10, -49, -2, -38, 0, -28); g.bezierCurveTo(2, -38, 10, -49, 26, -48); g.bezierCurveTo(58, -46, 60, 0, 0, 42); }
  else if (c === 'd') { g.moveTo(0, -50); g.quadraticCurveTo(18, -22, 40, 0); g.quadraticCurveTo(18, 22, 0, 50); g.quadraticCurveTo(-18, 22, -40, 0); g.quadraticCurveTo(-18, -22, 0, -50); }
  else if (c === 's') { g.moveTo(0, -50); g.bezierCurveTo(-8, -32, -54, -12, -48, 12); g.bezierCurveTo(-44, 32, -16, 36, -4, 18); g.lineTo(-14, 48); g.lineTo(14, 48); g.lineTo(4, 18); g.bezierCurveTo(16, 36, 44, 32, 48, 12); g.bezierCurveTo(54, -12, 8, -32, 0, -50); }
  else { for (const [cx, cy] of [[0, -24], [-24, 8], [24, 8]]) { g.moveTo(cx + 22, cy); g.arc(cx, cy, 22, 0, 7); } g.moveTo(-5, 10); g.lineTo(-15, 48); g.lineTo(15, 48); g.lineTo(5, 10); }
  g.closePath(); g.fillStyle = isRed(c) ? RED : BLACK; g.fill(); g.restore();
}
// where the pips of a number card go, in a 0..1 box
const PIPS = {
  2: [[.5, 0], [.5, 1]], 3: [[.5, 0], [.5, .5], [.5, 1]], 4: [[0, 0], [1, 0], [0, 1], [1, 1]], 5: [[0, 0], [1, 0], [.5, .5], [0, 1], [1, 1]],
  6: [[0, 0], [1, 0], [0, .5], [1, .5], [0, 1], [1, 1]], 7: [[0, 0], [1, 0], [.5, .25], [0, .5], [1, .5], [0, 1], [1, 1]],
  8: [[0, 0], [1, 0], [.5, .25], [0, .5], [1, .5], [.5, .75], [0, 1], [1, 1]], 9: [[0, 0], [1, 0], [0, .33], [1, .33], [.5, .5], [0, .67], [1, .67], [0, 1], [1, 1]],
  10: [[0, 0], [1, 0], [.5, .17], [0, .33], [1, .33], [0, .67], [1, .67], [.5, .83], [0, 1], [1, 1]],
};
const COURT = { J: ['#2f7de1', '#1a4f9c'], Q: ['#d3317a', '#8e1650'], K: ['#e0a21a', '#9c6a08'] };
function corner(g, c, v) {
  g.fillStyle = isRed(c) ? RED : BLACK; g.textAlign = 'center'; g.textBaseline = 'alphabetic';
  g.font = `700 ${v === '10' ? 66 : 76}px ${NUM}`; g.fillText(v, 56, 100); suit(g, c, 56, 142, 50);
}
function drawFace(c, v) {
  const [k, g] = face();
  g.fillStyle = INK; g.fillRect(0, 0, CW, CH); rr(g, 10, 10, CW - 20, CH - 20, 26);
  const paper = g.createLinearGradient(0, 0, CW, CH); paper.addColorStop(0, '#fffdf6'); paper.addColorStop(1, '#f1ebdc'); g.fillStyle = paper; g.fill();
  if (c === 'j') { // a printed joker: a burst star and the word, no suit
    const R = rng(v.length * 13 + 3); g.save(); g.translate(CW / 2, CH / 2);
    g.fillStyle = '#ffd21a'; for (let i = 0; i < 22; i++) spike(g, 0, 0, i / 22 * 6.283 + R() * .1, 170, 60, 10 + R() * 8);
    g.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 46 : 112, a = i / 10 * 6.283 - Math.PI / 2; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.closePath();
    g.fillStyle = RED; g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); g.restore();
    g.save(); g.font = `400 54px ${LOGO}`; g.textAlign = 'center'; g.lineJoin = 'round'; g.lineWidth = 10; g.strokeStyle = INK; g.fillStyle = '#fff';
    for (const [y, r] of [[96, 0], [CH - 60, Math.PI]]) { g.save(); g.translate(CW / 2, y); g.rotate(r); g.strokeText('JOKER', 0, 0); g.fillText('JOKER', 0, 0); g.restore(); }
    g.restore(); return k;
  }
  corner(g, c, v); g.save(); g.translate(CW, CH); g.rotate(Math.PI); corner(g, c, v); g.restore();
  if (PIPS[v]) {
    const x0 = 118, x1 = CW - 118, y0 = 120, y1 = CH - 120;
    for (const [u, w] of PIPS[v]) { const y = y0 + (y1 - y0) * w; g.save(); g.translate(x0 + (x1 - x0) * u, y); if (w > .5) g.rotate(Math.PI); suit(g, c, 0, 0, 74); g.restore(); }
  } else if (v === 'A') {
    suit(g, c, CW / 2, CH / 2, c === 's' ? 230 : 190);
    if (c === 's') { g.save(); g.font = `400 34px ${LOGO}`; g.fillStyle = '#fff'; g.textAlign = 'center'; g.fillText(WORD, CW / 2, CH / 2 + 8); g.restore(); }
  } else { // court cards: a framed panel with the big letter
    const [a, b] = COURT[v], x = 92, y = 112, w = CW - 184, h = CH - 224;
    g.save(); rr(g, x, y, w, h, 22); const q = g.createLinearGradient(0, y, 0, y + h); q.addColorStop(0, a); q.addColorStop(1, b); g.fillStyle = q; g.fill();
    g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); g.clip(); const R = rng(v.charCodeAt(0) * 7 + c.charCodeAt(0));
    g.fillStyle = 'rgba(255,255,255,.12)'; for (let i = 0; i < 26; i++) spike(g, CW / 2, CH / 2, i / 26 * 6.283 + R() * .1, 320, 90 + R() * 90, 4 + R() * 8);
    g.restore();
    g.save(); g.translate(CW / 2, CH / 2 - 10); g.font = `400 210px ${LOGO}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
    for (let o = 12; o >= 0; o -= 2) { g.strokeStyle = g.fillStyle = INK; g.lineWidth = 16; g.strokeText(v, -o, o * .6); g.fillText(v, -o, o * .6); }
    g.fillStyle = '#fff'; g.fillText(v, 0, 0); g.restore();
    g.save(); g.beginPath(); g.arc(CW / 2, CH / 2 + 118, 46, 0, 7); g.fillStyle = '#fffdf6'; g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); g.restore(); suit(g, c, CW / 2, CH / 2 + 118, 58);
  }
  return k;
}

// The RUNO wordmark with the game's own banner; drawn around (0, 0)
export function drawLogo(g, tag = TAG, top = TOP) {
  const L = [['R', -115, 3, -.03], ['U', -38, -2, .02], ['N', 40, -7, -.05], ['O', 118, -12, .03]];
  const each = f => L.forEach(([t, x, y, a]) => { g.save(); g.translate(x, y); g.rotate(a); g.scale(1.03, 1.06); g.font = `400 118px ${LOGO}`; f(t); g.restore(); });
  const shifted = (o, f) => { g.save(); g.translate(-o, o * .55); each(f); g.restore(); };
  g.save(); g.lineJoin = 'round'; g.textAlign = 'center'; g.textBaseline = 'alphabetic';
  g.save(); g.translate(0, 14); g.transform(1, -.05, 0, 1, 0, 0);
  g.strokeStyle = '#fff'; g.lineWidth = 21; for (const o of [0, 8, 15]) shifted(o, t => g.strokeText(t, 0, 0));
  g.strokeStyle = g.fillStyle = '#0d0c0e'; g.lineWidth = 13; for (let o = 0; o <= 15; o += 1.5) shifted(o, t => { g.strokeText(t, 0, 0); g.fillText(t, 0, 0); });
  const y = g.createLinearGradient(0, -100, 0, 10); y.addColorStop(0, '#fff06a'); y.addColorStop(1, '#ecd32c');
  g.fillStyle = y; each(t => g.fillText(t, 0, 0)); g.restore();
  g.save(); g.rotate(-.045); g.font = `400 25px ${LOGO}`; g.strokeStyle = '#0d0c0e'; g.lineWidth = 8; g.fillStyle = '#fff';
  g.strokeText(top, 8, 45); g.fillText(top, 8, 45);
  g.fillStyle = '#0d0c0e'; g.beginPath(); g.moveTo(-160, 53); g.lineTo(158, 47); g.lineTo(163, 103); g.lineTo(-155, 109); g.closePath(); g.fill();
  g.fillStyle = '#fff'; g.font = `400 56px ${LOGO}`; g.textAlign = 'left';
  const s = 290 / g.measureText(tag).width; let x = -142;
  [...tag].forEach((t, i) => { const w = g.measureText(t).width * s; g.save(); g.translate(x, 96 + (i % 2 ? -2 : 2)); g.rotate((i % 3 - 1) * .035); g.scale(s, 1); g.fillText(t, 0, 0); g.restore(); x += w; });
  g.restore(); g.restore();
}
function drawBack(style) {
  const [k, g] = face(), R = rng(5), blue = style === 'strict';
  g.fillStyle = INK; g.fillRect(0, 0, CW, CH);
  const gr = g.createRadialGradient(CW / 2, CH / 2, 30, CW / 2, CH / 2, 340); gr.addColorStop(0, blue ? '#1d5fd0' : '#b80a24'); gr.addColorStop(1, blue ? '#0c2e72' : '#830a1c');
  g.save(); rr(g, 21, 21, CW - 42, CH - 42, 24); g.fillStyle = gr; g.fill(); g.clip(); g.fillStyle = blue ? '#06173ad0' : '#4c0712d0';
  for (let i = 0; i < 64; i++) spike(g, CW / 2, CH / 2, i / 64 * 6.283 + R() * .08, 400, 120 + R() * 130, 3 + R() * 9);
  g.restore(); grunge(g, CW, CH, 77, 110);
  g.save(); g.translate(CW / 2, CH / 2 - 6); g.scale(.97, .97); drawLogo(g); g.restore();
  return k;
}

let aniso = 8;
export const setAniso = n => { aniso = n; };
export function toTexture(k, flipY = true) { const t = new THREE.CanvasTexture(k); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = aniso; t.flipY = flipY; return t; }
const cache = new Map();
// c: suit (s h c d), v: rank; 'x' is a card this player may not see; style picks the back
export function cardMaterial(c, v, style = 'normal') {
  if (c === 'x' || v === 'back') { const key = 'back:' + style; if (!cache.has(key)) cache.set(key, new THREE.MeshBasicMaterial({ map: toTexture(drawBack(style), false) })); return cache.get(key); }
  const key = c === 'j' ? 'joker' : c + v; if (!cache.has(key)) cache.set(key, new THREE.MeshBasicMaterial({ map: toTexture(drawFace(c, v), false) }));
  return cache.get(key);
}
// the cards that fly around the login world
export const SHOWCASE = [['s', 'A'], ['h', 'K'], ['d', 'Q'], ['c', 'J'], ['s', '10'], ['h', 'A'], ['d', '7'], ['c', 'K'], ['s', 'Q'], ['x', 'back']];
export const TOSS = [['s', 'A'], ['h', '9'], ['d', 'K'], ['c', '5'], ['s', 'J'], ['h', 'Q'], ['d', '2'], ['c', 'A']];
