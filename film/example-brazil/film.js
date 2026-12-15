// 33 Días, Day 09: Brazil, fintech-led cut. Pure function of time; laid out in 1280x720 units, scaled 1.5x.
import * as M from './lib/motion.js';
const { E, prog, lerp, clamp, springU, SPRING } = M;
const MAP = await fetch('assets/map.json').then((r) => r.json());

const DAY = '09', COUNTRY = 'Brazil', NEXT = '#10 Mexico';
const C = { bg: '#FFFFFF', ink: '#111111', mute: '#565656', acc: '#009739', yel: '#FFDF00', blu: '#012169', pale: '#E9E9E5', land: '#E6E6E1' };
const W = 1280, H = 720, L = 64, R = 1216;
const FR = 'Fraunces', IN = 'Inter', MO = 'PlexMono';
const S = [0, 10, 24, 40, 60, 76, 92, 108, 124, 138, 150, 166];

let ctx;
const al = (a, f) => { if (a <= 0.003) return; const o = ctx.globalAlpha; ctx.globalAlpha = o * clamp(a); f(); ctx.globalAlpha = o; };
function T(s, x, y, size, o = {}) {
  ctx.font = `${o.it ? 'italic ' : ''}${o.w || 500} ${size}px ${o.f || IN}`;
  ctx.letterSpacing = `${o.ls || 0}px`; ctx.textAlign = o.a || 'left';
  if (o.halo) { ctx.strokeStyle = '#fff'; ctx.lineWidth = o.halo; ctx.lineJoin = 'round'; ctx.strokeText(s, x, y); }
  ctx.fillStyle = o.c || C.ink; ctx.fillText(s, x, y);
  const w = ctx.measureText(s).width; ctx.letterSpacing = '0px'; return w;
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
function flag(x, y, w, h, p) {
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, w * p, h); ctx.clip();
  rect(x, y, w, h, C.acc);
  const cx = x + w / 2, cy = y + h / 2, m = h * 0.1;
  ctx.fillStyle = C.yel; ctx.beginPath(); ctx.moveTo(x + m, cy); ctx.lineTo(cx, y + m); ctx.lineTo(x + w - m, cy); ctx.lineTo(cx, y + h - m); ctx.fill();
  const r = h * 0.245;
  ctx.fillStyle = C.blu; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.clip();
  ctx.strokeStyle = '#fff'; ctx.lineWidth = h * 0.036; ctx.beginPath(); ctx.arc(cx - h * 0.12, cy + h * 0.55, h * 0.59, 0, 7); ctx.stroke();
  ctx.fillStyle = '#fff';
  [[-.1, .03], [-.02, .09], [.05, .06], [.1, .13], [-.06, .15], [.02, .18], [.13, .05], [-.15, .08], [.06, -.13]].forEach(([a, b]) => { ctx.beginPath(); ctx.arc(cx + a * h, cy + b * h, h * 0.011, 0, 7); ctx.fill(); });
  ctx.restore();
  ctx.strokeStyle = C.ink; ctx.lineWidth = 1; ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
  ctx.restore();
}
function title(u) {
  source('Source: World Bank / ITU, individuals using the internet, 2024');
  flag(L, 190, 192, 128, E.outCubic(prog(u, -0.6, 1.2)));
  const f = `800 168px ${FR}`, Lx = M.layout(ctx, COUNTRY, f, -3);
  ctx.save(); ctx.beginPath(); ctx.rect(0, 330, W, 190); ctx.clip();
  Lx.glyphs.forEach((g, i) => {
    const k = springU(u, 1 + i * 0.22, SPRING.gentle);
    if (k > 0) M.glyph(ctx, g.ch, L - 6 + g.cx, 478 + (1 - k) * 190, f, C.ink);
  });
  ctx.restore();
  up(u, 4, () => {
    const a = T('#9 in Latin America & the Caribbean by internet use · ', L, 560, 28, { w: 500 });
    T('84.5% online', L + a, 560, 28, { w: 600, c: C.acc });
  });
}

// ------------------------------------------------------------ the country in three numbers
function glance(u) {
  const b = S[1]; head(u, b, 'The country in three numbers', 'Latin America\u2019s biggest country', 'Sources: World Bank / ITU 2024 (internet) and 2025 (GDP, current US$); IBGE estimate 2026 (people)');
  [['84.5%', 'online', 'Region 81.7%, world 71.2%'], ['214.2M', 'people', 'Growing 0.37% a year, and slowing'], ['$10,713', 'GDP per person', 'Up from $9,281 in 2022']].forEach(([n, t, d], i) => {
    const x = L + i * 392;
    up(u, b + 1.3 + i * 1.5, () => { rect(x, 236, 352, 1.5, C.ink); T(n, x - 3, 352, 88, { f: FR, w: 800, ls: -2, c: i ? C.ink : C.acc }); T(t, x, 404, 26, { w: 600 }); T(d, x, 438, 19, { c: C.mute }); });
  });
  const q = grow(u, b + 5.6, 2);
  al(prog(u, b + 5.2, b + 6), () => {
    [['Brazil', 84.5, C.acc], ['Region', 81.7, C.ink], ['World', 71.2, '#8A8A86']].forEach(([n, v, c], i) => { const y = 506 + i * 48; T(n, L, y + 22, 19, { w: 600 }); rect(L + 100, y, 940, 30, C.pale); rect(L + 100, y, 940 * v / 100 * q, 30, c); T(v.toFixed(1) + '%', R, y + 23, 22, { f: FR, w: 800, a: 'right' }); });
  });
}

// ------------------------------------------------------------ horizontal bars
function bars(u, b, rows, x0, wMax, max, y0, dy, hl, step = 1.1) {
  rows.forEach(([n, v], i) => {
    const y = y0 + i * dy, u0 = b + 1.6 + i * step, p = grow(u, u0, 1.5);
    up(u, u0 - 0.2, () => T(n, x0 - 16, y + 27, 20, { w: 600, a: 'right' }), 6);
    rect(x0, y, wMax * v / max * p, 38, hl.includes(i) ? C.acc : '#CFCFCA');
    if (p > 0.02) al(p, () => T('$' + (v * p).toFixed(1) + 'B', x0 + wMax * v / max * p + 12, y + 29, 26, { f: FR, w: 800 }));
  });
}
function exportsS(u) {
  const b = S[6]; head(u, b, 'What it sells', 'Oil edges out soybeans', 'Sources: MDIC/Secex via InvestNews & Agência Brasil; World\u2019s Top Exports, 2025; Al Jazeera');
  bars(u, b, [['Crude oil', 44.7], ['Soybeans', 43.5], ['Iron ore', 29.0], ['Beef', 16.6], ['Coffee', 14.9], ['Sugar', 14.1]], 190, 400, 44.7, 212, 62, [0], 0.75);
  up(u, b + 6.2, () => T('$348.7B of goods exports in 2025, a record', L, 634, 22, { w: 600 }));
  up(u, b + 7, () => {
    rr(770, 212, 446, 426, 4); ctx.fillStyle = C.acc; ctx.fill();
    T('~$100B', 800, 306, 78, { f: FR, w: 800, c: '#fff', ls: -1.5 });
    lines(['went to China, close to 29%', 'of everything Brazil exports'], 800, 350, 23, 31, { w: 600, c: '#fff' });
    al(prog(u, b + 9.2, b + 10), () => {
      rect(800, 424, 386, 1.5, '#fff');
      lines(['The US has charged a 25%', 'tariff on many Brazilian', 'goods since 22 July 2026.', 'Beef and coffee are exempt.'], 800, 468, 23, 34, { w: 600, c: '#fff' });
    });
  });
}
function imports(u) {
  const b = S[7]; head(u, b, 'What it buys', 'Machines, fuel and fertilizer', 'Sources: World\u2019s Top Exports (import categories, 2025); MDIC/Secex via Agência Brasil');
  bars(u, b, [['Machinery', 47.1], ['Fuels', 30.6], ['Electrical gear', 30.1], ['Vehicles', 23.1], ['Fertilizers', 15.5]], 222, 370, 47.1, 216, 70, [0], 0.9);
  up(u, b + 6.2, () => T('Fertilizers alone are 5.5% of the import bill', L, 610, 20, { w: 600, c: C.mute }), 0) ;
  const x = 790;
  up(u, b + 6.5, () => T('Goods trade, 2025', x, 232, 24, { w: 600 }));
  [['Exports', 348.7, C.acc], ['Imports', 280.4, '#CFCFCA']].forEach(([n, v, c], i) => {
    const y = 258 + i * 84, p = grow(u, b + 7 + i * 0.8, 1.6);
    rect(x, y, 426 * v / 348.7 * p, 62, c);
    al(prog(p, 0.45, 0.8), () => { T(n, x + 14, y + 39, 20, { w: 600, c: i ? C.ink : '#fff' }); T('$' + (v * p).toFixed(1) + 'B', x + 426 * v / 348.7 * p - 14, y + 41, 28, { f: FR, w: 800, a: 'right', c: i ? C.ink : '#fff' }); });
  });
  up(u, b + 9.5, () => { T('+$68.3B', x - 3, 516, 76, { f: FR, w: 800, c: C.acc, ls: -1.5 }); T('trade surplus, down 7.9% on 2024', x, 556, 21, { w: 600 }); T('Imports grew faster (+6.7%) than exports (+3.5%)', x, 586, 17.5, { c: C.mute }); });
}

// ------------------------------------------------------------ fintech 1: the five daily questions
const FIVE = [
  ['Public payment rail?', 'Pix', ['Run by the central bank. 154M people', 'used it in October 2026: 89% of adults'], 1],
  ['Digital banks?', 'Nubank, Inter, C6', ['Nubank alone has nearly 120M customers', 'in Brazil, 65% of adults'], 1],
  ['Wallets?', 'PicPay, Mercado Pago', ['PicPay has more than 70M accounts', 'and lends R$35B'], 1],
  ['Robo-advisers?', 'Warren, Magnetis', ['Warren starts at about R$100 and', 'charges roughly 0.5% a year'], 1],
  ['What is missing?', 'A robo-adviser licence', ['They follow ordinary securities rules.', 'Sandboxes are closed to newcomers'], 0],
];
function five(u) {
  const b = S[2]; head(u, b, 'Fintech: the five questions', 'Who moves the money', 'Sources: Banco Central via Agência Gov; Nu Holdings Q3 2026; Rio Times; Renova Invest; Chambers Fintech 2026');
  FIVE.forEach(([q, a, d, yes], i) => {
    const y = 192 + i * 93, u0 = b + 1.4 + i * 2.1;
    up(u, u0, () => {
      rect(L, y, R - L, 1.5, C.ink);
      const k = springU(u, u0 + 0.5, SPRING.bouncy), r = 10 * clamp(k, 0, 1.15);
      ctx.beginPath(); ctx.arc(L + 11, y + 46, r, 0, 7); ctx.fillStyle = yes ? C.acc : '#fff'; ctx.fill(); ctx.strokeStyle = yes ? C.acc : C.ink; ctx.lineWidth = 2; ctx.stroke();
      T(q, L + 38, y + 53, 22, { w: 600 });
      T(a, 350, y + 57, 35, { f: FR, w: 800, c: yes ? C.acc : C.ink });
      lines(d, 826, y + 40, 19, 27, { c: C.mute });
    });
  });
}

// ------------------------------------------------------------ fintech 2: the standout
function pix(u) {
  const b = S[3]; head(u, b, 'The standout: Pix', 'Eight times bigger in four years', 'Sources: Banco Central do Brasil, Pix report 2026; BCB via Metrópoles & Agência Gov; BIS Bulletin 52 via InfoMoney');
  up(u, b + 1, () => T('Pix payments per year, billions', L, 218, 21, { w: 600 }));
  [['2021', 9.4], ['2022', 24.0], ['2023', 41.7], ['2024', 63.4], ['2025', 79.8]].forEach(([y, v], i) => {
    const q = grow(u, b + 1.5 + i * 0.9, 1.5), x = L + i * 118, h = 350 * v / 79.8 * q, last = i === 4;
    rect(x, 624 - h, 98, h, last ? C.acc : '#CFCFCA');
    if (q > 0.02) al(q, () => T((v * q).toFixed(1), x + 49, 624 - h - 12, last ? 34 : 26, { f: FR, w: 800, a: 'center', c: last ? C.acc : C.ink }));
    al(q, () => T(y, x + 49, 652, 17, { f: MO, w: 600, a: 'center' }));
  });
  [['55.2%', ['of all payment transactions in Brazil,', 'first half of 2026. Cards: 30.8%']],
    ['45%', ['now go from a person to a business.', 'In year one, 85% were between people']],
    ['0.22%', ['average cost to a shop, against 2.2% for', 'credit cards (2022). Free between people']]].forEach(([n, d], i) => {
    const y = 196 + i * 154;
    up(u, b + 6.4 + i * 3, () => { rect(716, y, R - 716, 1.5, C.ink); T(n, 713, y + 66, 60, { f: FR, w: 800, ls: -1, c: i ? C.ink : C.acc }); lines(d, 716, y + 98, 20, 28, {}); });
  });
}

// ------------------------------------------------------------ fintech 3: the challengers
function banks(u) {
  const b = S[4]; head(u, b, 'The challengers', 'Neobanks at national scale', 'Sources: Nu Holdings Q3 2026; The Paypers; Rio Times (Inter, PicPay, Mercado Pago, C6)');
  up(u, b + 1, () => T('Customers or accounts, millions', L, 218, 21, { w: 600 }));
  [['Nubank', 120, '~120M', 'in Brazil, of 143M in three countries'], ['PicPay', 70, '70M+', 'accounts'], ['Inter', 46.8, '46.8M', '27.1M of them active']].forEach(([n, v, t, d], i) => {
    const y = 246 + i * 108, p = grow(u, b + 1.5 + i * 1.1, 1.6);
    rect(L, y, 590 * v / 120 * p, 56, i ? '#CFCFCA' : C.acc);
    al(prog(p, 0.55, 0.9), () => { T(n, L + 14, y + 37, 24, { w: 600, c: i ? C.ink : '#fff' }); T(t, L + 590 * v / 120 * p - 14, y + 39, 30, { f: FR, w: 800, a: 'right', c: i ? C.ink : '#fff' }); T(d, L, y + 82, 18, { c: C.mute }); });
  });
  up(u, b + 5.6, () => { rect(L, 574, 590, 1.5, C.ink); lines(['Also here: Mercado Pago, with 88M monthly users across Latin', 'America, and C6 Bank, partly owned by JPMorgan Chase.'], L, 608, 19, 28, {}); });
  up(u, b + 7, () => {
    rr(716, 196, 500, 456, 4); ctx.fillStyle = C.acc; ctx.fill();
    T('$1.1B', 744, 298, 92, { f: FR, w: 800, c: '#fff', ls: -2 });
    lines(['the Nubank group\u2019s record profit in Q3', '2026, a 32% return on equity'], 748, 340, 21, 30, { w: 600, c: '#fff' });
    al(prog(u, b + 9.4, b + 10.2), () => {
      rect(748, 404, 436, 1.5, '#fff');
      T('Now becoming a bank', 748, 450, 30, { f: FR, w: 800, c: '#fff' });
      lines(['In November 2026 the central bank cleared', 'it to buy Banco Porto Real and its licence.', 'Until then it ran on payment, credit and', 'brokerage licences.'], 748, 488, 20.5, 31, { w: 600, c: '#fff' });
    });
  });
}

// ------------------------------------------------------------ fintech 4: rules
function rules(u) {
  const b = S[5]; head(u, b, 'The rules', 'Tight, and getting tighter', 'Sources: Chambers Fintech 2026; Rio Times; The Paypers; Convergência Digital, January 2026');
  up(u, b + 1.3, () => {
    T('How tightly regulated, our read', L, 224, 21, { w: 600 });
    for (let i = 0; i < 10; i++) { rect(L + i * 48, 244, 43, 34, C.pale); if (i < 8) rect(L + i * 48, 244, 43 * grow(u, b + 1.8 + i * 0.2, 0.5), 34, C.acc); }
    T('8 out of 10', L - 2, 352, 60, { f: FR, w: 800, c: C.acc, ls: -1 });
    lines(['The central bank licenses payments and lending;', 'the CVM covers investing and robo-advice.'], L, 392, 20, 29, {});
  });
  up(u, b + 9, () => { rect(L, 468, 475, 1.5, C.ink); T('128M', L - 2, 540, 60, { f: FR, w: 800, ls: -1 }); lines(['active consents to share bank data through', 'Open Finance (January 2026), reported as', 'the most of any country'], L, 574, 20, 28, {}); });
  [['Nov 2025', 'Only licensed banks may call', 'themselves \u201cbanco\u201d'], ['Feb 2026', 'Crypto firms come under', 'the central bank'], ['Mar 2026', 'First forced closure of a credit', 'fintech: Dank'], ['To 2028', 'Minimum capital rises', 'in steps']].forEach(([d, t, t2], i) =>
    up(u, b + 3.8 + i * 1.3, () => { const y = 200 + i * 114; rect(612, y, R - 612, 1.5, C.ink); T(d, 612, y + 46, 20, { f: MO, w: 600, c: C.ink }); T(t, 760, y + 46, 25, { f: FR, w: 800 }); T(t2, 760, y + 78, 25, { f: FR, w: 800 }); }));
}

// ------------------------------------------------------------ politics + business
function politics(u) {
  const b = S[8]; head(u, b, 'Politics & business climate', 'A close vote, still contested', 'Sources: TSE via Rio Times, Gazeta do Povo & Metrópoles; World Bank WGI; Heritage 2026; World Bank B-READY');
  up(u, b + 1.4, () => T('Presidential runoff, 25 October 2026', L, 224, 21, { w: 600 }));
  const p = grow(u, b + 1.8, 1.8), w = 560;
  rect(L, 244, w * 0.5179 * p, 60, C.ink); rect(L + w - w * 0.4821 * p + 3, 244, w * 0.4821 * p - 3, 60, '#CFCFCA');
  al(p, () => { T('Lula 51.79%', L + 16, 282, 21, { w: 600, c: '#fff' }); T('F. Bolsonaro 48.21%', L + w - 16, 282, 21, { w: 600, a: 'right' }); });
  [['10 Dec', 'Electoral court certifies Lula\u2019s win'], ['10 Dec', 'Bolsonaro says he has sued to void it'], ['5 Jan', 'Lula is due to start a fourth term']].forEach(([d, t], i) =>
    up(u, b + 3.6 + i * 1.1, () => { const y = 358 + i * 46; T(d, L, y, 18, { f: MO, w: 600 }); T(t, L + 92, y, 20); }, 10));
  up(u, b + 7, () => { rect(L, 494, w, 1.5, C.ink); T('28th', L, 566, 58, { f: FR, w: 800, c: C.acc }); lines(['percentile for political stability (2023):', 'about 7 in 10 countries rate as steadier'], L + 152, 540, 19, 28, {}); });
  const x = 710;
  up(u, b + 8, () => {
    ctx.strokeStyle = C.ink; ctx.lineWidth = 1.5; rr(x, 200, 506, 452, 4); ctx.stroke();
    T('INDEX OF ECONOMIC FREEDOM 2026', x + 28, 240, 14, { f: MO, w: 600 });
    const q = grow(u, b + 8.4, 2); const a = T((52.4 * q).toFixed(1), x + 24, 344, 100, { f: FR, w: 800, ls: -2, c: C.acc }); T('/ 100', x + 34 + a, 344, 28, { f: FR, w: 800 });
    rect(x + 28, 372, 450, 14, C.pale); rect(x + 28, 372, 450 * 0.524 * q, 14, C.acc);
    T('134th in the world, rated "mostly unfree"', x + 28, 424, 21, { w: 600 });
    T('28th of 32 in the Americas, down 2.7 points', x + 28, 454, 19, { c: C.mute });
  });
  up(u, b + 10.5, () => { rect(x + 28, 490, 450, 1.5, C.ink); T('Why not the World Bank score?', x + 28, 530, 20, { w: 600 }); lines(['B-READY 2025 leaves Brazil out. It is due', 'to join the 2026 edition.'], x + 28, 562, 20, 29, { c: C.mute }); }, 8);
}

// ------------------------------------------------------------ direct flights map
const MY = 178, [HX, HY0] = MAP.hub, HY = HY0 + MY;
const REG = [['L', 'Latin America & Caribbean', 139.1, 0.07], ['N', 'North America', 140.5, 0.09], ['E', 'Europe', 141.7, 0.09], ['A', 'Africa', 142.9, 0.14], ['M', 'Middle East', 143.6, 0.2]];
const FL = 0.9;
const ARCS = REG.flatMap(([r, , u0, st]) => MAP.dest.filter((d) => d.reg === r)
  .map((d) => ({ ...d, x: d.xy[0], y: d.xy[1] + MY })).sort((a, b) => Math.hypot(a.x - HX, a.y - HY) - Math.hypot(b.x - HX, b.y - HY))
  .map((d, i) => { const dist = Math.hypot(d.x - HX, d.y - HY); return { ...d, u0: u0 + i * st, dist, cx: (d.x + HX) / 2, cy: (d.y + HY) / 2 - dist * 0.2 }; }));
const LAB = { 'Ushuaia': [10, 5], 'Santiago': [-9, 5, 'right'], 'Lima': [-9, 5, 'right'], 'Mexico City': [-9, 5, 'right'], 'Los Angeles': [-9, 5, 'right'], 'Calgary': [-10, 5, 'right', 'Calgary (new 15 Dec)'], 'New York': [11, 9], 'Miami': [10, 8], 'Casablanca': [-9, 12, 'right'], 'Lisbon': [-9, 4, 'right'], 'Istanbul': [10, 5], 'Luanda': [10, 5], 'Addis Ababa': [10, 5], 'Johannesburg': [10, 5], 'Cape Town': [10, 8], 'Dubai': [9, 14], 'Doha': [-4, -9, 'right'], 'Amsterdam': [4, -9], 'Bogotá': [-9, 4, 'right'] };
let mapCv;
function initMap() {
  mapCv = document.createElement('canvas'); mapCv.width = 1920; mapCv.height = 750;
  const c = mapCv.getContext('2d'); c.scale(1.5, 1.5);
  c.fillStyle = C.land; c.fill(new Path2D(MAP.land)); c.fillStyle = C.acc; c.fill(new Path2D(MAP.country));
}
function flights(u) {
  const b = S[9];
  al(prog(u, b + 0.2, b + 0.9), () => ctx.drawImage(mapCv, 0, MY, 1280, 500));
  for (const d of ARCS) {
    const p = E.inOutCubic(prog(u, d.u0, d.u0 + FL)); if (p <= 0) continue;
    const far = d.dist > 190;
    // sub-curve [0,p] of the quadratic
    const q1x = lerp(HX, d.cx, p), q1y = lerp(HY, d.cy, p), q2x = lerp(q1x, lerp(d.cx, d.x, p), p), q2y = lerp(q1y, lerp(d.cy, d.y, p), p);
    ctx.strokeStyle = C.ink; ctx.lineWidth = far ? 1.7 : 1; ctx.globalAlpha = p < 1 ? 1 : 0.62;
    ctx.beginPath(); ctx.moveTo(HX, HY); ctx.quadraticCurveTo(q1x, q1y, q2x, q2y); ctx.stroke(); ctx.globalAlpha = 1;
    if (p < 1) { const a = Math.atan2(q2y - q1y, q2x - q1x); ctx.save(); ctx.translate(q2x, q2y); ctx.rotate(a); ctx.fillStyle = C.ink; ctx.beginPath(); ctx.moveTo(5, 0); ctx.lineTo(-6, 4.5); ctx.lineTo(-6, -4.5); ctx.fill(); ctx.restore(); }
  }
  for (const d of ARCS) {
    const k = springU(u, d.u0 + FL - 0.1, SPRING.bouncy); if (k <= 0) continue;
    ctx.beginPath(); ctx.arc(d.x, d.y, 3.7 * k, 0, 7); ctx.fillStyle = d.s ? '#fff' : C.ink; ctx.fill(); ctx.strokeStyle = d.s ? C.ink : '#fff'; ctx.lineWidth = d.s ? 1.6 : 0.8; ctx.stroke();
  }
  for (const d of ARCS) { const l = LAB[d.name]; if (l) al(prog(u, d.u0 + FL, d.u0 + FL + 0.5), () => T(l[3] || d.name, d.x + l[0], d.y + l[1], 14, { w: 600, a: l[2] || 'left', halo: 6 })); }
  if (u > b + 1) { const ph = (u - b) % 1; al((1 - ph) * 0.9, () => { ctx.strokeStyle = C.ink; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(HX, HY, 6 + ph * 18, 0, 7); ctx.stroke(); }); ctx.fillStyle = C.yel; ctx.strokeStyle = C.ink; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(HX, HY, 6, 0, 7); ctx.fill(); ctx.stroke(); }
  head(u, b, 'Direct flights from São Paulo (Guarulhos)', '52 cities, nonstop', 'Sources: Wikipedia & FlightConnections, read 14 Dec 2026; PANROTAS; Rio Times; AeroRoutes');
  // facts
  [['47.2M', 'passengers in 2025'], ['16.8M', 'of them international'], ['371', 'aircraft, LATAM group, end-2025']].forEach(([n, t], i) =>
    up(u, b + 1.6 + i * 0.5, () => { const x = [700, 882, 1062][i]; T(n, x, 122, 32, { f: FR, w: 800 }); lines(i === 2 ? ['aircraft, LATAM group', '(end of 2025)'] : i ? ['of them on', 'international flights'] : ['passengers at the', 'airport in 2025'], x, 144, 14.5, 18, { c: C.mute }); }, 8));
  // legend
  up(u, b + 1.5, () => {
    rr(L, 432, 300, 236, 4); ctx.fillStyle = '#fff'; ctx.fill(); ctx.strokeStyle = C.ink; ctx.lineWidth = 1.5; ctx.stroke();
    let tot = 0;
    REG.forEach(([r, n], i) => {
      const c = ARCS.filter((d) => d.reg === r && u >= d.u0 + FL - 0.1).length; tot += c; const y = 462 + i * 28;
      T(n, L + 18, y, 16.5, { w: 600, c: c ? C.ink : '#9A9A96' }); T(String(c), L + 282, y, 18, { f: MO, w: 600, a: 'right', c: c ? C.ink : '#9A9A96' });
    });
    rect(L + 18, 588, 264, 1.5, C.ink); T('Total', L + 18, 614, 18, { w: 600 }); T(String(tot), L + 282, 616, 26, { f: FR, w: 800, a: 'right', c: C.acc });
    ctx.beginPath(); ctx.arc(L + 24, 641, 4, 0, 7); ctx.fillStyle = '#fff'; ctx.fill(); ctx.stroke(); T('seasonal (5). Asia & Oceania: none', L + 36, 646, 14, { c: C.mute });
  });
}

// ------------------------------------------------------------ takeaways
function outro(u) {
  const b = S[10]; head(u, b, 'Three takeaways', 'Brazil in three lines', 'Sources: as cited in each section');
  [['89%', 'of adults use Pix,', 'a payment network the central bank runs'], ['~120M', 'Nubank customers in Brazil,', 'and it is now cleared to own a bank'], ['$68.3B', 'trade surplus in 2025,', 'built on oil, soy and iron ore']].forEach(([n, t, t2], i) =>
    up(u, b + 1.5 + i * 2, () => { const y = 196 + i * 108; rect(L, y, R - L, 1.5, C.ink); T(n, L, y + 74, 64, { f: FR, w: 800, c: C.acc, ls: -1 }); T(t, L + 290, y + 47, 25, { w: 600 }); T(t2, L + 290, y + 79, 22, { c: C.mute }); }));
  const k = springU(u, b + 8.5, SPRING.gentle);
  if (k > 0) al(k, () => { ctx.save(); ctx.translate((1 - k) * 60, 0); rr(L, 546, R - L, 104, 4); ctx.fillStyle = C.acc; ctx.fill(); const a = T('Tomorrow: ', L + 30, 614, 44, { f: FR, w: 800, c: '#fff' }); T(NEXT, L + 30 + a, 614, 44, { f: FR, w: 800, c: '#fff' }); ctx.restore(); });
}

// ------------------------------------------------------------ wipes
function wipe(u) {
  for (let i = 1; i < S.length - 1; i++) {
    const B = S[i]; if (u < B - 0.75 || u > B + 1.1) continue;
    const inn = E.outCubic(prog(u, B - 0.75, B - 0.05)), out = E.inOutCubic(prog(u, B + 0.3, B + 1.05));
    const x0 = out * W, x1 = inn * W; if (x1 <= x0) continue;
    ctx.save(); ctx.beginPath(); ctx.rect(x0, 0, x1 - x0, H); ctx.clip(); rect(0, 0, W, H, C.acc);
    T(String(i).padStart(2, '0'), L - 8, 470, 340, { f: FR, w: 800, c: '#fff', ls: -8 });
    ctx.restore();
  }
}

const SC = [title, glance, five, pix, banks, rules, exportsS, imports, politics, flights, outro];
const HITS = [[0, 'flag', 'impact', { gain: 0.45 }], [1, 'name', 'pop', { pitch: 'G4' }], [4, 'subline', 'tick']];
for (let i = 1; i < S.length - 1; i++) HITS.push([S[i], `wipe ${i}`, 'whoosh', { len: 0.5, gain: 0.24 }], [S[i] + 0.7, `heading ${i}`, 'tick']);
[[11.5, 'D5'], [13, 'B4'], [14.5, 'G4'], [25.6, 'G4'], [27.7, 'A4'], [29.8, 'B4'], [31.9, 'C5'], [34, 'D5'], [45.4, 'G5'], [46.6, 'G4'], [49.6, 'B4'], [52.6, 'D5'], [61.7, 'D5'], [62.8, 'B4'], [63.9, 'G4'], [67.2, 'G5'], [69.6, 'D5'], [80, 'G4'], [81.3, 'A4'], [82.6, 'B4'], [83.9, 'D5'], [85.2, 'G5'], [93.6, 'D5'], [94.4, 'C5'], [95.2, 'B4'], [99, 'G5'], [109.6, 'D5'], [110.5, 'C5'], [117.5, 'G5'], [125.8, 'G4'], [132.4, 'D5'], [151.5, 'G4'], [153.5, 'B4'], [155.5, 'D5']].forEach(([b, p]) => HITS.push([b, 'item', 'pop', { pitch: p, gain: 0.16 }]));
ARCS.forEach((d, i) => HITS.push([+(d.u0 + FL).toFixed(3), `lands ${d.name}`, 'blip', { pitch: ['G5', 'A5', 'B5', 'D6', 'E6'][i % 5], gain: 0.07 }]));
HITS.push([158.5, 'tomorrow', 'bell', { pitch: 'G5', gain: 0.2 }]);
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
