# 消息契约：统一信封与幂等

| 项目 | 内容 |
| --- | --- |
| 工作稿编号 | OUSIF-WD-1.1-2027 |
| 英文名称 | Message contract: unified envelope and idempotency |
| 文件状态 | V0.1（会议审议稿） |
| 规划节点 | R27.1（2027 年 6月，规划目标） |
| 建议工作组 | WG-CORE 核心协议组 |
| 提出与统筹 | 深圳市中安无人系统研究院（USYS Research） |
| 归口单位 | 由依法具备团体标准发布资格的社会团体确认 |
| 编制日期 | 2026-12-07 |


[完整英文版](OUSIF-1.1.en.md)

> 本文件为会议审议稿，不是已批准或已发布标准。正式团体标准编号由归口单位按管理规定分配，本工作稿编号不作为正式编号。

## 前言

本文件按照 GB/T 1.1—2020《标准化工作导则 第 1 部分：标准化文件的结构和起草规则》的规定起草。规范标准的条款组织同时参照 GB/T 20001.5—2017《标准编写规则 第 5 部分：规范标准》。

请注意本文件的某些内容可能涉及专利。本文件的发布机构不承担识别专利的责任。

本文件由深圳市中安无人系统研究院提出并统筹。归口单位由依法具备团体标准发布资格的社会团体确认。起草单位和主要起草人由正式编制任务书及参编确认文件确定。

本文件为会议审议稿，不是已批准立项文件、正式团体标准、生产认证、实机兼容声明或法律意见。

## 1 范围

本文件规定 OUSIF 消息统一信封、标识、时间与过期、端点、序列、载荷、签名、幂等键、重试及结果关联要求。本文件适用于设备、连接器中台、任务系统和适配器之间的结构化消息交互。本文件不规定具体厂商私有字段的语义。

## 2 规范性引用文件

下列文件中的内容通过文中的规范性引用而构成本文件必不可少的条款。其中，注日期的引用文件，仅该日期对应的版本适用于本文件；不注日期的引用文件，其最新版本（包括所有的修改单）适用于本文件。本审议包内的工作稿引用用于同步评审，不表示其已预先发布。

| 文件编号 | 文件名称 |
| --- | --- |
| OUSIF-WD-0-2027 | 术语与总体架构（会议审议稿） |
| RFC 8259 | JavaScript 对象表示法（JSON）数据交换格式 |
| RFC 9110 | HTTP 语义 |
| T/SSCIA 001-2023 | 开放式无人系统接口协议指令集（第一阶段） |


## 3 术语和定义

| 术语 | 英文 | 定义 |
| --- | --- | --- |
| 统一信封 | Unified envelope | 承载消息身份、事务关联、端点、时间、授权、载荷和签名的公共结构。 |
| 消息标识 | Message identifier | 唯一识别一条消息实例的标识。 |
| 事务标识 | Transaction identifier | 关联同一业务事务中命令、受理、结果和审计的标识。 |
| 幂等 | Idempotency | 同一有效请求被重复提交时，不产生超出首次请求的额外业务副作用的性质。 |
| 结果不明 | Unknown outcome | 已有证据不足以判定执行终态，需要对账而不是推定成功或失败的状态。 |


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

- 信封应同时支持业务语义与传输解耦。协议版本由 spec_version 表达，不应从 Topic 的路径文字推断。
- 目标南向 Topic 为 ousif/{tenant_id}/{device_type}/{device_id}/{message_type}/{direction}；历史形式仅经显式迁移处理，控制消息不应双写。
- 信封 JSON 表示与 Protobuf 表示应保持字段语义一致；时间映射应明确精度与时区，不应混淆 ISO 8601 字符串和 JWT NumericDate。

## 6 功能与接口要求

每项要求均带稳定标识。“应／不应”表示要求，“宜”表示推荐，“可”表示允许；条件必选条款在其声明条件满足时适用。

| 要求编号 | 规范性要求 | 验证证据 |
| --- | --- | --- |
| OUSIF-1.1-REQ-001 | 每条消息应包含 spec_version、cluster、cluster_version、message_type、name、message_id、transaction_id、source、target、sequence、occurred_at、sent_at、expires_at、trace_id 和 payload；条件字段应按其适用条件处理。 | 契约校验、接口响应与审计记录 / Contract check, API response and audit record |
| OUSIF-1.1-REQ-002 | message_id 应在生成域内唯一；重发同一消息时可保留 message_id，但新动作或不同载荷不应复用为另一业务请求。 | 契约校验、接口响应与审计记录 / Contract check, API response and audit record |
| OUSIF-1.1-REQ-003 | occurred_at、sent_at 和 expires_at 应使用带时区的明确时间表达；当前时间达到或超过 expires_at 的消息不应执行新业务动作。 | 契约校验、接口响应与审计记录 / Contract check, API response and audit record |
| OUSIF-1.1-REQ-004 | 幂等键至少应绑定租户、来源、事务标识和动作；同键同文应返回已有结果，同键异文应拒绝并记录冲突。 | 契约校验、接口响应与审计记录 / Contract check, API response and audit record |
| OUSIF-1.1-REQ-005 | 受理回执不应替代执行终态；ACCEPTED 与 SUCCEEDED、FAILED、UNKNOWN 等结果应分别记录。 | 契约校验、接口响应与审计记录 / Contract check, API response and audit record |
| OUSIF-1.1-REQ-006 | 结果不明时应保留事务与资源状态并进入对账，不应自动重发可能产生重复副作用的动作。 | 契约校验、接口响应与审计记录 / Contract check, API response and audit record |
| OUSIF-1.1-REQ-007 | 端点应包含稳定 id、tenant_id 和 kind；接收方应校验目标租户、设备和消息方向，不应接受跨租户误投。 | 契约校验、接口响应与审计记录 / Contract check, API response and audit record |
| OUSIF-1.1-REQ-008 | signature 为空或模拟签名状态时只能形成模拟证据，不应据此声称完成生产级身份验证。 | 契约校验、接口响应与审计记录 / Contract check, API response and audit record |


## 7 数据字段与状态规则

| 字段 | 必备度／适用条件 | 语义要求 |
| --- | --- | --- |
| spec_version | 必选 / Mandatory | 消息契约版本，不由 Topic 推断。 |
| message_id | 必选 / Mandatory | 消息实例唯一标识。 |
| transaction_id | 必选 / Mandatory | 关联命令、受理、结果和审计的事务标识。 |
| correlation_id | 条件必选 / Conditional | 需要关联上游或其他事务时使用。 |
| sequence | 必选 / Mandatory | 非负整数；同一消息流中按约定单调递增。 |
| expires_at | 必选 / Mandatory | 业务有效期；到期后不得执行新动作。 |
| state_version | 条件必选 / Conditional | 需要前置状态校验或长时任务控制时使用。 |
| auth_context | 必选 / Mandatory | 主体、作用域、授权版本和适用租约上下文。 |
| payload | 必选 / Mandatory | 结构化对象；不应包含口令、私钥或访问令牌。 |
| signature | 条件必选 / Conditional | 生产可信链按 Profile 验签；模拟空值须明确标注。 |


| 状态 | 语义 |
| --- | --- |
| ACCEPTED | 适配器或接收方已受理，未表示执行完成。 |
| SUCCEEDED | 独立结果证据证明执行成功。 |
| FAILED | 独立结果证据证明执行失败。 |
| UNKNOWN | 终态无法判定，保留事务并对账。 |


## 8 安全、合规与证据边界

- 模拟证据、厂商服务受理、设备执行终态、跨实现互操作和正式认证应分别记录，不应合并为单一“成功”结论。
- AI 可用于协议理解、候选映射和测试生成，不应直接控制真实设备；设备本地安全面和人工接管优先。
- 涉及法定许可、公共安全、个人信息、保险责任或赔付的内容，应由相应专业方复核，不由接口自动决定。

## 9 一致性与测试

测试证据应记录要求编号、用例编号、环境、输入、预期与实际结果、操作员、时间及软件或契约版本。预期拒绝属于负向测试；FAIL、UNKNOWN 或证据缺失不得按 PASS 处理。

| 用例编号 | 测试方法 | 覆盖要求 |
| --- | --- | --- |
| OUSIF-1.1-T01 | 提交完整正向信封并核对字段、端点、版本和时间。 | OUSIF-1.1-REQ-001、OUSIF-1.1-REQ-007 |
| OUSIF-1.1-T02 | 分别输入缺少必要字段、无效时间和已过期信封，均应拒绝。 | OUSIF-1.1-REQ-001、OUSIF-1.1-REQ-003 |
| OUSIF-1.1-T03 | 同幂等键提交相同载荷和不同载荷，分别验证原结果返回和冲突拒绝。 | OUSIF-1.1-REQ-004 |
| OUSIF-1.1-T04 | 模拟 ACCEPTED 后结果丢失，验证 UNKNOWN 保留和禁止盲目重发。 | OUSIF-1.1-REQ-005、OUSIF-1.1-REQ-006 |


## 附录 A（规范性）实现能力声明（PICS）

实现方应逐项声明适用要求或设备角色。M 表示必选，C 表示条件必选。未支持或不适用的声明应记录理由，不得计入已实现能力。

| PICS 编号 | 声明内容 | 必备度 |
| --- | --- | --- |
| PICS-OUSIF-1.1-REQ-001 | 每条消息应包含 spec_version、cluster、cluster_version、message_type、name、message_id、transaction_id、source、target、sequence、occurred_at、sent_at、expires_at、trace_id 和 payload；条件字段应按其适用条件处理。 | M |
| PICS-OUSIF-1.1-REQ-002 | message_id 应在生成域内唯一；重发同一消息时可保留 message_id，但新动作或不同载荷不应复用为另一业务请求。 | M |
| PICS-OUSIF-1.1-REQ-003 | occurred_at、sent_at 和 expires_at 应使用带时区的明确时间表达；当前时间达到或超过 expires_at 的消息不应执行新业务动作。 | M |
| PICS-OUSIF-1.1-REQ-004 | 幂等键至少应绑定租户、来源、事务标识和动作；同键同文应返回已有结果，同键异文应拒绝并记录冲突。 | M |
| PICS-OUSIF-1.1-REQ-005 | 受理回执不应替代执行终态；ACCEPTED 与 SUCCEEDED、FAILED、UNKNOWN 等结果应分别记录。 | M |
| PICS-OUSIF-1.1-REQ-006 | 结果不明时应保留事务与资源状态并进入对账，不应自动重发可能产生重复副作用的动作。 | M |
| PICS-OUSIF-1.1-REQ-007 | 端点应包含稳定 id、tenant_id 和 kind；接收方应校验目标租户、设备和消息方向，不应接受跨租户误投。 | M |
| PICS-OUSIF-1.1-REQ-008 | signature 为空或模拟签名状态时只能形成模拟证据，不应据此声称完成生产级身份验证。 | M |


## 附录 B（资料性）蓝本与工程证据对照

| 项目 | 记录 |
| --- | --- |
| 蓝本来源 | 指定蓝本表 3-1 第 3 行；GEN-MSG-001、GEN-MSG-002；CR-003、CR-004、CR-012 |
| 对应实现 | ousif-protocol-spec/ousif/v1/ousif_v1.proto、schemas/envelope.schema.json；ousif-connector-core/src/contract.js、store.js；模拟实现 |
| 证据边界 | 按记录为软件、模拟或规划证据，不构成实机兼容、生产安全或正式认证结论。 |
| 首要蓝本 | 《03-OUSIF标准体系立项总清单》V1.0；工作副本 SHA-256：791ffd2b06ddd6baf0c665b6b5afbbbb59cf88fa60ea352e63f9721f407ef65d |
