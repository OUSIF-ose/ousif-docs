import { rel } from './layout.mjs';

const field = (name, label, hint, options = {}) => `<label id="row-${name}">${label}${options.tag === 'textarea' ? `<textarea id="f-${name}" rows="3" autocomplete="off"></textarea>` : `<input id="f-${name}" type="text" autocomplete="off" spellcheck="false"${options.numeric ? ' inputmode="decimal"' : ''}>`}<small${options.hintId ? ` id="${options.hintId}"` : ''}>${hint}</small></label>`;
const file = (part) => `<div><div class="files"><h3 id="${part}-name"></h3><button class="small" type="button" data-copy="${part}">复制</button><button class="small save" type="button" data-save="${part}">下载</button></div><div class="block"><pre><code id="${part}-text"></code></pre></div></div>`;

export function toolPage(out) {
  const to = (target) => rel(out, target);
  const models = [['d1-wifi', 'D1 Ultra，Wi-Fi'], ['d1-cable', 'D1 Ultra，有线'], ['x2-ultra', '灵犀 X2 Ultra'], ['x2-edu', '灵犀 X2 EDU']];
  const html = `<h1 id="top">生成和校验设备 Profile</h1>
<p>选好设备、填 7 到 8 项，就能得到两份配套的文件：设备 Profile 和边缘代理配置。填写的内容只留在这个浏览器里，不会上传。每个字段的含义见<a href="${to('devices/profile-guide.html')}">设备 Profile 填写指南</a>。</p>
<div class="tool">
<fieldset><legend>选设备和连接方式</legend><div class="pick">${models.map(([value, label], index) => `<label><input type="radio" name="model" value="${value}"${index ? '' : ' checked'}>${label}</label>`).join('')}</div></fieldset>
<fieldset><legend>填写这台设备的信息</legend><div class="fields">
${field('device_id', '设备编号', '不能重复，定下后不再改')}
${field('name', '显示名称', '控制台里显示的名字')}
${field('firmware_version', '设备上的版本', '', { hintId: 'hint-firmware' })}
${field('vendor_sdk', '厂商 SDK 和版本', '实验室电脑上安装的版本')}
${field('robot_ip', '设备地址', '从实验室电脑访问设备用的地址', { numeric: true })}
${field('local_ip', '电脑地址', '', { numeric: true, hintId: 'hint-local' })}
${field('serial_ref', '资产编号', '资产台账里的编号，不写完整序列号')}
${field('onsite_stop', '现场怎么停', '不靠电脑，写清按哪个键、设备会变成什么样。要写实际演练过的方法', { tag: 'textarea' })}
</div></fieldset>
<div id="result" class="verdict" role="status"></div>
${file('profile')}
${file('config')}
</div>
<h2 id="next">放到实验室电脑上</h2>
<p>两份文件都放进 <code>/etc/ousif/</code>，文件名照上面写。然后按<a href="${to('devices/agibot-d1-ultra.html#s4-3')}">D1 Ultra 手册 4.3</a> 或<a href="${to('devices/agibot-x2.html#s4-4')}">灵犀 X2 手册 4.4</a> 读一次状态。</p>
<h2 id="check">校验已有的 Profile</h2>
<p>把文件内容粘贴进来，或者直接选文件。规则与仓库里的校验命令相同。</p>
<div class="paste"><p><input id="paste-file" type="file" accept=".json,application/json" aria-label="选择 Profile 文件"></p><textarea id="paste" spellcheck="false" aria-label="Profile 内容" placeholder='{ "profile_version": "1.1.0", … }'></textarea><div id="paste-result" class="verdict" role="status" hidden></div></div>`;
  const toc = [['next', '放到实验室电脑上'], ['check', '校验已有的 Profile']].map(([id, text]) => ({ id, text }));
  return { html, toc, sections: [{ id: 'top', title: '生成和校验设备 Profile', level: 1, text: '选设备，填写编号、版本、地址和停止方法，生成设备 Profile 和边缘代理配置' }, { id: 'check', title: '校验已有的 Profile', level: 2, text: '粘贴 JSON 或选文件，检查格式' }] };
}
