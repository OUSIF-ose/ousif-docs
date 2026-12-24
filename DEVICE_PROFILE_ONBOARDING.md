# OUSIF 通用设备 Profile 与接入自检规范（CR-014 候选）

版本：V1.0 · 2026-12-06  
性质：标准修订与工程草案候选，尚未经 TSG／归口单位批准  
对应实现：`0.7.0-draft.5`；公开环境仅提供模拟联调，不构成实机兼容、生产安全或认证结论

> 要给真机填写 Profile，请看[设备 Profile 填写指南](devices/profile-guide.md)。规范 0.10.0 起，Profile 增加了“只读测试的真实设备”（`TEST_UNTRUSTED`），本文写作时还没有这一类。

## 一、目的与范围

本规范为无人机、无人车、机器狗、具身机器人、服务机器人、无人船、潜航器、水下机器人、室内机器人、自动机场及其他协同设施提供统一的机器可读接入入口，回答四个问题：

1. 设备如何声明身份、功能、性能、协作接口、安全限制和授权需求。
2. 设备启动时如何执行不依赖网络的本地自检，以及联网后的平台复核。
3. 操作者如何选择或新建设备类型，填写必选／可选参数并观察调试证据。
4. 新设备如何沿 OUSIF 门禁和接入六环节进入实际应用。

本规范不替代设备操作系统、厂商安全机制、法定许可、监管审批、现场安全评估或正式认证。设备自述的“支持”“安全”“已授权”只是声明，不能直接成为平台可信结论。

## 二、参考实践与继承关系

- W3C Web of Things Thing Description 1.1 区分可离线完成的最小校验与需要实际设备行为的完整校验，本规范采用相同的证据分层思想。[W3C](https://www.w3.org/TR/wot-thing-description11/)
- FIDO Device Onboard 使用设备凭据和所有权凭证建立安全的供应链接入关系；本规范借鉴“凭据与描述文件分离”，不宣称实现了 FDO。[FIDO Alliance](https://fidoalliance.org/specs/FDO/FIDO-Device-Onboard-PS-v2.0-20260402/FIDO-Device-Onboard-PS-v2.0-20260402.html)
- IETF BRSKI（RFC 8995）要求设备与注册方建立双向身份和授权关系；本规范的 mTLS、设备证明和授权门禁与该原则一致。[RFC Editor](https://www.rfc-editor.org/info/rfc8995/)
- 继承修订版蓝本的五级对象模型、功能簇三要素、三底座、证书与授权分离、独立安全面、功能池三维水位和接入六环节。

## 三、Profile 分层与发现位置

### （一）三层信息不得混淆

| 层次 | 回答的问题 | 维护方 | 是否可直接授权 |
|---|---|---|---|
| 设备类型／Domain Profile | 该类设备应具备哪些功能、参数和约束 | OUSIF 标准工作流 | 否 |
| 设备实例 Device Profile | 这台设备声明实现了什么、版本和边界是什么 | 厂商／集成方／运营方 | 否 |
| 信任与授权记录 | 身份是否可信、当前允许做什么 | 受信签发方、平台、场景责任方 | 是，但须满足有效期和范围 |

产品型号级能力可由多台设备复用；序列号受控引用、固件、安装位置和当前自检状态属于实例信息。已发布 Profile 冻结，新能力通过扩展包或新版本叠加，不原地改变已发布语义。

### （二）受控发现位置

POSIX 设备的推荐主文件为：

```text
/etc/ousif/device-profile.json
/etc/ousif/trust/          # 信任锚或受控引用，不放业务口令
/var/lib/ousif/            # 自检、序号、缓存授权和对账状态
```

非 POSIX 或资源受限设备使用逻辑 URI `ousif://local/device-profile.json`，由设备接入代理映射到等效受控位置。文件位置本身不提供可信性；实现应限制写入权限、记录变更并支持离线读取。

机器可读 Schema：`ousif-protocol-spec/schemas/device-profile.schema.json`。完整示例：`examples/device-profile.ugv.json`。

## 四、Device Profile 规范性结构

| 字段 | 必备度 | 要求 |
|---|---|---|
| `profile_version`、`profile_id` | 必选 | 版本化且可追踪；发布后冻结 |
| `media_type` | 必选 | `application/ousif-device-profile+json` |
| `spec_version` | 必选 | 当前统一信封主版本为 `1.0` |
| `device` | 必选 | 实例 ID、名称、设备种类、厂商、型号、固件和序列号受控引用 |
| `capabilities` | 必选 | Level、标准动作、属性和事件；未知动作不得静默接受 |
| `performance` | 必选 | 使用带单位的键记录声明值，如 `max_speed_m_s`；声明不等于实测 |
| `interfaces` | 必选 | 适配器、端点、传输、心跳和时钟来源；不得写入秘密 |
| `collaboration` | 必选 | 协同角色、租约和时间同步要求 |
| `safety` | 必选 | 本地安全面、离线策略、设备定义的最小风险状态；软件停止不等于硬件急停 |
| `security` | 必选 | 身份模式、L0–L3 数据保护、签名状态、可信状态和凭据字段禁令 |

口令、访问令牌、私钥和业务密码不得进入 Profile、日志、快照或 Git。Profile 的 SHA-256 摘要用于内容识别和变化检测，不是数字签名，也不能证明设备身份或授权。

## 五、启动自检与线上／离线机制

设备接入代理应在每次启动、Profile 变化、固件变化、授权回收及恢复入池前执行检查。

### （一）离线自检

离线至少检查：文件可读、JSON Schema、版本兼容性、参数类型与完整度、本地安全面、最小风险状态、单调时钟／缓存时间、启动序号与状态存储。离线自检可在无平台连接时完成。

离线通过只表示本地声明和本地安全条件满足。设备只能使用仍在有效期、可离线验真且防重放的缓存授权，并执行预先批准的安全动作；不得取得新增在线权限，不得假设远端吊销状态已经同步。

### （二）联网复核

联网后应继续进行：设备与平台双向身份验证、证书链／有效期／吊销检查、设备证明、Profile 摘要与签名核对、平台和场景策略读取、时间同步质量、适配器健康、功能簇与角色匹配、法定／运营前置条件及场景授权。

在线链路恢复不能单独触发重新入池；必须重新核对自检、身份、能力、授权和健康状态。任何必要项为 `FAIL` 或 `UNKNOWN` 时，不得进入 `OPERATION_READY`。

### （三）检查证据

每项检查至少记录检查码、`PASS / FAIL / WARN`、发生时间、`boot_id`、Profile 摘要、证据来源和模拟标志。`WARN` 必须说明限制；`UNKNOWN` 不得按通过处理。公开模拟实现固定使用 `SIMULATED_UNTRUSTED` 和 `UNSIGNED_SIMULATION`。

## 六、门禁状态与功能池联动

Profile 和自检是门禁输入，不改变蓝本状态顺序：

```text
TECH_IDENTIFIED
  → CAPABILITY_VERIFIED
  → REGULATORY_READY
  → SCENE_AUTHORIZED
  → OPERATION_READY
```

任一要素失效可进入 `SUSPENDED` 或相应的受限状态。设备离线、授权回收、法定前置失效、自检失效或改作他用时，相关能力应从可调度功能池退出；恢复后重新核验，不仅凭心跳恢复入池。

本地避障、围栏、联锁和急停始终优先。降低即时危险的安全动作不得因等待云端评分、普通控制租约或业务审批而延迟。

## 七、设备类型与动态参数规则

1. 中台应提供 UAV、UGV、ROBOT_DOG、ROBOT、SERVICE_ROBOT、USV、UUV、INDOOR_ROBOT、INFRA 等基础类型，并允许扩展。
2. 每类声明标准动作、协同角色、必选参数、可选参数、参数类型、枚举范围、单位和默认值。
3. 自定义类型使用租户隔离的 `custom.<name>` 标识，不得覆盖已发布标准类型。
4. 新参数键采用小写 snake_case；类型支持 `string`、`number`、`boolean`、`enum`；未知参数应显式拒绝。
5. 参数名或内容涉及口令、令牌、秘密或私钥时拒绝进入 Profile。真实凭据通过受控秘密管理和身份协议交换。
6. 类型或参数变化须产生新版本，并重新执行受影响的自检、场景验证和授权复核。

## 八、可视化接入与协同调试流程

连接器控制台提供“接入与联调”六步向导：

| 步骤 | 操作者动作 | 系统产出 |
|---|---|---|
| 1. 设备类型 | 选择内置类型或新建自定义类型 | 动作、角色和动态参数定义 |
| 2. Profile 参数 | 填写实例、厂商、型号和必选／可选参数 | 可下载 Profile、SHA-256 摘要和接入会话 |
| 3. 启动自检 | 选择线上／离线模式，可注入读取、安全或时钟故障 | 逐项 PASS／FAIL／WARN 证据；失败阻断后续步骤 |
| 4. 连通验证 | 执行模拟适配器连接 | 拓扑、健康状态、实测处理耗时和模拟登记 |
| 5. 场景协同 | 选择 S1–S4 与 Profile 允许的角色 | 新设备探测事务、既有设备场景任务和终态证据 |
| 6. 准入与运行 | 查看门禁差距、下载证据包或进入指令工作台 | 模拟证据闭环及实机待办，不自动签发真实授权 |

当前参考 API 包括 `GET /onboarding/catalog`、`POST /onboarding/device-types`、`POST /onboarding/sessions`，以及会话下的 `self-check`、`connectivity`、`scenario-check`。完整北向定义见 `ousif-protocol-spec/openapi.yaml`。

## 九、新设备进入实际应用的 step-by-step 工作流

以下继承蓝本的接入六环节，并把 Profile 作为贯穿证据：

1. **备案与预注册**：提交厂商、型号、固件、设备定义、PICS／PIXIT、安全说明和凭证方案；平台建档并审核 Profile。预注册不等于运营许可。
2. **入网鉴权**：完成 mTLS、设备证明、证书与不可变标识绑定；通过后仅进入 `TECH_IDENTIFIED`。
3. **感知与发现**：注册带有效期的在线状态，使用 Keep Alive、遗嘱、应用心跳和安全链路联合判活；候选发现不授予控制权。
4. **握手与能力协商**：协商信封、Schema、功能簇、传输 Profile 和时间同步；读取实例 Profile，核对动作、性能、条件能力、法定前置和场景角色。
5. **日常通信与场景协同**：先在仿真／受控环境完成正负向测试，再进入现场；命令、遥测、事件使用统一契约，执行租约、幂等、两阶段回执、异常恢复和审计。
6. **退出与异常处置**：注销、迁址、退役、离线和失联按设备定义的最小风险策略处理；回收授权与预留，恢复后先校时、核对账本和状态，再补传与重新入池。

实际应用准入必须分别取得技术身份、能力、监管、场景和本次风险检查证据。任何界面上的“模拟已验证”不得转换为实机或生产结论。

## 十、一致性与验收要求

至少覆盖：完整正向 Profile、缺少本地安全项、未知动作、凭据字段、必选参数缺失、错误类型、非法枚举、过期时间、离线新增授权、未经自检连接、越界场景角色、跨租户访问、重启恢复和授权回收出池。

`ousif-protocol-spec` 的 `scripts/check-device-profile.mjs` 使用 JSON Schema Draft 2020-12 校验完整样例并执行负向用例；`ousif-connector-core/test/onboarding.test.js` 覆盖类型、会话、线上／离线、阻断、协同和持久化。浏览器验收还应实际点击六步流程并解析下载文件。

## 十一、CR-014 修改请求与准出条件

建议将本机制纳入 OUSIF-0 总体架构、OUSIF-1 消息与传输 Profile、OUSIF-2 设备定义／共性簇、OUSIF-3 安全与身份及 OUSIF-6 一致性认证的协同修订。

准出需完成：规范字段与 Schema 对齐、参考实现与测试同版、厂商和平台联合评审、线上／离线和吊销语义评审、至少一种真实设备类型的受控现场验证、中文与英文同步。未完成前保持“CR-014 候选”，不得写成已批准标准。

<!-- OUSIF-ENGLISH-SECTION -->
## Full English version

[Read the complete English translation](DEVICE_PROFILE_ONBOARDING.en.md). The Chinese document is the working source of truth; both language versions must be updated in the same change.
