// Fills in a Device Profile and the matching edge agent configuration, and checks both. Everything stays in the browser.
import Ajv2020 from 'ajv/dist/2020.js';
import schema from '@ousif/protocol-spec/schemas/device-profile.schema.json';
import d1 from '@ousif/protocol-spec/examples/device-profile.agibot-d1-ultra.json';
import x2 from '@ousif/protocol-spec/examples/device-profile.agibot-x2-ultra.json';

const validate = new Ajv2020({ allErrors: true, strict: false }).compile(schema);
const $ = (id) => document.getElementById(id);
const STOP_OLD_D1 = '停止边缘代理程序（Ctrl+C），约 3 秒后机器狗自动进入阻尼并趴下';

const MODELS = {
  'd1-wifi': { base: d1, name: 'd1-ultra', id: 'd1-ultra-lab-01', label: 'D1 Ultra 实验室 01', robot: '192.168.234.1', local: '', sdk: 'agibot_D1_Edu-Ultra 0.2.7', firmware: '运控版本，例如 0.3.4。在机器狗上查，方法见手册 3.2', localHint: '电脑连上热点后分到的地址，以 192.168.234. 开头，要与机器狗上的 target_ip 完全相同' },
  'd1-cable': { base: d1, name: 'd1-ultra', id: 'd1-ultra-lab-01', label: 'D1 Ultra 实验室 01', robot: '192.168.168.168', local: '192.168.168.100', sdk: 'agibot_D1_Edu-Ultra 0.2.7', firmware: '运控版本，例如 0.3.4。在机器狗上查，方法见手册 3.2', localHint: '电脑有线网卡的地址，要与机器狗上的 target_ip 完全相同' },
  'x2-ultra': { base: x2, name: 'x2-ultra', id: 'x2-ultra-lab-01', label: '灵犀 X2 Ultra 实验室 01', model: 'Lingxi X2 Ultra', robot: '10.0.1.41', sdk: 'AimDK_X2 1.1.0', firmware: '固件版本，在厂商 APP、交付单或通过售后查到' },
  'x2-edu': { base: x2, name: 'x2-edu', id: 'x2-edu-lab-01', label: '灵犀 X2 EDU 实验室 01', model: 'Lingxi X2 EDU', robot: '10.0.1.40', sdk: 'AimDK_X2 1.1.0', firmware: '固件版本，在厂商 APP、交付单或通过售后查到' },
};
const FIELDS = ['device_id', 'name', 'serial_ref', 'firmware_version', 'vendor_sdk', 'robot_ip', 'local_ip', 'onsite_stop'];

/** The meaning of a schema error for the person who fills in the form. Same wording as the Profile guide. */
function explain(errors) {
  const hints = [
    [/^\/capabilities\/actions/, 'capabilities.actions：真机目前只读，只能写 ["status.query"]'],
    [/^\/integration/, 'integration：真机要填写 stage、vendor_sdk 和 onsite_stop；模拟设备不写这一段'],
    [/^\/interfaces\/endpoint/, 'interfaces.endpoint：写设备的地址，不能以 sim: 开头'],
    [/^\/security/, 'security：真机写 API_KEY、UNSIGNED_TEST、TEST_UNTRUSTED 这一套'],
    [/^\/performance/, 'performance：键名带单位，值只能是数字'],
    [/^\/profile_version/, 'profile_version：真机写 1.1.0'],
    [/^\/device\/device_id/, 'device.device_id：只能用字母、数字和 _ . : -，并以字母或数字开头'],
  ];
  const lines = new Set();
  for (const error of errors) {
    if (error.keyword === 'if') continue;
    const at = error.instancePath || (error.params.missingProperty ? `/${error.params.missingProperty}` : '/');
    if (error.keyword === 'additionalProperties') lines.add(`${at === '/' ? '' : `${at} `}多了不认识的字段 ${error.params.additionalProperty}`);
    else lines.add(hints.find(([pattern]) => pattern.test(at))?.[1] ?? (error.keyword === 'required' ? `${error.instancePath || '最外层'} 缺少字段 ${error.params.missingProperty}` : `${at}：${error.message}`));
  }
  return [...lines];
}

const isAddress = (text) => /^(25[0-5]|2[0-4]\d|1?\d?\d)(\.(25[0-5]|2[0-4]\d|1?\d?\d)){3}$/.test(text);
const older = (version, than) => {
  const [a, b] = [version, than].map((text) => text.split('.').map(Number));
  for (let i = 0; i < 3; i += 1) if ((a[i] ?? 0) !== b[i]) return (a[i] ?? 0) < b[i];
  return false;
};

const read = () => Object.fromEntries(FIELDS.map((name) => [name, $(`f-${name}`).value.trim()]));
const kind = () => document.querySelector('input[name=model]:checked').value;

function build(value, key) {
  const model = MODELS[key];
  const profile = structuredClone(model.base);
  Object.assign(profile.device, { device_id: value.device_id, name: value.name, serial_ref: value.serial_ref || null, firmware_version: value.firmware_version });
  if (model.model) profile.device.model = model.model;
  profile.interfaces.endpoint = value.robot_ip;
  Object.assign(profile.integration, { vendor_sdk: value.vendor_sdk, onsite_stop: value.onsite_stop });
  const config = { connector_url: 'http://127.0.0.1:18080', tenant: 'demo', profile: `/etc/ousif/${model.name}.device-profile.json`, report_interval_ms: 1000 };
  if (model.base === d1) config.d1 = { sdk_lib: '/opt/agibot_D1_Edu-Ultra/lib/zsl-1', local_ip: value.local_ip, local_port: 43988, robot_ip: value.robot_ip, connect_timeout_s: 10 };
  else config.x2 = { max_age_s: 5, connect_timeout_s: 20 };
  return { profile, config, model };
}

/** Problems stop the test, notes do not. */
function review(value, key, profile) {
  const problems = [];
  const notes = [];
  const bad = (field, text) => problems.push([field, text]);
  const isD1 = MODELS[key].base === d1;
  if (!value.device_id) bad('device_id', '填写设备编号');
  else if (!/^[A-Za-z0-9][A-Za-z0-9_.:-]{0,127}$/.test(value.device_id)) bad('device_id', '设备编号只能用字母、数字和 _ . : -，并以字母或数字开头');
  if (!value.name) bad('name', '填写显示名称');
  if (!value.firmware_version) bad('firmware_version', isD1 ? '填写在机器狗上查到的运控版本' : '填写机器人的固件版本');
  if (value.vendor_sdk.length < 3) bad('vendor_sdk', '填写厂商 SDK 的名称和版本');
  if (!isAddress(value.robot_ip)) bad('robot_ip', '设备地址要写成 192.168.234.1 这样的 IP 地址');
  if (value.onsite_stop.length < 5) bad('onsite_stop', '写清现场人员怎么让设备停下来');
  if (isD1) {
    const net = value.robot_ip.split('.').slice(0, 3).join('.');
    if (!isAddress(value.local_ip)) bad('local_ip', '填写电脑的地址');
    else if (isAddress(value.robot_ip) && !value.local_ip.startsWith(`${net}.`)) bad('local_ip', `电脑地址要和机器狗在同一网段，以 ${net}. 开头`);
    else if (value.local_ip === value.robot_ip) bad('local_ip', '电脑地址不能和机器狗的地址相同');
    if (/^\d+\.\d+/.test(value.firmware_version)) {
      if (older(value.firmware_version, '0.2.6')) bad('firmware_version', '运控版本低于 0.2.6，SDK 不支持。先联系智元售后升级');
      else if (older(value.firmware_version, '0.3.4')) {
        notes.push('运控版本低于 0.3.4：程序运行时遥控器不能用。建议先升级。');
        if (/L2\+R2\+A/.test(value.onsite_stop)) bad('onsite_stop', `这个版本不能用遥控器取回控制权，停止方法改为：${STOP_OLD_D1}`);
      }
    }
  } else if (value.firmware_version && !value.vendor_sdk.includes(value.firmware_version)) notes.push('AimDK 的版本要与机器人固件版本一致。两处填写的版本不同，请核对。');
  if (/\d{10,}|sn[:：-]?\s*\w{6,}/i.test(value.serial_ref)) notes.push('资产编号看起来像完整的序列号。请改用资产台账里的编号。');
  if (!problems.length && !validate(profile)) for (const line of explain(validate.errors)) bad('', line);
  return { problems, notes };
}

function verdict(box, ok, title, lines) {
  box.className = `verdict${ok ? '' : ' bad'}`;
  const head = document.createElement('b');
  head.textContent = title;
  const list = document.createElement('ul');
  list.append(...lines.map((line) => Object.assign(document.createElement('li'), { textContent: line })));
  box.replaceChildren(head, ...(lines.length ? [list] : []));
}

let files = {};
function update() {
  const key = kind();
  const value = read();
  const { profile, config, model } = build(value, key);
  const { problems, notes } = review(value, key, profile);
  $('row-local_ip').hidden = model.base !== d1;
  $('row-onsite_stop').classList.toggle('full', model.base !== d1);
  for (const name of FIELDS) $(`f-${name}`).setAttribute('aria-invalid', String(value[name] !== '' && problems.some(([field]) => field === name)));
  verdict($('result'), !problems.length, problems.length ? `还有 ${problems.length} 项要处理` : '两份文件都可以使用', [...problems.map(([, text]) => text), ...notes]);
  files = { profile: [`${model.name}.device-profile.json`, JSON.stringify(profile, null, 2)], config: [`${model.name}.json`, JSON.stringify(config, null, 2)] };
  for (const [part, [name, text]] of Object.entries(files)) { $(`${part}-name`).textContent = `/etc/ousif/${name}`; $(`${part}-text`).textContent = text; }
  try { sessionStorage.setItem('ousif-profile', JSON.stringify({ key, value })); } catch { /* the draft is only a convenience */ }
}

function choose(key, value = null) {
  const model = MODELS[key];
  const preset = { device_id: model.id, name: model.label, serial_ref: `asset-register/${model.name}-01`, firmware_version: '', vendor_sdk: model.sdk, robot_ip: model.robot, local_ip: model.local ?? '', onsite_stop: model.base.integration.onsite_stop };
  for (const name of FIELDS) $(`f-${name}`).value = value?.[name] ?? preset[name];
  $('hint-firmware').textContent = model.firmware;
  $('hint-local').textContent = model.localHint ?? '';
  update();
}

for (const input of document.querySelectorAll('input[name=model]')) input.addEventListener('change', () => choose(kind()));
for (const name of FIELDS) $(`f-${name}`).addEventListener('input', update);
for (const button of document.querySelectorAll('[data-copy]')) {
  button.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(files[button.dataset.copy][1]); button.textContent = '已复制'; } catch { getSelection().selectAllChildren($(`${button.dataset.copy}-text`)); button.textContent = '请手动复制'; }
    setTimeout(() => { button.textContent = '复制'; }, 2000);
  });
}
for (const button of document.querySelectorAll('[data-save]')) {
  button.addEventListener('click', () => {
    const [name, text] = files[button.dataset.save];
    const link = Object.assign(document.createElement('a'), { href: URL.createObjectURL(new Blob([`${text}\n`], { type: 'application/json' })), download: name });
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  });
}

const check = () => {
  const text = $('paste').value.trim();
  const box = $('paste-result');
  if (!text) { box.hidden = true; return; }
  box.hidden = false;
  let profile;
  try { profile = JSON.parse(text); } catch (error) {
    verdict(box, false, '不是合法的 JSON', [/[“”‘’，：]/.test(text) ? '里面有中文标点。引号、逗号和冒号要用英文的' : `检查逗号、引号和括号：${error.message}`]);
    return;
  }
  const ok = validate(profile);
  verdict(box, ok, ok ? `可以使用：${profile.device.device_id}，${profile.security.trust_state === 'TEST_UNTRUSTED' ? '只读测试的真实设备' : '模拟设备'}` : '没有通过', ok ? [] : explain(validate.errors));
};
$('paste').addEventListener('input', check);
$('paste-file').addEventListener('change', async (event) => { const [file] = event.target.files; if (file) { $('paste').value = await file.text(); check(); } });

let draft = null;
try { draft = JSON.parse(sessionStorage.getItem('ousif-profile')); } catch { /* start with the preset */ }
if (draft && MODELS[draft.key]) document.querySelector(`input[name=model][value="${draft.key}"]`).checked = true;
choose(kind(), draft?.value);
