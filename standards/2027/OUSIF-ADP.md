# 适配器开发与证据分级规范

| 项目 | 内容 |
| --- | --- |
| 工作稿编号 | OUSIF-WD-ADP-2027 |
| 英文名称 | Adapter development and evidence grading |
| 文件状态 | V0.1（会议审议稿） |
| 规划节点 | R27.1（2027 年 6月，规划目标） |
| 建议工作组 | WG-TEST 测试认证组 |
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

本文件规定 OUSIF 适配器的清单、SPI、协议映射、生命周期、版本绑定、异常处理、凭据隔离、证据分级、候选审核、打包和一致性测试要求。本文件适用于原生 OUSIF 设备接口、厂商协议适配器、边缘 Sidecar 和受控协议转发组件。本文件不要求厂商开放其商业秘密或私钥。

## 2 规范性引用文件

下列文件中的内容通过文中的规范性引用而构成本文件必不可少的条款。其中，注日期的引用文件，仅该日期对应的版本适用于本文件；不注日期的引用文件，其最新版本（包括所有的修改单）适用于本文件。本审议包内的工作稿引用用于同步评审，不表示其已预先发布。

| 文件编号 | 文件名称 |
| --- | --- |
| OUSIF-WD-0-2027 | 术语与总体架构（会议审议稿） |
| OUSIF-WD-1.1-2027 | 消息契约：统一信封与幂等（会议审议稿） |
| OUSIF-WD-1.2-2027 | 命令交互与控制租约（会议审议稿） |
| OUSIF-WD-1.3-2027 | MQTT over TLS 传输 Profile（会议审议稿） |
| OUSIF-WD-3.1-2027 | 安全与身份：证书与授权（会议审议稿） |


## 3 术语和定义

| 术语 | 英文 | 定义 |
| --- | --- | --- |
| 适配器 | Adapter | 在 OUSIF 统一契约与厂商或设备协议之间执行受控解析、映射、封装、连接和健康检查的组件。 |
| 候选适配器 | Candidate adapter | 已登记型号和映射需求但尚未完成审核，不具备连接和调度权限的适配器档案。 |
| 证据分级 | Evidence grading | 将模拟、厂商受理、设备终态、互操作和正式认证分开记录的规则。 |
| 映射版本 | Mapping version | 与厂商协议、设备型号、固件和字段语义绑定的版本化映射规则标识。 |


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

- 适配器生命周期宜覆盖注册、初始化、连接、健康检查、消息解析／封装、指令受理、断开和退出；每个阶段均应有明确失败语义。
- 新型号先形成 REVIEW_REQUIRED 候选记录，connect_enabled=false、dispatch_enabled=false；证据审核通过前不得进入连接或执行。
- AI 可生成候选映射和测试，但不应直接连接或控制真实设备；安全关键字段应人工复核。

## 6 功能与接口要求

每项要求均带稳定标识。“应／不应”表示要求，“宜”表示推荐，“可”表示允许；条件必选条款在其声明条件满足时适用。

| 要求编号 | 规范性要求 | 验证证据 |
| --- | --- | --- |
| OUSIF-ADP-REQ-001 | 适配器清单至少应声明 id、vendor、protocol、version、capabilities、actions、live 和 unsupported；live 默认为 false。 | 清单完整性与 live=false 默认检查 |
| OUSIF-ADP-REQ-002 | 解析和封装应绑定厂商协议版本、设备型号、固件和动作范围；不应虚构厂商方法、Topic、路径或兼容结论。 | 版本绑定、厂商引用与空值边界检查 |
| OUSIF-ADP-REQ-003 | 字段映射应明确类型、单位、枚举、空值、时间精度和转换方向；映射规则应进行语义化版本管理。 | 字段级映射表与 SemVer 记录 |
| OUSIF-ADP-REQ-004 | 厂商服务受理、模拟执行和设备物理终态应分别记录，不应将 result=0 或 accepted=true 自动转换为物理完成。 | 受理、模拟和设备结果的分层证据 |
| OUSIF-ADP-REQ-005 | 候选适配器未完成映射、安全、密钥和一致性评审前，应保持 REVIEW_REQUIRED 并禁止连接和控制。 | 候选状态机与连接／执行禁用测试 |
| OUSIF-ADP-REQ-006 | 凭据应通过受控秘密管理注入，不应进入清单、Profile、样例、日志、镜像层或 Git。 | 敏感信息扫描与镜像构建检查 |
| OUSIF-ADP-REQ-007 | 适配器失败、超时和不支持动作应显式返回；结果不明应进入对账，不应自动重试可能重复副作用的动作。 | 异常、超时、不支持动作和 UNKNOWN 测试 |
| OUSIF-ADP-REQ-008 | 发布包应对实际打包文件执行导入、健康检查和负向测试；仅在源码目录通过测试不得替代制品验收。 | 打包后 smoke、语法、依赖和制品测试 |
| OUSIF-ADP-REQ-009 | 适配器升级或协议映射变化应进行影响分析和回归；涉及安全或互操作的缺陷应按 A 档 CR 处理。 | 变更影响、回归与 CR 记录 |


## 7 数据字段与状态规则

| 字段 | 必备度／适用条件 | 语义要求 |
| --- | --- | --- |
| adapter_id / version | 必选 | 适配器稳定标识和版本。 |
| protocol / protocol_version | 必选 | 实际协议及版本，不以产品名称代替协议定义。 |
| actions / unsupported | 必选 | 支持动作和明确不支持项。 |
| vendor_mapping_status | 必选 | 厂商映射审核状态；未审核时不得暗示兼容。 |
| simulation / live | 必选 | 模拟和真实通道状态，两者均不得默认开启。 |
| evidence_type | 必选 | SIMULATED、VENDOR_ACCEPTANCE、DEVICE_RESULT 或其他分级证据。 |
| request_hash | 候选注册必选 | 候选型号与映射内容摘要，用于幂等和冲突检测。 |


## 8 安全、合规与证据边界

- 模拟证据、厂商服务受理、设备执行终态、跨实现互操作和正式认证应分别记录，不应合并为单一“成功”结论。
- AI 可用于协议理解、候选映射和测试生成，不应直接控制真实设备；设备本地安全面和人工接管优先。
- 涉及法定许可、公共安全、个人信息、保险责任或赔付的内容，应由相应专业方复核，不由接口自动决定。

## 9 一致性与测试

测试证据应记录要求编号、用例编号、环境、输入、预期与实际结果、操作员、时间及软件或契约版本。预期拒绝属于负向测试；FAIL、UNKNOWN 或证据缺失不得按 PASS 处理。

| 用例编号 | 测试方法 | 覆盖要求 |
| --- | --- | --- |
| OUSIF-ADP-T01 | 加载每个适配器并检查清单、live=false、支持动作和不支持项。 | OUSIF-ADP-REQ-001 |
| OUSIF-ADP-T02 | 输入类型错误、单位错误、未知枚举、非法 Topic 和过期命令，检查显式拒绝。 | OUSIF-ADP-REQ-003、OUSIF-ADP-REQ-007 |
| OUSIF-ADP-T03 | 注册候选型号并尝试连接或控制，验证保持 REVIEW_REQUIRED 且两者均禁用。 | OUSIF-ADP-REQ-005 |
| OUSIF-ADP-T04 | 从构建目录而非源码目录导入并健康检查，扫描镜像和 Git 中凭据。 | OUSIF-ADP-REQ-006、OUSIF-ADP-REQ-008 |


## 附录 A（规范性）实现能力声明（PICS）

实现方应逐项声明适用要求或设备角色。M 表示必选，C 表示条件必选。未支持或不适用的声明应记录理由，不得计入已实现能力。

| PICS 编号 | 声明内容 | 必备度 |
| --- | --- | --- |
| PICS-OUSIF-ADP-REQ-001 | 适配器清单至少应声明 id、vendor、protocol、version、capabilities、actions、live 和 unsupported；live 默认为 false。 | M |
| PICS-OUSIF-ADP-REQ-002 | 解析和封装应绑定厂商协议版本、设备型号、固件和动作范围；不应虚构厂商方法、Topic、路径或兼容结论。 | M |
| PICS-OUSIF-ADP-REQ-003 | 字段映射应明确类型、单位、枚举、空值、时间精度和转换方向；映射规则应进行语义化版本管理。 | M |
| PICS-OUSIF-ADP-REQ-004 | 厂商服务受理、模拟执行和设备物理终态应分别记录，不应将 result=0 或 accepted=true 自动转换为物理完成。 | M |
| PICS-OUSIF-ADP-REQ-005 | 候选适配器未完成映射、安全、密钥和一致性评审前，应保持 REVIEW_REQUIRED 并禁止连接和控制。 | M |
| PICS-OUSIF-ADP-REQ-006 | 凭据应通过受控秘密管理注入，不应进入清单、Profile、样例、日志、镜像层或 Git。 | M |
| PICS-OUSIF-ADP-REQ-007 | 适配器失败、超时和不支持动作应显式返回；结果不明应进入对账，不应自动重试可能重复副作用的动作。 | M |
| PICS-OUSIF-ADP-REQ-008 | 发布包应对实际打包文件执行导入、健康检查和负向测试；仅在源码目录通过测试不得替代制品验收。 | M |
| PICS-OUSIF-ADP-REQ-009 | 适配器升级或协议映射变化应进行影响分析和回归；涉及安全或互操作的缺陷应按 A 档 CR 处理。 | M |


## 附录 B（资料性）蓝本与工程证据对照

| 项目 | 记录 |
| --- | --- |
| 蓝本来源 | 指定蓝本表 4-1 第 5 项；CR-004、CR-006、CR-007、CR-012、CR-015 |
| 对应实现 | ousif-connector-core/src/adapters.js、ousif-adapter-dji、ousif-adapter-ugv、ousif-adapter-robot；当前为模拟适配器证据 |
| 证据边界 | 按记录为软件、模拟或规划证据，不构成实机兼容、生产安全或正式认证结论。 |
| 首要蓝本 | 《03-OUSIF标准体系立项总清单》V1.0；工作副本 SHA-256：791ffd2b06ddd6baf0c665b6b5afbbbb59cf88fa60ea352e63f9721f407ef65d |
