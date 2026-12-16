// Moves one day's data between the repo and the holding artifact.
//   node film/hold.mjs pack N out.json   -> episode record + countries.mjs entry + flags.mjs line for day N
//   node film/hold.mjs apply day.json    -> writes that day into episodes.json, film/countries.mjs, film/flags.mjs
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const R = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const P = { ep: `${R}/episodes.json`, co: `${R}/film/countries.mjs`, fl: `${R}/film/flags.mjs` };
const [cmd, a, b] = process.argv.slice(2);
// split an `export default { N: ... };` file into head, {n: text} blocks and tail
function split(file) {
  const t = fs.readFileSync(file, 'utf8'), lines = t.split('\n');
  const start = lines.findIndex((l) => l.startsWith('export default {')), end = lines.lastIndexOf('};');
  const blocks = {}; let cur = null;
  for (const l of lines.slice(start + 1, end)) { const m = l.match(/^(\d+): /); if (m) { cur = +m[1]; blocks[cur] = []; } if (cur == null) throw new Error('unexpected line ' + l); blocks[cur].push(l); }
  return { head: lines.slice(0, start + 1), blocks, tail: lines.slice(end) };
}
function join({ head, blocks, tail }) { return [...head, ...Object.keys(blocks).map(Number).sort((x, y) => x - y).flatMap((k) => blocks[k]), ...tail].join('\n'); }
if (cmd === 'pack') {
  const n = +a, ep = JSON.parse(fs.readFileSync(P.ep, 'utf8')).episodes.find((e) => e.n === n);
  const co = split(P.co).blocks[n], fl = split(P.fl).blocks[n];
  if (!ep || !co || !fl) throw new Error(`day ${n} missing: episode ${!!ep}, countries ${!!co}, flags ${!!fl}`);
  fs.writeFileSync(b, JSON.stringify({ n, country: ep.country, episode: ep, countries_entry: co.join('\n'), flags_line: fl.join('\n') }, null, 1));
  console.log(`packed day ${n} ${ep.country} -> ${b}`);
} else if (cmd === 'apply') {
  const d = JSON.parse(fs.readFileSync(a, 'utf8')), n = d.n;
  if (!d.countries_entry.startsWith(`${n}: `) || !d.flags_line.startsWith(`${n}: `) || d.episode.n !== n) throw new Error('day data does not match its number');
  for (const [f, txt] of [[P.co, d.countries_entry], [P.fl, d.flags_line]]) { const s = split(f); s.blocks[n] = txt.split('\n'); fs.writeFileSync(f, join(s)); }
  const j = JSON.parse(fs.readFileSync(P.ep, 'utf8'));
  j.episodes = j.episodes.filter((e) => e.n !== n).concat(d.episode).sort((x, y) => x.n - y.n);
  if (d.episode.updated) j.updated = d.episode.updated; else j.updated = new Date().toISOString().slice(0, 10);
  fs.writeFileSync(P.ep, JSON.stringify(j, null, 1) + '\n');
  await import(P.co + '?' + Date.now()); await import(P.fl + '?' + Date.now()); // must still parse
  console.log(`applied day ${n} ${d.country}`);
} else { console.log('usage: node film/hold.mjs pack N out.json | apply day.json'); process.exit(1); }
