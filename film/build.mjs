// node tpl/build.mjs [n ...]  -> film folders c01..c08
import fs from 'fs'; import { feature, mergeArcs } from 'topojson-client'; import { geoNaturalEarth1, geoPath } from 'd3-geo';
import D from './countries.mjs';
const w = JSON.parse(fs.readFileSync('node_modules/world-atlas/countries-50m.json')), land = feature(w, w.objects.land);
let ep = JSON.parse(fs.readFileSync('/home/claude/latam/episodes.json')); ep = Array.isArray(ep) ? ep : ep.episodes;
const KEY = { 'Latin America & Caribbean': 'L', 'North America': 'N', Europe: 'E', Africa: 'A', 'Middle East': 'M', Oceania: 'O', Asia: 'S' };
const flags = fs.readFileSync('tpl/flags.mjs', 'utf8'), r1 = (p) => p.map((v) => Math.round(v * 10) / 10);
for (const n of process.argv.slice(2).length ? process.argv.slice(2).map(Number) : Object.keys(D).map(Number)) {
  const d = D[n], e = ep.find((x) => x.n === n), f = `c0${n}`;
  fs.cpSync('brazil-fintech', f, { recursive: true, filter: (s) => !/film\.js$|map\.json$|audio\/(mix|sfx)/.test(s) });
  fs.copyFileSync('tpl/film.js', `${f}/film.js`);
  fs.writeFileSync(`${f}/data.js`, 'export default ' + JSON.stringify(d, null, 1) + ';\n');
  const line = flags.split('\n').find((l) => l.startsWith(n + ': '));
  fs.writeFileSync(`${f}/flag.js`, flags.split('export default')[0] + 'export default ' + line.slice(3).replace(/,\s*$/, '') + ';\n');
  fs.writeFileSync(`${f}/index.html`, fs.readFileSync('brazil-fintech/index.html', 'utf8').replace('33 Dias - Brazil', `33 Dias - ${d.country}`));
  fs.writeFileSync(`${f}/film.json`, JSON.stringify({ title: `33 Dias - ${d.country}`, duration: 110.667, formats: ['16x9'], poster: 98.5 }));
  const c = feature(w, w.objects.countries.geometries.find((g) => g.id === d.iso));
  const pts = e.routes.map((r) => [r.lon, r.lat]), hub = [e.hub.lon, e.hub.lat], pac = pts.some((p) => p[0] > 140);
  const ext = [...pts, hub]; if (pac) ext.push([-70, -54]); if (n === 3) ext.push([-70, -42], [20, 20]); if (n === 7) ext.push([-85, 25], [-45, -8]);
  const p = geoNaturalEarth1().rotate([pac ? (n === 1 ? 92 : 72) : 45, 0]).fitExtent([[430, 46], [1180, 440]], { type: 'MultiPoint', coordinates: ext }).clipExtent([[0, 0], [1280, 500]]);
  const path = geoPath(p).digits(1);
  const dest = e.routes.map((r) => ({ name: r.city, reg: KEY[r.region], s: !!r.seasonal, xy: r1(p([r.lon, r.lat])) }));
  fs.mkdirSync(`${f}/assets`, { recursive: true });
  fs.writeFileSync(`${f}/assets/map.json`, JSON.stringify({ land: path(land), country: path(c), hub: r1(p(hub)), dest }));
  for (const k of Object.keys(d.fl.lab)) if (!dest.some((x) => x.name === k)) console.log(n, 'label without city:', k);
  console.log(f, d.country, dest.length, 'scale', p.scale().toFixed(0));
}
