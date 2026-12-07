# MQTT over TLS 传输 Profile

| 项目 | 内容 |
| --- | --- |
| 工作稿编号 | OUSIF-WD-1.3-2027 |
| 英文名称 | MQTT over TLS transport Profile |
| 文件状态 | V0.1（会议审议稿） |
| 规划节点 | R27.1（2027 年 6月，规划目标） |
| 建议工作组 | WG-CORE 核心协议组 |
| 提出与统筹 | 深圳市中安无人系统研究院（USYS Research） |
| 归口单位 | 由依法具备团体标准发布资格的社会团体确认 |
| 编制日期 | 2026-12-07 |


[完整英文版](OUSIF-1.3.en.md)

> 本文件为会议审议稿，不是已批准或已发布标准。正式团体标准编号由归口单位按管理规定分配，本工作稿编号不作为正式编号。

## 前言

本文件按照 GB/T 1.1—2020《标准化工作导则 第 1 部分：标准化文件的结构和起草规则》的规定起草。规范标准的条款组织同时参照 GB/T 20001.5—2017《标准编写规则 第 5 部分：规范标准》。

请注意本文件的某些内容可能涉及专利。本文件的发布机构不承担识别专利的责任。

本文件由深圳市中安无人系统研究院提出并统筹。归口单位由依法具备团体标准发布资格的社会团体确认。起草单位和主要起草人由正式编制任务书及参编确认文件确定。

本文件为会议审议稿，不是已批准立项文件、正式团体标准、生产认证、实机兼容声明或法律意见。

## 1 范围

本文件规定 OUSIF 结构化消息的 MQTT 5.0 over TLS 1.3 传输 Profile，包括 Topic、会话、QoS、保留、消息过期、遗嘱、访问控制、断线缓存和恢复对账。本文件不规定具体 Broker 产品选型，也不将 WebSocket、TCP 或 QUIC 视为未经独立 Profile 即可互换的等价通道。

## 2 规范性引用文件

下列文件中的内容通过文中的规范性引用而构成本文件必不可少的条款。其中，注日期的引用文件，仅该日期对应的版本适用于本文件；不注日期的引用文件，其最新版本（包括所有的修改单）适用于本文件。本审议包内的工作稿引用用于同步评审，不表示其已预先发布。

| 文件编号 | 文件名称 |
| --- | --- |
| OUSIF-WD-0-2027 | 术语与总体架构（会议审议稿） |
| OUSIF-WD-1.1-2027 | 消息契约：统一信封与幂等（会议审议稿） |
| OASIS MQTT Version 5.0（2019-03-07） | 消息队列遥测传输协议 5.0 |
| RFC 8446 | 传输层安全协议 TLS 1.3 |
| T/SSCIA 001-2023 | 开放式无人系统接口协议指令集（第一阶段） |


## 3 术语和定义

| 术语 | 英文 | 定义 |
| --- | --- | --- |
| 传输 Profile | Transport Profile | 对协议版本、安全、Topic、QoS、过期和恢复行为作出的可测试传输约束集合。 |
| 遗嘱消息 | Last Will message | MQTT 会话异常中断时由 Broker 按预先登记内容发布的消息。 |
| 保留消息 | Retained message | 由 Broker 为后续订阅者保留的主题消息；控制命令不应依赖该机制恢复。 |
| 消息过期 | Message expiry | 限制消息在传输系统内保持可投递状态的时间。 |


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

- MQTT 5.0 应引用 OASIS MQTT Version 5.0（2019-03-07）；ISO/IEC 20922:2016 对应 MQTT 3.1.1，不应作为 MQTT 5.0 的引用。
- 南向目标 Topic 采用 ousif/{tenant_id}/{device_type}/{device_id}/{message_type}/{direction} 六段结构；版本由信封 spec_version 表达。
- 传输层过期与信封 expires_at 应共同约束；任一先到期即不得执行新控制动作。

## 6 功能与接口要求

每项要求均带稳定标识。“应／不应”表示要求，“宜”表示推荐，“可”表示允许；条件必选条款在其声明条件满足时适用。

| 要求编号 | 规范性要求 | 验证证据 |
| --- | --- | --- |
| OUSIF-1.3-REQ-001 | 生产 Profile 应使用 TLS 1.3，并进行双向身份验证；不应接受无治理的自签证书、MD5 或业务报文口令。 | 契约校验、接口响应与审计记录 / Contract check, API response and audit record |
| OUSIF-1.3-REQ-002 | Broker ACL 应至少按租户、设备、消息类型和方向授权，不应允许跨租户发布或订阅。 | 契约校验、接口响应与审计记录 / Contract check, API response and audit record |
| OUSIF-1.3-REQ-003 | 实际业务 Topic 不应使用通配符代替设备身份；订阅通配符应限制在经授权的只读管理边界内。 | 契约校验、接口响应与审计记录 / Contract check, API response and audit record |
| OUSIF-1.3-REQ-004 | 控制命令应使用 QoS 1 或经批准的更高服务等级，并设置 retain=0；MQTT 投递不应替代应用幂等账本。 | 契约校验、接口响应与审计记录 / Contract check, API response and audit record |
| OUSIF-1.3-REQ-005 | 消息应设置与业务风险相适应的过期时间；恢复连接后不应重新执行已过期的缓存控制动作。 | 契约校验、接口响应与审计记录 / Contract check, API response and audit record |
| OUSIF-1.3-REQ-006 | 遗嘱消息仅用于连接异常证据和后续核查，不应仅凭遗嘱推定设备物理状态或直接授予调度资格。 | 契约校验、接口响应与审计记录 / Contract check, API response and audit record |
| OUSIF-1.3-REQ-007 | L3 控制和安全关键消息不应使用 TLS 1.3 0-RTT；恢复后应先校时、核对状态和账本，再补传允许补传的数据。 | 契约校验、接口响应与审计记录 / Contract check, API response and audit record |
| OUSIF-1.3-REQ-008 | 使用 WebSocket、TCP 或 QUIC 备选通道时，应另行发布等价安全、过期、幂等、恢复和测试 Profile，不应仅更换传输协议名称。 | 契约校验、接口响应与审计记录 / Contract check, API response and audit record |


## 7 数据字段与状态规则

| 字段 | 必备度／适用条件 | 语义要求 |
| --- | --- | --- |
| tenant_id | 必选 / Mandatory | 租户边界，参与 Topic 和 ACL 校验。 |
| device_type | 必选 / Mandatory | 设备类型，使用受控类型表。 |
| device_id | 必选 / Mandatory | 实际设备实例标识，不应使用通配符。 |
| message_type | 必选 / Mandatory | telemetry、events、commands、results、status 等已注册类型。 |
| direction | 必选 / Mandatory | 消息方向，使用受控枚举。 |
| message_expiry_interval | 必选 / Mandatory | MQTT 消息过期间隔，不替代信封业务有效期。 |
| session_expiry_interval | 条件必选 / Conditional | 需要会话恢复时声明，不应造成过期控制复活。 |


## 8 安全、合规与证据边界

- 模拟证据、厂商服务受理、设备执行终态、跨实现互操作和正式认证应分别记录，不应合并为单一“成功”结论。
- AI 可用于协议理解、候选映射和测试生成，不应直接控制真实设备；设备本地安全面和人工接管优先。
- 涉及法定许可、公共安全、个人信息、保险责任或赔付的内容，应由相应专业方复核，不由接口自动决定。

## 9 一致性与测试

测试证据应记录要求编号、用例编号、环境、输入、预期与实际结果、操作员、时间及软件或契约版本。预期拒绝属于负向测试；FAIL、UNKNOWN 或证据缺失不得按 PASS 处理。

| 用例编号 | 测试方法 | 覆盖要求 |
| --- | --- | --- |
| OUSIF-1.3-T01 | 校验正确六段 Topic，并拒绝缺段、通配符、跨租户和方向错误的消息。 | OUSIF-1.3-REQ-002、OUSIF-1.3-REQ-003 |
| OUSIF-1.3-T02 | 提交 retain=1 的控制命令和过期缓存命令，均应拒绝执行。 | OUSIF-1.3-REQ-004、OUSIF-1.3-REQ-005 |
| OUSIF-1.3-T03 | 模拟异常断链与遗嘱，验证只生成连接事件，不自动恢复设备入池。 | OUSIF-1.3-REQ-006 |
| OUSIF-1.3-T04 | 验证 L3 消息禁用 0-RTT，恢复后先对账再补传。 | OUSIF-1.3-REQ-007 |


## 附录 A（规范性）实现能力声明（PICS）

实现方应逐项声明适用要求或设备角色。M 表示必选，C 表示条件必选。未支持或不适用的声明应记录理由，不得计入已实现能力。

| PICS 编号 | 声明内容 | 必备度 |
| --- | --- | --- |
| PICS-OUSIF-1.3-REQ-001 | 生产 Profile 应使用 TLS 1.3，并进行双向身份验证；不应接受无治理的自签证书、MD5 或业务报文口令。 | M |
| PICS-OUSIF-1.3-REQ-002 | Broker ACL 应至少按租户、设备、消息类型和方向授权，不应允许跨租户发布或订阅。 | M |
| PICS-OUSIF-1.3-REQ-003 | 实际业务 Topic 不应使用通配符代替设备身份；订阅通配符应限制在经授权的只读管理边界内。 | M |
| PICS-OUSIF-1.3-REQ-004 | 控制命令应使用 QoS 1 或经批准的更高服务等级，并设置 retain=0；MQTT 投递不应替代应用幂等账本。 | M |
| PICS-OUSIF-1.3-REQ-005 | 消息应设置与业务风险相适应的过期时间；恢复连接后不应重新执行已过期的缓存控制动作。 | M |
| PICS-OUSIF-1.3-REQ-006 | 遗嘱消息仅用于连接异常证据和后续核查，不应仅凭遗嘱推定设备物理状态或直接授予调度资格。 | M |
| PICS-OUSIF-1.3-REQ-007 | L3 控制和安全关键消息不应使用 TLS 1.3 0-RTT；恢复后应先校时、核对状态和账本，再补传允许补传的数据。 | M |
| PICS-OUSIF-1.3-REQ-008 | 使用 WebSocket、TCP 或 QUIC 备选通道时，应另行发布等价安全、过期、幂等、恢复和测试 Profile，不应仅更换传输协议名称。 | M |


## 附录 B（资料性）蓝本与工程证据对照

| 项目 | 记录 |
| --- | --- |
| 蓝本来源 | 指定蓝本表 3-1 第 5 行；CR-011、CR-012 |
| 对应实现 | ousif-protocol-spec/asyncapi.yaml；当前为传输契约草案，未声明生产 Broker 集群或性能验收 |
| 证据边界 | 按记录为软件、模拟或规划证据，不构成实机兼容、生产安全或正式认证结论。 |
| 首要蓝本 | 《03-OUSIF标准体系立项总清单》V1.0；工作副本 SHA-256：791ffd2b06ddd6baf0c665b6b5afbbbb59cf88fa60ea352e63f9721f407ef65d |
