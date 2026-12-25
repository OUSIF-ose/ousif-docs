// Builds the device catalog from the files in devices/registry/, one for each model, and checks those files.
//
//   node scripts/build-catalog.mjs           checks every entry and writes devices/catalog.md and devices/catalog.en.md
//   node scripts/build-catalog.mjs --check   checks every entry and fails if the two pages are not what this script writes
//
// With OUSIF_CONNECTOR_DIR set to a checkout of ousif-connector-core, the entries whose adapter is in that repository are
// also compared with it: the folder exists, and a Device Profile with each profile_id is there with the same device type
// and transport. The rules for an entry are in devices/listing.md.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const repository = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const devices = path.join(repository, 'devices');
const folder = path.join(devices, 'registry');
const CONNECTOR = 'https://github.com/OUSIF-ose/ousif-connector-core';
export const VALID_MONTHS = 12; // how long a record of a test on a physical device counts
export const schema = JSON.parse(fs.readFileSync(path.join(folder, 'registry.schema.json'), 'utf8'));

// The check below knows these parts of JSON Schema and no others; the site build repeats it with a complete validator.
const KNOWN = new Set(['$schema', '$defs', '$ref', 'title', 'description', 'type', 'enum', 'pattern', 'minLength', 'minimum', 'maximum', 'minItems', 'items', 'required', 'properties', 'additionalProperties']);
(function known(rule, at) {
  for (const [word, value] of Object.entries(rule)) {
    if (!KNOWN.has(word)) throw new Error(`registry.schema.json ${at}: scripts/build-catalog.mjs does not know "${word}". Teach it, or do without.`);
    if (word === 'properties' || word === '$defs') for (const [name, item] of Object.entries(value)) known(item, `${at}/${name}`);
    if (word === 'items') known(value, `${at}/items`);
  }
})(schema, '#');

/** What is wrong with a value by a rule of registry.schema.json, one line for each finding. */
export function problems(value, rule, at = '') {
  if (rule.$ref) return problems(value, schema.$defs[rule.$ref.split('/').pop()], at);
  const here = at || 'the entry';
  const kind = Array.isArray(value) ? 'array' : value === null ? 'null' : Number.isInteger(value) ? 'integer' : typeof value;
  if (rule.enum) return rule.enum.includes(value) ? [] : [`${here}: must be one of ${rule.enum.join(', ')}`];
  if (rule.type && rule.type !== kind) return [`${here}: must be ${{ object: 'an object', array: 'a list', integer: 'a whole number', string: 'a text' }[rule.type]}`];
  const found = [];
  if (kind === 'string') {
    if (value.length < (rule.minLength ?? 0)) found.push(`${here}: must not be empty`);
    if (rule.pattern && !new RegExp(rule.pattern, 'u').test(value)) found.push(`${here}: ${JSON.stringify(value)} does not have the form ${rule.pattern}`);
  }
  if (kind === 'integer' && (value < (rule.minimum ?? -Infinity) || value > (rule.maximum ?? Infinity))) found.push(`${here}: must be from ${rule.minimum} to ${rule.maximum}`);
  if (kind === 'array') {
    if (value.length < (rule.minItems ?? 0)) found.push(`${here}: needs at least ${rule.minItems} item`);
    value.forEach((item, index) => found.push(...problems(item, rule.items ?? {}, `${at}[${index}]`)));
  }
  if (kind === 'object') {
    for (const name of rule.required ?? []) if (!(name in value)) found.push(`${at ? `${at}.` : ''}${name}: is missing`);
    for (const [name, item] of Object.entries(value)) {
      if (rule.properties?.[name]) found.push(...problems(item, rule.properties[name], at ? `${at}.${name}` : name));
      else if (rule.additionalProperties === false) found.push(`${at ? `${at}.` : ''}${name}: is not a field of a catalog entry`);
    }
  }
  return found;
}

const real = (date) => !Number.isNaN(Date.parse(`${date}T00:00:00Z`)) && new Date(`${date}T00:00:00Z`).toISOString().slice(0, 10) === date;
/** The day until which a record counts: the same day, VALID_MONTHS later; the last day of that month if it has no such day. */
export function validUntil(date) {
  const [year, month, day] = date.split('-').map(Number);
  const months = year * 12 + month - 1 + VALID_MONTHS;
  const last = new Date(Date.UTC(Math.floor(months / 12), (months % 12) + 1, 0)).getUTCDate();
  return `${Math.floor(months / 12)}-${String((months % 12) + 1).padStart(2, '0')}-${String(Math.min(day, last)).padStart(2, '0')}`;
}

/** What the format cannot say: rules between the fields of an entry, and between an entry and other files. */
export function inconsistencies(entry, file, connector = process.env.OUSIF_CONNECTOR_DIR) {
  const found = [];
  const { evidence, adapter } = entry;
  if (`${entry.id}.json` !== file) found.push(`id: is ${entry.id}, so the file must be called ${entry.id}.json`);
  for (const name of [`${entry.manual}.md`, `${entry.manual}.en.md`]) if (!fs.existsSync(path.join(devices, name))) found.push(`manual: devices/${name} does not exist`);
  if (!real(entry.updated)) found.push(`updated: ${entry.updated} is not a day of the calendar`);
  const verified = evidence.level === 'DEVICE_VERIFIED';
  // A level is a statement about evidence: no report, no DEVICE_VERIFIED; and a report on file is not left unmentioned.
  if (verified !== evidence.records.length > 0) found.push(verified ? 'evidence.records: DEVICE_VERIFIED needs at least one record of a passed test on a physical device' : `evidence.level: with a record of a test on a physical device the level is DEVICE_VERIFIED, not ${evidence.level}`);
  const highest = Math.max(-1, ...evidence.records.map((record) => record.stage));
  if (verified && evidence.stage !== highest) found.push(`evidence.stage: must be ${highest}, the highest stage among the records`);
  if (!verified && 'stage' in evidence) found.push('evidence.stage: only with DEVICE_VERIFIED');
  evidence.records.forEach((record, index) => {
    if (!entry.variants.includes(record.variant)) found.push(`evidence.records[${index}].variant: ${record.variant} is not one of variants`);
    if (!real(record.date)) found.push(`evidence.records[${index}].date: ${record.date} is not a day of the calendar`);
    else if (record.date > entry.updated) found.push(`evidence.records[${index}].date: is later than updated`);
  });
  if (adapter.repository !== CONNECTOR && !adapter.ref) found.push('adapter.ref: an adapter outside ousif-connector-core names the commit that was reviewed');
  if (connector && adapter.repository === CONNECTOR) {
    const profiles = path.join(connector, adapter.path, 'profiles');
    if (!fs.existsSync(profiles)) found.push(`adapter.path: ${adapter.path}/profiles is not in ousif-connector-core`);
    else {
      const there = fs.readdirSync(profiles).filter((name) => name.endsWith('.device-profile.json')).map((name) => JSON.parse(fs.readFileSync(path.join(profiles, name), 'utf8')));
      for (const id of adapter.profile_ids) {
        const profile = there.find((item) => item.profile_id === id);
        if (!profile) found.push(`adapter.profile_ids: no Device Profile with profile_id ${id} in ${adapter.path}/profiles`);
        else if (profile.device.device_type !== entry.device_type || profile.interfaces.transport !== entry.transport) found.push(`device_type, transport: the Device Profile ${id} says ${profile.device.device_type} and ${profile.interfaces.transport}`);
      }
    }
  }
  return found;
}

/** Every entry of the catalog, checked, in the order of the catalog. Throws with all findings if anything is wrong. */
export function entries() {
  const failures = [];
  const list = fs.readdirSync(folder).filter((name) => name.endsWith('.json') && name !== 'registry.schema.json').sort().map((name) => {
    let entry;
    try {
      entry = JSON.parse(fs.readFileSync(path.join(folder, name), 'utf8'));
    } catch (error) {
      failures.push(`devices/registry/${name}: is not JSON: ${error.message}`);
      return null;
    }
    const wrong = problems(entry, schema);
    failures.push(...(wrong.length ? wrong : inconsistencies(entry, name)).map((line) => `devices/registry/${name}: ${line}`));
    return entry;
  });
  if (failures.length) throw new Error(failures.join('\n'));
  return list.sort((a, b) => a.vendor.en.localeCompare(b.vendor.en, 'en') || a.model.en.localeCompare(b.model.en, 'en'));
}

export const LEVELS = ['DEVICE_VERIFIED', 'SIMULATED', 'DECLARED'];
const WORDS = {
  zh: {
    levels: { DEVICE_VERIFIED: ['真机验证', '指定型号和固件的设备通过了某个测试阶段，有签字的自检报告'], SIMULATED: ['模拟通过', '读取程序用模拟的 SDK 或模拟的设备测试通过'], DECLARED: ['已声明', '适配文件和型号手册已经提交，还没有测试结果'] },
    none: '还没有', files: '适配文件',
    record: (record) => `阶段 ${record.stage}：${record.variant}，固件 ${record.firmware}，${record.date} 测试，有效至 ${validUntil(record.date)}`,
    variants: (entry) => (entry.variants.length === 1 && entry.variants[0] === entry.model.en ? '' : `（${entry.variants.join('、')}）`),
  },
  en: {
    levels: { DEVICE_VERIFIED: ['', 'A device of a named model and firmware passed a test stage, with a signed self-check report'], SIMULATED: ['', 'The reader passes its tests with a stand-in for the SDK or for the device'], DECLARED: ['', 'The adapter files and the manual of the model exist; there is no test result yet'] },
    none: 'Not yet', files: 'Adapter files',
    record: (record) => `Stage ${record.stage}: ${record.variant}, firmware ${record.firmware}, tested ${record.date}, valid until ${validUntil(record.date)}`,
    variants: (entry) => (entry.variants.length === 1 && entry.variants[0] === entry.model.en ? '' : ` (${entry.variants.join(', ')})`),
  },
};
const cell = (text) => String(text).replaceAll('|', '\\|').replaceAll('\n', ' ');
const label = (level, lang) => `\`${level}\`${WORDS[lang].levels[level][0] && ` ${WORDS[lang].levels[level][0]}`}`;
/** Vendor and model as one name. Chinese names are written together, as 智元灵犀 X2; a name in Latin letters keeps its space. */
export const fullName = (entry, lang) => `${entry.vendor[lang]}${/^[\u4e00-\u9fff]/.test(entry.model[lang]) && /[\u4e00-\u9fff]$/.test(entry.vendor[lang]) ? '' : ' '}${entry.model[lang]}`;
/** The newest record of each variant: what the catalog shows as verified. */
export const current = (entry) => entry.variants.map((variant) => entry.evidence.records.filter((record) => record.variant === variant).sort((a, b) => b.date.localeCompare(a.date))[0]).filter(Boolean);
export const adapterLink = ({ adapter }) => `${adapter.repository}/tree/${adapter.repository === CONNECTOR ? 'main' : adapter.ref}/${adapter.path}`;

/** One row of the table of models, as Markdown. */
function row(entry, lang) {
  const words = WORDS[lang];
  const twin = lang === 'zh' ? '.md' : '.en.md';
  // Four columns, and no HTML: the website shows a table of this width without scrolling, and it does not render HTML in Markdown.
  const [stop, colon, next] = lang === 'zh' ? ['。', '：', '；'] : ['. ', ': ', '; '];
  return `| ${[`[${fullName(entry, lang)}](${entry.manual}${twin})${words.variants(entry)}`, `${entry.kind[lang]} \`${entry.device_type}\`${stop}${entry.interface[lang]}${stop}[${words.files}](${adapterLink(entry)})`,
    `${label(entry.evidence.level, lang)}${colon}${entry.evidence.summary[lang]}`, current(entry).map(words.record).join(next) || words.none].map(cell).join(' | ')} |`;
}

export function pages(list = entries()) {
  const count = (level) => list.filter((entry) => entry.evidence.level === level).length;
  const levels = (lang) => LEVELS.map((level) => `| ${label(level, lang)} | ${WORDS[lang].levels[level][1]} | ${count(level)} |`).join('\n');
  const rows = (lang) => list.map((entry) => row(entry, lang)).join('\n');
  return {
    'catalog.md': `# 设备目录

> 本页由 \`scripts/build-catalog.mjs\` 根据 \`devices/registry/\` 里的文件生成，请不要直接修改。怎样登记和更新，见[设备目录的登记规则](listing.md)。
>
> 每一行写的是这个型号的**接入证据做到了哪一步**。它不是产品认证，也不代表厂商与 OUSIF 有合作关系。

## 1. 已登记的型号

目前登记了 ${list.length} 个型号，接入方式都是只读：连接器只接收设备的状态，不向设备发送任何指令。${count('DEVICE_VERIFIED') ? '' : '**还没有型号在真机上验证过。**'}

| 型号 | 设备和接口 | 证据等级 | 真机验证 |
| --- | --- | --- | --- |
${rows('zh')}

型号的名称链接到它的接入手册。真机验证只对写明的型号和固件版本有效，有效期 ${VALID_MONTHS} 个月。

## 2. 各证据等级的型号数

| 证据等级 | 含义 | 型号数 |
| --- | --- | --- |
${levels('zh')}

## 3. 不在目录里的设备

说 MAVLink、VDA 5050 或 ROS 2 标准消息的设备，用通用的读取程序就能只读接入，见[按协议接入](protocols.md)。其他设备按[接入新厂商、新型号](new-device.md)做适配。做完以后，按[登记规则](listing.md)把型号加进目录。

<!-- OUSIF-ENGLISH-SECTION -->
## Full English version

[Read the complete English translation](catalog.en.md). The Chinese document is the working source of truth; both language versions must be updated in the same change.
`,
    'catalog.en.md': `# Device catalog

> This page is written by \`scripts/build-catalog.mjs\` from the files in \`devices/registry/\`; please do not edit it. How to add and update a model is in the [rules of the device catalog](listing.en.md).
>
> Each row says **how far the evidence for the onboarding of a model goes**. It is no product certification, and it does not mean that the vendor cooperates with OUSIF.
>
> This is the full English translation of [\`catalog.md\`](catalog.md). The Chinese document is the working source of truth; both language versions must be updated in the same change.

## 1. Listed models

${list.length} models are listed, all with read-only access: the connector only receives the state of the device and sends it no command.${count('DEVICE_VERIFIED') ? '' : ' **No model has been verified on a physical device yet.**'}

| Model | Device and interface | Evidence | On a device |
| --- | --- | --- | --- |
${rows('en')}

The name of a model links to its manual. A verification on a device holds only for the model and the firmware version that it names, for ${VALID_MONTHS} months.

## 2. Models at each evidence level

| Evidence level | Meaning | Models |
| --- | --- | --- |
${levels('en')}

## 3. Devices that are not in the catalog

A device that speaks MAVLink, VDA 5050 or standard ROS 2 messages is connected read-only with a generic reader; see [Connect by protocol](protocols.en.md). Any other device is adapted as [Connect a new vendor or model](new-device.en.md) says. After that, add the model to the catalog as the [rules](listing.en.md) say.
`,
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  let written;
  try {
    written = pages();
  } catch (error) {
    console.error(error.message.split('\n').map((line) => `FAIL ${line}`).join('\n'));
    process.exit(1);
  }
  const stale = Object.entries(written).filter(([name, text]) => !fs.existsSync(path.join(devices, name)) || fs.readFileSync(path.join(devices, name), 'utf8') !== text).map(([name]) => name);
  if (process.argv.includes('--check')) {
    if (stale.length) {
      console.error(`FAIL devices/${stale.join(' and devices/')}: not what the files in devices/registry/ give. Run: node scripts/build-catalog.mjs`);
      process.exit(1);
    }
    console.log(`PASS device catalog: ${entries().length} models in devices/registry/ fit the format${process.env.OUSIF_CONNECTOR_DIR ? ' and the adapters in ousif-connector-core' : ''}; the two pages are current.`);
  } else {
    for (const name of stale) fs.writeFileSync(path.join(devices, name), written[name]);
    console.log(stale.length ? `Wrote devices/${stale.join(' and devices/')}.` : 'devices/catalog.md and devices/catalog.en.md are current.');
  }
}
