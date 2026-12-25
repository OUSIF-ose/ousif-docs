// Builds the portal into dist/. Sources: ../devices (manuals), pages/, src/ and openapi.yaml of the pinned specification.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import * as esbuild from 'esbuild';
import YAML from 'yaml';
import { apiPage } from './src/api.mjs';
import { home, homeEn } from './src/home.mjs';
import { DOCS, documentBody, shell } from './src/layout.mjs';
import { render } from './src/markdown.mjs';
import { toolPage } from './src/tool-page.mjs';
import { entries } from '../scripts/build-catalog.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const repository = path.resolve(here, '..');
const dist = path.join(here, 'dist');
const read = (file) => fs.readFileSync(path.join(repository, file), 'utf8');
const specification = path.dirname(createRequire(import.meta.url).resolve('@ousif/protocol-spec/package.json'));
const { ousif } = JSON.parse(fs.readFileSync(path.join(here, 'package.json'), 'utf8'));
const specified = (file) => fs.readFileSync(path.join(specification, file), 'utf8');

// label: name in the list of pages; file: source in this repository; twin: the same page in the other language
const manual = (name, zh, en) => [
  { lang: 'zh', label: zh, file: `devices/${name === 'index' ? 'README' : name}.md`, out: `devices/${name}.html`, twin: `en/devices/${name}.html`, section: 'devices/index.html' },
  { lang: 'en', label: en, file: `devices/${name === 'index' ? 'README' : name}.en.md`, out: `en/devices/${name}.html`, twin: `devices/${name}.html`, section: 'en/devices/index.html' },
];
const general = [
  manual('index', '总览', 'Overview'), manual('catalog', '设备目录', 'Device catalog'), manual('lab-setup', '实验室电脑准备', 'Prepare the lab computer'), manual('profile-guide', '设备 Profile 填写指南', 'Device Profile guide'), manual('state-fields', '通用状态字段', 'Common state fields'),
];
const adapting = [manual('new-device', '接入新厂商、新型号', 'New vendor or model'), manual('protocols', '按协议接入', 'Connect by protocol'), manual('vendor-form', '厂商信息表', 'Vendor form'), manual('model-template', '型号手册模板', 'Template for a manual'), manual('listing', '设备目录的登记规则', 'Rules of the device catalog')];
// Every other page in devices/ is the manual of one model. A new one appears here without a change to the site.
const known = [...general, ...adapting].map(([item]) => item.file);
const models = fs.readdirSync(path.join(repository, 'devices')).filter((name) => name.endsWith('.md') && !name.endsWith('.en.md') && !known.includes(`devices/${name}`)).sort().map((name) => {
  const title = (file) => read(file).match(/^# (.+)$/m)[1];
  return manual(name.slice(0, -3), title(`devices/${name}`).replace(/\s*接入手册$/, ''), title(`devices/${name.slice(0, -3)}.en.md`).replace(/ manual$/, ''));
});
const openapi = YAML.parse(specified('openapi.yaml'));
// Numbers that change with a release. From package.json: {{release}}, {{released}} and the test results of that release ({{tests}}, {{cases}},
// {{passed}}, {{failed}}, {{skipped}}, {{functional}}, {{shared}}); copy them from the reports on the release pages. The others come from the specification.
const facts = { release: ousif.release, released: ousif.released, ...ousif.evidence, operations: Object.values(openapi.paths).flatMap((item) => Object.keys(item)).filter((method) => ['get', 'post', 'put', 'patch', 'delete'].includes(method)).length, groups: openapi.tags.length };
const fill = (text) => text.replace(/\{\{(\w+)\}\}/g, (_, name) => { if (!(name in facts)) throw new Error(`Unknown value {{${name}}}`); return facts[name]; });
const tool = { lang: 'zh', label: '生成和校验 Profile', file: 'devices/profile-tool.md', out: 'devices/profile-tool.html', section: 'devices/index.html', make: (out) => toolPage(out, read), scripts: ['profile-tool.js'], description: '在浏览器里生成设备 Profile 和边缘代理配置，或校验已有的文件。' };
const page = (name, label, section = `${name}.html`) => ({ lang: 'zh', label, file: `site/pages/${name}.md`, out: `${name}.html`, section });
const api = { lang: 'zh', label: '接口文档', file: 'site/pages/api.html', out: 'api.html', section: 'api.html', make: () => apiPage({ '': openapi, 'schemas/insurance-platform.schema.json': JSON.parse(specified('schemas/insurance-platform.schema.json')) }), description: 'OUSIF 连接器的全部 HTTP 操作、参数、请求字段和返回码。' };
const [zh, en] = [0, 1].map((language) => (list) => list.map((pair) => pair[language]));
const groups = {
  zh: [['设备接入', [...zh(general), tool]], ['型号手册', zh(models)], ['适配新厂商', zh(adapting)], ['规范与实现', [api, page('deploy', '参考实现与部署'), page('conformance', '一致性测试')]], ['扩展方向', [page('agents', '设备智能体'), page('insurance', '保险中台')]], ['社区', [page('roadmap', '版本与路线图'), page('community', '参与社区'), page('downloads', '下载')]]],
  en: [['Connect a device', en(general)], ['Models', en(models)], ['Adapt a new vendor', en(adapting)]],
};
const pages = Object.values(groups).flat().flatMap(([, items]) => items);
const downloads = fs.readdirSync(path.join(repository, 'devices')).filter((name) => name.endsWith('.docx')).map((name) => `devices/${name}`);
// The home page has no Markdown source; pages link to it as index.html.
const routes = Object.fromEntries([...pages.map((item) => [item.file, item.out]), ...downloads.map((file) => [file, file]), ['site/pages/index.html', 'index.html']]);

// The models on the home page are those of the device catalog. A wrong entry stops the build with what is wrong.
const catalog = entries();
fs.rmSync(dist, { recursive: true, force: true });
const write = (file, text) => { fs.mkdirSync(path.dirname(path.join(dist, file)), { recursive: true }); fs.writeFileSync(path.join(dist, file), text); };
const index = [];

for (const item of pages) {
  const { lang, out, twin, section } = item;
  const { html, toc, sections } = item.make ? item.make(out) : render({ text: item.file.startsWith('site/') ? fill(read(item.file)) : read(item.file), file: item.file, out, lang, routes });
  const order = groups[lang].flatMap(([, items]) => items);
  const at = order.indexOf(item);
  const title = sections[0].title;
  const first = sections.find((part) => part.text)?.text ?? '';
  const source = item.make ? null : `${DOCS}/${item.file}`;
  write(out, shell({
    out, lang, twin, section, scripts: item.scripts, title: `${title} | OUSIF`, description: item.description ?? first.slice(0, 150),
    body: documentBody({ out, lang, html, toc, source, groups: groups[lang], pager: [order[at - 1], order[at + 1]] }),
  }));
  for (const part of sections) index.push({ l: lang, p: title, h: part.title, u: `${out}${part.level === 1 ? '' : `#${part.id}`}`, x: part.text.slice(0, 1200) });
}
write('index.html', shell({ out: 'index.html', twin: 'en/index.html', title: 'OUSIF 开放无人系统接口', description: 'OUSIF 是面向无人机、机器人和无人车的开放接口标准，由接口规范、参考实现和一致性测试三部分组成。', body: fill(home('index.html', catalog)) }));
write('en/index.html', shell({ out: 'en/index.html', lang: 'en', twin: 'index.html', title: 'OUSIF open interfaces for unmanned systems', description: 'OUSIF is an open interface standard for drones, robots and unmanned vehicles: a specification, a reference implementation and a conformance suite.', body: fill(homeEn('en/index.html', catalog)) }));

write('site/search.js', `self.OUSIF_INDEX = ${JSON.stringify(index)};\n`);
for (const name of ['site.css', 'site.js']) fs.copyFileSync(path.join(here, 'src', name), path.join(dist, 'site', name));
for (const [from, to] of [['ousif-logo.png', 'logo.png'], ['ousif-mark.png', 'mark.png'], ['usys-research-logo.png', 'usys.png']]) fs.copyFileSync(path.join(repository, 'assets/brand', from), path.join(dist, 'site', to));
for (const file of downloads) fs.copyFileSync(path.join(repository, file), path.join(dist, file));
await esbuild.build({ entryPoints: [path.join(here, 'src/profile-tool.mjs')], outfile: path.join(dist, 'site/profile-tool.js'), bundle: true, format: 'iife', target: 'es2022', charset: 'utf8', minify: true, legalComments: 'eof', logLevel: 'warning' });

const files = fs.readdirSync(dist, { recursive: true, withFileTypes: true }).filter((entry) => entry.isFile());
const size = files.reduce((sum, entry) => sum + fs.statSync(path.join(entry.parentPath, entry.name)).size, 0);
console.log(`Built ${pages.length + 2} pages, ${files.length} files, ${(size / 1024).toFixed(0)} KB, ${index.length} search entries.`);
