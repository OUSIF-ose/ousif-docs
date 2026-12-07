# 共性基础簇规范（C-01～C-06）

| 项目 | 内容 |
| --- | --- |
| 工作稿编号 | OUSIF-WD-2.1-2027 |
| 英文名称 | Common capability clusters (C-01 to C-06) |
| 文件状态 | V0.1（会议审议稿） |
| 规划节点 | R27.2（2027 年 9月评审、12 月发布，规划目标） |
| 建议工作组 | WG-CORE 核心协议组 |
| 提出与统筹 | 深圳市中安无人系统研究院（USYS Research） |
| 归口单位 | 由依法具备团体标准发布资格的社会团体确认 |
| 编制日期 | 2026-12-07 |


[完整英文版](OUSIF-2.1.en.md)

> 本文件为会议审议稿，不是已批准或已发布标准。正式团体标准编号由归口单位按管理规定分配，本工作稿编号不作为正式编号。

## 前言

本文件按照 GB/T 1.1—2020《标准化工作导则 第 1 部分：标准化文件的结构和起草规则》的规定起草。规范标准的条款组织同时参照 GB/T 20001.5—2017《标准编写规则 第 5 部分：规范标准》。

请注意本文件的某些内容可能涉及专利。本文件的发布机构不承担识别专利的责任。

本文件由深圳市中安无人系统研究院提出并统筹。归口单位由依法具备团体标准发布资格的社会团体确认。起草单位和主要起草人由正式编制任务书及参编确认文件确定。

本文件为会议审议稿，不是已批准立项文件、正式团体标准、生产认证、实机兼容声明或法律意见。

## 1 范围

本文件规定 C-01 身份接入、C-02 状态遥测、C-03 定位导航、C-04 运动控制、C-05 任务管理和 C-06 告警事件的命令、属性、事件、必备程度及测试要求。本文件适用于各类无人系统及协同设施的共性能力定义。具体设备应按其功能、构型和风险裁剪，不应要求固定设施实现无意义的运动控制。

## 2 规范性引用文件

下列文件中的内容通过文中的规范性引用而构成本文件必不可少的条款。其中，注日期的引用文件，仅该日期对应的版本适用于本文件；不注日期的引用文件，其最新版本（包括所有的修改单）适用于本文件。本审议包内的工作稿引用用于同步评审，不表示其已预先发布。

| 文件编号 | 文件名称 |
| --- | --- |
| OUSIF-WD-0-2027 | 术语与总体架构（会议审议稿） |
| OUSIF-WD-1.1-2027 | 消息契约：统一信封与幂等（会议审议稿） |
| OUSIF-WD-1.2-2027 | 命令交互与控制租约（会议审议稿） |
| T/SSCIA 001-2023 | 开放式无人系统接口协议指令集（第一阶段） |


## 3 术语和定义

| 术语 | 英文 | 定义 |
| --- | --- | --- |
| 身份接入簇 | Identity access cluster | C-01，覆盖设备标识、证书、注册、注销和激活状态的功能簇。 |
| 状态遥测簇 | Status telemetry cluster | C-02，覆盖电量、健康、故障码和工作模式的功能簇。 |
| 定位导航簇 | Positioning and navigation cluster | C-03，覆盖位置、航迹、地理围栏及定位质量的功能簇。 |
| 运动控制簇 | Motion control cluster | C-04，覆盖启停、路径执行、速度和姿态控制的功能簇。 |
| 任务管理簇 | Task management cluster | C-05，覆盖任务下发、进度、暂停、取消和结果回执的功能簇。 |
| 告警事件簇 | Alarm event cluster | C-06，覆盖事件分类、上报、确认和处置跟踪的功能簇。 |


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

- 每个功能簇应分别声明命令、属性和事件，并标注必选、条件必选或可选；条件必选应有机器可判定的条件谓词。
- 同一字段的数据类型、单位、枚举、空值和时间精度应在 Schema、正文和测试中一致。
- 设备定义应列明实际勾选的簇及角色；声明某能力后，不应以私有协议绕过对应标准簇。

## 6 功能与接口要求

每项要求均带稳定标识。“应／不应”表示要求，“宜”表示推荐，“可”表示允许；条件必选条款在其声明条件满足时适用。

| 要求编号 | 规范性要求 | 验证证据 |
| --- | --- | --- |
| OUSIF-2.1-REQ-001 | C-01 应绑定设备、租户、身份和 Profile 摘要；注册或注销不应自动授予动作权限。 | 功能簇 Schema、接口响应、审计与测试记录 / Cluster Schema, API response, audit and test record |
| OUSIF-2.1-REQ-002 | C-02 遥测应携带 device_id、boot_id、sequence 和 observed_at；重复 message_id 应幂等处理，不应覆盖原始事件时间。 | 功能簇 Schema、接口响应、审计与测试记录 / Cluster Schema, API response, audit and test record |
| OUSIF-2.1-REQ-003 | C-03 位置应明确经纬度、高程、坐标／高程基准、观测时间和适用精度；缺少基准时不得作为精确调度依据。 | 功能簇 Schema、接口响应、审计与测试记录 / Cluster Schema, API response, audit and test record |
| OUSIF-2.1-REQ-004 | C-04 运动控制应受设备能力、授权、租约、有效期和本地安全约束；固定设施不应虚构运动控制能力。 | 功能簇 Schema、接口响应、审计与测试记录 / Cluster Schema, API response, audit and test record |
| OUSIF-2.1-REQ-005 | C-05 任务应使用事务标识、状态版本和独立结果；暂停、恢复、取消和中止应进行状态前置校验。 | 功能簇 Schema、接口响应、审计与测试记录 / Cluster Schema, API response, audit and test record |
| OUSIF-2.1-REQ-006 | C-06 事件应包含来源、发生时间、类型、严重度和处置状态；算法观测不应自动改写为违法、事故或责任结论。 | 功能簇 Schema、接口响应、审计与测试记录 / Cluster Schema, API response, audit and test record |
| OUSIF-2.1-REQ-007 | 簇或字段变更应通过 CR 更新 Schema、正文、参考实现和测试；未知字段不得静默改变既有语义。 | 功能簇 Schema、接口响应、审计与测试记录 / Cluster Schema, API response, audit and test record |
| OUSIF-2.1-REQ-008 | PICS 应逐项声明簇、角色、条件和版本；未声明或条件不满足的能力不得计入可调度能力水位。 | 功能簇 Schema、接口响应、审计与测试记录 / Cluster Schema, API response, audit and test record |


## 7 数据字段与状态规则

| 字段 | 必备度／适用条件 | 语义要求 |
| --- | --- | --- |
| cluster / cluster_version | 必选 / Mandatory | 功能簇标识和版本。 |
| requirement / condition | 必选 / Mandatory | 必备程度和条件谓词。 |
| device_id / tenant_id | 必选 / Mandatory | 设备与租户边界。 |
| boot_id / sequence | 状态与事件必选 / Mandatory for state and events | 启动周期和单调序号。 |
| observed_at / occurred_at | 必选 / Mandatory | 观测或事件发生时间，不使用发送时间覆盖。 |
| position | C-03 必选 / Mandatory for C-03 | 位置、基准、精度和观测时间。 |
| capability status | 必选 / Mandatory | DECLARED、VERIFIED、UNSUPPORTED 或 WITHDRAWN 等受控状态。 |


## 8 安全、合规与证据边界

- 模拟证据、厂商服务受理、设备执行终态、跨实现互操作和正式认证应分别记录，不应合并为单一“成功”结论。
- AI 可用于协议理解、候选映射和测试生成，不应直接控制真实设备；设备本地安全面和人工接管优先。
- 涉及法定许可、公共安全、个人信息、保险责任或赔付的内容，应由相应专业方复核，不由接口自动决定。

## 9 一致性与测试

测试证据应记录要求编号、用例编号、环境、输入、预期与实际结果、操作员、时间及软件或契约版本。预期拒绝属于负向测试；FAIL、UNKNOWN 或证据缺失不得按 PASS 处理。

| 用例编号 | 测试方法 | 覆盖要求 |
| --- | --- | --- |
| OUSIF-2.1-T01 | 分别验证六个簇的正向消息，检查命令、属性、事件和 PICS 一致。 | OUSIF-2.1-REQ-001、OUSIF-2.1-REQ-008 |
| OUSIF-2.1-T02 | 输入重复遥测、缺少坐标基准、未知动作和错误字段类型，检查显式拒绝或隔离。 | OUSIF-2.1-REQ-002、OUSIF-2.1-REQ-003、OUSIF-2.1-REQ-007 |
| OUSIF-2.1-T03 | 固定设施声明运动控制或无租约运动，检查不得接受。 | OUSIF-2.1-REQ-004 |
| OUSIF-2.1-T04 | 将未复核算法观测提交为责任结论，检查只能保留原始观测和复核状态。 | OUSIF-2.1-REQ-006 |


## 附录 A（规范性）实现能力声明（PICS）

实现方应逐项声明适用要求或设备角色。M 表示必选，C 表示条件必选。未支持或不适用的声明应记录理由，不得计入已实现能力。

| PICS 编号 | 声明内容 | 必备度 |
| --- | --- | --- |
| PICS-OUSIF-2.1-REQ-001 | C-01 应绑定设备、租户、身份和 Profile 摘要；注册或注销不应自动授予动作权限。 | M |
| PICS-OUSIF-2.1-REQ-002 | C-02 遥测应携带 device_id、boot_id、sequence 和 observed_at；重复 message_id 应幂等处理，不应覆盖原始事件时间。 | M |
| PICS-OUSIF-2.1-REQ-003 | C-03 位置应明确经纬度、高程、坐标／高程基准、观测时间和适用精度；缺少基准时不得作为精确调度依据。 | M |
| PICS-OUSIF-2.1-REQ-004 | C-04 运动控制应受设备能力、授权、租约、有效期和本地安全约束；固定设施不应虚构运动控制能力。 | M |
| PICS-OUSIF-2.1-REQ-005 | C-05 任务应使用事务标识、状态版本和独立结果；暂停、恢复、取消和中止应进行状态前置校验。 | M |
| PICS-OUSIF-2.1-REQ-006 | C-06 事件应包含来源、发生时间、类型、严重度和处置状态；算法观测不应自动改写为违法、事故或责任结论。 | M |
| PICS-OUSIF-2.1-REQ-007 | 簇或字段变更应通过 CR 更新 Schema、正文、参考实现和测试；未知字段不得静默改变既有语义。 | M |
| PICS-OUSIF-2.1-REQ-008 | PICS 应逐项声明簇、角色、条件和版本；未声明或条件不满足的能力不得计入可调度能力水位。 | M |


## 附录 B（资料性）蓝本与工程证据对照

| 项目 | 记录 |
| --- | --- |
| 蓝本来源 | 指定蓝本表 3-1 第 6 行；C-01～C-06；CR-003、CR-004、CR-006、CR-014 |
| 对应实现 | ousif-protocol-spec/ousif/v1/ousif_v1.proto；ousif-connector-core/src/contract.js、onboarding.js、teleop.js；部分模拟实现 |
| 证据边界 | 按记录为软件、模拟或规划证据，不构成实机兼容、生产安全或正式认证结论。 |
| 首要蓝本 | 《03-OUSIF标准体系立项总清单》V1.0；工作副本 SHA-256：791ffd2b06ddd6baf0c665b6b5afbbbb59cf88fa60ea352e63f9721f407ef65d |
