import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const repositories = ['ousif-connector-core', 'ousif-adapter-dji', 'ousif-adapter-ugv', 'ousif-adapter-robot', 'ousif-adapter-usv', 'ousif-adapter-uav', 'ousif-sdk-python', 'ousif-sdk-go', 'ousif-cli', 'ousif-console', 'ousif-protocol-spec', 'ousif-manifests', 'ousif-conformance-suite', 'ousif-sim-bridge', 'ousif-docs'];
const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'OUSIF-weekly-report', ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}) };
const date = process.env.REPORT_DATE || new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
const rows = [];
for (const repo of repositories) {
  const response = await fetch(`https://api.github.com/repos/OUSIF-ose/${repo}`, { headers });
  if (!response.ok) throw new Error(`${repo}: GitHub API ${response.status}`);
  const item = await response.json();
  rows.push({ repo, stars: item.stargazers_count, forks: item.forks_count, issues: item.open_issues_count, updated: item.updated_at });
}
const totals = rows.reduce((sum, row) => ({ stars: sum.stars + row.stars, forks: sum.forks + row.forks, issues: sum.issues + row.issues }), { stars: 0, forks: 0, issues: 0 });
const lines = [
  `# OUSIF 社区周度指标快照 · ${date}`, '',
  '> 本报告由公开 GitHub API 自动生成，只反映报告生成时的仓库指标。开放 Issue 数量可能包含 Pull Request；Star、Fork 和更新时间不证明技术成熟度、实机兼容或认证状态。', '',
  '## 汇总', '',
  `共核验 ${rows.length} 个主题仓库，合计 Star ${totals.stars}、Fork ${totals.forks}、开放 Issue／PR ${totals.issues}。`, '',
  '| 仓库 | Star | Fork | 开放 Issue／PR | GitHub 更新时间 |', '|---|---:|---:|---:|---|',
  ...rows.map((row) => `| [${row.repo}](https://github.com/OUSIF-ose/${row.repo}) | ${row.stars} | ${row.forks} | ${row.issues} | ${row.updated} |`), '',
  '## 本周工程说明', '',
  '本次自动快照不推断工程进展。版本、标准 CR、适配器、实机验证、部署和大会进展由维护者在月度报告或 Release 中依据证据补充。', '',
  '报告机制见 [REPORTING.md](../../REPORTING.md)。', '',
];
const output = path.join(root, 'progress', 'weekly', `${date}.md`);
fs.mkdirSync(path.dirname(output), { recursive: true });
fs.writeFileSync(output, lines.join('\n'), 'utf8');
console.log(output);
