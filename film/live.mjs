import { createRequire } from 'module';
process.env.PLAYWRIGHT_BROWSERS_PATH ||= '/opt/pw-browsers';
const req = createRequire(import.meta.url);
let pw; try { pw = req('playwright'); } catch { pw = req('/opt/node-tools/node_modules/playwright'); }
const { chromium } = pw;
const b = await chromium.launch(), p = await b.newPage(); const bad = [];
p.on('response', (r) => r.status() >= 400 && bad.push(r.status() + ' ' + r.url()));
await p.goto('https://kettypoinen.github.io/discover-latam/', { waitUntil: 'networkidle' }); await p.waitForTimeout(2000);
const imgs = await p.$$eval('img', (a) => a.map((i) => [i.getAttribute('src'), i.complete && i.naturalWidth > 0]));
console.log('title:', await p.title()); console.log('imgs:', imgs.length, 'broken:', imgs.filter((x) => !x[1]).map((x) => x[0]));
const v = await p.evaluate(async () => { const v = document.querySelector('video'); if (!v) return 'no video element'; v.muted = true; try { await v.play(); } catch (e) { return 'play error ' + e.message; } await new Promise((r) => setTimeout(r, 3000)); return 'src=' + v.currentSrc.split('/').pop() + ' t=' + v.currentTime.toFixed(1); });
console.log('video:', v); console.log('4xx/5xx:', bad);
await p.screenshot({ path: '/tmp/claude-0/s/397347988177/scratchpad/live.png' }); await b.close();
