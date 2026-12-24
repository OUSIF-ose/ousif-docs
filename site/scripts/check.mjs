// Checks the built site: links, anchors, the search index, and that no page loads anything from another server.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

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
if (failures.length) {
  console.error(failures.map((item) => `FAIL ${item}`).join('\n'));
  process.exit(1);
}
console.log(`PASS site: ${Object.keys(pages).length} pages, ${links} links, ${index.length} search entries; nothing is loaded from other servers.`);
