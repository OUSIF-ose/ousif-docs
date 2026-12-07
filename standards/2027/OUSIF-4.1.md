# 协同与运行治理：协作域与租约仲裁

| 项目 | 内容 |
| --- | --- |
| 工作稿编号 | OUSIF-WD-4.1-2027 |
| 英文名称 | Coordination and operational governance: coordination domains and lease arbitration |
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

本文件规定协作域创建、成员、角色、受众、作业区域、授权、离线协同、控制租约仲裁、加入退出、恢复复核和协同审计要求。本文件适用于多台彼此陌生的无人系统设备经连接器中台开展在线或离线协同。本文件不授予设备间绕过平台或本地安全面的直接控制权。

## 2 规范性引用文件

下列文件中的内容通过文中的规范性引用而构成本文件必不可少的条款。其中，注日期的引用文件，仅该日期对应的版本适用于本文件；不注日期的引用文件，其最新版本（包括所有的修改单）适用于本文件。本审议包内的工作稿引用用于同步评审，不表示其已预先发布。

| 文件编号 | 文件名称 |
| --- | --- |
| OUSIF-WD-0-2027 | 术语与总体架构（会议审议稿） |
| OUSIF-WD-1.2-2027 | 命令交互与控制租约（会议审议稿） |
| OUSIF-WD-3.1-2027 | 安全与身份：证书与授权（会议审议稿） |
| OUSIF-WD-3.2-2027 | 数据分级与法定作业门禁（会议审议稿） |


## 3 术语和定义

| 术语 | 英文 | 定义 |
| --- | --- | --- |
| 协作域 | Coordination domain | 由场景、成员、角色、受众、区域、时间和授权共同限定的多设备协同边界。 |
| 协同成员 | Coordination member | 在协作域中绑定独立设备、角色、授权和操作员的参与方。 |
| 租约仲裁 | Lease arbitration | 对控制权获取、续期、让渡、抢占、释放和冲突进行授权与裁决的过程。 |
| 作业区域 | Work zone | 协同动作允许发生的区域及其坐标基准、边界和验证状态。 |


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

- 协作域至少包含 domain_id、scene_id、audience、work_zone、members、expires_at 和 offline_allowed。
- COMMANDER、PERFORMER、OBSERVER 等角色应与设备 Profile 和适配器声明共同约束动作；角色声明不得扩张设备实际能力。
- 共享业务授权不应省略每台设备的身份、会话、配额和审计；多入口共用额度应使用统一账本或受限单一受众。

## 6 功能与接口要求

每项要求均带稳定标识。“应／不应”表示要求，“宜”表示推荐，“可”表示允许；条件必选条款在其声明条件满足时适用。

| 要求编号 | 规范性要求 | 验证证据 |
| --- | --- | --- |
| OUSIF-4.1-REQ-001 | 协作域创建时应验证所有成员的设备身份、授权、角色、受众和有效期；缺少成员或绑定不一致不得创建。 | 功能簇 Schema、接口响应、审计与测试记录 / Cluster Schema, API response, audit and test record |
| OUSIF-4.1-REQ-002 | 协同执行前应逐设备校验动作白名单、角色和授权状态；任一成员失败时整次协同应 REJECTED，不应产生部分执行假象。 | 功能簇 Schema、接口响应、审计与测试记录 / Cluster Schema, API response, audit and test record |
| OUSIF-4.1-REQ-003 | 离线协同应满足授权有效期、最大离线时长、时钟误差、撤销缓存和防重放要求；CONNECTOR_RELAY 设备不得离线执行新业务。 | 功能簇 Schema、接口响应、审计与测试记录 / Cluster Schema, API response, audit and test record |
| OUSIF-4.1-REQ-004 | 作业区域应声明坐标基准、边界和验证状态；未完成实机或现场验证时应标记 verified_on_device=false。 | 功能簇 Schema、接口响应、审计与测试记录 / Cluster Schema, API response, audit and test record |
| OUSIF-4.1-REQ-005 | 控制租约应绑定设备、控制主体、代次、作用域和有效期；让渡或抢占后旧代次命令应被拒绝。 | 功能簇 Schema、接口响应、审计与测试记录 / Cluster Schema, API response, audit and test record |
| OUSIF-4.1-REQ-006 | 加入、退出、暂停和恢复协同应记录操作员、设备、原因、时间和影响；退出设备不得继续接收新协同动作。 | 功能簇 Schema、接口响应、审计与测试记录 / Cluster Schema, API response, audit and test record |
| OUSIF-4.1-REQ-007 | 恢复联网后应重新校验每台设备的授权与撤销状态并对账，不应把原离线证据直接转换为当前在线有效证据。 | 功能簇 Schema、接口响应、审计与测试记录 / Cluster Schema, API response, audit and test record |
| OUSIF-4.1-REQ-008 | 本地避障、围栏、急停和现场接管应优先；任何协同优化不得要求设备违反其最小风险状态。 | 功能簇 Schema、接口响应、审计与测试记录 / Cluster Schema, API response, audit and test record |


## 7 数据字段与状态规则

| 字段 | 必备度／适用条件 | 语义要求 |
| --- | --- | --- |
| domain_id / scene_id | 必选 | 协作域和场景的稳定标识。 |
| audience | 必选 | 协同授权受众，限制核验和使用范围。 |
| members[] | 必选 | 每个成员的设备、角色、授权和操作员。 |
| work_zone | 必选 | 作业区域、坐标基准和现场验证状态。 |
| offline_allowed | 必选 | 是否允许冻结策略内的离线协同。 |
| lease_generation | 控制时必选 | 当前控制权代次。 |
| receipt_id | 离线时必选 | 授权、启动周期和 nonce 的防重放记录标识。 |


## 8 安全、合规与证据边界

- 模拟证据、厂商服务受理、设备执行终态、跨实现互操作和正式认证应分别记录，不应合并为单一“成功”结论。
- AI 可用于协议理解、候选映射和测试生成，不应直接控制真实设备；设备本地安全面和人工接管优先。
- 涉及法定许可、公共安全、个人信息、保险责任或赔付的内容，应由相应专业方复核，不由接口自动决定。

## 9 一致性与测试

测试证据应记录要求编号、用例编号、环境、输入、预期与实际结果、操作员、时间及软件或契约版本。预期拒绝属于负向测试；FAIL、UNKNOWN 或证据缺失不得按 PASS 处理。

| 用例编号 | 测试方法 | 覆盖要求 |
| --- | --- | --- |
| OUSIF-4.1-T01 | 创建包含指挥者和执行者的协作域，并验证各自独立授权。 | OUSIF-4.1-REQ-001 |
| OUSIF-4.1-T02 | 分别模拟成员缺失、角色越权和授权撤销，整次协同均应拒绝。 | OUSIF-4.1-REQ-002 |
| OUSIF-4.1-T03 | 重放同一启动周期 nonce 或请求转发设备离线执行，检查拒绝。 | OUSIF-4.1-REQ-003 |
| OUSIF-4.1-T04 | 让渡控制权后发送旧代次命令，并验证恢复联网后逐台复核。 | OUSIF-4.1-REQ-005、OUSIF-4.1-REQ-007 |


## 附录 A（规范性）实现能力声明（PICS）

实现方应逐项声明适用要求或设备角色。M 表示必选，C 表示条件必选。未支持或不适用的声明应记录理由，不得计入已实现能力。

| PICS 编号 | 声明内容 | 必备度 |
| --- | --- | --- |
| PICS-OUSIF-4.1-REQ-001 | 协作域创建时应验证所有成员的设备身份、授权、角色、受众和有效期；缺少成员或绑定不一致不得创建。 | M |
| PICS-OUSIF-4.1-REQ-002 | 协同执行前应逐设备校验动作白名单、角色和授权状态；任一成员失败时整次协同应 REJECTED，不应产生部分执行假象。 | M |
| PICS-OUSIF-4.1-REQ-003 | 离线协同应满足授权有效期、最大离线时长、时钟误差、撤销缓存和防重放要求；CONNECTOR_RELAY 设备不得离线执行新业务。 | M |
| PICS-OUSIF-4.1-REQ-004 | 作业区域应声明坐标基准、边界和验证状态；未完成实机或现场验证时应标记 verified_on_device=false。 | M |
| PICS-OUSIF-4.1-REQ-005 | 控制租约应绑定设备、控制主体、代次、作用域和有效期；让渡或抢占后旧代次命令应被拒绝。 | M |
| PICS-OUSIF-4.1-REQ-006 | 加入、退出、暂停和恢复协同应记录操作员、设备、原因、时间和影响；退出设备不得继续接收新协同动作。 | M |
| PICS-OUSIF-4.1-REQ-007 | 恢复联网后应重新校验每台设备的授权与撤销状态并对账，不应把原离线证据直接转换为当前在线有效证据。 | M |
| PICS-OUSIF-4.1-REQ-008 | 本地避障、围栏、急停和现场接管应优先；任何协同优化不得要求设备违反其最小风险状态。 | M |


## 附录 B（资料性）蓝本与工程证据对照

| 项目 | 记录 |
| --- | --- |
| 蓝本来源 | 指定蓝本表 3-1 第 10 行及表 5-1 协作域建议；CR-005、CR-015 |
| 对应实现 | ousif-connector-core/src/authorization.js、service.js；当前为模拟协同域与租约证据 |
| 证据边界 | 按记录为软件、模拟或规划证据，不构成实机兼容、生产安全或正式认证结论。 |
| 首要蓝本 | 《03-OUSIF标准体系立项总清单》V1.0；工作副本 SHA-256：791ffd2b06ddd6baf0c665b6b5afbbbb59cf88fa60ea352e63f9721f407ef65d |
