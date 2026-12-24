import { DOCS, ORG, rel, table } from './layout.mjs';

const GOVERNANCE = `${ORG}/.github/blob/main`;
const tag = (kind, text) => `<span class="tag ${kind}">${text}</span>`;
const list = (items) => `<ul>${items.map((item) => `<li>${item}</li>`).join('')}</ul>`;

/** Figure 1: the reference architecture as boxes of real text, so it stays readable on a phone and for a screen reader. */
const architecture = ({ platforms, northbound, connector, southbound, devices, caption }) => {
  const tier = ([name, ...cells], core) => `<div class="tier${core ? ' core' : ''}"><p class="tier-name">${name}</p><ul class="cells">${cells.map((cell) => `<li>${cell}</li>`).join('')}</ul></div>`;
  const joint = ([name, text]) => `<p class="joint"><b>${name}</b>${text}</p>`;
  return `<figure class="arch">${tier(platforms)}${joint(northbound)}${tier(connector, true)}${joint(southbound)}${tier(devices)}<figcaption>${caption}</figcaption></figure>`;
};

/** One of the three deliverables: what it is, what it holds and where to find it. */
const deliverable = ({ name, repository, text, points, links }) => `<section>
<h3>${name}</h3>
<p class="repo"><code>${repository}</code><span>v{{release}}</span></p>
<p>${text}</p>
${list(points)}
<p class="more">${links.map(([label, href]) => `<a href="${href}">${label}</a>`).join('')}</p>
</section>`;

export function home(out) {
  const to = (target) => rel(out, target);
  return `<section class="hero"><div class="wide">
<div>
  <h1><span>无人系统的</span><span>开放接口标准</span></h1>
  <p>OUSIF（开放无人系统接口）规定业务平台与无人机、机器人、无人车之间的统一接口。不同厂商的设备以同一种格式描述能力、登记身份、上报状态，指令、授权与审计遵循同一套规则。</p>
  <p>社区同步发布三项成果：接口规范、可直接运行的参考实现，以及检验实现是否符合规范的一致性测试。</p>
  <div class="go"><a class="button" href="${to('api.html')}">阅读接口规范</a><a class="button plain" href="${to('devices/index.html')}">设备接入</a><a class="button plain" href="${ORG}">GitHub</a></div>
  <dl class="facts">
    <div><dt>当前版本</dt><dd>v{{release}}</dd></div>
    <div><dt>发布日期</dt><dd>{{released}}</dd></div>
    <div><dt>开源许可</dt><dd>Apache-2.0、CC BY 4.0</dd></div>
  </dl>
</div>
${architecture({
  platforms: ['业务平台', '运营调度', '行业监管', '保险服务', '行业应用'],
  northbound: ['北向接口', 'HTTP 与 JSON，以 OpenAPI 描述，共 {{operations}} 个操作。一致性测试经此接口做黑盒验证。'],
  connector: ['OUSIF 连接器', '设备登记与遥测', '指令事务与控制租约', '授权与协同', '审计与证据'],
  southbound: ['南向接口', '设备 Profile 描述设备，适配器或边缘代理完成协议转换。真机目前为只读接入。'],
  devices: ['无人系统', '无人机', '四足机器人', '人形机器人', '无人车'],
  caption: '图 1　OUSIF 参考架构。业务平台与设备类型为示例。',
})}
</div></section>

<section class="band" id="deliverables"><div class="wide">
<h2>三项成果，统一版本</h2>
<p class="lead">规范规定接口的内容，参考实现证明规范可以实现，一致性测试检验任一实现是否符合规范。三者使用同一个版本号，同步发布。</p>
<div class="trio">
${deliverable({
  name: '接口规范', repository: 'ousif-protocol-spec',
  text: '实现方与使用方共同遵循的契约。',
  points: ['北向接口：{{operations}} 个操作，分为 {{groups}} 个能力域，以 OpenAPI 描述', '南向消息：MQTT 传输 Profile，以 AsyncAPI 描述（草案）', '设备 Profile：设备身份、能力、接口与安全信息的 JSON Schema'],
  links: [['接口文档', to('api.html')], ['代码仓库', `${ORG}/ousif-protocol-spec`], ['发布页', `${ORG}/ousif-protocol-spec/releases`]],
})}
${deliverable({
  name: '参考实现', repository: 'ousif-connector-core',
  text: '按规范实现的连接器，可直接部署运行。',
  points: ['连接器核心、控制台、示例适配器与边缘代理', '{{tests}} 项自动化测试；每次发布前以一致性测试验证容器镜像', '支持本机试用、演示环境与实验室三种部署方式'],
  links: [['部署说明', to('deploy.html')], ['代码仓库', `${ORG}/ousif-connector-core`], ['发布页', `${ORG}/ousif-connector-core/releases`]],
})}
${deliverable({
  name: '一致性测试', repository: 'ousif-conformance-suite',
  text: '检验一个实现是否符合规范的测试套件。',
  points: ['{{cases}} 条用例，仅通过 HTTP 接口做黑盒测试，与实现语言无关', 'v{{release}} 对参考实现的结果：{{passed}} 条通过，{{failed}} 条失败，{{skipped}} 条暂不适用', '测试报告随每个版本发布，可逐条核对'],
  links: [['测试说明', to('conformance.html')], ['代码仓库', `${ORG}/ousif-conformance-suite`], ['发布页', `${ORG}/ousif-conformance-suite/releases`]],
})}
</div>
</div></section>

<section class="band tint" id="maturity"><div class="wide">
<h2>能力范围与成熟度</h2>
<p class="lead">各项能力按验证程度分为三级：“已发布”指规范、实现与测试已随正式版本发布；“模拟验证”指仅在模拟设备和合成数据上运行；“规划中”指尚未实现。</p>
${table(['能力', '内容', '成熟度'], [
  ['<strong>北向接口规范</strong>', `{{operations}} 个操作的请求、响应与错误格式，见<a href="${to('api.html')}">接口文档</a>`, tag('ok', '已发布')],
  ['<strong>设备 Profile 与通用状态字段</strong>', `设备描述格式；21 个状态字段的名称、单位与坐标系，见<a href="${to('devices/state-fields.html')}">通用状态字段</a>。状态字段在参考实现中试行，计划写入 0.11.0 规范`, tag('ok', '已发布')],
  ['<strong>设备登记、遥测与审计</strong>', '连接器核心与控制台', tag('ok', '已发布')],
  ['<strong>一致性测试</strong>', '{{cases}} 条黑盒用例。功能用例覆盖 {{functional}} 个操作，通用请求检查覆盖 {{shared}} 个操作', tag('ok', '已发布')],
  ['<strong>真机只读接入</strong>', `适用于任何厂商的接入步骤、边缘代理与型号手册，见<a href="${to('devices/index.html')}">设备接入</a>`, `${tag('ok', '已发布')}${tag('plan', '真机验证待进行')}`],
  ['<strong>指令事务与控制租约</strong>', '指令下发、幂等处理、控制租约与远程操作', tag('sim', '模拟验证')],
  ['<strong>授权、协同与风险减量</strong>', '模拟授权、多机协同域、风险事件评估', tag('sim', '模拟验证')],
  ['<strong>保险协作</strong>', `机构与资产台账、保险材料预核对，全部使用合成数据，见<a href="${to('insurance.html')}">保险中台</a>`, tag('sim', '模拟验证')],
  ['<strong>设备智能体</strong>', `设备侧受控程序的文件清单与安全边界，见<a href="${to('agents.html')}">开发指引草案</a>`, tag('plan', '草案')],
  ['<strong>真机控制</strong>', '静态动作、低速移动与多厂商场景联调', tag('plan', '规划中')],
  ['<strong>设备证书与双向认证</strong>', '设备身份证书与 mTLS', tag('plan', '规划中')],
  ['<strong>多节点部署与产品认证</strong>', '高可用部署、压力测试与认证规则', tag('plan', '规划中')],
])}
</div></section>

<section class="band navy" id="onboarding"><div class="wide">
<h2>设备接入：分阶段验证，适用于任何厂商</h2>
<p class="lead">接入步骤、设备 Profile 与状态字段对所有厂商一致。每个阶段有书面的通过标准，前一阶段通过后方可进入下一阶段。设备的停止始终由现场的遥控器、APP 或急停装置保证。</p>
<ol class="stages">
<li class="now"><h3>桌面核对</h3><p>型号、固件版本、网络地址与停止方法写入设备 Profile，并通过校验。</p><em>已具备条件</em></li>
<li class="now"><h3>只读连通</h3><p>设备持续在线 10 分钟，断线 20 秒内显示离线，指令请求被拒绝。</p><em>已具备条件</em></li>
<li><h3>静态动作</h3><p>站立、播报、亮灯等不产生位移的动作，回执与实际一致。</p><em>规划中</em></li>
<li><h3>低速移动</h3><p>在封闭空场内低速移动，测定停止距离与时间。</p><em>规划中</em></li>
<li><h3>场景联调</h3><p>多厂商设备协同，任一设备异常时全部停止。</p><em>规划中</em></li>
</ol>
<p class="after"><a href="${to('devices/index.html#s4')}">各阶段的通过标准</a><a href="${to('devices/index.html')}">设备接入手册</a></p>
</div></section>

<section class="band" id="devices"><div class="wide">
<h2>已适配的设备与适配器</h2>
<p class="lead">新厂商、新型号的适配不需要修改连接器：厂商填写信息表，生成起始文件，实现一个状态读取类，再按模板编写型号手册。</p>
${table(['设备', '接入方式', '验证状态', '文档'], [
  ['<strong>智元 D1 Ultra</strong>，四足机器人', '本地 SDK，边缘代理只读', '模拟 SDK 测试通过，真机验证待进行', `<a href="${to('devices/agibot-d1-ultra.html')}">接入手册</a>`],
  ['<strong>智元灵犀 X2</strong>，人形机器人', 'ROS 2，边缘代理只读', '模拟 ROS 2 测试通过，真机验证待进行', `<a href="${to('devices/agibot-x2.html')}">接入手册</a>`],
  ['<strong>大疆无人机</strong>', '按公开的 Cloud API 映射的模拟适配器', '模拟验证', `<a href="${ORG}/ousif-connector-core/tree/main/adapters/dji-cloud">适配器代码</a>`],
  ['<strong>美团配送</strong>', '订单与交接流程的模拟适配器', '模拟验证', `<a href="${ORG}/ousif-connector-core/tree/main/adapters/delivery-workflow">适配器代码</a>`],
  ['<strong>其他厂商与型号</strong>', '按统一步骤完成只读适配', '由适配方按阶段验证', `<a href="${to('devices/new-device.html')}">接入新厂商、新型号</a>、<a href="${to('devices/vendor-form.html')}">厂商信息表</a>`],
])}
</div></section>

<section class="band tint" id="roles"><div class="wide start">
<div><h2>按角色查阅</h2><p class="lead">文档按使用者的职责组织。</p></div>
<ul class="roles">
<li><b>设备厂商</b><p>为自有设备完成只读适配：填写厂商信息表，生成起始文件，实现状态读取类。</p><span><a href="${to('devices/new-device.html')}">接入新厂商、新型号</a><a href="${to('devices/state-fields.html')}">通用状态字段</a></span></li>
<li><b>硬件与部署工程师</b><p>实验室环境准备、设备 Profile 的填写与校验、各阶段的测试记录。</p><span><a href="${to('devices/lab-setup.html')}">实验室电脑准备</a><a href="${to('devices/profile-tool.html')}">生成和校验 Profile</a></span></li>
<li><b>平台开发者</b><p>北向接口的参数、返回码与错误格式；以一致性测试自检。</p><span><a href="${to('api.html')}">接口文档</a><a href="${to('conformance.html')}">一致性测试</a></span></li>
<li><b>标准与评审人员</b><p>2027 年标准草案、社区治理与变更流程。</p><span><a href="${DOCS}/standards/2027/README.md">标准草案</a><a href="${to('community.html')}">参与社区</a></span></li>
</ul>
</div></section>

<section class="band" id="roadmap"><div class="wide">
<h2>路线图</h2>
<p class="lead">版本按主题推进。1.0 不预设日期，在发布条件全部满足后发布。</p>
<div class="three road">
<div><h3>v{{release}}<small>已发布，{{released}}</small></h3>${list(['真机只读接入', '适用于任何厂商的接入方案', '对真机的指令请求一律拒绝'])}</div>
<div><h3>v0.11.0<small>进行中</small></h3>${list(['首批两款设备完成阶段 0、1 的真机验证', '一致性测试的功能用例覆盖全部操作', '通用状态字段写入规范', '实现能力声明（PICS）'])}</div>
<div><h3>1.0<small>发布条件</small></h3>${list(['南向传输与消息的一致性测试', '至少一个独立实现通过测试', '2027 年标准草案通过评审', '公布兼容与弃用政策'])}</div>
</div>
<p class="after"><a href="${to('roadmap.html')}">版本记录与路线图</a></p>
</div></section>

<section class="band tint" id="governance"><div class="wide start">
<div><h2>治理与参与</h2><p class="lead">OUSIF 由深圳市中安无人系统研究院发起并统筹，以开源社区方式运作。所有变更经合并请求提交，自动检查通过后由维护者合并；安全问题通过私密渠道报告。</p></div>
<ul class="refs">
<li><a href="${DOCS}/COMMUNITY.md">社区治理说明</a><span>组织、决策、许可与商标</span></li>
<li><a href="${GOVERNANCE}/CONTRIBUTING.md">贡献指南</a><span>提交变更的要求与流程</span></li>
<li><a href="${GOVERNANCE}/UPDATE_REVIEW.md">更新审核规程</a><span>合并条件与必需检查</span></li>
<li><a href="${GOVERNANCE}/SECURITY.md">安全政策</a><span>漏洞的私密报告渠道</span></li>
<li><a href="${DOCS}/standards/2027/README.md">2027 年标准草案</a><span>标准文本与评审材料</span></li>
<li><a href="${to('community.html')}">参与社区</a><span>仓库、提交流程与参与方式</span></li>
</ul>
</div></section>`;
}

export function homeEn(out) {
  const to = (target) => rel(out, target);
  return `<section class="hero"><div class="wide">
<div>
  <h1>The open interface standard for unmanned systems</h1>
  <p>OUSIF defines one interface between business platforms and drones, robots and unmanned vehicles. Devices from different vendors describe their capabilities, register and report their state in the same format, and commands, authorization and audit follow the same rules.</p>
  <p>The community releases three deliverables together: the specification, a reference implementation that is ready to run, and a conformance suite that tests whether an implementation follows the specification.</p>
  <div class="go"><a class="button" href="${ORG}/ousif-protocol-spec/blob/main/README.en.md">Read the specification</a><a class="button plain" href="${to('en/devices/index.html')}">Connect a device</a><a class="button plain" href="${ORG}">GitHub</a></div>
  <dl class="facts">
    <div><dt>Current version</dt><dd>v{{release}}</dd></div>
    <div><dt>Released</dt><dd>{{released}}</dd></div>
    <div><dt>Licences</dt><dd>Apache-2.0, CC BY 4.0</dd></div>
  </dl>
</div>
${architecture({
  platforms: ['Business platforms', 'Operations', 'Regulation', 'Insurance', 'Applications'],
  northbound: ['Northbound interface', 'HTTP and JSON, described with OpenAPI, {{operations}} operations. The conformance suite tests an implementation through this interface only.'],
  connector: ['OUSIF connector', 'Registration and telemetry', 'Commands and control leases', 'Authorization', 'Audit and evidence'],
  southbound: ['Southbound interface', 'A Device Profile describes the device; an adapter or edge agent translates its protocol. Physical devices are read-only today.'],
  devices: ['Unmanned systems', 'Drones', 'Quadruped robots', 'Humanoid robots', 'Vehicles'],
  caption: 'Figure 1. OUSIF reference architecture. Platforms and device types are examples.',
})}
</div></section>

<section class="band" id="deliverables"><div class="wide">
<h2>Three deliverables, one version</h2>
<p class="lead">The specification says what the interface is, the reference implementation shows that it can be built, and the conformance suite tests whether any implementation follows it. All three carry the same version number and are released together.</p>
<div class="trio">
${deliverable({
  name: 'Specification', repository: 'ousif-protocol-spec',
  text: 'The contract between implementers and users.',
  points: ['Northbound interface: {{operations}} operations in {{groups}} groups, described with OpenAPI', 'Southbound messages: an MQTT transport profile described with AsyncAPI (draft)', 'Device Profile: a JSON Schema for identity, capabilities, interfaces and safety'],
  links: [['Repository', `${ORG}/ousif-protocol-spec/blob/main/README.en.md`], ['Releases', `${ORG}/ousif-protocol-spec/releases`]],
})}
${deliverable({
  name: 'Reference implementation', repository: 'ousif-connector-core',
  text: 'A connector built to the specification, ready to deploy.',
  points: ['Connector core, console, example adapters and edge agent', '{{tests}} automated tests; every release image is tested with the conformance suite', 'Runs on a laptop, as a demonstration or in a lab'],
  links: [['Deployment', `${ORG}/ousif-connector-core/blob/main/deploy/README.en.md`], ['Releases', `${ORG}/ousif-connector-core/releases`]],
})}
${deliverable({
  name: 'Conformance suite', repository: 'ousif-conformance-suite',
  text: 'Tests whether an implementation follows the specification.',
  points: ['{{cases}} cases, black-box over HTTP, independent of the implementation language', 'v{{release}} against the reference implementation: {{passed}} passed, {{failed}} failed, {{skipped}} not applicable yet', 'The report is published with every release'],
  links: [['Repository', `${ORG}/ousif-conformance-suite/blob/main/README.en.md`], ['Releases', `${ORG}/ousif-conformance-suite/releases`]],
})}
</div>
</div></section>

<section class="band navy" id="onboarding"><div class="wide">
<h2>Device onboarding in stages, for any vendor</h2>
<p class="lead">The steps, the Device Profile and the state fields are the same for every vendor. Each stage has written pass criteria, and a stage begins only after the one before it has passed. People on site stop the device with its remote controller, app or emergency stop at all times.</p>
<ol class="stages">
<li class="now"><h3>Desk check</h3><p>Model, firmware, address and the way to stop are in the Device Profile, and it passes validation.</p><em>Ready</em></li>
<li class="now"><h3>Read-only link</h3><p>Online for 10 minutes, shown offline within 20 seconds of a loss, commands refused.</p><em>Ready</em></li>
<li><h3>Static actions</h3><p>Actions without movement, such as standing or speaking. The receipt matches what happened.</p><em>Planned</em></li>
<li><h3>Slow movement</h3><p>Movement in a closed, empty area. Stopping distance and time are measured.</p><em>Planned</em></li>
<li><h3>Joint scenario</h3><p>Devices of several vendors work together and all stop when one of them fails.</p><em>Planned</em></li>
</ol>
<p class="after"><a href="${to('en/devices/index.html#s4')}">Pass criteria of each stage</a><a href="${to('en/devices/index.html')}">Device manuals</a></p>
</div></section>

<section class="band" id="devices"><div class="wide">
<h2>Devices and adapters</h2>
<p class="lead">A new vendor or model needs no change to the connector: the vendor completes a form, one command creates the files, and an engineer writes one reader class and the manual of the model.</p>
${table(['Device', 'Access', 'Verification', 'Documents'], [
  ['<strong>AgiBot D1 Ultra</strong>, quadruped robot', 'Local SDK, read-only edge agent', 'Passed with a simulated SDK; not yet run on a physical robot', `<a href="${to('en/devices/agibot-d1-ultra.html')}">Manual</a>`],
  ['<strong>AgiBot Lingxi X2</strong>, humanoid robot', 'ROS 2, read-only edge agent', 'Passed with simulated ROS 2; not yet run on a physical robot', `<a href="${to('en/devices/agibot-x2.html')}">Manual</a>`],
  ['<strong>Other vendors and models</strong>', 'Read-only adaptation with the same steps', 'Verified by the adapting party, stage by stage', `<a href="${to('en/devices/new-device.html')}">New vendor or model</a>, <a href="${to('en/devices/vendor-form.html')}">vendor form</a>`],
])}
</div></section>

<section class="band tint" id="governance"><div class="wide start">
<div><h2>Governance and participation</h2><p class="lead">OUSIF was initiated and is coordinated by USYS Research, Shenzhen, and works as an open-source community. Every change is a pull request that is merged after the automated checks pass. Security problems are reported in private.</p></div>
<ul class="refs">
<li><a href="${DOCS}/COMMUNITY.en.md">Community and governance</a><span>Organization, decisions, licences and trademark</span></li>
<li><a href="${GOVERNANCE}/CONTRIBUTING.en.md">Contributing</a><span>How to propose a change</span></li>
<li><a href="${GOVERNANCE}/UPDATE_REVIEW.en.md">Review procedure</a><span>Merge conditions and required checks</span></li>
<li><a href="${GOVERNANCE}/SECURITY.en.md">Security policy</a><span>Private vulnerability reports</span></li>
</ul>
</div></section>`;
}
