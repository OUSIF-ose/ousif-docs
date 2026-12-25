// Checks the built site: links, anchors, the search index, and that no page loads anything from another server.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import Ajv2020 from 'ajv/dist/2020.js';
import { entries, problems, schema } from '../../scripts/build-catalog.mjs';

const site = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(site, 'dist');
const repository = path.resolve(site, '..');
const failures = [];
const check = (condition, message) => { if (!condition) failures.push(message); };

const files = fs.readdirSync(dist, { recursive: true, withFileTypes: true }).filter((entry) => entry.isFile()).map((entry) => path.relative(dist, path.join(entry.parentPath, entry.name)).split(path.sep).join('/'));
const pages = Object.fromEntries(files.filter((file) => file.endsWith('.html')).map((file) => [file, fs.readFileSync(path.join(dist, file), 'utf8')]));
const ids = Object.fromEntries(Object.entries(pages).map(([file, html]) => [file, new Set([...html.matchAll(/ id="([^"]+)"/g)].map(([, id]) => id))]));
let links = 0;

for (const [file, html] of Object.entries(pages)) {
  const own = [...html.matchAll(/ id="([^"]+)"/g)].map(([, id]) => id);
  check(new Set(own).size === own.length, `${file}: the same id is used twice (${own.find((id, index) => own.indexOf(id) !== index)})`);
  check((html.match(/<h1/g) ?? []).length === 1, `${file}: must have exactly one h1`);
  check(!/undefined|\[object Object\]|NaN|\{\{/.test(html), `${file}: contains undefined, NaN, {{ or [object Object]`);
  for (const [, url] of html.matchAll(/<(?:script|img|link|iframe|source|video)[^>]*? (?:src|href)="([^"]+)"/g)) {
    check(!/^(https?:)?\/\//.test(url), `${file}: loads ${url} from another server`);
    check(files.includes(path.posix.normalize(path.posix.join(path.posix.dirname(file), url))), `${file}: ${url} does not exist`);
  }
  for (const [, raw] of html.matchAll(/<a [^>]*?href="([^"]+)"/g)) {
    links += 1;
    const url = raw.replaceAll('&amp;', '&');
    const local = url.match(/^https:\/\/github\.com\/OUSIF-ose\/ousif-docs\/(?:blob|tree)\/main\/([^#]+)/);
    if (local) check(fs.existsSync(path.join(repository, decodeURI(local[1]))), `${file}: ${local[1]} is not in this repository`);
    if (/^[a-z]+:/.test(url)) continue;
    const [target, hash] = url.split('#');
    const page = target ? path.posix.normalize(path.posix.join(path.posix.dirname(file), decodeURI(target))) : file;
    if (files.includes(page) && !page.endsWith('.html')) continue; // a file to download
    if (!pages[page]) { failures.push(`${file}: link to ${url}, but ${page} does not exist`); continue; }
    if (hash) check(ids[page].has(decodeURIComponent(hash)), `${file}: ${page} has no section #${hash}`);
  }
}
const index = JSON.parse(fs.readFileSync(path.join(dist, 'site/search.js'), 'utf8').replace(/^self\.OUSIF_INDEX = /, '').replace(/;\n$/, ''));
for (const entry of index) {
  const [page, hash] = entry.u.split('#');
  check(pages[page] && (!hash || ids[page].has(hash)), `search: ${entry.u} does not exist`);
}

// The device catalog is checked by a small validator of its own, so that the checks of the repository need no installation.
// A complete validator must give the same verdict, for every entry and for every one-place change of it.
const complete = new Ajv2020({ allErrors: true, strict: true }).compile(schema);
function* changed(value, put) {
  for (const other of [undefined, null, '', 'x', 0, 1.5, 7, true, [], {}, ['x'], { zh: 'x' }]) if (JSON.stringify(other) !== JSON.stringify(value)) yield put(other);
  if (typeof value === 'string') for (const other of [value.toUpperCase(), `${value} `, value.slice(0, 1), `https://github.com/a/b/pull/1`, 'a'.repeat(64), '2026-13-01', '2026-01-01']) if (other !== value) yield put(other);
  if (Array.isArray(value)) {
    for (let index = 0; index < value.length; index += 1) yield* changed(value[index], (other) => put(value.map((old, at) => (at === index ? other : old)).filter((old) => old !== undefined)));
  } else if (value && typeof value === 'object') {
    yield put({ ...value, unknown_field: 1 });
    for (const name of Object.keys(value)) yield* changed(value[name], (other) => { const copy = { ...value }; if (other === undefined) delete copy[name]; else copy[name] = other; return put(copy); });
  }
}
let variants = 0;
const record = { date: '2026-12-20', variant: 'x', firmware: '1', sdk: '1', stage: 1, tool: 'ousif-edge 0.5.0', report_sha256: 'a'.repeat(64), reviewed_in: 'https://github.com/OUSIF-ose/ousif-docs/pull/1' };
for (const entry of entries().flatMap((item) => [item, { ...item, adapter: { ...item.adapter, ref: 'b'.repeat(40) }, evidence: { ...item.evidence, level: 'DEVICE_VERIFIED', stage: 1, records: [record] } }])) {
  for (const variant of [entry, ...changed(entry, (other) => other)]) {
    variants += 1;
    const [mine, theirs] = [problems(variant, schema).length === 0, complete(variant)];
    if (mine !== theirs) { failures.push(`device catalog: scripts/build-catalog.mjs ${mine ? 'accepts' : 'refuses'} what a complete validator ${theirs ? 'accepts' : 'refuses'}: ${JSON.stringify(variant).slice(0, 300)}`); break; }
  }
}

if (failures.length) {
  console.error(failures.map((item) => `FAIL ${item}`).join('\n'));
  process.exit(1);
}
console.log(`PASS device catalog: the validator of scripts/build-catalog.mjs and Ajv agree on ${variants} entries and one-place changes of them.`);
console.log(`PASS site: ${Object.keys(pages).length} pages, ${links} links, ${index.length} search entries; nothing is loaded from other servers.`);
