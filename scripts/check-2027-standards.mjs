import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../standards/2027');
const families = ['OUSIF-0', 'OUSIF-1.1', 'OUSIF-1.2', 'OUSIF-1.3', 'OUSIF-3.1', 'OUSIF-3.2', 'OUSIF Level 1', 'OUSIF Level 2', 'OUSIF-ADP', 'OUSIF-2.1', 'OUSIF-2.2', 'OUSIF-4.1', 'OUSIF-4.2', 'OUSIF-5.1', 'OUSIF-5.2', 'OUSIF-5.3', 'OUSIF-6.1', 'OUSIF-6.2'];
const englishFamilies = new Set(['OUSIF-0', 'OUSIF-1.1', 'OUSIF-1.2', 'OUSIF-1.3', 'OUSIF-2.1', 'OUSIF-2.2']);
const requirements = new Set();
const testCases = new Set();
let linkCount = 0;
const uniqueTokens = (text, pattern) => new Set([...text.matchAll(pattern)].map((match) => match[0]));
for (const family of families) {
  const filename = path.join(root, `${family}.md`);
  if (!fs.existsSync(filename)) throw new Error(`Missing draft: ${family}`);
  const zh = fs.readFileSync(filename, 'utf8');
  if (!zh.includes('会议审议稿') || !zh.includes('工作稿编号') || !zh.includes('本工作稿编号不作为正式编号')) throw new Error(`${family}: draft status or working-ID boundary missing`);
  if (!zh.includes('791ffd2b06ddd6baf0c665b6b5afbbbb59cf88fa60ea352e63f9721f407ef65d')) throw new Error(`${family}: primary blueprint digest missing`);
  for (const id of uniqueTokens(zh, /OUSIF-[A-Za-z0-9.]+-REQ-\d+/g)) requirements.add(id);
  for (const id of uniqueTokens(zh, /OUSIF-[A-Za-z0-9.]+-T\d+/g)) testCases.add(id);
  const links = [...zh.matchAll(/\]\(([^)]+)\)/g)].map((match) => match[1]);
  for (const link of links) {
    if (/^(https?:|mailto:|#)/.test(link)) continue;
    const local = decodeURIComponent(link.split('#')[0]);
    if (!local) continue;
    if (!fs.existsSync(path.join(path.dirname(filename), local))) throw new Error(`${family}: broken local link ${link}`);
    linkCount += 1;
  }
  if (englishFamilies.has(family)) {
    const enFile = path.join(root, `${family}.en.md`);
    const en = fs.readFileSync(enFile, 'utf8');
    if (!en.includes(`[Chinese source](${family}.md)`)) throw new Error(`${family}: missing English-to-Chinese link`);
    if (!zh.includes(`[完整英文版](${family}.en.md)`)) throw new Error(`${family}: missing Chinese-to-English link`);
    if (!en.includes('working source of truth') || !en.includes('meeting-review draft')) throw new Error(`${family}: English source-of-truth or draft status missing`);
    const zhReq = uniqueTokens(zh, /OUSIF-[A-Za-z0-9.]+-REQ-\d+/g);
    const enReq = uniqueTokens(en, /OUSIF-[A-Za-z0-9.]+-REQ-\d+/g);
    if (zhReq.size !== enReq.size || [...zhReq].some((id) => !enReq.has(id))) throw new Error(`${family}: Chinese-English requirement mismatch`);
    const zhTests = uniqueTokens(zh, /OUSIF-[A-Za-z0-9.]+-T\d+/g);
    const enTests = uniqueTokens(en, /OUSIF-[A-Za-z0-9.]+-T\d+/g);
    if (zhTests.size !== enTests.size || [...zhTests].some((id) => !enTests.has(id))) throw new Error(`${family}: Chinese-English test mismatch`);
  } else if (fs.existsSync(path.join(root, `${family}.en.md`))) {
    throw new Error(`${family}: unexpected English file outside the declared six full translations`);
  }
}
if (requirements.size !== 145) throw new Error(`Expected 145 unique requirements, found ${requirements.size}`);
if (testCases.size !== 72) throw new Error(`Expected 72 test designs, found ${testCases.size}`);
const transport = fs.readFileSync(path.join(root, 'OUSIF-1.3.md'), 'utf8');
if (!transport.includes('OASIS MQTT Version 5.0') || !transport.includes('ISO/IEC 20922:2016 对应 MQTT 3.1.1')) throw new Error('MQTT citation correction is missing');
for (const report of ['00-MEETING.md', '00-DRAFTING.md', '00-PRE-RESEARCH.md']) {
  const text = fs.readFileSync(path.join(root, report), 'utf8');
  if (!text.includes('2026-12-07')) throw new Error(`${report}: drafting date missing`);
}
for (const filename of fs.readdirSync(root).filter((name) => name.endsWith('.md'))) {
  const file = path.join(root, filename);
  const text = fs.readFileSync(file, 'utf8');
  for (const match of text.matchAll(/\]\(([^)]+)\)/g)) {
    const link = match[1];
    if (/^(https?:|mailto:|#)/.test(link)) continue;
    const target = decodeURIComponent(link.split('#')[0]);
    if (target && !fs.existsSync(path.join(root, target))) throw new Error(`${filename}: broken local link ${link}`);
  }
}
const allText = families.map((family) => fs.readFileSync(path.join(root, `${family}.md`), 'utf8')).join('\n');
if (/github_pat_[A-Za-z0-9_]+|CPSUnmanned1|c18926208282/.test(allText)) throw new Error('Credential-like content found in drafts');
console.log(`PASS 2027 standards: ${families.length} Chinese drafts, ${englishFamilies.size} full English drafts, ${requirements.size} requirements, ${testCases.size} test designs, ${linkCount} local links; credential scan clean.`);
