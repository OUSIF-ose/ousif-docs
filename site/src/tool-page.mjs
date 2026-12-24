import { esc, rel } from './layout.mjs';

const field = (name, label, hint, options = {}) => {
  const control = options.tag === 'textarea' ? `<textarea id="f-${name}" rows="3" autocomplete="off"></textarea>`
    : options.choices ? `<select id="f-${name}">${options.choices.map(([value, text]) => `<option value="${esc(value)}">${esc(text)}</option>`).join('')}</select>`
    : `<input id="f-${name}" type="text" autocomplete="off" spellcheck="false"${options.placeholder ? ` placeholder="${esc(options.placeholder)}"` : ''}>`;
  return `<label id="row-${name}"${options.full ? ' class="full"' : ''}>${label}${control}<small${options.hintId ? ` id="${options.hintId}"` : ''}>${hint}</small></label>`;
};
const file = (part) => `<div><div class="files"><h3 id="${part}-name"></h3><button class="small" type="button" data-copy="${part}">复制</button><button class="small save" type="button" data-save="${part}">下载</button></div><div class="block"><pre><code id="${part}-text"></code></pre></div></div>`;

/** Rows of the table that follows a heading of a manual, as plain text. The form offers exactly what the manual lists. */
function rowsAfter(text, heading) {
  const lines = text.slice(text.indexOf(heading) + heading.length).split('\n');
  const from = lines.findIndex((line) => line.startsWith('|'));
  const table = lines.slice(from, from + lines.slice(from).findIndex((line) => !line.startsWith('|')));
  if (!text.includes(heading) || table.length < 3) throw new Error(`No table after "${heading}"`);
  return table.slice(2).map((line) => line.slice(1, -1).split('|').map((cell) => cell.trim()));
}
const code = (cell) => cell.match(/`([^`]+)`/)[1];

export function toolPage(out, manual) {
  const to = (target) => rel(out, target);
  const guide = manual('devices/profile-guide.md');
  const states = manual('devices/state-fields.md');
  const types = rowsAfter(guide, '### 4.1 设备类型').map(([label, value]) => [code(value), `${label}  ${code(value)}`]);
  const transports = rowsAfter(guide, '### 4.2 接口类型').map(([label, value]) => [code(value), label.replaceAll('`', '')]);
  const groups = [...states.matchAll(/^### 2\.\d (.+)$/gm)].map(([heading, name]) => [name, rowsAfter(states, heading).map(([value, label]) => [code(value), label]).filter(([value]) => value !== 'warnings' && !value.endsWith('_text'))]); // both are added by the edge agent
  const usual = new Set(['battery_percent', 'system_mode', 'alert_codes']);
  const models = [['other', '其他厂商或型号'], ['d1-wifi', '智元 D1 Ultra，Wi-Fi'], ['d1-cable', '智元 D1 Ultra，有线'], ['x2-ultra', '智元灵犀 X2 Ultra'], ['x2-edu', '智元灵犀 X2 EDU']];
  const html = `<h1 id="top">生成和校验设备 Profile</h1>
<p>填好下面的表，就能得到两份配套的文件：设备 Profile 和边缘代理配置。适用于任何厂商的设备；已有手册的型号可以直接选，型号部分不用填。填写的内容只留在这个浏览器里，不会上传。每个字段的含义见<a href="${to('devices/profile-guide.html')}">设备 Profile 填写指南</a>。</p>
<div class="tool">
<fieldset><legend>选型号</legend><div class="pick">${models.map(([value, label], index) => `<label><input type="radio" name="model" value="${value}"${index ? '' : ' checked'}>${label}</label>`).join('')}</div></fieldset>
<fieldset id="kind"><legend>这个型号</legend><p>同一型号的设备都一样，由做适配的工程师填一次。</p><div class="fields">
${field('vendor_id', '厂商英文名', '小写英文字母和数字，与适配代码的目录名相同', { placeholder: 'acme' })}
${field('model_id', '型号英文名', '小写英文字母、数字和连字符，用作文件名', { placeholder: 'r2' })}
${field('vendor', '厂商名称', '同一家厂商始终用同一种写法')}
${field('model', '准确型号', '按铭牌或交付单写，不能只写系列名')}
${field('device_type', '设备类型', '没有合适的选“其他”', { choices: [['', '请选择'], ...types, ['OTHER', '其他，自己写']] })}
${field('device_type_other', '自己写设备类型', '用大写英文和下划线', { placeholder: 'ROBOT_ARM' })}
${field('transport', '厂商提供哪种接口', '有几种时，选边缘代理实际使用的那一种', { choices: [['', '请选择'], ...transports] })}
${field('minimal_risk_state', '风险最小的状态', '用大写英文描述，由硬件工程师确认。例如车辆刹停、无人机落地停桨', { placeholder: 'STOPPED_WITH_BRAKE' })}
</div>
<div class="states"><p><b>能读到的状态</b>名称和单位的含义见<a href="${to('devices/state-fields.html')}">通用状态字段</a>。</p>${groups.map(([name, items]) => `<div><i>${esc(name)}</i>${items.map(([value, label]) => `<label title="${value}"><input type="checkbox" name="property" value="${value}"${usual.has(value) ? ' checked' : ''}>${esc(label)}</label>`).join('')}</div>`).join('')}</div>
<div class="fields">${field('extra_properties', '厂商特有的状态', '通用状态里没有的才写在这里，以厂商英文名开头，末尾带单位，用逗号分开', { placeholder: 'acme_arm_load_kg', full: true })}</div>
</fieldset>
<fieldset><legend>这台设备</legend><div class="fields">
${field('device_id', '设备编号', '不能重复，定下后不再改')}
${field('name', '显示名称', '控制台里显示的名字')}
${field('firmware_version', '设备上的版本', '', { hintId: 'hint-firmware' })}
${field('vendor_sdk', '厂商 SDK 和版本', '没有 SDK 的，写接口文档或协议的名称和版本')}
${field('robot_ip', '设备地址', '从实验室电脑访问设备用的地址')}
${field('local_ip', '电脑地址', '', { hintId: 'hint-local' })}
${field('serial_ref', '资产编号', '资产台账里的编号，不写完整序列号')}
${field('onsite_stop', '现场怎么停', '不靠电脑，写清按哪个键、设备会变成什么样。要写实际演练过的方法', { tag: 'textarea', full: true })}
</div></fieldset>
<div id="result" class="verdict" role="status"></div>
${file('profile')}
${file('config')}
</div>
<h2 id="next">放到实验室电脑上</h2>
<p>两份文件都放进 <code>/etc/ousif/</code>，文件名照上面写。然后按型号手册第 4 节读一次状态：<a href="${to('devices/agibot-d1-ultra.html#s4')}">智元 D1 Ultra</a>、<a href="${to('devices/agibot-x2.html#s4')}">智元灵犀 X2</a>。新型号要先按<a href="${to('devices/new-device.html')}">接入新厂商、新型号</a>写好读取程序。</p>
<h2 id="check">校验已有的 Profile</h2>
<p>把文件内容粘贴进来，或者直接选文件。规则与仓库里的校验命令相同，另外检查有没有留下模板里的 <code>TODO</code>。</p>
<div class="paste"><p><input id="paste-file" type="file" accept=".json,application/json" aria-label="选择 Profile 文件"></p><textarea id="paste" spellcheck="false" aria-label="Profile 内容" placeholder='{ "profile_version": "1.1.0", … }'></textarea><div id="paste-result" class="verdict" role="status" hidden></div></div>`;
  const toc = [['next', '放到实验室电脑上'], ['check', '校验已有的 Profile']].map(([id, text]) => ({ id, text }));
  return { html, toc, sections: [{ id: 'top', title: '生成和校验设备 Profile', level: 1, text: '任何厂商的设备：填写型号、编号、版本、地址、状态和停止方法，生成设备 Profile 和边缘代理配置' }, { id: 'check', title: '校验已有的 Profile', level: 2, text: '粘贴 JSON 或选文件，检查格式' }] };
}
