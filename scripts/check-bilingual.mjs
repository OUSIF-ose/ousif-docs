import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const failures = [];
const check = (condition, message) => { if (!condition) failures.push(message); };

const targetTopic = 'ousif/{tenant_id}/{device_type}/{device_id}/{message_type}/{direction}';
const legacyTopic = 'ousif/v1/{tenant_id}/{device_id}/{channel}/{direction}';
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
  {
    zh: 'STANDARD_REVIEW_2026-12-04.md', en: 'STANDARD_REVIEW_2026-12-04.en.md',
    shared: ['V0.2', '2026-12-05', 'T/SSCIA 001-2023', 'T/OUSIF 001—003', 'T/OUSIF 0001—0004', 'V1.0-rc', 'CR-001', 'CR-002', 'CR-003', 'CR-004', 'CR-005', 'CR-006', 'CR-007', 'CR-008', 'CR-009', 'CR-010', 'CR-011', 'CR-012', 'CR-013', 'CR-014', 'CR-015', 'RSA-1024', 'MD5', 'SHA-256', '0-RTT', targetTopic, legacyTopic, 'message_id', 'transaction_id', 'correlation_id', 'expires_at', 'SUCCEEDED / FAILED / UNKNOWN', 'CAP-L*', 'DATA-L*', 'CERT-L*', 'RISK-*', 'PICS', 'PIXIT', 'PREPARE→AUTHORIZE→PHYSICAL_TRANSFER→VERIFY→COMMIT'],
    zhTerms: ['执行摘要', '版本与编号基线', '立项清单与族化归并', '旧标准需要优先处理的问题', '新增标准方向的优先级', '编制说明与六阶段准出', '文码同发的验收门槛', '建议的 CR 流程', '不可撤销', 'Full English version'],
    enTerms: ['Executive summary', 'Version and numbering baseline', 'Project list and consolidation into standards families', 'Legacy-standard issues requiring priority action', 'Priorities for new standard directions', 'Drafting instructions and six-stage exit criteria', 'Acceptance gates for synchronized specification and code', 'Recommended CR process', 'certificates that cannot be revoked', 'full English translation'],
  },
  {
    zh: 'COMMUNITY.md', en: 'COMMUNITY.en.md',
    shared: ['V1.2', '2026-12-05', 'CC BY 4.0', 'Apache-2.0', 'DCO', 'CLA', 'OUSIF-ose', 'ousif', '.proto', 'OpenAPI', 'AsyncAPI', 'Open Unmanned Systems Interconnection Framework', 'Open Unmanned Systems Interface Framework', 'User→Contributor→Committer→PMC'],
    zhTerms: ['社区目标', '技术组织与决策', '双平台与版本', '许可、商标与商业边界', '安全与真实设备', '参与', '三螺旋', '六个 SIG', 'Full English version'],
    enTerms: ['Community objectives', 'Technical organization and decisions', 'Dual platforms and versions', 'Licensing, trademarks and commercial boundaries', 'Safety and real devices', 'Participation', 'three-helix', 'six SIGs', 'full English translation'],
  },
  {
    zh: 'BLUEPRINT_ALIGNMENT_2026-12-05.md', en: 'BLUEPRINT_ALIGNMENT_2026-12-05.en.md',
    shared: ['V1.0', '2026-12-05', 'Open Unmanned Systems Interconnection Framework', 'Open Unmanned Systems Interface Framework', 'Open Unmanned Systems Interface Forum', '0.7.0-draft.2', 'Level 1', 'L0', 'CR-013', targetTopic, legacyTopic],
    zhTerms: ['本次基线与处置原则', '架构与命名统一结果', '开源社区对齐', '连接器中台对齐', '标准立项与编制说明对齐', '本次文件更新范围', '后续可追踪事项', '已确认增强不回退', 'Full English version'],
    enTerms: ['Baseline and decision principles', 'Architecture and naming decisions', 'Open-source community alignment', 'Connector platform alignment', 'Standards projects and drafting explanations', 'Files updated in this revision', 'Traceable follow-up work', 'Confirmed enhancements are not rolled back', 'full English translation'],
  },
  {
    zh: 'CR-012_TOPIC_MIGRATION.md', en: 'CR-012_TOPIC_MIGRATION.en.md',
    shared: ['CR-012', 'V1.0', '2026-12-06', 'REVIEW_CANDIDATE', 'R26.1', targetTopic, legacyTopic, '0.1.0-draft.0', 'TELEMETRY', 'COMMAND', 'COMMAND_RESULT', 'PROPERTY', 'READ_ONLY', 'CONTROL_PREVIEW', 'CHANNEL_PROFILE_REQUIRED', 'DRC_SEPARATE_PROFILE_REQUIRED', 'spec_version', 'mapping_version', 'mapping_digest', 'envelope_digest', 'publication_allowed', 'UNKNOWN', '59', '22', '25', '111'],
    zhTerms: ['问题描述', '变更目的', '范围与非范围', '规范性修改要求', '通道映射表', '参考映射流程', '测试与证据', '灰度与回退原则', '评审与追踪', '尚未取得', 'Full English version'],
    enTerms: ['Problem statement', 'Objectives', 'Scope and exclusions', 'Normative change requirements', 'Channel mapping', 'Reference mapping procedure', 'Tests and evidence', 'Rollout and rollback principles', 'Review and traceability', 'not yet approved', 'full English translation'],
  },
  {
    zh: 'BRAND.md', en: 'BRAND.en.md',
    shared: ['V1.0', '2026-12-06', 'USYS Research', 'Copyright © 2026', 'Apache-2.0', 'CC BY 4.0', '#4653A2', '#192350', '#009FAD', '#158CC8', '#33ACAC', '#192548', '#F1AB3F', 'ousif-logo.png', 'ousif-mark.png', 'usys-research-logo.png'],
    zhTerms: ['发起方与统筹方', '权威素材来源', '标志使用规则', '标准色与应用映射', '当前应用位置', '公开文件', 'Full English version'],
    enTerms: ['Initiator and coordinator', 'Authoritative sources', 'Logo-use rules', 'Standard colors and application mapping', 'Current placements', 'Public files', 'full English translation'],
  },
  {
    zh: 'RELEASE_0.7.0-draft.3.md', en: 'RELEASE_0.7.0-draft.3.en.md',
    shared: ['0.7.0-draft.3', '2026-12-06', 'USYS Research', 'Copyright © 2026', '#192350', '#009FAD', '#4653A2', '51', '111', 'c58a2494c9df7718cd7963abd2251e333330bd3b97ae5c51deeeb8dd5f530eb1', '4e01c0fb5200fd40d4498b11203ce5a281f3765b8e8500f92859a284b4c1eb8e', '/ousif-lab/', 'ousif-lab_ousif-data', 'CR-012', 'BRAND.md'],
    zhTerms: ['更新内容', '发起方与产权', '验证结果', '部署与回退', '边界', 'Full English version'],
    enTerms: ['Updates', 'Initiator and ownership', 'Verification results', 'Deployment and rollback', 'Boundaries', 'full English translation'],
  },
  {
    zh: 'RELEASE_0.7.0-draft.4.md', en: 'RELEASE_0.7.0-draft.4.en.md',
    shared: ['0.7.0-draft.4', '2026-12-06', 'USYS Research', 'Copyright © 2026', 'OUSIF × USYS Research', '53', '111', '7303ed5bc5580f5a8729ee853aefbbc7556053f8339f4bfe52659948822a1e2f', '2ff5f17b322b3154493f1cfd756952250dca471c2b92fbd95dab71ee1a95c90e', '/ousif-lab/', 'ousif-lab_ousif-data', '0.7.0-draft.3', 'BRAND.md'],
    zhTerms: ['更新内容', '发起方与产权', '验证结果', '部署与回退', '边界', '四色', 'Full English version'],
    enTerms: ['Updates', 'Initiator and ownership', 'Verification results', 'Deployment and rollback', 'Boundaries', 'distinct', 'full English translation'],
  },
  {
    zh: 'DEVICE_PROFILE_ONBOARDING.md', en: 'DEVICE_PROFILE_ONBOARDING.en.md',
    shared: ['CR-014', 'V1.0', '2026-12-06', '0.7.0-draft.5', '/etc/ousif/device-profile.json', 'ousif://local/device-profile.json', 'application/ousif-device-profile+json', 'SIMULATED_UNTRUSTED', 'UNSIGNED_SIMULATION', 'TECH_IDENTIFIED', 'CAPABILITY_VERIFIED', 'REGULATORY_READY', 'SCENE_AUTHORIZED', 'OPERATION_READY', 'custom.<name>', 'self-check', 'connectivity', 'scenario-check', 'PICS', 'PIXIT'],
    zhTerms: ['目的与范围', 'Profile 分层与发现位置', 'Device Profile 规范性结构', '启动自检与线上／离线机制', '门禁状态与功能池联动', '设备类型与动态参数规则', '可视化接入与协同调试流程', 'step-by-step 工作流', '一致性与验收要求', 'CR-014 修改请求与准出条件', 'Full English version'],
    enTerms: ['Purpose and scope', 'Profile layers and discovery locations', 'Normative Device Profile structure', 'Startup self-check and online / offline behavior', 'Admission gates and function-pool interaction', 'Device types and dynamic-parameter rules', 'Visual onboarding and collaborative debugging', 'Step-by-step workflow into a real application', 'Conformance and acceptance requirements', 'CR-014 change request and exit criteria', 'full English translation'],
  },
  {
    zh: 'RELEASE_0.7.0-draft.5.md', en: 'RELEASE_0.7.0-draft.5.en.md',
    shared: ['0.7.0-draft.5', '2026-12-06', 'CR-014', '/etc/ousif/device-profile.json', 'SIMULATED_UNTRUSTED', '67', '120', '9413203e3eea2c1a0fe5d322b9f8a499f10a6f8789688a5539343a8f80896715', '2368752cf848fdae4464b37df8bccd72891642bab57964f22458aed113fe4bd5', '/ousif-lab/', 'ousif-lab_ousif-data', '0.7.0-draft.4', 'DEVICE_PROFILE_ONBOARDING'],
    zhTerms: ['更新内容', '机器可读契约与持久化', '验证结果', '部署与回退', '边界与后续', 'Full English version'],
    enTerms: ['Updates', 'Machine-readable contracts and persistence', 'Verification results', 'Deployment and rollback', 'Boundaries and next steps', 'full English translation'],
  },
  {
    zh: 'AUTHORIZATION_RISK_REDUCTION.md', en: 'AUTHORIZATION_RISK_REDUCTION.en.md',
    shared: ['0.8.0-draft.0', '2026-12-06', 'REVIEW_CANDIDATE', 'CR-015', 'SIMULATED_AUTHORIZATION', 'SIMULATED_UNTRUSTED', 'CONNECTOR_RELAY', 'REVIEW_REQUIRED', 'max_clock_skew_ms', 'revocation_cache_max_age_ms', 'REPLAY_DETECTED', 'live_devices_connected=false', 'verified_on_device=false', 'OUSIF-DEMO-RISK@1.0.0', 'SIM-INSURER-01', 'SIMULATED_UNVERIFIED', 'coverage_determined=false', 'PENDING_INSURER_REVIEW', 'PENDING_HUMAN_REVIEW', '78', '9', '85'],
    zhTerms: ['目的与适用范围', '角色与方向', '模拟授权记录', '离线判定与拒绝规则', '协同域', '多入口与生产安全门禁', '独立风险减量库', '模拟保险接口', '一致性验收', '与既有标准的关系', 'Full English version'],
    enTerms: ['Purpose and scope', 'Roles and directions', 'Simulated authorization record', 'Offline decisions and refusal', 'Coordination domains', 'Multi-entry and production gates', 'Independent risk-reduction library', 'Simulated insurance interfaces', 'Conformance acceptance', 'Relationship to existing standards', 'full English translation'],
  },
  {
    zh: 'RELEASE_0.8.0-draft.0.md', en: 'RELEASE_0.8.0-draft.0.en.md',
    shared: ['0.8.0-draft.0', '2026-12-06', 'CR-015', 'SIMULATED_AUTHORIZATION', 'CONNECTOR_RELAY', 'SIM-INSURER-01', 'PENDING_INSURER_REVIEW', '139', '85', '42', '52', '5000', 'f1be41ebb6e0292e6785f8daf7fda01bfa68a9efe05b3869dca98972e52cbbf7', '0976e4f2cfc2f6994c4610cdf89fba36a8987428055d4364a1071d244a33a9d0', '/ousif-lab/', 'ousif-lab_ousif-data', '0.7.0-draft.5', 'AUTHORIZATION_RISK_REDUCTION'],
    zhTerms: ['更新内容', '机器可读契约与持久化', '验证结果', '部署与回退', '边界与后续', 'Full English version'],
    enTerms: ['Updates', 'Machine-readable contracts and persistence', 'Verification results', 'Deployment and rollback', 'Boundaries and next steps', 'full English translation', 'working source of truth'],
  },
  {
    zh: 'INSURANCE_PLATFORM.md', en: 'INSURANCE_PLATFORM.en.md',
    shared: ['0.9.0-draft.0', '0.2.0-draft.0', 'SIM-INSURER-01', '65', '89', '37', '16', '12', 'dry_run=true', 'VALIDATED', 'COMPLETED', 'PARTIAL', 'FAILED', 'regulatory_filing_state=NOT_VERIFIED', 'automatic_pricing=false', 'automatic_underwriting=false', 'OUSIF-DEMO-RISK@1.0.0', '/ousif-lab/', '18081'],
    zhTerms: ['定位与分层', '十六张投影表', '单机档案', '风险减量联动', '腾讯云与 NAS 部署约定', '安全与合规清单', 'Read the complete English translation'],
    enTerms: ['Position and layers', 'Sixteen projection tables', 'Single-asset dossier', 'Risk-reduction linkage', 'Tencent Cloud and NAS deployment convention', 'Security and compliance checklist', 'working source of truth'],
  },
  {
    zh: 'INSURANCE_PARTICIPANT_GUIDE.md', en: 'INSURANCE_PARTICIPANT_GUIDE.en.md',
    shared: ['0.9.0-draft.0', '0.2.0-draft.0', 'DEMO-ADMIN', 'DEMO-ASSET-001', 'sim-dji-m30-01', 'DEMO-OP', 'SIM-INSURER-01', 'VALIDATED', 'COMPLETED', 'PARTIAL', 'FAILED', 'DEVICE_NOT_FOUND', 'PRIVATE', 'PUBLIC_APPROVED', 'PENDING_INSURER_REVIEW', 'RECEIVED_SIMULATED', 'PENDING_HUMAN_REVIEW', '18081'],
    zhTerms: ['先明确自己能做什么', '十二类数据一次跑通', '主机厂操作', '零部件企业操作', '维保机构操作', '检测与认证机构操作', '保险公司与经纪公司操作', '参与者验收清单', 'Read the complete English translation'],
    enTerms: ['Roles and boundaries', 'all twelve import resources', 'OEM procedures', 'Component-supplier procedures', 'Maintenance-provider procedures', 'Testing and certification procedures', 'Insurer and broker procedures', 'Participant acceptance checklist', 'working source of truth'],
  },
  {
    zh: 'INSURANCE_RESEARCH_2026-12-09.md', en: 'INSURANCE_RESEARCH_2026-12-09.en.md',
    shared: ['2026-12-09', 'GB 42590-2023', 'GB/T 47575-2026', 'GB/Z 261-2026', 'ISO 14224:2016', 'ISO 13374-2:2007', 'ISO 13482:2014', 'ISO 3691-4:2023', 'OUSIF-DEMO-RISK@1.0.0', 'DECLARED', 'VERIFIED', 'PRIVATE', 'PUBLIC_APPROVED'],
    zhTerms: ['监管与标准边界', '苹果、大疆、华为服务体系对照', '数据库与接口参考', '对建设方案的纠偏', '工程落地映射', 'Read the English companion'],
    enTerms: ['Regulatory and standards boundaries', 'Service-system comparison', 'Data and interface references', 'Corrections applied to the implementation', 'Traceability and next review', 'working source of truth'],
  },
  {
    zh: 'standards/insurance/README.md', en: 'standards/insurance/README.en.md',
    shared: ['V0.1', '2026-12-09', 'RD-01', 'RD-02', 'RD-03', '38', '28', 'manifest.json', 'OUSIF-3.2', '6.1', '6.2', 'ADP'],
    zhTerms: ['会议审议工作稿', '编制说明', '审议纪律'],
    enTerms: ['meeting-review working draft', 'Drafting explanation', 'working source of truth'],
  },
  {
    zh: 'RELEASE_0.9.0-draft.0.md', en: 'RELEASE_0.9.0-draft.0.en.md',
    shared: ['0.9.0-draft.0', '0.2.0-draft.0', '2026-12-09', 'USYS Research', '16', '65', '89', '37', '17', '80', '18', '85', '11', '47', '38', '28', 'OUSIF-DEMO-RISK@1.0.0', '3500a73c3ccf4c46291c0386a82f0e98ac8551283a62121bb2475b51521d2905', '8f496155fbfa7a0fb48b6b4d95298d4beaba95bb1178e58b86a20911ddb1255d', '0.8.0-draft.0', '18081', '18080', '5.4', '0.3', 'CLOCK_SKEW_EXCEEDED', '/ousif-lab/'],
    zhTerms: ['更新内容', '验证结果', '双环境部署与同源镜像', '审核与同步', '边界与后续', 'Read the complete English translation'],
    enTerms: ['Updates', 'Verification results', 'Dual-environment deployment and identical image', 'Review and synchronization', 'Boundaries and next work', 'working source of truth'],
  },
  {
    zh: 'adr/ADR-0001_REPOSITORY_STRUCTURE.md', en: 'adr/ADR-0001_REPOSITORY_STRUCTURE.en.md', sections: 6,
    shared: ['ADR-0001', '2026-12-12', '2026-12-03', '2026-12-09', '2026-12-11', '4,700', 'npm workspaces', 'git subtree', 'packages/core', 'legacy/phase1', 'packages/risk-reduction', 'adapters/dji-cloud', 'adapters/delivery-workflow', 'adapters/agibot', 'apps/console', '`deploy`', 'ousif-protocol-spec', 'ousif-conformance-suite', 'GitHub Packages', 'ousif-connector-core#2'],
    zhTerms: ['背景', '决定', '理由', '考虑过但未采用的方案', '后果', '相关 PR', '只归档、不删除', '冻结期', 'Full English version'],
    enTerms: ['Context', 'Decision', 'Rationale', 'Alternatives considered', 'Consequences', 'Related pull requests', 'archived, never deleted', 'change freeze'],
  },
  {
    zh: 'adr/ADR-0002_CAPABILITY_CLUSTERS.md', en: 'adr/ADR-0002_CAPABILITY_CLUSTERS.en.md', sections: 8,
    shared: ['ADR-0002', '2026-12-30', 'v0.10.0', '4c6ea04', 'V0.1', '21', '409', 'C-01', 'C-12', 'C-04', 'C-05', '1.0.0', '`payload`', '`delivery.start`', '`order_ref`', '`handoff_ref`', '`zone`', '`work_zone`', '`work_zone_id`', '`*.binding.json`', '`ousif-edge check`', '`cluster`', '`cluster_version`', '`capabilities.actions`', '`safety.stop`', 'OUSIF-0-REQ-004', 'OUSIF-0-REQ-007', 'OUSIF-1.2-REQ-001', 'OUSIF-1.2-REQ-008', 'OUSIF-2.1-REQ-007', 'OUSIF-ADP-REQ-002', 'OUSIF-ADP-REQ-003', 'OUSIF-ADP-REQ-005', 'JSON Schema', 'Draft 2020-12', 'DECLARED', 'SIMULATED', 'DEVICE_VERIFIED', 'MCP', '0.11.0', 'ousif-connector-core#25', 'ousif-connector-core#26', 'ousif-protocol-spec#'],
    zhTerms: ['背景', '决定', '本决定不改变的事', '理由', '考虑过但未采用的方案', '后果', '实施顺序', '相关 Issue 和 PR', '唯一来源', '默认不可调用', 'AI 不直接控制设备', '只增不改', 'Full English version'],
    enTerms: ['Context', 'Decision', 'What this decision does not change', 'Rationale', 'Alternatives considered', 'Consequences', 'Order of work', 'Related issues and pull requests', 'single source', 'not callable by default', 'AI does not control devices directly', 'additive'],
  },
];

for (const pair of pairs) {
  const zh = read(pair.zh);
  const en = read(pair.en);
  const zhLink = path.dirname(pair.zh) === path.dirname(pair.en) ? path.basename(pair.en) : pair.en;
  const enLink = path.dirname(pair.zh) === path.dirname(pair.en) ? path.basename(pair.zh) : pair.zh;
  check(zh.includes(`](${pair.en})`) || zh.includes(`](${zhLink})`), `${pair.zh}: reciprocal link to ${pair.en} is missing`);
  check(en.includes(`](${pair.zh})`) || en.includes(`](${enLink})`), `${pair.en}: reciprocal link to ${pair.zh} is missing`);
  check(en.includes('working source of truth'), `${pair.en}: source-of-truth statement is missing`);
  for (const token of pair.shared) {
    check(zh.includes(token), `${pair.zh}: shared token missing: ${token}`);
    check(en.includes(token), `${pair.en}: shared token missing: ${token}`);
  }
  for (const term of pair.zhTerms) check(zh.includes(term), `${pair.zh}: required safety or navigation term missing: ${term}`);
  for (const term of pair.enTerms) check(en.includes(term), `${pair.en}: required section, safety or translation term missing: ${term}`);
  const zhSections = (zh.match(/^## \d+\./gm) || []).length;
  const enSections = (en.match(/^## \d+\./gm) || []).length;
  if (pair.sections) check(zhSections === pair.sections && enSections === pair.sections, `${pair.zh}/${pair.en}: expected ${pair.sections} numbered sections, found ${zhSections}/${enSections}`);
  check(!zh.includes('L0–D3') && !en.includes('L0–D3'), `${pair.zh}/${pair.en}: invalid range L0–D3 found`);
  console.log(`CHECKED ${pair.zh} <-> ${pair.en}: ${pair.shared.length} shared tokens, ${pair.sections ? `${pair.sections} numbered sections` : 'topic sections'}`);
}
if (failures.length) {
  console.error(failures.map((item) => `FAIL ${item}`).join('\n'));
  process.exit(1);
}
console.log('PASS bilingual documentation: device guides, standards, community and blueprint alignment are synchronized.');
