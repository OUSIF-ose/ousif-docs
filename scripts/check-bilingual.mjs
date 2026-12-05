import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const failures = [];
const check = (condition, message) => { if (!condition) failures.push(message); };

const pairs = [
  {
    zh: 'D1_ULTRA_TELEOP_DEPLOYMENT.md', en: 'D1_ULTRA_TELEOP_DEPLOYMENT.en.md', sections: 8,
    shared: ['0.7.0-draft.2', '0.7.0-draft.1', '20 Hz', '250 ms', '1200 ms', 'agibot-d1-ultra', 'agibot-aimrt', '192.168.168.168', '43988', '192.168.234.1', 'ZYCXD105U', 'ZSL-1', '0.2.6', '0.2.0', 'Ubuntu 22.04', 'Boost 1.74', 'OUSIF_TELEOP_RATE_LIMIT=1800', 'scp -O -P 7177'],
    zhTerms: ['软件停止', '硬件急停', '3 秒无 SDK 数据', 'SDK 无电池保护', '不自动重试', 'Full English version'],
    enTerms: ['Delivery scope and non-negotiable boundaries', 'Interface files', 'Local simulated deployment', 'Tencent Cloud Lighthouse simulated environment', 'NAS simulated debugging environment', 'Live-device admission gates', 'Fault recovery and rollback', 'Acceptance record template', '3 seconds without SDK data', 'no battery protection', 'Do not automatically retry motion commands', 'full English translation'],
  },
  {
    zh: 'X2_REMOTE_GUIDE_DEPLOYMENT.md', en: 'X2_REMOTE_GUIDE_DEPLOYMENT.en.md', sections: 9,
    shared: ['0.7.0-draft.2', '0.7.0-draft.1', '0.3.0-draft.0', 'status.query', 'guide.start', 'guide.pause', 'guide.resume', 'guide.stop', 'speech.play', 'safety.stop', 'cmd_vel', 'linear_x_m_s', 'angular_z_rad_s', '10.0.1.2', '10.0.1.41', '192.168.88.88', 'P3A-D01', 'P3A-D04', 'Develop_Audio', 'Develop_Motion', '3000 ms', 'P95', 'Ready', 'aimdk_msgs'],
    zhTerms: ['按年订阅', 'L1+R1+创建键', '全身关节卸力瘫倒', 'APP 暂停', '遥控器接管', '连续 100 次', '自动重试为 0', 'Full English version'],
    enTerms: ['Technical approach', 'Interface files', 'Local simulated deployment', 'Tencent Cloud Lighthouse simulated environment', 'NAS simulated debugging environment', 'Live-device admission gates', 'On-site safety and takeover', 'Rollback', 'Acceptance record template', 'subscribed annually', 'L1+R1+Create (创建键)', 'full-body joint power loss and collapse', 'APP pause', 'remote-controller takeover', '100 consecutive', 'zero automatic retries', 'full English translation'],
  },
];

for (const pair of pairs) {
  const zh = read(pair.zh);
  const en = read(pair.en);
  check(zh.includes(`](${pair.en})`), `${pair.zh}: reciprocal link to ${pair.en} is missing`);
  check(en.includes(`](${pair.zh})`), `${pair.en}: reciprocal link to ${pair.zh} is missing`);
  check(en.includes('working source of truth'), `${pair.en}: source-of-truth statement is missing`);
  for (const token of pair.shared) {
    check(zh.includes(token), `${pair.zh}: shared token missing: ${token}`);
    check(en.includes(token), `${pair.en}: shared token missing: ${token}`);
  }
  for (const term of pair.zhTerms) check(zh.includes(term), `${pair.zh}: required safety or navigation term missing: ${term}`);
  for (const term of pair.enTerms) check(en.includes(term), `${pair.en}: required section, safety or translation term missing: ${term}`);
  const zhSections = (zh.match(/^## \d+\./gm) || []).length;
  const enSections = (en.match(/^## \d+\./gm) || []).length;
  check(zhSections === pair.sections && enSections === pair.sections, `${pair.zh}/${pair.en}: expected ${pair.sections} numbered sections, found ${zhSections}/${enSections}`);
  check(!zh.includes('L0–D3') && !en.includes('L0–D3'), `${pair.zh}/${pair.en}: invalid range L0–D3 found`);
  console.log(`CHECKED ${pair.zh} <-> ${pair.en}: ${pair.shared.length} shared tokens, ${pair.sections} sections`);
}
if (failures.length) {
  console.error(failures.map((item) => `FAIL ${item}`).join('\n'));
  process.exit(1);
}
console.log('PASS bilingual device guides: links, versions, network values, actions, section coverage and safety semantics are aligned.');
