// Checks the device manuals: both languages have the same structure and the same commands, every relative link works, and
// the Word versions of the vendor form contain the questions of the page. With OUSIF_CONNECTOR_DIR set to a checkout of
// ousif-connector-core it also compares the manuals with that repository: state fields, files named in commands, links.
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const folder = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../devices');
const failures = [];
const check = (condition, message) => { if (!condition) failures.push(message); };

const withoutBlocks = (text) => text.replace(/```[\s\S]*?```/g, '');
const count = (text, pattern) => (text.match(pattern) || []).length;
// The commands an engineer copies must be identical; only the comments are translated.
const commands = (text) => [...text.matchAll(/^ *```bash\n([\s\S]*?)^ *```/gm)]
  .map(([, code]) => code.split('\n').map((line) => line.replace(/(^|\s+)#\s.*$/, '').trim()).filter(Boolean).join('\n'));

const names = fs.readdirSync(folder).filter((name) => name.endsWith('.md'));
const chinese = names.filter((name) => !name.endsWith('.en.md'));
for (const name of chinese) {
  const translation = name.replace(/\.md$/, '.en.md');
  if (!names.includes(translation)) { failures.push(`${name}: ${translation} is missing`); continue; }
  const zh = fs.readFileSync(path.join(folder, name), 'utf8').split('<!-- OUSIF-ENGLISH-SECTION -->')[0];
  const en = fs.readFileSync(path.join(folder, translation), 'utf8');
  check(fs.readFileSync(path.join(folder, name), 'utf8').includes(`](${translation})`), `${name}: link to ${translation} missing`);
  check(en.includes(`](${name})`) && en.includes('working source of truth'), `${translation}: link to the Chinese source missing`);
  for (const [what, pattern] of [['sections', /^## /gm], ['subsections', /^### /gm], ['table rows', /^\s*\|/gm], ['numbered steps', /^\d+\. /gm], ['check boxes', /^- \[ \]/gm]]) {
    const [a, b] = [count(withoutBlocks(zh), pattern), count(withoutBlocks(en), pattern)];
    check(a === b, `${name}: ${a} ${what}, but ${translation} has ${b}`);
  }
  const [a, b] = [commands(zh), commands(en)];
  check(a.length === b.length, `${name}: ${a.length} command blocks, but ${translation} has ${b.length}`);
  a.forEach((code, index) => check(code === b[index], `${name}: command block ${index + 1} differs from ${translation}`));
}
for (const name of names) {
  const text = withoutBlocks(fs.readFileSync(path.join(folder, name), 'utf8'));
  for (const [, target] of text.matchAll(/\]\((?!https?:)([^)#]+)(?:#[^)]*)?\)/g)) {
    check(fs.existsSync(path.join(folder, target)), `${name}: broken link ${target}`);
  }
}

const plain = (text) => text.replace(/[`*]/g, '').replace(/\\\|/g, '|').trim();
const tableRows = (text) => text.split('\n').filter((line) => /^\s*\|/.test(line)).map((line) => line.trim().slice(1, -1).split(/(?<!\\)\|/).map(plain)).filter((cells) => !cells.every((cell) => /^-+$/.test(cell)));

/** The text of a Word file: finds word/document.xml in the ZIP directory and joins its text elements. */
function wordText(file) {
  const zip = fs.readFileSync(file);
  for (let at = zip.readUInt32LE(zip.lastIndexOf('PK\x05\x06') + 16); zip.readUInt32LE(at) === 0x02014b50; at += 46 + zip.readUInt16LE(at + 28) + zip.readUInt16LE(at + 30) + zip.readUInt16LE(at + 32)) {
    if (zip.toString('utf8', at + 46, at + 46 + zip.readUInt16LE(at + 28)) !== 'word/document.xml') continue;
    const local = zip.readUInt32LE(at + 42);
    const start = local + 30 + zip.readUInt16LE(local + 26) + zip.readUInt16LE(local + 28);
    const xml = zlib.inflateRawSync(zip.subarray(start, start + zip.readUInt32LE(at + 20))).toString('utf8');
    return [...xml.matchAll(/<w:t(?: [^>]*)?>([^<]*)<\/w:t>/g)].map(([, text]) => text).join('').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
  }
  return '';
}
for (const name of ['vendor-form.md', 'vendor-form.en.md']) {
  const word = name.replace(/\.md$/, '.docx');
  if (!fs.existsSync(path.join(folder, word))) continue; // reported as a broken link above
  const page = fs.readFileSync(path.join(folder, name), 'utf8').split('<!-- OUSIF-ENGLISH-SECTION -->')[0];
  const text = wordText(path.join(folder, word));
  const wanted = [...tableRows(page).map(([question]) => question), ...[...page.matchAll(/^- (?:\[ \] )?(.+)$/gm)].map(([, item]) => plain(item)), ...[...page.matchAll(/^## (.+)$/gm)].map(([, heading]) => heading).filter((heading) => heading !== 'Full English version')];
  for (const item of wanted) check(text.includes(item), `${word}: "${item}" of ${name} is missing. Run npm run vendor-form in site/`);
}

const connector = process.env.OUSIF_CONNECTOR_DIR;
if (connector) {
  const { properties } = JSON.parse(fs.readFileSync(path.join(connector, 'packages/edge/ousif_edge/schemas/device-state.schema.json'), 'utf8'));
  const words = { zh: { number: '数字', string: '文字', boolean: 'true 或 false', three: '3 个数字', numbers: '一组数字', strings: '一组文字', both: '文字或数字', object: '对象，° 和 m', comma: '，' }, en: { number: 'Number', string: 'Text', boolean: 'true or false', three: '3 numbers', numbers: 'List of numbers', strings: 'List of texts', both: 'Text or number', object: 'Object, ° and m', comma: ', ' } };
  const kind = (field, w) => {
    if (Array.isArray(field.type)) return w.both;
    if (field.type === 'object') return w.object;
    const base = field.type !== 'array' ? w[field.type] : field.items.type === 'string' ? w.strings : field.minItems === field.maxItems ? w.three : w.numbers;
    return field['x-unit'] ? `${base}${w.comma}${field['x-unit']}` : base;
  };
  for (const [name, language, part] of [['state-fields.md', 'zh', 0], ['state-fields.en.md', 'en', 1]]) {
    const written = new Map(tableRows(fs.readFileSync(path.join(folder, name), 'utf8')).map((cells) => [cells[0], cells]));
    for (const [field, rule] of Object.entries(properties)) {
      const expected = [field, rule.title.split(' / ')[part], kind(rule, words[language]), rule.description.split(' / ')[part]];
      check(JSON.stringify(written.get(field)) === JSON.stringify(expected), `${name}: ${field} differs from device-state.schema.json\n     page   ${JSON.stringify(written.get(field))}\n     schema ${JSON.stringify(expected)}`);
    }
    check(written.size === Object.keys(properties).length + 1, `${name}: has ${written.size - 1} fields, the schema has ${Object.keys(properties).length}`);
  }
  // acme, r2 and names in capitals stand for the reader's own device; the files of acme are created by a command.
  const own = /acme|\$|</;
  // `ousif-edge example` copies the example vendor out of the package into the folder of the reader.
  const inConnector = (file) => file.replace(/^adapters\/example\//, 'packages/edge/ousif_edge/templates/adapters/example/');
  for (const name of names) {
    const text = fs.readFileSync(path.join(folder, name), 'utf8');
    const files = [...text.matchAll(/https:\/\/github\.com\/OUSIF-ose\/ousif-connector-core\/(?:blob|tree)\/main\/([^)#\s]+)/g), ...commands(text).join('\n').matchAll(/(?<![\w/~])((?:adapters|deploy|packages)\/[^\s"'`;]+)/g)];
    for (const [, file] of files) check(own.test(file) || fs.existsSync(path.join(connector, inConnector(file))) || file === 'deploy/lab.env', `${name}: ${file} is not in ousif-connector-core`);
  }
} else console.log('Not compared with ousif-connector-core: OUSIF_CONNECTOR_DIR is not set.');

if (failures.length) {
  console.error(failures.map((item) => `FAIL devices/${item}`).join('\n'));
  process.exit(1);
}
console.log(`PASS device manuals: ${chinese.length} bilingual pairs with the same structure and commands; relative links work.`);
