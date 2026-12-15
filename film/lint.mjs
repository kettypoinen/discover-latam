// screenshots at section ends + text overflow / overlap check
import { chromium } from 'playwright'; import http from 'http'; import fs from 'fs'; import path from 'path';
const T = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.woff2': 'font/woff2' };
const srv = http.createServer((q, r) => { const f = path.join('.', decodeURI(q.url.split('?')[0])); fs.readFile(f, (e, b) => { r.writeHead(e ? 404 : 200, { 'content-type': T[path.extname(f)] || '' }); r.end(b); }); }).listen(0);
const port = srv.address().port, b = await chromium.launch(), beats = [8.5, 22.5, 38.5, 58.5, 74.5, 90.5, 106.5, 122.5, 136.5, 148.8, 164];
for (const f of process.argv.slice(2)) {
  const p = await b.newPage({ viewport: { width: 1920, height: 1080 } }); p.on('pageerror', (e) => console.log(f, 'ERR', e.message)); p.on('console', (m) => m.type() === 'error' && console.log(f, m.text()));
  await p.goto(`http://localhost:${port}/${f}/index.html?w=1920&h=1080`); await p.waitForFunction(() => window.seek && (window.ready !== false), { timeout: 20000 }); await p.waitForTimeout(800);
  fs.mkdirSync(`out/${f}/s`, { recursive: true });
  for (let i = 0; i < beats.length; i++) {
    const L = await p.evaluate(async (t) => { window.LINT = []; globalThis.LINT = window.LINT; await window.seek(t); return window.LINT; }, beats[i] * 0.666673 + 0.0016);
    await p.locator('canvas').screenshot({ path: `out/${f}/s/${i}.png` });
    for (const t of L) { if (!t.s) continue; if (t.r > 1217.5 || t.x < 55) console.log(f, i, 'EDGE', t.s, t.r | 0); const card = t.x >= 740 && ((i === 4) || (i === 6 && t.x >= 790)) ; if (card && t.r > (i === 4 ? 1192 : 1194)) console.log(f, i, 'CARD', t.s, t.r | 0); }
    for (let a = 0; a < L.length; a++) for (let c = a + 1; c < L.length; c++) { const A = L[a], B = L[c]; if (A.s === B.s) continue; if (A.x < B.r - 2 && B.x < A.r - 2 && A.y - A.size * .72 < B.y - 1 && B.y - B.size * .72 < A.y - 1) console.log(f, i, 'OVERLAP', JSON.stringify(A.s), JSON.stringify(B.s)); }
  }
  await p.close();
}
await b.close(); srv.close();
