# 共性基础簇规范（C-07～C-12）

| 项目 | 内容 |
| --- | --- |
| 工作稿编号 | OUSIF-WD-2.2-2027 |
| 英文名称 | Common capability clusters (C-07 to C-12) |
| 文件状态 | V0.1（会议审议稿） |
| 规划节点 | R27.2（2027 年 9月评审、12 月发布，规划目标） |
| 建议工作组 | WG-CORE 核心协议组 |
| 提出与统筹 | 深圳市中安无人系统研究院（USYS Research） |
| 归口单位 | 由依法具备团体标准发布资格的社会团体确认 |
| 编制日期 | 2026-12-07 |


[完整英文版](OUSIF-2.2.en.md)

> 本文件为会议审议稿，不是已批准或已发布标准。正式团体标准编号由归口单位按管理规定分配，本工作稿编号不作为正式编号。

## 前言

本文件按照 GB/T 1.1—2020《标准化工作导则 第 1 部分：标准化文件的结构和起草规则》的规定起草。规范标准的条款组织同时参照 GB/T 20001.5—2017《标准编写规则 第 5 部分：规范标准》。

请注意本文件的某些内容可能涉及专利。本文件的发布机构不承担识别专利的责任。

本文件由深圳市中安无人系统研究院提出并统筹。归口单位由依法具备团体标准发布资格的社会团体确认。起草单位和主要起草人由正式编制任务书及参编确认文件确定。

本文件为会议审议稿，不是已批准立项文件、正式团体标准、生产认证、实机兼容声明或法律意见。

## 1 范围

本文件规定 C-07 媒体回传、C-08 载荷管理、C-09 远程维护、C-10 时间同步、C-11 运行治理和 C-12 设施联动的命令、属性、事件、适用条件及测试要求。本文件适用于具备媒体、载荷、远程维护、时间同步、运行治理或设施联动能力的设备。各簇应按能力声明裁剪，不应要求所有设备无条件实现全部簇。

## 2 规范性引用文件

下列文件中的内容通过文中的规范性引用而构成本文件必不可少的条款。其中，注日期的引用文件，仅该日期对应的版本适用于本文件；不注日期的引用文件，其最新版本（包括所有的修改单）适用于本文件。本审议包内的工作稿引用用于同步评审，不表示其已预先发布。

| 文件编号 | 文件名称 |
| --- | --- |
| OUSIF-WD-0-2027 | 术语与总体架构（会议审议稿） |
| OUSIF-WD-1.1-2027 | 消息契约：统一信封与幂等（会议审议稿） |
| OUSIF-WD-1.2-2027 | 命令交互与控制租约（会议审议稿） |
| OUSIF-WD-3.2-2027 | 数据分级与法定作业门禁（会议审议稿） |
| GB/T 28181-2022 | 公共安全视频监控联网系统信息传输、交换、控制技术要求 |


## 3 术语和定义

| 术语 | 英文 | 定义 |
| --- | --- | --- |
| 媒体回传簇 | Media return cluster | C-07，协商音视频、图片的旁路通道、元数据和访问授权的功能簇。 |
| 载荷管理簇 | Payload management cluster | C-08，抽象云台、喊话器、货舱门及其他受控载荷的功能簇。 |
| 远程维护簇 | Remote maintenance cluster | C-09，覆盖参数配置、日志读取和固件升级的功能簇。 |
| 时间同步簇 | Time synchronization cluster | C-10，提供时间基准、同步质量、最后同步时刻和误差估计的功能簇。 |
| 运行治理簇 | Operational governance cluster | C-11，承载运行门禁、合规引用和功能池状态的功能簇。 |
| 设施联动簇 | Facility interaction cluster | C-12，覆盖自动机场、接驳柜、道闸和场站等设施的联动抽象。 |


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

- 媒体内容走受控旁路，OUSIF 主通道只承载协商、元数据和短时授权；媒体可用性不等于公开访问权。
- 载荷和设施动作应绑定有效期、本地联锁、到位证据和审计；消防、人员侵入和应急释放等本地安全机制优先。
- 时间同步质量应作为证据元数据，不应把时间戳存在等同于时间可信。

## 6 功能与接口要求

每项要求均带稳定标识。“应／不应”表示要求，“宜”表示推荐，“可”表示允许；条件必选条款在其声明条件满足时适用。

| 要求编号 | 规范性要求 | 验证证据 |
| --- | --- | --- |
| OUSIF-2.2-REQ-001 | C-07 应声明媒体 Profile、编码、访问目的、短时授权和有效期；不应在主通道传长期裸流地址或不必要的个人信息。 | 功能簇 Schema、接口响应、审计与测试记录 / Cluster Schema, API response, audit and test record |
| OUSIF-2.2-REQ-002 | C-08 载荷动作应校验设备能力、授权、前置状态和本地安全；开舱、喊话和云台动作应分别返回受理与终态。 | 功能簇 Schema、接口响应、审计与测试记录 / Cluster Schema, API response, audit and test record |
| OUSIF-2.2-REQ-003 | C-09 远程参数或固件变更应具备独立授权、版本兼容、完整性／签名验证、失败回退和变更后复核。 | 功能簇 Schema、接口响应、审计与测试记录 / Cluster Schema, API response, audit and test record |
| OUSIF-2.2-REQ-004 | C-10 应记录时钟源、最后同步时刻、估计误差和质量状态；误差超过 Profile 门限时不得执行依赖精确时间的协同动作。 | 功能簇 Schema、接口响应、审计与测试记录 / Cluster Schema, API response, audit and test record |
| OUSIF-2.2-REQ-005 | C-11 应同步门禁状态、法定引用、有效期和功能池状态；必要项失效时应退出相关调度能力，恢复后重新核验。 | 功能簇 Schema、接口响应、审计与测试记录 / Cluster Schema, API response, audit and test record |
| OUSIF-2.2-REQ-006 | C-12 设施联动应使用 facility_action_request 和独立完成证据，绑定预约、有效期和本地联锁；到期未执行请求应取消，不应事后执行。 | 功能簇 Schema、接口响应、审计与测试记录 / Cluster Schema, API response, audit and test record |
| OUSIF-2.2-REQ-007 | 应急释放和降低即时危险的本地动作应优先于普通业务联动；事后应保留安全事件和业务关联记录。 | 功能簇 Schema、接口响应、审计与测试记录 / Cluster Schema, API response, audit and test record |
| OUSIF-2.2-REQ-008 | C-07～C-12 的 PICS 应分别声明适用角色和条件；没有传感器、载荷或设施能力的设备不应伪造对应观测或完成证据。 | 功能簇 Schema、接口响应、审计与测试记录 / Cluster Schema, API response, audit and test record |


## 7 数据字段与状态规则

| 字段 | 必备度／适用条件 | 语义要求 |
| --- | --- | --- |
| media_profile | C-07 条件必选 / Conditional for C-07 | 旁路协议、编码、元数据和访问策略。 |
| payload_type / interlock_state | C-08 条件必选 / Conditional for C-08 | 载荷类型和当前联锁状态。 |
| package_digest / signature_state | C-09 条件必选 / Conditional for C-09 | 维护包摘要、签名状态和回退版本。 |
| clock_source / last_sync / estimated_error | C-10 必选 / Mandatory for C-10 | 时钟源、最后同步时刻和估计误差。 |
| gate_state / evidence_ref / valid_until | C-11 必选 / Mandatory for C-11 | 门禁状态、证据引用和有效期。 |
| facility_action_request / action_evidence | C-12 必选 / Mandatory for C-12 | 设施动作请求和独立到位／完成证据。 |


## 8 安全、合规与证据边界

- 模拟证据、厂商服务受理、设备执行终态、跨实现互操作和正式认证应分别记录，不应合并为单一“成功”结论。
- AI 可用于协议理解、候选映射和测试生成，不应直接控制真实设备；设备本地安全面和人工接管优先。
- 涉及法定许可、公共安全、个人信息、保险责任或赔付的内容，应由相应专业方复核，不由接口自动决定。

## 9 一致性与测试

测试证据应记录要求编号、用例编号、环境、输入、预期与实际结果、操作员、时间及软件或契约版本。预期拒绝属于负向测试；FAIL、UNKNOWN 或证据缺失不得按 PASS 处理。

| 用例编号 | 测试方法 | 覆盖要求 |
| --- | --- | --- |
| OUSIF-2.2-T01 | 验证媒体旁路和短时授权，检查长期裸流地址被拒绝。 | OUSIF-2.2-REQ-001 |
| OUSIF-2.2-T02 | 模拟固件包签名错误、版本冲突和升级失败，检查拒绝或回退并复核。 | OUSIF-2.2-REQ-003 |
| OUSIF-2.2-T03 | 模拟时钟误差超限、门禁过期和恢复，检查协同拒绝、出池和重新核验。 | OUSIF-2.2-REQ-004、OUSIF-2.2-REQ-005 |
| OUSIF-2.2-T04 | 模拟设施请求到期和应急释放，检查普通请求取消且本地安全优先。 | OUSIF-2.2-REQ-006、OUSIF-2.2-REQ-007 |


## 附录 A（规范性）实现能力声明（PICS）

实现方应逐项声明适用要求或设备角色。M 表示必选，C 表示条件必选。未支持或不适用的声明应记录理由，不得计入已实现能力。

| PICS 编号 | 声明内容 | 必备度 |
| --- | --- | --- |
| PICS-OUSIF-2.2-REQ-001 | C-07 应声明媒体 Profile、编码、访问目的、短时授权和有效期；不应在主通道传长期裸流地址或不必要的个人信息。 | M |
| PICS-OUSIF-2.2-REQ-002 | C-08 载荷动作应校验设备能力、授权、前置状态和本地安全；开舱、喊话和云台动作应分别返回受理与终态。 | M |
| PICS-OUSIF-2.2-REQ-003 | C-09 远程参数或固件变更应具备独立授权、版本兼容、完整性／签名验证、失败回退和变更后复核。 | M |
| PICS-OUSIF-2.2-REQ-004 | C-10 应记录时钟源、最后同步时刻、估计误差和质量状态；误差超过 Profile 门限时不得执行依赖精确时间的协同动作。 | M |
| PICS-OUSIF-2.2-REQ-005 | C-11 应同步门禁状态、法定引用、有效期和功能池状态；必要项失效时应退出相关调度能力，恢复后重新核验。 | M |
| PICS-OUSIF-2.2-REQ-006 | C-12 设施联动应使用 facility_action_request 和独立完成证据，绑定预约、有效期和本地联锁；到期未执行请求应取消，不应事后执行。 | M |
| PICS-OUSIF-2.2-REQ-007 | 应急释放和降低即时危险的本地动作应优先于普通业务联动；事后应保留安全事件和业务关联记录。 | M |
| PICS-OUSIF-2.2-REQ-008 | C-07～C-12 的 PICS 应分别声明适用角色和条件；没有传感器、载荷或设施能力的设备不应伪造对应观测或完成证据。 | M |


## 附录 B（资料性）蓝本与工程证据对照

| 项目 | 记录 |
| --- | --- |
| 蓝本来源 | 指定蓝本表 3-1 第 7 行；C-07～C-12；CR-005、CR-014 |
| 对应实现 | ousif-protocol-spec 与场景分册；部分媒体、维护和设施能力为规划，未形成完整生产实现 |
| 证据边界 | 按记录为软件、模拟或规划证据，不构成实机兼容、生产安全或正式认证结论。 |
| 首要蓝本 | 《03-OUSIF标准体系立项总清单》V1.0；工作副本 SHA-256：791ffd2b06ddd6baf0c665b6b5afbbbb59cf88fa60ea352e63f9721f407ef65d |
