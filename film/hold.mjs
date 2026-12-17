// Moves one day's data between the repo and the holding artifact.
//   node film/hold.mjs pack N out.json   -> episode record + countries.mjs entry + flags.mjs line for day N
//   node film/hold.mjs apply day.json    -> writes that day into episodes.json, film/countries.mjs, film/flags.mjs
//   node film/hold.mjs png day.json day.png   -> packs the record into a greyscale PNG (images come back from the
//   node film/hold.mjs unpng day.png day.json    holding artifact as files on disk; JSON assets only come back as text)
import fs from 'fs'; import path from 'path'; import zlib from 'zlib'; import { fileURLToPath } from 'url';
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
} else if (cmd === 'png') {
  const data = fs.readFileSync(a); JSON.parse(data); // must be valid JSON
  const body = Buffer.concat([Buffer.alloc(4), data]); body.writeUInt32BE(data.length, 0);
  const W = 256, H = Math.ceil(body.length / W), raw = Buffer.alloc((W + 1) * H);
  for (let y = 0; y < H; y++) body.copy(raw, y * (W + 1) + 1, y * W, Math.min(body.length, (y + 1) * W));
  const crcT = []; for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; crcT[n] = c >>> 0; }
  const crc = (b) => { let c = 0xffffffff; for (const x of b) c = crcT[(c ^ x) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
  const chunk = (type, d) => { const l = Buffer.alloc(4); l.writeUInt32BE(d.length); const td = Buffer.concat([Buffer.from(type), d]); const c = Buffer.alloc(4); c.writeUInt32BE(crc(td)); return Buffer.concat([l, td, c]); };
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(W, 0); ihdr.writeUInt32BE(H, 4); ihdr[8] = 8; ihdr[9] = 0;
  fs.writeFileSync(b, Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', zlib.deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]));
  console.log(`png ${b} holds ${data.length} bytes`);
} else if (cmd === 'unpng') {
  const p = fs.readFileSync(a); let o = 8, W = 0, idat = [];
  while (o < p.length) { const l = p.readUInt32BE(o), type = p.toString('latin1', o + 4, o + 8), d = p.subarray(o + 8, o + 8 + l); if (type === 'IHDR') W = d.readUInt32BE(0); if (type === 'IDAT') idat.push(d); o += 12 + l; }
  const raw = zlib.inflateSync(Buffer.concat(idat)), rows = [];
  for (let y = 0; y * (W + 1) < raw.length; y++) { if (raw[y * (W + 1)] !== 0) throw new Error('unexpected PNG filter'); rows.push(raw.subarray(y * (W + 1) + 1, (y + 1) * (W + 1))); }
  const body = Buffer.concat(rows), n = body.readUInt32BE(0), data = body.subarray(4, 4 + n);
  JSON.parse(data); fs.writeFileSync(b, data); console.log(`unpng ${b}: ${n} bytes`);
} else { console.log('usage: node film/hold.mjs pack N out.json | apply day.json | png day.json day.png | unpng day.png day.json'); process.exit(1); }
