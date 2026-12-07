# 命令交互与控制租约

| 项目 | 内容 |
| --- | --- |
| 工作稿编号 | OUSIF-WD-1.2-2027 |
| 英文名称 | Command interaction and control leases |
| 文件状态 | V0.1（会议审议稿） |
| 规划节点 | R27.1（2027 年 6月，规划目标） |
| 建议工作组 | WG-CORE 核心协议组 |
| 提出与统筹 | 深圳市中安无人系统研究院（USYS Research） |
| 归口单位 | 由依法具备团体标准发布资格的社会团体确认 |
| 编制日期 | 2026-12-07 |


[完整英文版](OUSIF-1.2.en.md)

> 本文件为会议审议稿，不是已批准或已发布标准。正式团体标准编号由归口单位按管理规定分配，本工作稿编号不作为正式编号。

## 前言

本文件按照 GB/T 1.1—2020《标准化工作导则 第 1 部分：标准化文件的结构和起草规则》的规定起草。规范标准的条款组织同时参照 GB/T 20001.5—2017《标准编写规则 第 5 部分：规范标准》。

请注意本文件的某些内容可能涉及专利。本文件的发布机构不承担识别专利的责任。

本文件由深圳市中安无人系统研究院提出并统筹。归口单位由依法具备团体标准发布资格的社会团体确认。起草单位和主要起草人由正式编制任务书及参编确认文件确定。

本文件为会议审议稿，不是已批准立项文件、正式团体标准、生产认证、实机兼容声明或法律意见。

## 1 范围

本文件规定命令受理、执行结果、长时任务状态机、控制租约、代次、有效期、续期、释放、抢占、结果不明和人工接管的要求。本文件适用于具有远程任务或运动控制能力的无人系统设备。本文件不替代设备本地避障、急停和安全联锁。

## 2 规范性引用文件

下列文件中的内容通过文中的规范性引用而构成本文件必不可少的条款。其中，注日期的引用文件，仅该日期对应的版本适用于本文件；不注日期的引用文件，其最新版本（包括所有的修改单）适用于本文件。本审议包内的工作稿引用用于同步评审，不表示其已预先发布。

| 文件编号 | 文件名称 |
| --- | --- |
| OUSIF-WD-0-2027 | 术语与总体架构（会议审议稿） |
| OUSIF-WD-1.1-2027 | 消息契约：统一信封与幂等（会议审议稿） |
| T/SSCIA 001-2023 | 开放式无人系统接口协议指令集（第一阶段） |


## 3 术语和定义

| 术语 | 英文 | 定义 |
| --- | --- | --- |
| 控制租约 | Control lease | 在限定的设备、主体、作用域和有效期内授予控制资格的版本化记录。 |
| 租约代次 | Lease generation | 用于识别设备控制权历史次序的单调递增编号。 |
| 两阶段命令 | Two-phase command | 分别提供受理证据和执行结果证据的命令交互方式。 |
| 人工接管 | Human takeover | 经授权的现场或远程人员接管设备控制，使普通自动控制让位于安全处置的过程。 |


## 4 缩略语与中英文标识

规范字段、状态标识和工作稿编号在中英文版本中保持稳定。中文为审议工作源文，中英文版本应同步修改，不应只更新一种语言。

| 缩略语 / Abbreviation | 英文全称 / English full name |
| --- | --- |
| OUSIF | Open Unmanned Systems Interconnection Framework / Open Unmanned Systems Interface Framework |
| API | Application Programming Interface |
| JSON | JavaScript Object Notation |
| MQTT | Message Queuing Telemetry Transport |
| TLS | Transport Layer Security |
| PICS | Protocol Implementation Conformance Statement |
| PIXIT | Protocol Implementation eXtra Information for Testing |


## 5 对象与角色模型

- 同一可控设备在同一时刻应仅有一个有效普通运动控制租约；安全停止不受普通租约阻塞，但仍需身份和审计。
- 命令生命周期应区分创建、受理、执行、暂停、取消、终态和结果不明；终态不应被普通修改命令复活。

## 6 功能与接口要求

每项要求均带稳定标识。“应／不应”表示要求，“宜”表示推荐，“可”表示允许；条件必选条款在其声明条件满足时适用。

| 要求编号 | 规范性要求 | 验证证据 |
| --- | --- | --- |
| OUSIF-1.2-REQ-001 | 控制动作应校验设备门禁、动作能力、授权、有效期和当前租约；任一必要项失效时不应下发。 | 契约校验、接口响应与审计记录 / Contract check, API response and audit record |
| OUSIF-1.2-REQ-002 | 租约应记录 lease_id、tenant_id、device_id、owner、generation、expires_at 和 scopes；旧代次命令应被拒绝。 | 契约校验、接口响应与审计记录 / Contract check, API response and audit record |
| OUSIF-1.2-REQ-003 | 租约续期、让渡、抢占和释放应保留操作者、原代次、新代次、原因与时间；抢占应具备独立授权。 | 契约校验、接口响应与审计记录 / Contract check, API response and audit record |
| OUSIF-1.2-REQ-004 | ACCEPTED 仅表示受理；SUCCEEDED、FAILED、CANCELLED、ABORTED、EXPIRED 等终态应由独立结果消息确认。 | 契约校验、接口响应与审计记录 / Contract check, API response and audit record |
| OUSIF-1.2-REQ-005 | 终态任务不应再次改变；仅允许与既有终态及结果完全一致的幂等读取。 | 契约校验、接口响应与审计记录 / Contract check, API response and audit record |
| OUSIF-1.2-REQ-006 | UNKNOWN 不应被自动改写为成功或失败；应保留相关租约和资源状态，完成核对后再处置。 | 契约校验、接口响应与审计记录 / Contract check, API response and audit record |
| OUSIF-1.2-REQ-007 | 暂停、恢复、取消和中止应进行状态前置检查与重新授权；已进入终态的任务不应恢复执行。 | 契约校验、接口响应与审计记录 / Contract check, API response and audit record |
| OUSIF-1.2-REQ-008 | 安全停止和降低即时危险的动作不应等待普通控制租约或业务审批；本地安全面可选择更保守的最小风险状态。 | 契约校验、接口响应与审计记录 / Contract check, API response and audit record |


## 7 数据字段与状态规则

| 字段 | 必备度／适用条件 | 语义要求 |
| --- | --- | --- |
| lease_id | 必选 / Mandatory | 当前控制租约标识。 |
| generation | 必选 / Mandatory | 当前租约代次，用于拒绝旧控制上下文。 |
| owner | 必选 / Mandatory | 当前控制主体，不等同于设备制造商。 |
| expires_at | 必选 / Mandatory | 租约有效期，超过后不得继续普通控制。 |
| scopes | 必选 / Mandatory | 租约允许的动作范围。 |
| transaction_id | 必选 / Mandatory | 命令事务标识，与幂等键和结果关联。 |
| evidence_id | 条件必选 / Conditional | 独立结果证据的标识。 |


| 状态 | 语义 |
| --- | --- |
| CREATED / ACCEPTED | 已创建或已受理，不应据此声称执行完成。 |
| RUNNING / PAUSED / CANCELLING | 长时任务的非终态；需要独立状态与前置校验。 |
| SUCCEEDED / FAILED / CANCELLED / ABORTED / EXPIRED | 终态；不得由普通命令复活。 |
| UNKNOWN / REJECTED | 结果不明或明确拒绝，分别进入对账或拒绝审计。 |


## 8 安全、合规与证据边界

- 模拟证据、厂商服务受理、设备执行终态、跨实现互操作和正式认证应分别记录，不应合并为单一“成功”结论。
- AI 可用于协议理解、候选映射和测试生成，不应直接控制真实设备；设备本地安全面和人工接管优先。
- 涉及法定许可、公共安全、个人信息、保险责任或赔付的内容，应由相应专业方复核，不由接口自动决定。

## 9 一致性与测试

测试证据应记录要求编号、用例编号、环境、输入、预期与实际结果、操作员、时间及软件或契约版本。预期拒绝属于负向测试；FAIL、UNKNOWN 或证据缺失不得按 PASS 处理。

| 用例编号 | 测试方法 | 覆盖要求 |
| --- | --- | --- |
| OUSIF-1.2-T01 | 无租约、过期租约、旧代次租约和他人持有租约分别提交控制动作，均应拒绝。 | OUSIF-1.2-REQ-001、OUSIF-1.2-REQ-002 |
| OUSIF-1.2-T02 | 命令先返回 ACCEPTED，再提交独立终态；检查受理和终态分别留痕。 | OUSIF-1.2-REQ-004 |
| OUSIF-1.2-T03 | 尝试修改终态、恢复已取消任务和重放相同终态，验证前两者拒绝、最后者幂等。 | OUSIF-1.2-REQ-005、OUSIF-1.2-REQ-007 |
| OUSIF-1.2-T04 | 在普通控制租约被他人持有时发起安全停止，验证本地安全动作不被阻塞。 | OUSIF-1.2-REQ-008 |


## 附录 A（规范性）实现能力声明（PICS）

实现方应逐项声明适用要求或设备角色。M 表示必选，C 表示条件必选。未支持或不适用的声明应记录理由，不得计入已实现能力。

| PICS 编号 | 声明内容 | 必备度 |
| --- | --- | --- |
| PICS-OUSIF-1.2-REQ-001 | 控制动作应校验设备门禁、动作能力、授权、有效期和当前租约；任一必要项失效时不应下发。 | M |
| PICS-OUSIF-1.2-REQ-002 | 租约应记录 lease_id、tenant_id、device_id、owner、generation、expires_at 和 scopes；旧代次命令应被拒绝。 | M |
| PICS-OUSIF-1.2-REQ-003 | 租约续期、让渡、抢占和释放应保留操作者、原代次、新代次、原因与时间；抢占应具备独立授权。 | M |
| PICS-OUSIF-1.2-REQ-004 | ACCEPTED 仅表示受理；SUCCEEDED、FAILED、CANCELLED、ABORTED、EXPIRED 等终态应由独立结果消息确认。 | M |
| PICS-OUSIF-1.2-REQ-005 | 终态任务不应再次改变；仅允许与既有终态及结果完全一致的幂等读取。 | M |
| PICS-OUSIF-1.2-REQ-006 | UNKNOWN 不应被自动改写为成功或失败；应保留相关租约和资源状态，完成核对后再处置。 | M |
| PICS-OUSIF-1.2-REQ-007 | 暂停、恢复、取消和中止应进行状态前置检查与重新授权；已进入终态的任务不应恢复执行。 | M |
| PICS-OUSIF-1.2-REQ-008 | 安全停止和降低即时危险的动作不应等待普通控制租约或业务审批；本地安全面可选择更保守的最小风险状态。 | M |


## 附录 B（资料性）蓝本与工程证据对照

| 项目 | 记录 |
| --- | --- |
| 蓝本来源 | 指定蓝本表 3-1 第 4 行；GEN-CMD-001/002/003、GEN-CTL-001；CR-003、CR-005 |
| 对应实现 | ousif-connector-core/src/service.js、teleop.js；ousif-protocol-spec/ousif/v1/ousif_v1.proto；模拟实现 |
| 证据边界 | 按记录为软件、模拟或规划证据，不构成实机兼容、生产安全或正式认证结论。 |
| 首要蓝本 | 《03-OUSIF标准体系立项总清单》V1.0；工作副本 SHA-256：791ffd2b06ddd6baf0c665b6b5afbbbb59cf88fa60ea352e63f9721f407ef65d |
