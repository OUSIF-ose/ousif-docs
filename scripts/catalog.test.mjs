// node --test scripts/catalog.test.mjs
// The checks of the device catalog on entries that are wrong in one way each, and the page for a model that was verified.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { current, entries, inconsistencies, pages, problems, schema, validUntil } from './build-catalog.mjs';

const registry = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../devices/registry');
const d1 = () => JSON.parse(fs.readFileSync(path.join(registry, 'agibot-d1-ultra.json'), 'utf8'));
const record = (more = {}) => ({ date: '2026-12-20', variant: 'D1 Ultra', firmware: '0.3.6', sdk: 'b5fe0a8', stage: 1, tool: 'ousif-edge 0.5.0', report_sha256: 'a'.repeat(64), reviewed_in: 'https://github.com/OUSIF-ose/ousif-docs/pull/99', ...more });
const verified = (records = [record()], stage = 1) => { const entry = d1(); entry.evidence = { ...entry.evidence, level: 'DEVICE_VERIFIED', stage, records }; return entry; };
const wrong = (change) => { const entry = d1(); change(entry); return problems(entry, schema).join('\n'); };
const unfit = (entry, file = 'agibot-d1-ultra.json') => inconsistencies(entry, file, '').join('\n');

test('the entries of this repository fit the format and each other', () => {
  const list = entries();
  assert.ok(list.length >= 2);
  for (const entry of list) assert.deepEqual([problems(entry, schema), inconsistencies(entry, `${entry.id}.json`, '')], [[], []], entry.id);
});

test('an entry that does not fit the format is refused, with the place and the reason', () => {
  assert.match(wrong((entry) => delete entry.manual), /^manual: is missing$/);
  assert.match(wrong((entry) => { entry.certified = true; }), /^certified: is not a field of a catalog entry$/);
  assert.match(wrong((entry) => { entry.id = 'AgiBot-D1'; }), /^id: "AgiBot-D1" does not have the form/);
  assert.match(wrong((entry) => { entry.vendor.en = ''; }), /^vendor\.en: must not be empty$/);
  assert.match(wrong((entry) => { entry.vendor = 'AgiBot'; }), /^vendor: must be an object$/);
  assert.match(wrong((entry) => { entry.variants = []; }), /^variants: needs at least 1 item$/);
  assert.match(wrong((entry) => { entry.access = 'CONTROL'; }), /^access: must be one of READ_ONLY$/);
  assert.match(wrong((entry) => { entry.evidence.level = 'CERTIFIED'; }), /^evidence\.level: must be one of DECLARED, SIMULATED, DEVICE_VERIFIED$/);
  assert.match(wrong((entry) => { entry.evidence.stage = 5; }), /^evidence\.stage: must be from 0 to 4$/);
  assert.match(wrong((entry) => { entry.evidence.stage = 1.5; }), /^evidence\.stage: must be a whole number$/);
  assert.match(wrong((entry) => { entry.updated = '26-12-2026'; }), /^updated: /);
  assert.match(wrong((entry) => { entry.adapter.repository = 'git@github.com:acme/adapter.git'; }), /^adapter\.repository: /);
  assert.match(wrong((entry) => { entry.evidence.records = [record({ report_sha256: 'abc' })]; }), /^evidence\.records\[0\]\.report_sha256: /);
  assert.match(wrong((entry) => { entry.evidence.records = [record({ tool: 'by hand' })]; }), /^evidence\.records\[0\]\.tool: /);
  assert.match(wrong((entry) => { entry.evidence.records = [record({ result: 'PASS' })]; }), /^evidence\.records\[0\]\.result: is not a field/);
});

test('a level is a statement about evidence: no record, no DEVICE_VERIFIED, and the stage is the one of the records', () => {
  assert.equal(unfit(verified()), '');
  assert.match(unfit(verified([])), /DEVICE_VERIFIED needs at least one record/);
  const unmentioned = d1();
  unmentioned.evidence.records = [record()];
  assert.match(unfit(unmentioned), /the level is DEVICE_VERIFIED, not SIMULATED/);
  assert.match(unfit(verified([record(), record({ stage: 2 })], 1)), /evidence\.stage: must be 2/);
  const staged = d1();
  staged.evidence.stage = 1;
  assert.match(unfit(staged), /evidence\.stage: only with DEVICE_VERIFIED/);
});

test('an entry has to agree with its file name, its manual, its variants and the calendar', () => {
  assert.match(unfit(d1(), 'd1.json'), /the file must be called agibot-d1-ultra\.json/);
  const lost = d1();
  lost.manual = 'agibot-d9';
  assert.match(unfit(lost), /devices\/agibot-d9\.md does not exist\nmanual: devices\/agibot-d9\.en\.md does not exist/);
  assert.match(unfit(verified([record({ variant: 'D1 Pro' })])), /D1 Pro is not one of variants/);
  assert.match(unfit(verified([record({ date: '2026-12-31' })])), /is later than updated/);
  assert.match(unfit(verified([record({ date: '2026-02-30' })])), /2026-02-30 is not a day of the calendar/);
  const elsewhere = d1();
  elsewhere.adapter.repository = 'https://github.com/acme/ousif-adapters';
  assert.match(unfit(elsewhere), /adapter\.ref: an adapter outside ousif-connector-core names the commit/);
  elsewhere.adapter.ref = 'b'.repeat(40);
  assert.equal(unfit(elsewhere), '');
});

test('an adapter in ousif-connector-core is compared with its Device Profile there', (t) => {
  const connector = process.env.OUSIF_CONNECTOR_DIR;
  if (!connector) return t.skip('OUSIF_CONNECTOR_DIR is not set');
  assert.deepEqual(inconsistencies(d1(), 'agibot-d1-ultra.json', connector), []);
  const other = d1();
  other.device_type = 'ROBOT';
  other.adapter.profile_ids.push('agibot-d7');
  assert.deepEqual(inconsistencies(other, 'agibot-d1-ultra.json', connector), ['device_type, transport: the Device Profile agibot-d1-ultra-highlevel says ROBOT_DOG and VENDOR_SDK', 'adapter.profile_ids: no Device Profile with profile_id agibot-d7 in adapters/agibot/profiles']);
  other.adapter.path = 'adapters/nobody';
  assert.deepEqual(inconsistencies(other, 'agibot-d1-ultra.json', connector), ['adapter.path: adapters/nobody/profiles is not in ousif-connector-core']);
});

test('a record counts for twelve months, to the day', () => {
  assert.deepEqual(['2026-12-20', '2028-02-29', '2027-01-31'].map(validUntil), ['2027-12-20', '2029-02-28', '2028-01-31']);
});

test('the catalog shows the newest record of each variant, with its firmware and the day it runs out', () => {
  const entry = verified([record(), record({ date: '2026-11-02', firmware: '0.3.4' })]);
  assert.deepEqual(current(entry).map((item) => item.firmware), ['0.3.6']);
  const { 'catalog.md': zh, 'catalog.en.md': en } = pages([entry]);
  assert.match(zh, /^\| \[智元 D1 Ultra\]\(agibot-d1-ultra\.md\) \| 机器狗 `ROBOT_DOG`。[^|]+ \| `DEVICE_VERIFIED` 真机验证：[^|]+ \| 阶段 1：D1 Ultra，固件 0\.3\.6，2026-12-20 测试，有效至 2027-12-20 \|$/m);
  assert.match(en, /^\| \[AgiBot D1 Ultra\]\(agibot-d1-ultra\.en\.md\) \| [^|]+ \| `DEVICE_VERIFIED`: [^|]+ \| Stage 1: D1 Ultra, firmware 0\.3\.6, tested 2026-12-20, valid until 2027-12-20 \|$/m);
  assert.ok(!/<[a-z]/.test(zh + en), 'no HTML: the website does not render it');
  assert.match(zh, /目前登记了 1 个型号，[^*\n]+。\n/);
  assert.match(pages([d1()])['catalog.md'], /\*\*还没有型号在真机上验证过。\*\*\n/);
  assert.match(pages([d1()])['catalog.en.md'], /\*\*No model has been verified on a physical device yet\.\*\*\n/);
  assert.match(zh, /\| `DEVICE_VERIFIED` 真机验证 \| [^|]+ \| 1 \|\n\| `SIMULATED` 模拟通过 \| [^|]+ \| 0 \|/);
  assert.ok(!zh.includes('0.3.4') && !en.includes('0.3.4'), 'an older record of the same variant is not shown');
});
