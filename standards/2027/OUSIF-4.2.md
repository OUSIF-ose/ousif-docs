# 协同与运行治理：SOL、时间域与 MRC

| 项目 | 内容 |
| --- | --- |
| 工作稿编号 | OUSIF-WD-4.2-2027 |
| 英文名称 | Coordination and operational governance: SOL, time domains and MRC |
| 文件状态 | V0.1（会议审议稿） |
| 规划节点 | R27.2（2027 年 12月，规划目标） |
| 建议工作组 | WG-APP 应用组 |
| 提出与统筹 | 深圳市中安无人系统研究院（USYS Research） |
| 归口单位 | 由依法具备团体标准发布资格的社会团体确认 |
| 编制日期 | 2026-12-07 |


> 本文件为会议审议稿，不是已批准或已发布标准。正式团体标准编号由归口单位按管理规定分配，本工作稿编号不作为正式编号。

## 前言

本文件按照 GB/T 1.1—2020《标准化工作导则 第 1 部分：标准化文件的结构和起草规则》的规定起草。规范标准的条款组织同时参照 GB/T 20001.5—2017《标准编写规则 第 5 部分：规范标准》。

请注意本文件的某些内容可能涉及专利。本文件的发布机构不承担识别专利的责任。

本文件由深圳市中安无人系统研究院提出并统筹。归口单位由依法具备团体标准发布资格的社会团体确认。起草单位和主要起草人由正式编制任务书及参编确认文件确定。

本文件为会议审议稿，不是已批准立项文件、正式团体标准、生产认证、实机兼容声明或法律意见。

## 1 范围

本文件规定场景运行等级（SOL）、全场时间域（FTD）、事件联动时间子域（ETS）、环境适用性评价（MRC-Profile／MRC-EAF）、到期处置和评价证据要求。本文件适用于需要统一运行等级、时间窗口和环境适用性管理的多设备协同。本文件中的 MRC 是运行输入评价，不是设备安全认证或行政许可。

## 2 规范性引用文件

下列文件中的内容通过文中的规范性引用而构成本文件必不可少的条款。其中，注日期的引用文件，仅该日期对应的版本适用于本文件；不注日期的引用文件，其最新版本（包括所有的修改单）适用于本文件。本审议包内的工作稿引用用于同步评审，不表示其已预先发布。

| 文件编号 | 文件名称 |
| --- | --- |
| OUSIF-WD-0-2027 | 术语与总体架构（会议审议稿） |
| OUSIF-WD-4.1-2027 | 协同与运行治理：协作域与租约仲裁（会议审议稿） |
| OUSIF-WD-3.2-2027 | 数据分级与法定作业门禁（会议审议稿） |


## 3 术语和定义

| 术语 | 英文 | 定义 |
| --- | --- | --- |
| 场景运行等级 | Scenario operation level (SOL) | 由场景风险、设备能力和运营策略确定的版本化运行约束等级。 |
| 全场时间域 | Full-scenario time domain (FTD) | 对场景内任务、授权和事件统一限定起止时间及版本的时间边界。 |
| 事件联动时间子域 | Event-linked time subdomain (ETS) | 在全场时间域内针对特定活动或事件划分的联动时间边界。 |
| 环境适用性评价 | Mission readiness and environmental compatibility evaluation (MRC) | 对指定设备、任务和环境输入进行版本化适用性分析的过程。 |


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

- SOL、FTD、ETS 和 MRC 均应有标识、版本、来源、有效期和状态；任何时间窗口到期不应导致危险动作自动继续。
- ETS 应关联所属 FTD；设备、任务包、授权和提交令牌应明确绑定适用时间域。
- MRC-Profile 应声明输入、来源、质量和适用范围；MRC-EAF 应保留规则版本、因子、结果和人工复核。

## 6 功能与接口要求

每项要求均带稳定标识。“应／不应”表示要求，“宜”表示推荐，“可”表示允许；条件必选条款在其声明条件满足时适用。

| 要求编号 | 规范性要求 | 验证证据 |
| --- | --- | --- |
| OUSIF-4.2-REQ-001 | SOL 发布或变更应包含等级、版本、适用范围、生效／失效时间和签发主体；设备应回读实际生效版本。 | 功能簇 Schema、接口响应、审计与测试记录 / Cluster Schema, API response, audit and test record |
| OUSIF-4.2-REQ-002 | FTD 与 ETS 应使用明确时间源、起止时间和版本；到期或失效时应阻止新任务启动，并按预案完成安全收尾。 | 功能簇 Schema、接口响应、审计与测试记录 / Cluster Schema, API response, audit and test record |
| OUSIF-4.2-REQ-003 | 错过提交截止、令牌失效或时间域不匹配的协同动作不得启动；已执行任务应按批准的安全分支处置。 | 功能簇 Schema、接口响应、审计与测试记录 / Cluster Schema, API response, audit and test record |
| OUSIF-4.2-REQ-004 | MRC 输入应包含环境观测来源、观测时间、质量、不确定度和适用区域；缺少必要输入时结果应为 UNKNOWN 而非默认适合。 | 功能簇 Schema、接口响应、审计与测试记录 / Cluster Schema, API response, audit and test record |
| OUSIF-4.2-REQ-005 | MRC-EAF 应记录 rule_id、rule_version、因子、评价结果、适用范围和人工复核，不应自动形成安全认证或作业许可。 | 功能簇 Schema、接口响应、审计与测试记录 / Cluster Schema, API response, audit and test record |
| OUSIF-4.2-REQ-006 | 时间同步误差超过 Profile 门限或时间质量不可判定时，不应执行依赖精确同步的动作。 | 功能簇 Schema、接口响应、审计与测试记录 / Cluster Schema, API response, audit and test record |
| OUSIF-4.2-REQ-007 | SOL 降级、时间域到期和 MRC 不适用等事件应进入审计，并保留设备状态、任务结果和未完成项。 | 功能簇 Schema、接口响应、审计与测试记录 / Cluster Schema, API response, audit and test record |
| OUSIF-4.2-REQ-008 | 蓝本中的时延、误差和可用性数值为工程目标时，不应直接作为通用合格阈值；正式门限应明确场景、测量方法、环境和容差。 | 功能簇 Schema、接口响应、审计与测试记录 / Cluster Schema, API response, audit and test record |


## 7 数据字段与状态规则

| 字段 | 必备度／适用条件 | 语义要求 |
| --- | --- | --- |
| sol_id / sol_version | SOL 必选 | 运行等级标识和版本。 |
| time_domain_id / domain_type | 时间域必选 | FTD 或 ETS 的标识和类型。 |
| valid_from / valid_to | 必选 | 明确起止时间及时间源。 |
| time_domain_version | 必选 | 任务、授权和提交令牌绑定的时间域版本。 |
| mrc_profile / input_quality | MRC 必选 | 环境输入、来源、质量和不确定度。 |
| rule_id / rule_version | 评价必选 | 评价规则及版本。 |
| human_review | 必选 | 人工复核状态，不将评价直接等同于许可。 |


## 8 安全、合规与证据边界

- 模拟证据、厂商服务受理、设备执行终态、跨实现互操作和正式认证应分别记录，不应合并为单一“成功”结论。
- AI 可用于协议理解、候选映射和测试生成，不应直接控制真实设备；设备本地安全面和人工接管优先。
- 涉及法定许可、公共安全、个人信息、保险责任或赔付的内容，应由相应专业方复核，不由接口自动决定。

## 9 一致性与测试

测试证据应记录要求编号、用例编号、环境、输入、预期与实际结果、操作员、时间及软件或契约版本。预期拒绝属于负向测试；FAIL、UNKNOWN 或证据缺失不得按 PASS 处理。

| 用例编号 | 测试方法 | 覆盖要求 |
| --- | --- | --- |
| OUSIF-4.2-T01 | 发布 SOL 并回读版本，验证过期或无效版本不能启动新任务。 | OUSIF-4.2-REQ-001、OUSIF-4.2-REQ-002 |
| OUSIF-4.2-T02 | 分别输入错过截止、错误时间域版本和失效令牌，检查动作不启动。 | OUSIF-4.2-REQ-003 |
| OUSIF-4.2-T03 | 缺少环境来源或质量不可判定时请求 MRC，结果应为 UNKNOWN。 | OUSIF-4.2-REQ-004、OUSIF-4.2-REQ-005 |
| OUSIF-4.2-T04 | 检查工程目标数值未被写成未经场景和测量方法支持的通用合格线。 | OUSIF-4.2-REQ-008 |


## 附录 A（规范性）实现能力声明（PICS）

实现方应逐项声明适用要求或设备角色。M 表示必选，C 表示条件必选。未支持或不适用的声明应记录理由，不得计入已实现能力。

| PICS 编号 | 声明内容 | 必备度 |
| --- | --- | --- |
| PICS-OUSIF-4.2-REQ-001 | SOL 发布或变更应包含等级、版本、适用范围、生效／失效时间和签发主体；设备应回读实际生效版本。 | M |
| PICS-OUSIF-4.2-REQ-002 | FTD 与 ETS 应使用明确时间源、起止时间和版本；到期或失效时应阻止新任务启动，并按预案完成安全收尾。 | M |
| PICS-OUSIF-4.2-REQ-003 | 错过提交截止、令牌失效或时间域不匹配的协同动作不得启动；已执行任务应按批准的安全分支处置。 | M |
| PICS-OUSIF-4.2-REQ-004 | MRC 输入应包含环境观测来源、观测时间、质量、不确定度和适用区域；缺少必要输入时结果应为 UNKNOWN 而非默认适合。 | M |
| PICS-OUSIF-4.2-REQ-005 | MRC-EAF 应记录 rule_id、rule_version、因子、评价结果、适用范围和人工复核，不应自动形成安全认证或作业许可。 | M |
| PICS-OUSIF-4.2-REQ-006 | 时间同步误差超过 Profile 门限或时间质量不可判定时，不应执行依赖精确同步的动作。 | M |
| PICS-OUSIF-4.2-REQ-007 | SOL 降级、时间域到期和 MRC 不适用等事件应进入审计，并保留设备状态、任务结果和未完成项。 | M |
| PICS-OUSIF-4.2-REQ-008 | 蓝本中的时延、误差和可用性数值为工程目标时，不应直接作为通用合格阈值；正式门限应明确场景、测量方法、环境和容差。 | M |


## 附录 B（资料性）蓝本与工程证据对照

| 项目 | 记录 |
| --- | --- |
| 蓝本来源 | 指定蓝本表 3-1 第 11 行；CR-015 |
| 对应实现 | OUSIF-4.2 目标设计；SOL／FTD／ETS／MRC 完整生产服务尚未实现，不作为当前软件能力声明 |
| 证据边界 | 按记录为软件、模拟或规划证据，不构成实机兼容、生产安全或正式认证结论。 |
| 首要蓝本 | 《03-OUSIF标准体系立项总清单》V1.0；工作副本 SHA-256：791ffd2b06ddd6baf0c665b6b5afbbbb59cf88fa60ea352e63f9721f407ef65d |
