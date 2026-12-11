# CR-012：南向 Topic 目标形式与历史迁移

版本：V1.0（工程评审包）
日期：2026-12-06
缺陷等级：A（影响互联互通与控制路由）
状态：`REVIEW_CANDIDATE`，尚未取得 TSG／归口单位批准
目标 Release：R26.1 或 TSG 指定的最近可评审 Release
映射版本：`0.1.0-draft.0`
关联蓝本：《OUSIF 系统架构规划》《OUSIF 连接器中台建设方案》《OUSIF 开发集》《OUSIF 标准体系立项总清单》

## 一、问题描述

修订版蓝本确定南向目标 Topic 为：

```text
ousif/{tenant_id}/{device_type}/{device_id}/{message_type}/{direction}
```

既有运行站点和早期草案使用：

```text
ousif/v1/{tenant_id}/{device_id}/{channel}/{direction}
```

两种形式在版本位置、设备类型和消息类型命名上不一致。如果新实现直接双写，同一控制命令可能被两个消费者执行；如果直接替换，又可能破坏存量遥测、事件和结果回传。该问题涉及控制正确性与互联互通，按蓝本缺陷裁决规则列为 A 档。

## 二、变更目的

1. 以蓝本六段式作为新实现的唯一目标形式，不再从 Topic 中的 `v1` 推断协议版本。
2. 由设备注册档案与 Profile 共同确定 `device_type`，避免主题字段与注册信息相互矛盾。
3. 保留原消息的 `message_id`、`transaction_id`、`correlation_id`、序号、原始时间和签名，不因迁移制造新事务。
4. 通过显式映射、拒绝未知语义和正负向测试，使迁移可审查、可回放、可追责。
5. 在不改变当前在线路由的前提下，为后续灰度迁移提供可执行参考实现。

## 三、范围与非范围

### 范围内

- 历史六段式 Topic 的解析、登记校验和目标 Topic 生成。
- `telemetry`、`events`、`commands`、`results`、`status` 的确定性映射。
- 信封字段保留、注册状态校验、方向校验、命令过期检查和审计摘要。
- 正向、负向、确定性和无原报文修改测试。

### 不在本次范围

- 实际 MQTT Broker 发布、订阅切换或双写网关上线。
- 签名验签、权限授予、控制租约签发和设备动作执行；这些仍由既有安全与控制链路负责。
- `requests` 的业务语义归类；其可能属于不同请求 Profile，必须另行定义。
- `drc` 高频实时控制；必须另行完成安全 Profile、实机门禁和现场验证。
- 执行结果幂等账本的替代实现；本模块继续要求下游使用既有事务账本。

## 四、规范性修改要求

1. 新实现的南向 Topic **应**采用 `ousif/{tenant_id}/{device_type}/{device_id}/{message_type}/{direction}`。
2. 协议版本**应**由统一信封 `spec_version` 表达；缺失时**应拒绝**，不得从历史 Topic 的 `v1` 自动补写。
3. `device_type` **应**与设备注册档案及其 Profile 解析结果一致；设备须为 `ACTIVE`，并绑定明确的 `profile_id` 与 `profile_version`。
4. 历史 Topic 只**可**作为显式迁移输入；未知通道、通配符、空段、方向冲突、租户冲突和设备冲突**应拒绝**。
5. 迁移不得修改原信封。映射输出须附 `mapping_version`、映射摘要和信封摘要；摘要只用于完整性核对，不替代数字签名。
6. 控制命令**不得**向新旧 Topic 双写；过期命令不得路由；结果为 `UNKNOWN` 时不得自动重发。
7. 命令执行仍须使用下游幂等账本：同事务同载荷返回原结果，同事务异载荷拒绝；本参考映射器不替代该账本。
8. 本次参考实现只生成 `READ_ONLY` 或 `CONTROL_PREVIEW` 结果，`publication_allowed` 恒为 `false`。

## 五、通道映射表

| 历史 `channel` | 信封 `message_type` | 目标 `message_type` | 允许方向 | 路由模式 |
|---|---|---|---|---|
| `telemetry` | `TELEMETRY` | `telemetry` | `up` | `READ_ONLY` |
| `events` | `EVENT` | `event` | `up` | `READ_ONLY` |
| `commands` | `COMMAND` | `command` | `down` | `CONTROL_PREVIEW` |
| `results` | `COMMAND_RESULT` | `command_result` | `up` | `READ_ONLY` |
| `status` | `PROPERTY` | `property` | `up` | `READ_ONLY` |
| `requests` | 不猜测 | 不生成 | 不适用 | 拒绝：`CHANNEL_PROFILE_REQUIRED` |
| `drc` | 不猜测 | 不生成 | 不适用 | 拒绝：`DRC_SEPARATE_PROFILE_REQUIRED` |

示例：

```text
ousif/v1/city_demo/device-001/telemetry/up
→ ousif/city_demo/uav/device-001/telemetry/up

ousif/v1/city_demo/device-001/commands/down
→ ousif/city_demo/uav/device-001/command/down
```

第二个示例仅生成控制预演，不表示命令已发送、受理或执行。

## 六、参考映射流程

1. 校验历史 Topic 的段数、前缀、通配符、租户、设备和方向。
2. 读取设备注册档案，核对 `ACTIVE` 状态、Profile、设备类型和允许的 `spec_version`。
3. 查询版本化 `channel_map`；未登记或标记为 `REJECT` 的通道立即失败。
4. 检查原信封必填字段、消息类型、租户和方向对应的设备端点。
5. 对命令检查 `expires_at`；任何发布请求均超出本参考实现范围并拒绝。
6. 克隆但不修改原信封，生成目标 Topic、`mapping_digest` 与 `envelope_digest`。
7. 将结果交给后续评审或受控适配链；本模块自身不执行 I/O。

## 七、测试与证据

### 7.1 机器可读交付物

| 交付物 | 位置 | 用途 |
|---|---|---|
| 映射规则 | [`ousif-protocol-spec/mappings/cr012-topic-migration.json`](https://github.com/OUSIF-ose/ousif-protocol-spec/blob/main/mappings/cr012-topic-migration.json) | 冻结源／目标形式、通道、保留字段和控制策略 |
| 映射 Schema | [`schemas/topic-migration.schema.json`](https://github.com/OUSIF-ose/ousif-protocol-spec/blob/main/schemas/topic-migration.schema.json) | 校验映射文件结构和接受／拒绝规则 |
| 完整报文 | [`examples/cr012/messages.json`](https://github.com/OUSIF-ose/ousif-protocol-spec/blob/main/examples/cr012/messages.json) | 5 个正向完整信封及注册档案 |
| 正负向场景 | [`examples/cr012/cases.json`](https://github.com/OUSIF-ose/ousif-protocol-spec/blob/main/examples/cr012/cases.json) | 5 个正向＋18 个负向场景 |
| 参考映射器 | [`ousif-connector-core/src/topic-migration.js`](https://github.com/OUSIF-ose/ousif-connector-core/blob/main/packages/core/src/topic-migration.js) | 无 I/O 的确定性映射实现 |
| 核心单元测试 | [`test/topic-migration.test.js`](https://github.com/OUSIF-ose/ousif-connector-core/blob/main/packages/core/test/topic-migration.test.js) | 22 项新增核心测试 |
| 契约级测试 | [`ousif-conformance-suite/test/cr012-topic-migration.test.js`](https://github.com/OUSIF-ose/ousif-conformance-suite/blob/main/test/cr012-topic-migration.test.js) | 25 项测试，直接执行规范样例和通道覆盖检查 |

### 7.2 已执行结果

- 核心测试由 37 项增加至 **59 项**，全部通过；其中 CR-012 新增 **22 项**。
- CR-012 契约级测试 **25 项**全部通过，包含 23 个规范场景和 2 项覆盖／确定性检查。
- 跨仓库总回归达到 **111 项**：核心 59＋DJI 4＋配送 3＋机器人 20＋CR-012 契约级 25。
- 协议仓库独立检查确认映射 Schema 链接、5 份完整报文、23 个场景、字段保留和禁止发布规则。
- 测试证明纯映射行为，不构成 Broker 互操作、厂商实机兼容或生产安全认证证据。

### 7.3 负向覆盖

覆盖通配符、错误源形式、租户／设备／端点不一致、方向冲突、消息类型冲突、缺失或不支持的 `spec_version`、未知通道、`requests`、`drc`、过期命令、控制发布、Profile 类型冲突、非活动设备、缺失事务 ID 和错误段数。既有核心用例继续覆盖同事务同文返回、同键异文拒绝、旧租约拒绝和 `UNKNOWN` 对账。

## 八、灰度与回退原则

1. **评审阶段**：只运行本包中的纯函数和样例，不改变在线 Topic。
2. **只读验证阶段**：经 CR 批准后，可先对遥测／事件做 Shadow 映射，对账数量、顺序、摘要和原始时间。
3. **控制接入阶段**：须另行批准控制发布、持久化幂等账本、消费者去重、授权与现场安全证据；不得以本包测试直接放行。
4. **回退**：停止新映射实例并恢复原消费者配置；不得通过再次双写“补发”历史控制命令。未知结果先对账。

旧 Topic 的停用日期、适用 Profile 和最终迁移窗口由 TSG 在 Release 中明确；本报告不预设旧标准失效。

## 九、评审与追踪

| 评审项 | 当前证据 | 尚需决议 |
|---|---|---|
| 架构一致性 | 蓝本目标 Topic、`spec_version` 版本规则 | TSG 确认目标形式及适用 Release |
| 兼容性 | 映射规则、5 份完整报文、23 个场景 | 旧路由停用期限和厂商迁移窗口 |
| 安全与控制 | 禁止双写、默认预演、过期和异常拒绝 | 控制发布另行安全评审，不由本 CR 自动授权 |
| 文码同发 | 映射 Schema、参考实现、核心和契约级测试 | 正式正文生成与 Release 摘要绑定 |
| 标准状态 | 工程评审包已形成 | 尚未批准，不得对外表述为已发布标准 |

本 CR 可与标准总报告中的 CR-003／CR-004／CR-005 共用事务和证据要求，但不替代这些 CR 的独立审查。

<!-- OUSIF-ENGLISH-SECTION -->
## Full English version

[Read the complete English translation](CR-012_TOPIC_MIGRATION.en.md). The Chinese document is the working source of truth; both language versions must be updated in the same change.
