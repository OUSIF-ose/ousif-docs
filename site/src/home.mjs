// The home page in both languages: one structure, two sets of text. Numbers written as {{name}} are filled in by build.mjs.
import { hex, icon } from './icons.mjs';
import { DOCS, ORG, rel } from './layout.mjs';
import { fullName } from '../../scripts/build-catalog.mjs';

const GOVERNANCE = `${ORG}/.github/blob/main`;
const SPEC = `${ORG}/ousif-protocol-spec`;
const CORE = `${ORG}/ousif-connector-core`;
const SUITE = `${ORG}/ousif-conformance-suite`;

const TEXT = {
  zh: {
    pill: ['v{{release}}', '{{released}} 发布：真机只读接入，适用于任何厂商', 'roadmap.html'],
    title: ['无人系统的', '开放接口标准'],
    lead: 'OUSIF（开放无人系统接口）规定业务平台与无人机、机器人、无人车之间的统一接口。不同厂商的设备以同一种格式描述能力、登记身份、上报状态，指令、授权与审计遵循同一套规则。',
    go: [['阅读接口规范', 'api.html'], ['接入设备', 'devices/index.html'], ['GitHub', ORG]],
    meta: [['开源许可', 'Apache-2.0、CC BY 4.0'], ['发起并统筹', '深圳市中安无人系统研究院']],
    hub: {
      label: 'OUSIF 参考架构：业务平台经北向接口调用连接器，设备经南向接口接入。业务平台与设备类型为示例。',
      platforms: ['业务平台', ['chart', '运营调度'], ['shield', '行业监管'], ['umbrella', '保险服务']],
      north: ['北向接口', '{{operations}} 个操作，HTTP 与 JSON'],
      core: ['OUSIF 连接器', '登记与遥测', '指令与租约', '授权与协同', '审计与证据'],
      south: ['南向接口', '设备 Profile，适配器或边缘代理'],
      devices: ['无人系统', ['drone', '无人机'], ['dog', '四足机器人'], ['humanoid', '人形机器人'], ['rover', '无人车']],
    },
    entries: [
      ['spec', '接口规范', '{{operations}} 个操作的请求、响应与错误格式', 'api.html'],
      ['server', '参考实现', '按规范实现、可直接部署的连接器', 'deploy.html'],
      ['check', '一致性测试', '{{cases}} 条黑盒用例，检验任一实现', 'conformance.html'],
      ['plug', '设备接入', '任何厂商通用的接入步骤与手册', 'devices/index.html'],
      ['download', '下载', '发布包、厂商信息表与示例文件', 'downloads.html'],
    ],
    figures: [['{{operations}}', '北向接口操作'], ['{{groups}}', '能力域'], ['{{cases}}', '一致性测试用例'], ['{{tests}}', '参考实现自动化测试'], ['21', '通用状态字段'], ['5', '活跃代码仓库']],
    figuresNote: '数字取自 v{{release}} 的规范与测试报告。',
    principles: {
      title: '为无人系统设计的接口规则',
      lead: '规则针对无人系统最容易出问题的环节：指令重复或丢失、多方同时控制、把“已受理”当成“已完成”。',
      items: [
        ['plug', '一套接口对接所有设备', '业务平台只对接北向接口。设备之间的差异由设备 Profile、适配器和边缘代理消化，新增厂商不需要修改接口和连接器。'],
        ['swap', '指令是事务', '受理不等于完成，完成与否以独立的终态回报。同一事务重复请求不会重复执行；结果不明时保留资源并对账，超时不等于失败。'],
        ['key', '控制需要租约', '控制设备前必须取得租约。一台设备同一时间只有一个控制方，租约到期自动失效。'],
        ['stop', '安全边界写在规范里', '软件停止不是急停，停机由设备本地和现场人员保证。真机目前只读接入，连接器不向真机发送任何指令。'],
        ['layers', '证据分等级', '自述、模拟、厂商受理、真机验证、互操作，共五级。模拟环境得到的结果不作为真机验证的依据。'],
        ['check', '任何实现都可以检验', '一致性测试只通过接口做黑盒测试，与实现语言无关。测试报告随每个版本公开，可逐条核对。'],
      ],
    },
    deliverables: {
      title: '三项成果，同一个版本号',
      lead: '规范规定接口的内容，参考实现证明规范可以实现，一致性测试检验任一实现是否符合规范。三者同步发布。',
      items: [
        { icon: 'spec', name: '接口规范', repository: 'ousif-protocol-spec', text: '实现方与使用方共同遵循的契约。', points: ['北向接口：{{operations}} 个操作，分为 {{groups}} 个能力域，以 OpenAPI 描述', '南向消息：MQTT 传输 Profile，以 AsyncAPI 描述（草案）', '设备 Profile：设备身份、能力、接口与安全信息的 JSON Schema'], links: [['接口文档', 'api.html'], ['代码仓库', SPEC], ['发布页', `${SPEC}/releases`]] },
        { icon: 'server', name: '参考实现', repository: 'ousif-connector-core', text: '按规范实现的连接器，可直接部署运行。', points: ['连接器核心、控制台、示例适配器与只读边缘代理', '{{tests}} 项自动化测试；每次发布前以一致性测试验证容器镜像', '支持本机试用、演示环境与实验室三种部署方式'], links: [['部署说明', 'deploy.html'], ['代码仓库', CORE], ['发布页', `${CORE}/releases`]] },
        { icon: 'check', name: '一致性测试', repository: 'ousif-conformance-suite', text: '检验一个实现是否符合规范的测试套件。', points: ['{{cases}} 条用例，仅通过 HTTP 接口做黑盒测试', 'v{{release}} 对参考实现的结果：{{passed}} 条通过，{{failed}} 条失败，{{skipped}} 条暂不适用', '功能用例覆盖 {{functional}} 个操作，通用请求检查覆盖 {{shared}} 个操作'], links: [['测试说明', 'conformance.html'], ['代码仓库', SUITE], ['发布页', `${SUITE}/releases`]] },
      ],
    },
    releases: {
      title: '版本动态',
      lead: '版本按主题推进。1.0 不预设日期，在发布条件全部满足后发布。',
      latest: { label: '最新版本', version: 'v{{release}}', date: '{{released}}', name: '真机只读接入', points: ['规范支持登记只读测试的真机', '边缘代理、状态字段和适配模板适用于任何厂商', '对真机的指令请求（包括软件停止）一律拒绝', '一致性测试新增 3 条真机边界用例'], links: [['发布说明', `${CORE}/releases`], ['版本与路线图', 'roadmap.html']] },
      next: ['接下来', [['v0.11.0', '进行中', '首批两款设备完成阶段 0、1 的真机验证；一致性测试的功能用例覆盖全部操作；通用状态字段写入规范。'], ['1.0', '发布条件', '南向传输与消息格式定稿并有一致性测试；至少一个独立实现通过测试；2027 年标准草案通过评审；公布兼容与弃用政策；命令的参数和结果格式定稿。']]],
      past: ['更早的版本', [['v0.9.1', '2026-12-12', '规范补全通用错误响应；参考实现统一租户校验；一致性测试新增 4 条通用请求检查。'], ['v0.9.0', '2026-12-12', '第一个正式版本：实现代码合并为单一仓库，一致性测试改为黑盒测试。']]],
    },
    devices: {
      title: '设备生态',
      lead: '新厂商、新型号的适配不需要修改连接器：厂商填写信息表，生成起始文件，实现一个状态读取类，再按模板编写型号手册。',
      // The models come from the device catalog, devices/registry/. These two adapters only exist as simulations and have no manual.
      adapters: [
        ['drone', '大疆无人机', '模拟适配器', '按公开的 Cloud API 映射', ['sim', '模拟验证'], null, ['适配器代码', `${CORE}/tree/main/adapters/dji-cloud`]],
        ['parcel', '美团配送', '模拟适配器', '订单与交接流程', ['sim', '模拟验证'], null, ['适配器代码', `${CORE}/tree/main/adapters/delivery-workflow`]],
      ],
      join: ['接入你的设备', '任何厂商的设备按同一套步骤完成只读适配，由适配方按阶段验证，再登记进设备目录。', [['接入新厂商、新型号', 'devices/new-device.html'], ['按协议接入', 'devices/protocols.html'], ['设备目录', 'devices/catalog.html']]],
      note: '设备名称仅说明适配对象，不代表厂商认证或合作关系。',
    },
    onboarding: {
      title: '设备接入：分阶段验证',
      lead: '每个阶段有书面的通过标准，前一阶段通过后方可进入下一阶段。设备的停止始终由现场的遥控器、APP 或急停装置保证。',
      stages: [['桌面核对', '型号、固件版本、网络地址与停止方法写入设备 Profile，并通过校验。', '已具备条件', true], ['只读连通', '设备持续在线 10 分钟，断线 20 秒内显示离线，指令请求被拒绝。', '已具备条件', true], ['静态动作', '站立、播报、亮灯等不产生位移的动作，回执与实际一致。', '规划中'], ['低速移动', '在封闭空场内低速移动，测定停止距离与时间。', '规划中'], ['场景联调', '多厂商设备协同，任一设备异常时全部停止。', '规划中']],
      links: [['各阶段的通过标准', 'devices/index.html#s4'], ['设备接入手册', 'devices/index.html'], ['生成和校验 Profile', 'devices/profile-tool.html']],
    },
    maturity: {
      title: '能力范围与成熟度',
      lead: '每项能力都标明验证到了哪一步，模拟环境的结果不写成真机结论。',
      levels: [
        ['ok', '已发布', '规范、实现与测试已随正式版本发布', [['北向接口规范', '{{operations}} 个操作的请求、响应与错误格式', 'api.html'], ['设备 Profile 与通用状态字段', '设备描述格式与 21 个状态字段；状态字段在参考实现中试行，计划写入 0.11.0 规范', 'devices/state-fields.html'], ['设备登记、遥测与审计', '连接器核心与控制台'], ['一致性测试', '{{cases}} 条黑盒用例', 'conformance.html'], ['真机只读接入', '接入步骤、边缘代理与型号手册；真机验证待进行', 'devices/index.html']]],
        ['sim', '模拟验证', '仅在模拟设备和合成数据上运行', [['指令事务与控制租约', '指令下发、幂等处理、控制租约与远程操作'], ['授权、协同与风险减量', '模拟授权、多机协同域、风险事件评估'], ['保险协作', '机构与资产台账、保险材料预核对，全部使用合成数据', 'insurance.html']]],
        ['plan', '规划中', '尚未实现', [['设备智能体', '草案：设备侧受控程序的文件清单与安全边界', 'agents.html'], ['真机控制', '静态动作、低速移动与多厂商场景联调'], ['设备证书与双向认证', '设备身份证书与 mTLS'], ['多节点部署与产品认证', '高可用部署、压力测试与认证规则']]],
      ],
    },
    roles: {
      title: '按角色开始',
      lead: '文档按使用者的职责组织。',
      items: [
        ['factory', '设备厂商', '为自有设备完成只读适配：填写厂商信息表，生成起始文件，实现状态读取类。', [['接入新厂商、新型号', 'devices/new-device.html'], ['通用状态字段', 'devices/state-fields.html']]],
        ['wrench', '硬件与部署工程师', '实验室环境准备、设备 Profile 的填写与校验、各阶段的测试记录。', [['实验室电脑准备', 'devices/lab-setup.html'], ['设备 Profile 填写指南', 'devices/profile-guide.html']]],
        ['terminal', '平台开发者', '北向接口的参数、返回码与错误格式；以一致性测试自检。', [['接口文档', 'api.html'], ['一致性测试', 'conformance.html']]],
        ['review', '标准与评审人员', '2027 年标准草案、社区治理与变更流程。', [['标准草案', `${DOCS}/standards/2027/README.md`], ['参与社区', 'community.html']]],
      ],
    },
    community: {
      title: '参与社区',
      lead: 'OUSIF 由深圳市中安无人系统研究院发起并统筹，以开源社区方式运作。所有变更经合并请求提交，自动检查通过后由维护者合并；安全问题通过私密渠道报告。',
      go: [['GitHub 组织主页', ORG], ['如何参与', 'community.html']],
      links: [['people', '社区治理说明', '组织、决策、许可与商标', `${DOCS}/COMMUNITY.md`], ['code', '贡献指南', '提交变更的要求与流程', `${GOVERNANCE}/CONTRIBUTING.md`], ['check', '更新审核规程', '合并条件与必需检查', `${GOVERNANCE}/UPDATE_REVIEW.md`], ['shield', '安全政策', '漏洞的私密报告渠道', `${GOVERNANCE}/SECURITY.md`], ['seal', '2027 年标准草案', '标准文本与评审材料', `${DOCS}/standards/2027/README.md`], ['news', '进展报告', '每周的社区指标快照', `${ORG}/ousif-docs/tree/main/progress`]],
    },
  },
  en: {
    pill: ['v{{release}}', 'Released {{released}}: read-only access for physical devices of any vendor', `${CORE}/releases`],
    title: ['The open interface standard', 'for unmanned systems'],
    lead: 'OUSIF defines one interface between business platforms and drones, robots and unmanned vehicles. Devices from different vendors describe their capabilities, register and report their state in the same format, and commands, authorization and audit follow the same rules.',
    go: [['Read the specification', `${SPEC}/blob/main/README.en.md`], ['Connect a device', 'en/devices/index.html'], ['GitHub', ORG]],
    meta: [['Licences', 'Apache-2.0, CC BY 4.0'], ['Initiated and coordinated by', 'USYS Research, Shenzhen']],
    hub: {
      label: 'OUSIF reference architecture: business platforms call the connector through the northbound interface, and devices connect through the southbound interface. Platforms and device types are examples.',
      platforms: ['Business platforms', ['chart', 'Operations'], ['shield', 'Regulation'], ['umbrella', 'Insurance']],
      north: ['Northbound interface', '{{operations}} operations over HTTP and JSON'],
      core: ['OUSIF connector', 'Registration and telemetry', 'Commands and control leases', 'Authorization', 'Audit and evidence'],
      south: ['Southbound interface', 'Device Profile, adapter or edge agent'],
      devices: ['Unmanned systems', ['drone', 'Drones'], ['dog', 'Quadrupeds'], ['humanoid', 'Humanoids'], ['rover', 'Vehicles']],
    },
    entries: [
      ['spec', 'Specification', 'Requests, responses and errors of {{operations}} operations', `${SPEC}/blob/main/README.en.md`],
      ['server', 'Reference implementation', 'A connector built to the specification, ready to deploy', `${CORE}/blob/main/deploy/README.en.md`],
      ['check', 'Conformance suite', '{{cases}} black-box cases for any implementation', `${SUITE}/blob/main/README.en.md`],
      ['plug', 'Connect a device', 'The same steps and manuals for every vendor', 'en/devices/index.html'],
      ['download', 'Releases', 'Packages and test reports of every version', `${CORE}/releases`],
    ],
    figures: [['{{operations}}', 'northbound operations'], ['{{groups}}', 'capability groups'], ['{{cases}}', 'conformance cases'], ['{{tests}}', 'automated tests'], ['21', 'common state fields'], ['5', 'active repositories']],
    figuresNote: 'Figures from the specification and the test reports of v{{release}}.',
    principles: {
      title: 'Interface rules made for unmanned systems',
      lead: 'The rules address where unmanned systems fail most easily: commands that repeat or get lost, several parties in control at once, and "accepted" taken for "done".',
      items: [
        ['plug', 'One interface for every device', 'A business platform integrates the northbound interface only. Device Profiles, adapters and edge agents absorb the differences between devices, so a new vendor changes neither the interface nor the connector.'],
        ['swap', 'A command is a transaction', 'Accepted is not completed: completion is reported as a separate final state. A repeated request of the same transaction is not executed twice, and an unknown result keeps its resources until it is reconciled.'],
        ['key', 'Control needs a lease', 'A party must hold a lease before it controls a device. One device has one controller at a time, and a lease expires by itself.'],
        ['stop', 'Safety limits are part of the specification', 'A software stop is not an emergency stop: stopping is ensured by the device and the people on site. Physical devices are read-only today, and the connector sends them no command.'],
        ['layers', 'Evidence has levels', 'Declared, simulated, accepted by the vendor, verified on the device, and interoperable. A result from simulation is never presented as verification on a device.'],
        ['check', 'Any implementation can be tested', 'The conformance suite tests through the interface only, whatever the implementation language. The report is published with every release.'],
      ],
    },
    deliverables: {
      title: 'Three deliverables, one version',
      lead: 'The specification says what the interface is, the reference implementation shows that it can be built, and the conformance suite tests whether any implementation follows it. They are released together.',
      items: [
        { icon: 'spec', name: 'Specification', repository: 'ousif-protocol-spec', text: 'The contract between implementers and users.', points: ['Northbound interface: {{operations}} operations in {{groups}} groups, described with OpenAPI', 'Southbound messages: an MQTT transport profile described with AsyncAPI (draft)', 'Device Profile: a JSON Schema for identity, capabilities, interfaces and safety'], links: [['Repository', `${SPEC}/blob/main/README.en.md`], ['Releases', `${SPEC}/releases`]] },
        { icon: 'server', name: 'Reference implementation', repository: 'ousif-connector-core', text: 'A connector built to the specification, ready to deploy.', points: ['Connector core, console, example adapters and a read-only edge agent', '{{tests}} automated tests; every release image is tested with the conformance suite', 'Runs on a laptop, as a demonstration or in a lab'], links: [['Deployment', `${CORE}/blob/main/deploy/README.en.md`], ['Releases', `${CORE}/releases`]] },
        { icon: 'check', name: 'Conformance suite', repository: 'ousif-conformance-suite', text: 'Tests whether an implementation follows the specification.', points: ['{{cases}} cases, black-box over HTTP', 'v{{release}} against the reference implementation: {{passed}} passed, {{failed}} failed, {{skipped}} not applicable yet', 'Functional cases call {{functional}} operations; shared request checks call {{shared}}'], links: [['Repository', `${SUITE}/blob/main/README.en.md`], ['Releases', `${SUITE}/releases`]] },
      ],
    },
    releases: {
      title: 'Releases',
      lead: 'Each version has a theme. Version 1.0 has no date: it is released when all of its conditions are met.',
      latest: { label: 'Latest version', version: 'v{{release}}', date: '{{released}}', name: 'Read-only access for physical devices', points: ['The specification lets a deployment register physical test devices as read-only', 'The edge agent, the state fields and the templates work for any vendor', 'Every command to a physical device, the software stop included, is refused', 'Three new conformance cases for the boundary of physical devices'], links: [['Release notes', `${CORE}/releases`]] },
      next: ['Next', [['v0.11.0', 'in progress', 'The first two devices pass stages 0 and 1 on physical robots; functional conformance cases for every operation; the common state fields move into the specification.'], ['1.0', 'conditions', 'Southbound transport and messages are final and tested; one independent implementation passes the suite; the 2027 standard drafts pass review; a compatibility and deprecation policy is published.']]],
      past: ['Earlier versions', [['v0.9.1', '2026-12-12', 'Common error responses declared in the specification; four shared request checks added to the suite.'], ['v0.9.0', '2026-12-12', 'The first formal version: one repository for the implementation, and black-box conformance tests.']]],
    },
    devices: {
      title: 'Devices and adapters',
      lead: 'A new vendor or model needs no change to the connector: the vendor completes a form, one command creates the files, and an engineer writes one reader class and the manual of the model.',
      adapters: [
        ['drone', 'DJI drones', 'Simulated adapter', 'Mapped from the public Cloud API', ['sim', 'Simulation only'], null, ['Adapter code', `${CORE}/tree/main/adapters/dji-cloud`]],
        ['parcel', 'Meituan delivery', 'Simulated adapter', 'Order and hand-over workflow', ['sim', 'Simulation only'], null, ['Adapter code', `${CORE}/tree/main/adapters/delivery-workflow`]],
      ],
      join: ['Connect your device', 'Devices of any vendor follow the same steps to read-only access, are verified stage by stage by the adapting party, and are then listed in the device catalog.', [['New vendor or model', 'en/devices/new-device.html'], ['Connect by protocol', 'en/devices/protocols.html'], ['Device catalog', 'en/devices/catalog.html']]],
      note: 'Device names say what an adapter is for. They are no statement of certification or partnership.',
    },
    onboarding: {
      title: 'Device onboarding in stages',
      lead: 'Each stage has written pass criteria, and a stage begins only after the one before it has passed. People on site stop the device with its remote controller, app or emergency stop at all times.',
      stages: [['Desk check', 'Model, firmware, address and the way to stop are in the Device Profile, and it passes validation.', 'Ready', true], ['Read-only link', 'Online for 10 minutes, shown offline within 20 seconds of a loss, commands refused.', 'Ready', true], ['Static actions', 'Actions without movement, such as standing or speaking. The receipt matches what happened.', 'Planned'], ['Slow movement', 'Movement in a closed, empty area. Stopping distance and time are measured.', 'Planned'], ['Joint scenario', 'Devices of several vendors work together and all stop when one of them fails.', 'Planned']],
      links: [['Pass criteria of each stage', 'en/devices/index.html#s4'], ['Device manuals', 'en/devices/index.html']],
    },
    maturity: {
      title: 'Scope and maturity',
      lead: 'Every capability states how far it has been verified. A result from simulation is not written as a result on a device.',
      levels: [
        ['ok', 'Released', 'Specification, implementation and tests are part of a formal release', [['Northbound interface', 'Requests, responses and errors of {{operations}} operations'], ['Device Profile and common state fields', 'The format that describes a device, and 21 state fields on trial in the reference implementation', 'en/devices/state-fields.html'], ['Registration, telemetry and audit', 'Connector core and console'], ['Conformance suite', '{{cases}} black-box cases'], ['Read-only access for physical devices', 'Steps, edge agent and manuals; not yet run on a robot', 'en/devices/index.html']]],
        ['sim', 'Simulation only', 'Runs on simulated devices and synthetic data', [['Commands and control leases', 'Dispatch, idempotency, leases and teleoperation'], ['Authorization, coordination and risk reduction', 'Simulated grants, coordination domains and risk events'], ['Insurance collaboration', 'Records and pre-checks, all with synthetic data']]],
        ['plan', 'Planned', 'Not built yet', [['Device agents', 'A draft of the files and safety limits of a program on the device'], ['Control of physical devices', 'Static actions, slow movement and scenarios with several vendors'], ['Device certificates and mutual TLS', 'Certificates for the identity of a device'], ['Clustering and product certification', 'High availability, load tests and certification rules']]],
      ],
    },
    roles: {
      title: 'Start from your role',
      lead: 'The documents are arranged by what their readers do.',
      items: [
        ['factory', 'Device vendors', 'Read-only access for your own device: complete the vendor form, create the files and write one reader class.', [['New vendor or model', 'en/devices/new-device.html'], ['Common state fields', 'en/devices/state-fields.html']]],
        ['wrench', 'Hardware and deployment engineers', 'The lab computer, the Device Profile and the test record of each stage.', [['Prepare the lab computer', 'en/devices/lab-setup.html'], ['Device Profile guide', 'en/devices/profile-guide.html']]],
        ['terminal', 'Platform developers', 'Parameters, status codes and errors of the northbound interface, and the suite to test your own implementation.', [['Specification', `${SPEC}/blob/main/README.en.md`], ['Conformance suite', `${SUITE}/blob/main/README.en.md`]]],
        ['review', 'Standards reviewers', 'The 2027 standard drafts, governance and the change process.', [['Standard drafts', `${DOCS}/standards/2027/README.md`], ['Community and governance', `${DOCS}/COMMUNITY.en.md`]]],
      ],
    },
    community: {
      title: 'Join the community',
      lead: 'OUSIF was initiated and is coordinated by USYS Research, Shenzhen, and works as an open-source community. Every change is a pull request that is merged after the automated checks pass. Security problems are reported in private.',
      go: [['OUSIF on GitHub', ORG], ['Contributing', `${GOVERNANCE}/CONTRIBUTING.en.md`]],
      links: [['people', 'Community and governance', 'Organization, decisions, licences and trademark', `${DOCS}/COMMUNITY.en.md`], ['code', 'Contributing', 'How to propose a change', `${GOVERNANCE}/CONTRIBUTING.en.md`], ['check', 'Review procedure', 'Merge conditions and required checks', `${GOVERNANCE}/UPDATE_REVIEW.en.md`], ['shield', 'Security policy', 'Private vulnerability reports', `${GOVERNANCE}/SECURITY.en.md`]],
    },
  },
};

const list = (items) => `<ul>${items.map((item) => `<li>${item}</li>`).join('')}</ul>`;
const DRAWING = { ROBOT_DOG: 'dog', ROBOT: 'humanoid', UAV: 'drone' }; // every other kind of device is drawn as a vehicle
/** The card of a model, from its entry in the device catalog: what the evidence is, in the words of its level and no more. */
function card(entry, lang) {
  const zh = lang === 'zh';
  const tags = {
    DEVICE_VERIFIED: [['ok', zh ? `真机验证：阶段 ${entry.evidence.stage}` : `Verified on a device: stage ${entry.evidence.stage}`], null],
    SIMULATED: [['sim', zh ? '模拟测试通过' : 'Passed with a stand-in'], ['plan', zh ? '真机验证待进行' : 'Not yet run on a device']],
    DECLARED: [['plan', zh ? '已声明，还没有测试结果' : 'Declared, no test result yet'], null],
  }[entry.evidence.level];
  return [DRAWING[entry.device_type] ?? 'rover', fullName(entry, lang), entry.kind[lang], `${entry.interface[lang]}${zh ? '，边缘代理只读' : '; read-only edge agent'}`, ...tags,
    [zh ? '接入手册' : 'Manual', `${zh ? '' : 'en/'}devices/${entry.manual}.html`]];
}
const head = ({ title, lead }) => `<header class="head"><h2>${title}</h2><p>${lead}</p></header>`;

function page(lang, out, models) {
  const t = TEXT[lang];
  const to = (target) => (/^https?:/.test(target) ? target : rel(out, target));
  const links = (items) => items.map(([label, href]) => `<a href="${to(href)}">${label}</a>`).join('');
  const tag = ([kind, text]) => `<span class="tag ${kind}">${text}</span>`;

  const row = ([name, ...cells], kind) => `<p class="hub-name">${name}</p><ul class="hub-row ${kind}">${cells.map(([drawing, label]) => `<li>${kind === 'hub-devices' ? hex(drawing) : icon(drawing, 20)}<span>${label}</span></li>`).join('')}</ul>`;
  const joint = ([name, text], kind) => `<p class="hub-link ${kind}"><span><b>${name}</b>${text}</span></p>`;
  const hub = `<figure class="hub" role="group" aria-label="${t.hub.label}">
${row(t.hub.platforms, 'hub-platforms')}
${joint(t.hub.north, 'n3')}
<div class="hub-core"><strong>${t.hub.core[0]}</strong><ul>${t.hub.core.slice(1).map((cell) => `<li>${cell}</li>`).join('')}</ul></div>
${joint(t.hub.south, 's4')}
${row(t.hub.devices, 'hub-devices')}
</figure>`;

  const { principles, deliverables, releases, devices, onboarding, maturity, roles, community } = t;
  const entry = ([version, state, text]) => `<li><p><b>${version}</b><small>${state}</small></p><p>${text}</p></li>`;

  return `<section class="hero"><div class="wide">
<div class="hero-text">
  <a class="pill" href="${to(t.pill[2])}"><b>${t.pill[0]}</b><span>${t.pill[1]}</span></a>
  <h1>${lang === 'zh' ? t.title.map((part) => `<span>${part}</span>`).join('') : t.title.join(' ')}</h1>
  <p class="hero-lead">${t.lead}</p>
  <div class="go">${t.go.map(([label, href], index) => `<a class="button${index ? ' ghost' : ' lit'}" href="${to(href)}">${index === 2 ? icon('code', 20) : ''}${label}</a>`).join('')}</div>
  <dl class="hero-meta">${t.meta.map(([name, value]) => `<div><dt>${name}</dt><dd>${value}</dd></div>`).join('')}</dl>
</div>
${hub}
</div></section>

<nav class="entries" aria-label="${lang === 'zh' ? '常用入口' : 'Main entries'}"><ul>
${t.entries.map(([drawing, name, text, href]) => `<li><a href="${to(href)}">${hex(drawing)}<b>${name}</b><span>${text}</span></a></li>`).join('\n')}
</ul></nav>

<section class="figures" aria-label="${lang === 'zh' ? '关键数字' : 'Key figures'}"><div class="wide">
<dl>${t.figures.map(([value, name]) => `<div><dt>${name}</dt><dd>${value}</dd></div>`).join('')}</dl>
<p>${t.figuresNote}</p>
</div></section>

<section class="band" id="principles"><div class="wide">
${head(principles)}
<ul class="lattice">
${principles.items.map(([drawing, name, text]) => `<li>${hex(drawing)}<h3>${name}</h3><p>${text}</p></li>`).join('\n')}
</ul>
</div></section>

<section class="band tint" id="deliverables"><div class="wide">
${head(deliverables)}
<div class="trio">
${deliverables.items.map((item) => `<section>
<div class="trio-top">${hex(item.icon)}<div><h3>${item.name}</h3><p class="repo"><code>${item.repository}</code><span>v{{release}}</span></p></div></div>
<p>${item.text}</p>
${list(item.points)}
<p class="more">${links(item.links)}</p>
</section>`).join('\n')}
</div>
</div></section>

<section class="band" id="releases"><div class="wide">
${head(releases)}
<div class="news">
<div class="latest">
  <p class="latest-label">${releases.latest.label}</p>
  <p class="latest-version">${releases.latest.version}</p>
  <p class="latest-date">${releases.latest.date}</p>
  <h3>${releases.latest.name}</h3>
  ${list(releases.latest.points)}
  <p class="go">${releases.latest.links.map(([label, href], index) => `<a class="button${index ? ' ghost' : ' lit'}" href="${to(href)}">${label}</a>`).join('')}</p>
</div>
<div class="history">
  <h3>${releases.next[0]}</h3>
  <ol class="timeline next">${releases.next[1].map(entry).join('')}</ol>
  <h3>${releases.past[0]}</h3>
  <ol class="timeline">${releases.past[1].map(entry).join('')}</ol>
</div>
</div>
</div></section>

<section class="band tint" id="devices"><div class="wide">
${head(devices)}
<ul class="eco">
${[...models.map((entry) => card(entry, lang)), ...devices.adapters].map(([drawing, name, kind, access, first, second, link]) => `<li>${hex(drawing)}<h3>${name}</h3><p class="eco-kind">${kind}</p><p>${access}</p><p class="eco-tags">${tag(first)}${second ? tag(second) : ''}</p><p class="more">${links([link])}</p></li>`).join('\n')}
<li class="join">${hex('add')}<h3>${devices.join[0]}</h3><p>${devices.join[1]}</p><p class="more">${links(devices.join[2])}</p></li>
</ul>
<p class="note">${devices.note}</p>
</div></section>

<section class="band navy" id="onboarding"><div class="wide">
${head(onboarding)}
<ol class="stages">
${onboarding.stages.map(([name, text, state, ready]) => `<li${ready ? ' class="now"' : ''}><h3>${name}</h3><p>${text}</p><em>${state}</em></li>`).join('\n')}
</ol>
<p class="after">${links(onboarding.links)}</p>
</div></section>

<section class="band" id="maturity"><div class="wide">
${head(maturity)}
<div class="levels">
${maturity.levels.map(([kind, name, meaning, items]) => `<section class="${kind}"><h3>${name}<small>${meaning}</small></h3><ul>${items.map(([title, text, href]) => `<li>${href ? `<a href="${to(href)}">${title}</a>` : `<b>${title}</b>`}<span>${text}</span></li>`).join('')}</ul></section>`).join('\n')}
</div>
</div></section>

<section class="band tint" id="roles"><div class="wide">
${head(roles)}
<ul class="roles">
${roles.items.map(([drawing, name, text, items]) => `<li>${hex(drawing)}<h3>${name}</h3><p>${text}</p><p class="more">${links(items)}</p></li>`).join('\n')}
</ul>
</div></section>

<section class="band" id="community"><div class="wide join-us">
<div><h2>${community.title}</h2><p class="lead">${community.lead}</p><p class="go">${community.go.map(([label, href], index) => `<a class="button${index ? ' plain' : ''}" href="${to(href)}">${label}</a>`).join('')}</p></div>
<ul class="refs">
${community.links.map(([drawing, name, text, href]) => `<li><a href="${to(href)}">${icon(drawing)}<b>${name}</b><span>${text}</span></a></li>`).join('\n')}
</ul>
</div></section>`;
}

/** models: the entries of the device catalog, as scripts/build-catalog.mjs returns them. */
export const home = (out, models) => page('zh', out, models);
export const homeEn = (out, models) => page('en', out, models);
