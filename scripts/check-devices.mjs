// Checks the device manuals: both languages have the same structure and the same commands, and every relative link works.
import fs from 'node:fs';
import path from 'node:path';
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
if (failures.length) {
  console.error(failures.map((item) => `FAIL devices/${item}`).join('\n'));
  process.exit(1);
}
console.log(`PASS device manuals: ${chinese.length} bilingual pairs with the same structure and commands; relative links work.`);
