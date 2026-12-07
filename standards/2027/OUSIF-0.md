# 术语与总体架构

| 项目 | 内容 |
| --- | --- |
| 工作稿编号 | OUSIF-WD-0-2027 |
| 英文名称 | Vocabulary and general architecture |
| 文件状态 | V0.1（会议审议稿） |
| 规划节点 | R27.1（2027 年 6月，规划目标） |
| 建议工作组 | WG-CORE 核心协议组 |
| 提出与统筹 | 深圳市中安无人系统研究院（USYS Research） |
| 归口单位 | 由依法具备团体标准发布资格的社会团体确认 |
| 编制日期 | 2026-12-07 |


[完整英文版](OUSIF-0.en.md)

> 本文件为会议审议稿，不是已批准或已发布标准。正式团体标准编号由归口单位按管理规定分配，本工作稿编号不作为正式编号。

## 前言

本文件按照 GB/T 1.1—2020《标准化工作导则 第 1 部分：标准化文件的结构和起草规则》的规定起草。规范标准的条款组织同时参照 GB/T 20001.5—2017《标准编写规则 第 5 部分：规范标准》。

请注意本文件的某些内容可能涉及专利。本文件的发布机构不承担识别专利的责任。

本文件由深圳市中安无人系统研究院提出并统筹。归口单位由依法具备团体标准发布资格的社会团体确认。起草单位和主要起草人由正式编制任务书及参编确认文件确定。

本文件为会议审议稿，不是已批准立项文件、正式团体标准、生产认证、实机兼容声明或法律意见。

## 1 范围

本文件规定 OUSIF 的双名口径、术语和定义、五级对象模型、功能簇、安全域、能力分级、总体架构及标准族之间的关系。本文件适用于 OUSIF 标准编制、设备定义、连接器实现、场景接入和一致性测试。本文件不规定具体行政许可以及设备本体的安全合格判定。

## 2 规范性引用文件

下列文件中的内容通过文中的规范性引用而构成本文件必不可少的条款。其中，注日期的引用文件，仅该日期对应的版本适用于本文件；不注日期的引用文件，其最新版本（包括所有的修改单）适用于本文件。本审议包内的工作稿引用用于同步评审，不表示其已预先发布。

| 文件编号 | 文件名称 |
| --- | --- |
| T/SZUIA 090-2025 | 全空间无人系统 术语和定义 |
| T/SSCIA 001-2023 | 开放式无人系统接口协议指令集（第一阶段） |


## 3 术语和定义

| 术语 | 英文 | 定义 |
| --- | --- | --- |
| 全空间无人系统 | All-space unmanned system | 由空中、地面、水域及其他空间中的无人设备、连接器、任务系统与配套设施构成的协同系统。 |
| 场景 | Scenario | 由业务目标、参与角色、区域、时间、法规前置条件和风险边界共同限定的应用环境。 |
| 设备定义 | Device definition | 某类设备在指定场景功能下应实现的功能簇、性能声明、安全域和证据要求的集合。 |
| 功能簇 | Capability cluster | 围绕同一能力主题组织的命令、属性和事件的版本化集合。 |
| 连接器中台 | Connector platform | 在任务系统与异构设备之间执行协议适配、语义映射、授权、控制事务和审计的基础设施。 |
| 设备实例 Profile | Device instance Profile | 描述单台设备实例身份、能力、性能、接口、协同、安全和自检信息的机器可读文件。 |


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

- 对象模型应按“场景→功能→设备类型→设备种类→设备定义”组织，不应以厂商型号替代场景功能。
- 功能簇应由命令、属性和事件三类要素组成；三级必备度为必选、条件必选和可选。
- 业务编排面、设备控制面和独立安全面应分别建模；独立安全面可否决业务与控制命令。
- 安全域划分为 SD-0 身份根域、SD-1 平台管理域、SD-2 场景运营域和 SD-3 设备接入域。跨域访问应经授权、转发并留痕。

## 6 功能与接口要求

每项要求均带稳定标识。“应／不应”表示要求，“宜”表示推荐，“可”表示允许；条件必选条款在其声明条件满足时适用。

| 要求编号 | 规范性要求 | 验证证据 |
| --- | --- | --- |
| OUSIF-0-REQ-001 | 体系中文名称应统一为“开放式无人系统接口标准体系”；系统互联侧使用 Open Unmanned Systems Interconnection Framework，产品接口侧使用 Open Unmanned Systems Interface Framework，论坛使用 Open Unmanned Systems Interface Forum。 | 中英文名称与术语检查 / Bilingual naming and terminology check |
| OUSIF-0-REQ-002 | 标准正文、Profile、Schema、参考实现和测试应使用同一五级对象模型，不应另设相互冲突的对象层次。 | 契约校验、接口响应与审计记录 / Contract check, API response and audit record |
| OUSIF-0-REQ-003 | 能力等级 Level 1–3、数据保护 L0–L3 和一致性认证 L1–L4 应分别建模，不应以同一个等级标识混指不同结论。 | 契约校验、接口响应与审计记录 / Contract check, API response and audit record |
| OUSIF-0-REQ-004 | 已发布 Profile 应冻结；新增能力应通过新版本或扩展包叠加，不应在原版本上静默追加要求。 | 契约校验、接口响应与审计记录 / Contract check, API response and audit record |
| OUSIF-0-REQ-005 | 法定许可、实名登记、运行识别、运营资质和责任保险等信息应以引用、状态、来源和有效期保存，不应由 OUSIF 重复代替法定程序。 | 契约校验、接口响应与审计记录 / Contract check, API response and audit record |
| OUSIF-0-REQ-006 | 设备自述、模拟结果和平台授权应分别标注，不应把设备自述或模拟结果写成正式认证。 | 契约校验、接口响应与审计记录 / Contract check, API response and audit record |
| OUSIF-0-REQ-007 | AI 可用于协议理解、候选映射、桩代码和测试生成，不应直接控制设备；安全关键控制字段应经人工复核。 | 契约校验、接口响应与审计记录 / Contract check, API response and audit record |
| OUSIF-0-REQ-008 | 标准族之间的新增、继承、替代、并行和弃用关系应有明确记录及迁移期限，不应长期保留无裁决的语义分叉。 | 契约校验、接口响应与审计记录 / Contract check, API response and audit record |


## 7 数据字段与状态规则

| 字段 | 必备度／适用条件 | 语义要求 |
| --- | --- | --- |
| scenario | 必选 / Mandatory | 场景边界、业务目标、参与角色与风险约束。 |
| function | 必选 / Mandatory | 从业务流程拆解的能力单元。 |
| device_type | 必选 / Mandatory | 支撑功能的设备大类。 |
| device_kind | 必选 / Mandatory | 设备类型的构型或用途细分。 |
| definition_id | 必选 / Mandatory | 设备定义的版本化稳定标识。 |
| profile_version | 必选 / Mandatory | 已冻结 Profile 或扩展包的版本。 |


## 8 安全、合规与证据边界

- 模拟证据、厂商服务受理、设备执行终态、跨实现互操作和正式认证应分别记录，不应合并为单一“成功”结论。
- AI 可用于协议理解、候选映射和测试生成，不应直接控制真实设备；设备本地安全面和人工接管优先。
- 涉及法定许可、公共安全、个人信息、保险责任或赔付的内容，应由相应专业方复核，不由接口自动决定。

## 9 一致性与测试

测试证据应记录要求编号、用例编号、环境、输入、预期与实际结果、操作员、时间及软件或契约版本。预期拒绝属于负向测试；FAIL、UNKNOWN 或证据缺失不得按 PASS 处理。

| 用例编号 | 测试方法 | 覆盖要求 |
| --- | --- | --- |
| OUSIF-0-T01 | 核对双名、五级对象模型和功能簇三要素在中英文材料中一致。 | OUSIF-0-REQ-001、OUSIF-0-REQ-002 |
| OUSIF-0-T02 | 输入混用能力、数据和认证等级的声明，检查系统拒绝或要求修正。 | OUSIF-0-REQ-003 |
| OUSIF-0-T03 | 对已冻结 Profile 追加动作，检查不得原地改变语义。 | OUSIF-0-REQ-004 |
| OUSIF-0-T04 | 输入仅有模拟证据的认证声明，检查不得形成已认证结论。 | OUSIF-0-REQ-006 |


## 附录 A（规范性）实现能力声明（PICS）

实现方应逐项声明适用要求或设备角色。M 表示必选，C 表示条件必选。未支持或不适用的声明应记录理由，不得计入已实现能力。

| PICS 编号 | 声明内容 | 必备度 |
| --- | --- | --- |
| PICS-OUSIF-0-REQ-001 | 体系中文名称应统一为“开放式无人系统接口标准体系”；系统互联侧使用 Open Unmanned Systems Interconnection Framework，产品接口侧使用 Open Unmanned Systems Interface Framework，论坛使用 Open Unmanned Systems Interface Forum。 | M |
| PICS-OUSIF-0-REQ-002 | 标准正文、Profile、Schema、参考实现和测试应使用同一五级对象模型，不应另设相互冲突的对象层次。 | M |
| PICS-OUSIF-0-REQ-003 | 能力等级 Level 1–3、数据保护 L0–L3 和一致性认证 L1–L4 应分别建模，不应以同一个等级标识混指不同结论。 | M |
| PICS-OUSIF-0-REQ-004 | 已发布 Profile 应冻结；新增能力应通过新版本或扩展包叠加，不应在原版本上静默追加要求。 | M |
| PICS-OUSIF-0-REQ-005 | 法定许可、实名登记、运行识别、运营资质和责任保险等信息应以引用、状态、来源和有效期保存，不应由 OUSIF 重复代替法定程序。 | M |
| PICS-OUSIF-0-REQ-006 | 设备自述、模拟结果和平台授权应分别标注，不应把设备自述或模拟结果写成正式认证。 | M |
| PICS-OUSIF-0-REQ-007 | AI 可用于协议理解、候选映射、桩代码和测试生成，不应直接控制设备；安全关键控制字段应经人工复核。 | M |
| PICS-OUSIF-0-REQ-008 | 标准族之间的新增、继承、替代、并行和弃用关系应有明确记录及迁移期限，不应长期保留无裁决的语义分叉。 | M |


## 附录 B（资料性）蓝本与工程证据对照

| 项目 | 记录 |
| --- | --- |
| 蓝本来源 | 指定蓝本表 3-1 第 2 行；CR-013；CR-014；CR-015 |
| 对应实现 | ousif-docs、ousif-protocol-spec；当前为文档与模拟契约证据 |
| 证据边界 | 按记录为软件、模拟或规划证据，不构成实机兼容、生产安全或正式认证结论。 |
| 首要蓝本 | 《03-OUSIF标准体系立项总清单》V1.0；工作副本 SHA-256：791ffd2b06ddd6baf0c665b6b5afbbbb59cf88fa60ea352e63f9721f407ef65d |
