// 33 Días: the fintech-led film template. Pure function of time; 1280x720 units, scaled 1.5x.
// Everything country-specific lives in data.js, flag.js and assets/map.json.
import * as M from './lib/motion.js';
import D from './data.js';
import flagArt from './flag.js';
const { E, prog, lerp, clamp, springU, SPRING } = M;
const MAP = await fetch('assets/map.json').then((r) => r.json());
const DAY = String(D.day).padStart(2, '0'), COUNTRY = D.country;
const C = { bg: '#FFFFFF', ink: '#111111', mute: '#565656', pale: '#E9E9E5', land: '#E6E6E1', bar: '#CFCFCA', txt: D.acc, on: '#FFFFFF', hub: '#FFFFFF', ...D.C, acc: D.acc };
const W = 1280, H = 720, L = 64, R = 1216;
const FR = 'Fraunces', IN = 'Inter', MO = 'PlexMono';
const S = [0, 10, 24, 40, 60, 76, 92, 108, 124, 138, 150, 166];
// count a display string such as "$44.7B" up to its value
const cnt = (s, p) => p >= 1 ? s : s.replace(/[\d,]*\.?\d+/, (n) => { const d = (n.split('.')[1] || '').length, v = +n.replace(/,/g, '') * p; return n.includes(',') ? Math.round(v).toLocaleString('en-US') : v.toFixed(d); });

let ctx;
const al = (a, f) => { if (a <= 0.003) return; const o = ctx.globalAlpha; ctx.globalAlpha = o * clamp(a); f(); ctx.globalAlpha = o; };
function T(s, x, y, size, o = {}) {
  ctx.font = `${o.it ? 'italic ' : ''}${o.w || 500} ${size}px ${o.f || IN}`;
  ctx.letterSpacing = `${o.ls || 0}px`; ctx.textAlign = o.a || 'left';
  if (o.halo) { ctx.strokeStyle = '#fff'; ctx.lineWidth = o.halo; ctx.lineJoin = 'round'; ctx.strokeText(s, x, y); }
  ctx.fillStyle = o.c || C.ink; ctx.fillText(s, x, y);
  const w = ctx.measureText(s).width; ctx.letterSpacing = '0px';
  if (globalThis.LINT && ctx.globalAlpha > 0.9) { const m = ctx.getTransform(), x0 = x - (o.a === 'right' ? w : o.a === 'center' ? w / 2 : 0); LINT.push({ s, x: x0, r: x0 + w, y: y + m.f / 1.5, size }); }
  return w;
}
const up = (u, u0, f, d = 18) => { const p = E.outCubic(prog(u, u0, u0 + 0.9)); al(p, () => { ctx.save(); ctx.translate(0, (1 - p) * d); f(p); ctx.restore(); }); };
const rect = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); };
const rr = (x, y, w, h, r) => { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); };
const grow = (u, u0, d = 1.6) => E.outCubic(prog(u, u0, u0 + d));
const lines = (arr, x, y, size, lh, o) => arr.forEach((s, i) => T(s, x, y + i * lh, size, o));

// ------------------------------------------------------------ frame furniture (locked)
function chrome() {
  rect(0, 0, W, 14, C.acc);
  const w = T(COUNTRY.toUpperCase(), L, 53, 21, { f: FR, w: 800, ls: 0.8 });
  rect(L + w + 13, 35, 1.5, 21, C.ink);
  T('LATIN AMERICA & THE CARIBBEAN, ONE A DAY', L + w + 28, 52, 12, { w: 600, ls: 1.6 });
  const s = `DAY ${DAY} / 33`;
  ctx.font = `600 14px ${MO}`; const pw = ctx.measureText(s).width + 28;
  ctx.strokeStyle = C.ink; ctx.lineWidth = 1.5; rr(R - pw, 31, pw, 29, 14.5); ctx.stroke();
  T(s, R - pw + 14, 50.5, 14, { f: MO, w: 600 });
  rect(L, 71, R - L, 1.5, C.ink);
}
const source = (s) => T(s, L, 696, 12, { f: MO, c: C.mute });
const small = () => T(`${DAY}/33`, R, 696, 13, { f: MO, w: 600, a: 'right' });
function head(u, b, kick, h, src) {
  source(src); small();
  up(u, b + 0.5, () => { rect(L, 97, 11, 11, C.acc); T(kick, L + 20, 108, 15, { f: MO, w: 600 }); });
  up(u, b + 0.7, () => T(h, L, 161, 50, { f: FR, w: 800, ls: -0.8 }), 26);
}


// ------------------------------------------------------------ title
function title(u) {
  source(D.titleSrc || 'Source: World Bank / ITU, individuals using the internet, 2024');
  const two = D.names.length > 1, fy = two ? 150 : 190;
  ctx.save(); ctx.beginPath(); ctx.rect(L - 1, fy - 1, 193 * E.outCubic(prog(u, -0.6, 1.2)), 130); ctx.clip();
  ctx.save(); ctx.beginPath(); ctx.rect(L, fy, 192, 128); ctx.clip(); flagArt(ctx, L, fy, 192, 128); ctx.restore();
  ctx.strokeStyle = C.ink; ctx.lineWidth = 1; ctx.strokeRect(L + 0.5, fy + 0.5, 191, 127); ctx.restore();
  const size = two ? 112 : 168, f = `800 ${size}px ${FR}`; let n = 0;
  D.names.forEach((nm, k) => {
    const base = two ? 392 + k * 108 : 478, Lx = M.layout(ctx, nm, f, two ? -2 : -3);
    ctx.save(); ctx.beginPath(); ctx.rect(0, base - size * 0.88, W, size * 1.13); ctx.clip();
    Lx.glyphs.forEach((g) => { const q = springU(u, 1 + n++ * (two ? 0.12 : 0.22), SPRING.gentle); if (q > 0) M.glyph(ctx, g.ch, L - (two ? 4 : 6) + g.cx, base + (1 - q) * size * 1.13, f, C.ink); });
    ctx.restore();
  });
  up(u, 4, () => { const y = two ? 576 : 560, a = T(`#${D.day} in Latin America & the Caribbean by internet use · `, L, y, 28, { w: 500 }); T(`${D.online}% online`, L + a, y, 28, { w: 600, c: C.txt }); });
}
function glance(u) {
  const b = S[1], g = D.glance; head(u, b, 'The country in three numbers', g.h, g.src);
  [[`${D.online}%`, 'online', 'Region 81.7%, world 71.2%'], g.people, g.gdp].forEach(([n, t, d], i) => {
    const x = L + i * 392;
    up(u, b + 1.3 + i * 1.5, () => { rect(x, 236, 352, 1.5, C.ink); ctx.font = `800 88px ${FR}`; T(n, x - 3, 352, Math.min(88, 88 * 345 / ctx.measureText(n).width), { f: FR, w: 800, ls: -2, c: i ? C.ink : C.txt }); T(t, x, 404, 26, { w: 600 }); T(d, x, 438, 19, { c: C.mute }); });
  });
  const q = grow(u, b + 5.6, 2);
  al(prog(u, b + 5.2, b + 6), () => [[D.short || COUNTRY, +D.online, C.acc], ['Region', 81.7, C.ink], ['World', 71.2, '#8A8A86']].forEach(([n, v, c], i) => { const y = 506 + i * 48, x = L + 124; T(n, L, y + 22, 19, { w: 600 }); rect(x, y, 916, 30, C.pale); rect(x, y, 916 * v / 100 * q, 30, c); T(v.toFixed(1) + '%', R, y + 23, 22, { f: FR, w: 800, a: 'right' }); }));
}
// ------------------------------------------------------------ the five daily questions: 1 yes, .5 partly, 0 no
const QS = ['Public payment rail?', 'Digital banks?', 'Wallets?', 'Robo-advisers?', 'What is missing?'];
function five(u) {
  const b = S[2]; head(u, b, 'Fintech: the five questions', D.five.h, D.five.src);
  D.five.rows.forEach(([yes, a, d], i) => {
    const y = 192 + i * 93, u0 = b + 1.4 + i * 2.1;
    up(u, u0, () => {
      rect(L, y, R - L, 1.5, C.ink);
      const r = 10 * clamp(springU(u, u0 + 0.5, SPRING.bouncy), 0, 1.15), x = L + 11;
      ctx.beginPath(); ctx.arc(x, y + 46, r, 0, 7); ctx.fillStyle = yes === 1 ? C.txt : '#fff'; ctx.fill();
      if (yes === 0.5) { ctx.beginPath(); ctx.arc(x, y + 46, r, Math.PI / 2, Math.PI * 1.5); ctx.fillStyle = C.txt; ctx.fill(); }
      ctx.beginPath(); ctx.arc(x, y + 46, r, 0, 7); ctx.strokeStyle = yes ? C.txt : C.ink; ctx.lineWidth = 2; ctx.stroke();
      T(QS[i], L + 38, y + 53, 22, { w: 600 });
      T(a, 350, y + 57, 35, { f: FR, w: 800, c: yes ? C.txt : C.ink });
      lines(d, 826, y + 40, 19, 27, { c: C.mute });
    });
  });
}
// ------------------------------------------------------------ the standout
function standout(u) {
  const b = S[3], s = D.stand; head(u, b, `The standout: ${s.name}`, s.h, s.src);
  up(u, b + 1, () => T(s.label, L, 218, 21, { w: 600 }));
  const n = s.bars.length, step = 590 / n, bw = Math.min(step - 20, 130), max = Math.max(...s.bars.map((r) => r[1]));
  s.bars.forEach(([y, v, t], i) => {
    const q = grow(u, b + 1.5 + i * (4.2 / n), 1.5), x = L + i * step, h = 350 * v / max * q, last = i === n - 1;
    rect(x, 624 - h, bw, h, last ? C.acc : C.bar);
    if (q > 0.02) al(q, () => T(cnt(t, q), x + bw / 2, 624 - h - 12, last ? 34 : 26, { f: FR, w: 800, a: 'center', c: last ? C.txt : C.ink }));
    al(q, () => T(y, x + bw / 2, 652, 17, { f: MO, w: 600, a: 'center' }));
  });
  s.nums.forEach(([m, d], i) => { const y = 196 + i * 154; up(u, b + 6.4 + i * 3, () => { rect(716, y, R - 716, 1.5, C.ink); T(m, 713, y + 66, 60, { f: FR, w: 800, ls: -1, c: i ? C.ink : C.txt }); lines(d, 716, y + 98, 20, 28, {}); }); });
}
// ------------------------------------------------------------ the challengers
function chal(u) {
  const b = S[4], s = D.chal; head(u, b, 'The challengers', s.h, s.src);
  up(u, b + 1, () => T(s.label, L, 218, 21, { w: 600 }));
  const n = s.rows.length, dy = 324 / n, sub = s.rows.some((r) => r[3]), bh = Math.min(56, dy - (sub ? 46 : 38)), max = Math.max(...s.rows.map((r) => r[1]));
  s.rows.forEach(([nm, v, t, d], i) => {
    const y = 246 + i * dy, p = grow(u, b + 1.5 + i * (3.3 / n), 1.6), wd = 590 * v / max;
    if (!sub) { up(u, b + 1.4 + i * (3.3 / n), () => T(nm, L, y + 14, 19, { w: 600 }), 6); const full = wd > 470; const hi = s.hl ? s.hl.includes(i) : !i; rect(L, y + 24, wd * p, bh, hi ? C.acc : C.bar); al(prog(p, 0.4, 0.9), () => T(t, full ? L + wd * p - 14 : L + wd * p + 12, y + 24 + bh / 2 + 9, 25, { f: FR, w: 800, a: full ? 'right' : 'left', c: full && hi ? C.on : C.ink })); return; }
    const big = wd > 250, hi = !i, on = hi ? C.on : C.ink;
    rect(L, y, wd * p, bh, hi ? C.acc : C.bar);
    al(prog(p, 0.55, 0.9), () => {
      if (big) { T(nm, L + 14, y + bh / 2 + 9, 24, { w: 600, c: on }); T(t, L + wd * p - 14, y + bh / 2 + 11, 30, { f: FR, w: 800, a: 'right', c: on }); }
      else { const a = T(nm, L + wd * p + 12, y + bh / 2 + 9, 24, { w: 600 }); T(t, L + wd * p + 26 + a, y + bh / 2 + 11, 30, { f: FR, w: 800 }); }
      T(d, L, y + bh + 26, 18, { c: C.mute });
    });
  });
  up(u, b + 5.6, () => { rect(L, 582, 590, 1.5, C.ink); lines(s.foot, L, 614, 19, 28, {}); });
  up(u, b + 7, () => {
    rr(716, 196, 500, 456, 4); ctx.fillStyle = C.acc; ctx.fill();
    T(s.big, 744, 298, 92, { f: FR, w: 800, c: C.on, ls: -2 });
    lines(s.bigl, 748, 340, 21, 30, { w: 600, c: C.on });
    al(prog(u, b + 9.4, b + 10.2), () => { rect(748, 404, 436, 1.5, C.on); T(s.t, 748, 450, 30, { f: FR, w: 800, c: C.on }); lines(s.txt, 748, 488, 20.5, 31, { w: 600, c: C.on }); });
  });
}
// ------------------------------------------------------------ the rules
function rules(u) {
  const b = S[5], s = D.rules; head(u, b, 'The rules', s.h, s.src);
  up(u, b + 1.3, () => {
    T('How tightly regulated, our read', L, 224, 21, { w: 600 });
    for (let i = 0; i < 10; i++) { rect(L + i * 48, 244, 43, 34, C.pale); const f = clamp(s.score - i); if (f > 0) rect(L + i * 48, 244, 43 * f * grow(u, b + 1.8 + i * 0.2, 0.5), 34, C.acc); }
    T(`${s.score} out of 10`, L - 2, 352, 60, { f: FR, w: 800, c: C.txt, ls: -1 });
    lines(s.who, L, 392, 20, 29, {});
  });
  up(u, b + 9, () => { rect(L, 468, 475, 1.5, C.ink); T(s.n, L - 2, 540, 60, { f: FR, w: 800, ls: -1 }); lines(s.nl, L, 574, 20, 28, {}); });
  s.list.forEach(([d, t, t2], i) => up(u, b + 3.8 + i * 1.3, () => { const y = 200 + i * 114; rect(612, y, R - 612, 1.5, C.ink); T(d, 612, y + 46, 20, { f: MO, w: 600 }); T(t, 760, y + 46, 25, { f: FR, w: 800 }); T(t2, 760, y + 78, 25, { f: FR, w: 800 }); }));
}
// ------------------------------------------------------------ trade
function bars(u, b, rows, right, y0, h, step) {
  ctx.font = `600 20px ${IN}`; const x0 = L + Math.max(...rows.map((r) => ctx.measureText(r[0]).width)) + 16, wMax = right - 110 - x0, dy = h / rows.length, max = Math.max(...rows.map((r) => r[1] || 0));
  rows.forEach(([n, v, t], i) => {
    const y = y0 + i * dy, u0 = b + 1.6 + i * step, p = grow(u, u0, 1.5);
    up(u, u0 - 0.2, () => T(n, x0 - 16, y + 27, 20, { w: 600, a: 'right' }), 6);
    if (v == null) { al(p, () => T(t, x0, y + 27, 18, { c: C.mute })); return; }
    rect(x0, y, wMax * v / max * p, 38, i ? C.bar : C.acc);
    if (p > 0.02) al(p, () => T(cnt(t, p), x0 + wMax * v / max * p + 12, y + 29, 26, { f: FR, w: 800 }));
  });
}
function sells(u) {
  const b = S[6], s = D.sells; head(u, b, 'What it sells', s.h, s.src);
  bars(u, b, s.rows, 750, 212, Math.min(372, s.rows.length * 72), 0.75);
  up(u, b + 6.2, () => T(s.foot, L, 634, 21, { w: 600 }));
  up(u, b + 7, () => {
    rr(770, 212, 446, 426, 4); ctx.fillStyle = C.acc; ctx.fill();
    T(s.big, 797, 306, 78, { f: FR, w: 800, c: C.on, ls: -1.5 }); lines(s.bigl, 800, 350, 23, 31, { w: 600, c: C.on });
    al(prog(u, b + 9.2, b + 10), () => { rect(800, 424, 386, 1.5, C.on); lines(s.txt, 800, 468, 23, 34, { w: 600, c: C.on }); });
  });
}
function buys(u) {
  const b = S[7], s = D.buys, x = 790, mx = Math.max(s.ex[0], s.im[0]); head(u, b, 'What it buys', s.h, s.src);
  bars(u, b, s.rows, 760, 216, Math.min(372, s.rows.length * 76), 0.9);
  up(u, b + 6.2, () => T(s.foot, L, 622, 20, { w: 600, c: C.mute }), 0);
  up(u, b + 6.5, () => T(s.label, x, 232, 24, { w: 600 }));
  [['Exports', ...s.ex, C.acc, C.on], ['Imports', ...s.im, C.bar, C.ink]].forEach(([n, v, t, c, on], i) => {
    const y = 258 + i * 84, p = grow(u, b + 7 + i * 0.8, 1.6), w = 426 * v / mx, inside = w > 230;
    rect(x, y, w * p, 62, c);
    al(prog(p, 0.45, 0.8), () => { if (inside) { T(n, x + 14, y + 39, 20, { w: 600, c: on }); T(cnt(t, p), x + w * p - 14, y + 41, 28, { f: FR, w: 800, a: 'right', c: on }); } else { const a = T(n, x + w * p + 12, y + 39, 20, { w: 600 }); T(t, x + w * p + 24 + a, y + 41, 28, { f: FR, w: 800 }); } });
  });
  up(u, b + 9.5, () => { T(s.bal, x - 3, 516, 76, { f: FR, w: 800, c: C.txt, ls: -1.5 }); T(s.ball, x, 556, 21, { w: 600 }); lines(s.sub, x, 586, 17.5, 25, { c: C.mute }); });
}
// ------------------------------------------------------------ politics + business climate
function politics(u) {
  const b = S[8], s = D.pol, w = 560; head(u, b, 'Politics & business climate', s.h, s.src);
  up(u, b + 1.4, () => { T(s.label, L, 224, 21, { w: 600 }); });
  up(u, b + 1.9, () => { T(s.big, L - 2, 292, 58, { f: FR, w: 800, ls: -1 }); lines(s.bigl, L, 330, 20, 28, {}); });
  s.ev.forEach(([d, t], i) => up(u, b + 3.8 + i * 1.1, () => { const y = 412 + i * 38; T(d, L, y, 17, { f: MO, w: 600 }); T(t, L + 110, y, 19.5); }, 10));
  up(u, b + 7, () => { rect(L, 518, w, 1.5, C.ink); const a = T(s.n, L - 2, 590, 58, { f: FR, w: 800, c: C.txt, ls: -1 }); lines(s.nl, L + a + 22, 564, 19, 28, {}); });
  const x = 710, c = s.card;
  up(u, b + 8, () => {
    ctx.strokeStyle = C.ink; ctx.lineWidth = 1.5; rr(x, 200, 506, 452, 4); ctx.stroke();
    T(c.k, x + 28, 240, 14, { f: MO, w: 600 }); const q = grow(u, b + 8.4, 2);
    if (c.bars) c.bars.forEach(([n, v], i) => { const y = 272 + i * (228 / c.bars.length); T(n, x + 28, y + 18, 20, { w: 600 }); T((v * q).toFixed(1), x + 478, y + 22, 30, { f: FR, w: 800, a: 'right', c: i ? C.ink : C.txt }); rect(x + 28, y + 30, 450, 14, C.pale); rect(x + 28, y + 30, 450 * v / 100 * q, 14, i ? C.ink : C.acc); });
    else { const a = T(cnt(c.n, q), x + 24, 344, 100, { f: FR, w: 800, ls: -2, c: C.txt }); if (c.of) T(c.of, x + 34 + a, 344, 28, { f: FR, w: 800 }); rect(x + 28, 372, 450, 14, C.pale); rect(x + 28, 372, 450 * c.f * q, 14, C.acc); T(c.l1, x + 28, 424, 21, { w: 600 }); T(c.l2, x + 28, 454, 19, { c: C.mute }); }
  });
  up(u, b + 10.5, () => { rect(x + 28, 506, 450, 1.5, C.ink); T(c.t, x + 28, 546, 20, { w: 600 }); lines(c.txt, x + 28, 578, 19, 28, { c: C.mute }); }, 8);
}
// ------------------------------------------------------------ direct flights
const MY = 178, [HX, HY0] = MAP.hub, HY = HY0 + MY, FL = 0.9;
const NAMES = { L: 'Latin America & Caribbean', N: 'North America', E: 'Europe', A: 'Africa', M: 'Middle East', O: 'Oceania', S: 'Asia' };
const keys = Object.keys(NAMES).filter((k) => MAP.dest.some((d) => d.reg === k)), slot = 5 / keys.length;
const REG = keys.map((k, i) => [k, NAMES[k], 139.1 + i * slot, Math.min(0.25, slot * 0.82 / MAP.dest.filter((d) => d.reg === k).length)]);
const ARCS = REG.flatMap(([r, , u0, st]) => MAP.dest.filter((d) => d.reg === r)
  .map((d) => ({ ...d, x: d.xy[0], y: d.xy[1] + MY })).sort((a, b) => Math.hypot(a.x - HX, a.y - HY) - Math.hypot(b.x - HX, b.y - HY))
  .map((d, i) => { const dist = Math.hypot(d.x - HX, d.y - HY); return { ...d, u0: u0 + i * st, dist, cx: (d.x + HX) / 2, cy: (d.y + HY) / 2 - dist * 0.2 }; }));
const SEAS = ARCS.filter((d) => d.s).length, LAB = D.fl.lab;
let mapCv;
function initMap() {
  mapCv = document.createElement('canvas'); mapCv.width = 1920; mapCv.height = 750;
  const c = mapCv.getContext('2d'); c.scale(1.5, 1.5); c.fillStyle = C.land; c.fill(new Path2D(MAP.land)); c.fillStyle = C.acc; c.fill(new Path2D(MAP.country));
}
function flights(u) {
  const b = S[9], s = D.fl;
  al(prog(u, b + 0.2, b + 0.9), () => ctx.drawImage(mapCv, 0, MY, 1280, 500));
  for (const d of ARCS) {
    const p = E.inOutCubic(prog(u, d.u0, d.u0 + FL)); if (p <= 0) continue;
    const q1x = lerp(HX, d.cx, p), q1y = lerp(HY, d.cy, p), q2x = lerp(q1x, lerp(d.cx, d.x, p), p), q2y = lerp(q1y, lerp(d.cy, d.y, p), p);
    ctx.strokeStyle = C.ink; ctx.lineWidth = d.dist > 190 ? 1.6 : 1; ctx.globalAlpha = p < 1 ? 1 : 0.6;
    ctx.beginPath(); ctx.moveTo(HX, HY); ctx.quadraticCurveTo(q1x, q1y, q2x, q2y); ctx.stroke(); ctx.globalAlpha = 1;
    if (p < 1) { const a = Math.atan2(q2y - q1y, q2x - q1x); ctx.save(); ctx.translate(q2x, q2y); ctx.rotate(a); ctx.fillStyle = C.ink; ctx.beginPath(); ctx.moveTo(5, 0); ctx.lineTo(-6, 4.5); ctx.lineTo(-6, -4.5); ctx.fill(); ctx.restore(); }
  }
  for (const d of ARCS) { const k = springU(u, d.u0 + FL - 0.1, SPRING.bouncy); if (k <= 0) continue; ctx.beginPath(); ctx.arc(d.x, d.y, 3.7 * k, 0, 7); ctx.fillStyle = d.s ? '#fff' : C.ink; ctx.fill(); ctx.strokeStyle = d.s ? C.ink : '#fff'; ctx.lineWidth = d.s ? 1.6 : 0.8; ctx.stroke(); }
  for (const d of ARCS) { const l = LAB[d.name]; if (l) al(prog(u, d.u0 + FL, d.u0 + FL + 0.5), () => T(l[3] || d.name, d.x + l[0], d.y + l[1], 14, { w: 600, a: l[2] || 'left', halo: 6 })); }
  if (u > b + 1) { const ph = (u - b) % 1; al((1 - ph) * 0.9, () => { ctx.strokeStyle = C.ink; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(HX, HY, 6 + ph * 18, 0, 7); ctx.stroke(); }); ctx.fillStyle = C.hub; ctx.strokeStyle = C.ink; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(HX, HY, 6, 0, 7); ctx.fill(); ctx.stroke(); }
  head(u, b, `Direct flights from ${s.from}`, `${ARCS.length} cities, nonstop`, s.src);
  s.facts.forEach(([n, t], i) => up(u, b + 1.6 + i * 0.5, () => { const x = s.facts.length === 3 ? [700, 882, 1062][i] : [820, 1020][i]; T(n, x, 122, 32, { f: FR, w: 800 }); lines(t, x, 144, 14.5, 18, { c: C.mute }); }, 8));
  up(u, b + 1.5, () => {
    const hh = 96 + REG.length * 28 + (SEAS ? 0 : -24), y0 = 668 - hh, yy = y0 + 30;
    rr(L, y0, 300, hh, 4); ctx.fillStyle = '#fff'; ctx.fill(); ctx.strokeStyle = C.ink; ctx.lineWidth = 1.5; ctx.stroke(); let tot = 0;
    REG.forEach(([r, n], i) => { const c = ARCS.filter((d) => d.reg === r && u >= d.u0 + FL - 0.1).length; tot += c; const y = yy + i * 28; T(n, L + 18, y, 16.5, { w: 600, c: c ? C.ink : '#767676' }); T(String(c), L + 282, y, 18, { f: MO, w: 600, a: 'right', c: c ? C.ink : '#767676' }); });
    const y = yy + REG.length * 28 - 14; rect(L + 18, y, 264, 1.5, C.ink); T('Total', L + 18, y + 26, 18, { w: 600 }); T(String(tot), L + 282, y + 28, 26, { f: FR, w: 800, a: 'right', c: C.txt });
    if (SEAS) { ctx.beginPath(); ctx.arc(L + 24, y + 50, 4, 0, 7); ctx.fillStyle = '#fff'; ctx.fill(); ctx.stroke(); T(`seasonal (${SEAS})`, L + 36, y + 55, 14, { c: C.mute }); }
  });
}
// ------------------------------------------------------------ takeaways
function outro(u) {
  const b = S[10]; head(u, b, 'Three takeaways', `${D.the || COUNTRY} in three lines`, 'Sources: as cited in each section');
  ctx.font = `800 64px ${FR}`; const tx = L + Math.max(...D.take.map((t) => ctx.measureText(t[0]).width)) + 36;
  D.take.forEach(([n, t, t2], i) => up(u, b + 1.5 + i * 2, () => { const y = 196 + i * 108; rect(L, y, R - L, 1.5, C.ink); T(n, L, y + 74, 64, { f: FR, w: 800, c: C.txt, ls: -1 }); T(t, tx, y + 47, 25, { w: 600 }); T(t2, tx, y + 79, 22, { c: C.mute }); }));
  const k = springU(u, b + 8.5, SPRING.gentle);
  if (k > 0) al(k, () => { ctx.save(); ctx.translate((1 - k) * 60, 0); rr(L, 546, R - L, 104, 4); ctx.fillStyle = C.acc; ctx.fill(); T(`Tomorrow: ${D.next}`, L + 30, 614, 44, { f: FR, w: 800, c: C.on }); ctx.restore(); });
}

// ------------------------------------------------------------ wipes
function wipe(u) {
  for (let i = 1; i < S.length - 1; i++) {
    const B = S[i]; if (u < B - 0.75 || u > B + 1.1) continue;
    const inn = E.outCubic(prog(u, B - 0.75, B - 0.05)), out = E.inOutCubic(prog(u, B + 0.3, B + 1.05));
    const x0 = out * W, x1 = inn * W; if (x1 <= x0) continue;
    ctx.save(); ctx.beginPath(); ctx.rect(x0, 0, x1 - x0, H); ctx.clip(); rect(0, 0, W, H, C.acc);
    T(String(i).padStart(2, '0'), L - 8, 470, 340, { f: FR, w: 800, c: C.on, ls: -8 });
    ctx.restore();
  }
}

const SC = [title, glance, five, standout, chal, rules, sells, buys, politics, flights, outro];
// the score is transposed per country; the sound hits follow it
const PC = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'], SH = D.semitones || 0;
const tr = (p) => { const m = PC.indexOf(p.slice(0, -1)) + 12 * +p.slice(-1) + SH; return PC[((m % 12) + 12) % 12] + Math.floor(m / 12); };
const HITS = [[0, 'flag', 'impact', { gain: 0.45 }], [1, 'name', 'pop', { pitch: tr('G4') }], [4, 'subline', 'tick']];
for (let i = 1; i < S.length - 1; i++) HITS.push([S[i], `wipe ${i}`, 'whoosh', { len: 0.5, gain: 0.24 }], [S[i] + 0.7, `heading ${i}`, 'tick']);
const hit = (b, p) => HITS.push([+b.toFixed(3), 'item', 'pop', { pitch: tr(p), gain: 0.16 }]), SCALE = ['G4', 'A4', 'B4', 'D5', 'E5', 'G5'];
[11.5, 13, 14.5].forEach((b, i) => hit(b, ['D5', 'B4', 'G4'][i]));
for (let i = 0; i < 5; i++) hit(25.6 + i * 2.1, ['G4', 'A4', 'B4', 'C5', 'D5'][i]);
D.stand.bars.forEach((_, i) => hit(41.7 + i * 4.2 / D.stand.bars.length, SCALE[i]));
[46.6, 49.6, 52.6].forEach((b, i) => hit(b, ['G4', 'B4', 'D5'][i]));
D.chal.rows.forEach((_, i) => hit(61.7 + i * 3.3 / D.chal.rows.length, ['D5', 'B4', 'A4', 'G4', 'D4'][i]));
[[67.2, 'G5'], [69.6, 'D5'], [79.9, 'G4'], [81.2, 'A4'], [82.5, 'B4'], [83.8, 'D5'], [85.2, 'G5'], [99.2, 'G5'], [101.4, 'D5'], [117.7, 'G5'], [126, 'G4'], [131, 'B4'], [132.2, 'D5'], [151.7, 'G4'], [153.7, 'B4'], [155.7, 'D5']].forEach(([b, p]) => hit(b, p));
D.sells.rows.slice(0, 4).forEach((_, i) => hit(93.7 + i * 0.75, ['D5', 'C5', 'B4', 'A4'][i]));
D.buys.rows.slice(0, 4).forEach((_, i) => hit(109.7 + i * 0.9, ['D5', 'C5', 'B4', 'A4'][i]));
ARCS.forEach((d, i) => HITS.push([+(d.u0 + FL).toFixed(3), `lands ${d.name}`, 'blip', { pitch: tr(['G5', 'A5', 'B5', 'D6', 'E6'][i % 5]), gain: 0.07 }]));
HITS.push([158.5, 'tomorrow', 'bell', { pitch: tr('G5'), gain: 0.2 }]);
HITS.sort((a, b) => a[0] - b[0]);

M.film({
  fonts: [`800 100px ${FR}`, `italic 800 30px ${FR}`, `500 20px ${IN}`, `600 20px ${IN}`, `500 12px ${MO}`, `600 14px ${MO}`],
  hits: HITS,
  samples: (t) => { const u = M.U(t); return S.slice(1, -1).some((B) => u > B - 0.8 && u < B + 1.1) ? 12 : 1; },
  init() { initMap(); },
  draw(c, u) {
    ctx = c; c.save(); c.scale(1.5, 1.5); rect(0, 0, W, H, C.bg);
    let i = 0; while (i < SC.length - 1 && u >= S[i + 1]) i++;
    SC[i](u); chrome(); wipe(u); c.restore();
  },
});
