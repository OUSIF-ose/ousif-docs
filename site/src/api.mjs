// The API page: every operation of openapi.yaml with its parameters, request fields and responses, in Chinese.
import { createHash } from 'node:crypto';
import { OPERATIONS, TEXTS } from './api-zh.mjs';
import { esc } from './layout.mjs';

const METHODS = ['get', 'post', 'put', 'patch', 'delete'];
const NAMES = { string: '文字', number: '数字', integer: '整数', boolean: 'true 或 false', object: '对象', null: 'null' };
const GROUPS = { System: '系统', Devices: '设备', Tasks: '指令与租约', Teleoperation: '模拟远程操作', Onboarding: '接入向导', Scenarios: '演示场景', Authorization: '授权与协同', Risk: '风险减量', Insurance: '保险协作', 'Insurance platform': '保险中台台账' };
const chinese = (text) => String(text ?? '').split(' / ')[0];
const code = (text) => esc(text).replace(/`([^`]+)`/g, '<code>$1</code>');
export const fingerprint = (text) => createHash('sha256').update(text.replace(/\s+/g, ' ').trim()).digest('hex').slice(0, 8);

/** documents: '' is openapi.yaml, the other keys are the schema files it refers to. */
export function apiPage(documents) {
  const spec = documents[''];
  const missing = [];
  // A schema and the document it was found in: "#/..." means something different in each file.
  const resolve = (node, base = '', depth = 0) => {
    if (!node?.$ref || depth > 8) return [node ?? {}, base];
    const [file, pointer] = node.$ref.split('#');
    const target = file || base;
    if (!documents[target]) throw new Error(`openapi.yaml refers to ${file}, which the site does not load`);
    return resolve(pointer.slice(1).split('/').reduce((at, key) => at?.[key.replaceAll('~1', '/').replaceAll('~0', '~')], documents[target]), target, depth + 1);
  };
  const translate = (text) => { if (!text) return ''; if (!TEXTS[text]) missing.push(`TEXTS: ${text}`); return code(TEXTS[text] ?? text); };
  const type = (schema, base, depth = 0) => {
    const [s, at] = resolve(schema, base);
    if (s.enum) return s.enum.map((value) => `<code>${esc(JSON.stringify(value))}</code>`).join(' ');
    if ('const' in s) return `<code>${esc(JSON.stringify(s.const))}</code>`;
    if (s.type === 'array') return `数组${depth < 2 && s.items ? `，每项为${type(s.items, at, depth + 1)}` : ''}`;
    if (s.oneOf || s.anyOf) return (s.oneOf ?? s.anyOf).map((item) => type(item, at, depth + 1)).join(' 或 ');
    if (Array.isArray(s.type)) return s.type.map((name) => NAMES[name] ?? name).join(' 或 ');
    return s.format === 'date-time' ? '时间，如 2026-12-24T08:00:00Z' : NAMES[s.type] ?? (s.properties ? '对象' : '任意');
  };
  const fields = (schema, base) => {
    const [s, at] = resolve(schema, base);
    const parts = [[s, at], ...(s.allOf ?? []).map((part) => resolve(part, at))];
    const required = new Set(parts.flatMap(([part]) => part.required ?? []));
    return parts.flatMap(([part, from]) => Object.entries(part.properties ?? {}).map(([name, value]) => {
      const [property] = resolve(value, from);
      const limits = [property.pattern && `格式 <code>${esc(property.pattern)}</code>`, property.minimum !== undefined && `不小于 ${property.minimum}`, property.maximum !== undefined && `不大于 ${property.maximum}`, property.minItems && `至少 ${property.minItems} 项`, property.maxItems && `最多 ${property.maxItems} 项`, property.default !== undefined && `默认 <code>${esc(JSON.stringify(property.default))}</code>`].filter(Boolean).join('；');
      return [`<code>${esc(name)}</code>`, required.has(name) ? '是' : '', type(value, from), [translate(property.description), limits].filter(Boolean).join('。')];
    }));
  };
  const table = (head, rows) => `<div class="scroll c${head.length}"><table><thead><tr>${head.map((cell) => `<th>${cell}</th>`).join('')}</tr></thead><tbody>${rows.map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

  const operations = Object.entries(spec.paths).flatMap(([path, item]) => METHODS.filter((method) => item[method]).map((method) => ({ path, method, ...item[method], parameters: [...(item.parameters ?? []), ...(item[method].parameters ?? [])] })));
  const sections = [];
  const toc = [];
  const groups = spec.tags.map((tag, index) => {
    const own = operations.filter((operation) => operation.tags[0] === tag.name);
    const id = `g${index + 1}`;
    const name = GROUPS[tag.name];
    if (!name) missing.push(`GROUPS: ${tag.name}`);
    toc.push({ id, text: `${name}（${own.length}）` });
    return `<section class="group"><h2 id="${id}">${esc(name)}</h2><p>${esc(chinese(tag.description))}</p>${own.map((operation) => {
      const parameters = operation.parameters.map((parameter) => resolve(parameter)[0]);
      const [body] = resolve(operation.requestBody);
      const media = body.content?.['application/json'];
      const rows = media ? fields(media.schema, '') : [];
      const responses = Object.entries(operation.responses).map(([status, response]) => [`<code>${status}</code>`, translate(resolve(response)[0].description)]);
      const [known, note = ''] = OPERATIONS[operation.operationId] ?? [];
      if (operation.description && known !== fingerprint(operation.description)) missing.push(`OPERATIONS.${operation.operationId}: fingerprint ${fingerprint(operation.description)}, English text: ${operation.description.replace(/\s+/g, ' ').trim()}`);
      sections.push({ id: operation.operationId, title: chinese(operation.summary), level: 3, text: `${operation.method.toUpperCase()} ${operation.path} ${note.replaceAll('`', '')} ${rows.map(([field]) => field.replace(/<[^>]+>/g, '')).join(' ')}` });
      return `<details class="op" id="${operation.operationId}"><summary><span class="verb ${operation.method}">${operation.method.toUpperCase()}</span><b>${esc(chinese(operation.summary))}</b><code>${esc(operation.path)}</code></summary><div>
${note ? `<p>${code(note)}</p>` : ''}
${parameters.length ? `<h4>地址里的参数</h4>${table(['名称', '位置', '类型'], parameters.map((parameter) => [`<code>${esc(parameter.name)}</code>`, { path: '路径', query: '查询', header: '请求头' }[parameter.in], type(parameter.schema, '')]))}` : ''}
${media ? `<h4>请求内容（JSON）</h4>${rows.length ? table(['字段', '必填', '类型', '说明'], rows) : '<p>没有固定字段，任意 JSON 对象。</p>'}` : ''}
${Object.values(media?.examples ?? {}).map((example) => `<h4>示例：${esc(chinese(example.summary))}</h4><div class="block"><pre><code>${esc(JSON.stringify(example.value, null, 2))}</code></pre><button class="copy" type="button" data-done="已复制" data-failed="请手动选中复制">复制</button></div>`).join('')}
<h4>返回</h4>${table(['状态码', '含义'], responses)}
</div></details>`;
    }).join('')}</section>`;
  }).join('\n');
  if (missing.length) throw new Error(`src/api-zh.mjs needs an update:\n${[...new Set(missing)].join('\n')}`);

  const html = `<h1 id="top">接口</h1>
<p>连接器提供 ${operations.length} 个 HTTP 操作，下表由规范文件 <code>openapi.yaml</code>（${esc(spec.info.version)}）自动生成。点开一行可以看参数、请求字段和返回码。</p>
<ul>
<li>地址的形式是 <code>http://连接器地址/connector/v1/{tenant}/…</code>，演示环境的 <code>{tenant}</code> 是 <code>demo</code>。</li>
<li>连接器设了访问密钥时，请求头要带 <code>X-API-Key</code>。接真机的连接器一定设有密钥。</li>
<li>出错时返回 <code>{"error": {"code", "message"}}</code>。程序按 <code>code</code> 判断，不要按文字判断。</li>
<li><strong>返回“已受理”不等于做完了。</strong>指令的最终结果要另外查询；对真机的指令一律返回 409。</li>
</ul>
<p>规范原文：<a href="https://github.com/OUSIF-ose/ousif-protocol-spec/blob/main/openapi.yaml">openapi.yaml</a>，可以导入 Postman、Apifox 等工具。</p>
<div class="filter"><input id="api-filter" type="search" placeholder="按名称或路径筛选，例如“设备”“lease”" aria-label="筛选接口" autocomplete="off"><span id="api-count" role="status"></span></div>
${groups}`;
  return { html, toc, sections: [{ id: 'top', title: '接口', level: 1, text: '全部 HTTP 操作、参数、请求字段和返回码' }, ...sections] };
}
