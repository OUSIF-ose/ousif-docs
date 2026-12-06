# CR-015 多设备授权、离线协同与风险减量接口规范候选

> 版本：`0.8.0-draft.0`　状态：`REVIEW_CANDIDATE`　提出日期：2026-12-06
> 发起与统筹：深圳市中安无人系统研究院（USYS Research）
> 本文是工程草案，不是已批准标准、正式认证规范、保险条款或法律意见。

[Read the complete English translation](AUTHORIZATION_RISK_REDUCTION.en.md)

## 1. 目的与适用范围

本候选补充 CR-014 设备 Profile 和启动自检之后的授权及运行证据链，适用于彼此陌生的无人系统设备、任务系统、OUSIF 连接器中台、设备适配器、操作员、风险减量库和保险材料接口。

它解决四类问题：

1. 北向任务系统如何按场景和能力请求候选设备，而不把能力计划误当作执行授权。
2. 南向不同型号如何注册、绑定适配器，或在证据不足时保持待审核状态。
3. 已具备 OUSIF 适配能力的设备如何在冻结安全策略内离线协同，未适配设备如何保持中台协议／控制转发。
4. 风险事件、减量措施、设备保单材料和报案证据如何关联到明确的事件、设备、操作员和证据。

本候选不直接控制真实设备，不授予监管许可，不规定保险费率、保险责任或赔付结论。

## 2. 角色与方向

- **北向接口**：任务系统提交 `task_system_id、scene_id、required_actions、access_mode、operator_id`，返回 `plan_id`、候选设备、接入模式和 `execution_granted=false`。计划之后仍须逐设备授权。
- **南向接口**：设备注册、Profile 摘要、型号适配器绑定、能力探测和审计。新型号登记仅产生 `REVIEW_REQUIRED` 候选适配器，`connect_enabled=false、dispatch_enabled=false`；完成厂商映射、安全、密钥和一致性评审前不得连接或执行。
- **中台转发**：未具备已验证 OUSIF 适配机制的设备使用 `CONNECTOR_RELAY`。该模式不得被标记为可离线执行新业务。
- **操作员**：授权、离线判定、风险事件、减量任务、完成证据、保单材料和模拟提交均须保留稳定 `operator_id`，必要处另留 `operator_role`、负责人和实际完成人。

## 3. 模拟授权记录

`0.8.0-draft.0` 仅实现 `SIMULATED_AUTHORIZATION`，Profile 可信状态保持 `SIMULATED_UNTRUSTED`。演示授权至少包含：

| 字段组 | 必要内容 |
|---|---|
| 主体与绑定 | `authorization_id、tenant_id、device_id、subject、audience、profile_digest` |
| 权限 | `capabilities、scenes、access_mode、issuer` |
| 时间 | `issued_at、not_before、expires_at、last_online_at、max_offline_seconds` |
| 离线限制 | `max_clock_skew_ms、revocation_cache_max_age_ms、boot_sequence、nonce_policy` |
| 防重放 | `jti`、每次操作的 `nonce`、持久化 `receipt_id` |
| 状态与证据 | `status、revoked_at、revocation_generation、signature_state、trust_state、simulation` |

Profile 摘要绑定设备实例、Profile 版本、声明摘要、适配器、动作能力和门禁状态。任一绑定内容改变，原授权不得继续用于新业务，应重新完成接入检查和授权。

若采用 JWT，应另行遵循 RFC 7519 的 `aud、exp、nbf、jti` 语义，时间使用 NumericDate；不得把 ISO 字符串直接当作 NumericDate。在线状态与缓存可参照 RFC 7662 的区分，但本地签名不能证明远端实时撤销状态。

## 4. 离线判定与拒绝规则

离线新业务应同时满足：

1. 授权为 ACTIVE，设备、操作员和 Profile 摘要匹配，动作在白名单内。
2. 当前时间处于 `not_before ≤ now < expires_at`，且距 `last_online_at` 不超过 `max_offline_seconds`。
3. 设备时钟与核验时钟误差不超过 `max_clock_skew_ms`。
4. 撤销观察时间有效，且距当前不超过 `revocation_cache_max_age_ms`。
5. 受众与协同域匹配，成员角色允许该动作。
6. 当前 `boot_sequence` 内的 `jti + nonce` 未曾使用。

任一条件失效、记录缺失或状态不可判定，应拒绝新业务，不得默认放行。参考实现拒绝原因包括 `AUTHORIZATION_REVOKED、PROFILE_DIGEST_MISMATCH、OFFLINE_WINDOW_EXPIRED、CLOCK_SKEW_EXCEEDED、REVOCATION_CACHE_EXPIRED、REPLAY_DETECTED、ROLE_ACTION_FORBIDDEN、OFFLINE_REQUIRES_CONNECTOR_RELAY`。

`CONNECTOR_RELAY` 设备不得通过修改客户端参数取得离线资格。撤销后的授权即使在离线请求中也失败关闭；恢复联网时须重新读取在线状态、更新在线锚点并记录复核。原离线证据不能自动转为联网有效证据。

## 5. 协同域

协同域至少声明 `domain_id、scene_id、audience、work_zone、members、expires_at、offline_allowed`。每个成员分别绑定 `device_id、role、authorization_id、operator_id`；不得因共享业务授权而省略设备级身份、会话、配额或审计。

角色动作最小集合：

- `COMMANDER`：状态、场地探查、区域设置、语音、预设姿势和停止。
- `PERFORMER`：状态、声明的表演语义、站立／趴下和停止。
- `OBSERVER`：状态读取。

实际可授权动作还必须受设备 Profile 和适配器声明约束。例如 X2 可声明 `scene.inspect、speech.play、pose.perform`，D1 的区域设置和表演语义不得因此转移给 X2。

执行前须验证所有成员。任成员缺失、越权、过期或重放，整次协同返回 `REJECTED`，不得产生部分执行假象。当前返回 `SIMULATED_ACCEPTED` 仅表示模拟策略链通过，`live_devices_connected=false`；围栏 `verified_on_device=false`。

## 6. 多入口与生产安全门禁

本版防重放账本只覆盖当前中台可见记录。多入口共用额度必须采用在线统一账本，或把令牌受众限制到单一核验设备／受控网关；独立设备账本不能证明全局未重复。

生产版本仍须完成真实设备证书、生产密钥管理、启动周期可信来源、跨入口撤销同步、恢复后对账、统一身份认证和租户授权、离线审计安全上传及现场安全验收。未完成这些门禁前不得声称已获 OUSIF 正式认证、支持生产断网自治或可直接控制实机。

## 7. 独立风险减量库

风险库通过注入的 repository 持久化，不与特定数据库耦合。核心实体如下：

- `RiskEvent`：事件类型、发生／接收时间、设备、操作员及角色、来源、严重度、暴露度、脆弱性、不确定性、事务／会话／授权、区域和证据。
- `RiskAssessment`：`rule_id、rule_version、score、band、factors、recommended_action、requires_human_review`。
- `Mitigation`：措施、事件、负责人、期限、状态、实际完成人、完成时间、结果和证据 ID。
- `Policy`：模拟保险方、产品、有效期、覆盖事件、设备清单、条款版本、适用域、文档引用和验证状态。
- `Claim`：保单、事件集合、材料操作员、状态、证据清单摘要、外部模拟引用和保险方决定。

风险事件必须绑定已登记设备；无操作员、未知设备、无效因子、跨工作区读取或同 ID 不同内容均应拒绝。事件评估后才能创建减量任务和报案材料。

当前演示规则为 `severity/5*50 + exposure*20 + vulnerability*20 + uncertainty*10`，结果四舍五入到一位小数；`LOW < 25`、`MODERATE 25–<50`、`HIGH 50–<75`、`CRITICAL ≥75`。规则版本为 `OUSIF-DEMO-RISK@1.0.0`，仅用于流程优先级演示，不是精算模型，不直接触发设备动作。

## 8. 模拟保险接口

公开演示保险方固定为 `SIM-INSURER-01`，无真实保险连接。保单验证状态为 `SIMULATED_UNVERIFIED`。覆盖范围预核对分别检查事件时间、设备清单和事件类型，返回 `ELIGIBLE_FOR_REVIEW` 或 `NOT_ELIGIBLE`，且 `coverage_determined=false、liability_determined=false`。

报案材料须先完成事件评估。提交人必须与材料创建操作员一致，逐事件通过范围预核对后，才产生 `RECEIVED_SIMULATED` 回执并进入 `PENDING_INSURER_REVIEW`。最终保险方状态只能是 `PENDING_HUMAN_REVIEW`，不得写成真实受理、批准、拒赔或赔付。

真实对接前须由保险合作方提供正式接口规范、身份认证、授权、字段与条款映射、证据保全、隐私与留存要求，并由保险及法律专业人员复核。

## 9. 一致性验收

至少覆盖：离线过期、时钟误差、撤销缓存过期、伪造在线锚点、nonce 重放、Profile 改变、撤销、恢复后复核、转发模式离线拒绝、跨工作区访问、成员缺失、角色越权、候选适配器禁用，以及未知设备、无操作员、无保单、保单过期、设备未覆盖、事件未覆盖、事件未评估、操作员不一致和重复提交。

`0.8.0-draft.0` 的 78 项核心测试、9 项独立风险库测试和三地各 85 项浏览器检查作为软件证据记录；三地结果须在各自实际完成后填写，不得以本地结果代替远端结果。完整路径见 `ousif-protocol-spec/openapi.yaml`，实现见 `ousif-connector-core` 和 `ousif-risk-reduction`。

## 10. 与既有标准的关系

本候选继承 CR-001～CR-005 的身份、凭据、事务、结果分离和控制权原则，继承 CR-014 的设备 Profile 与门禁，不改变 CR-012 目标 Topic，不引入 FTPS、MD5、报文口令或控制消息双写。建议进入下一次标准工作组评审，批准后纳入对应安全、适配器、协同中心和风险减量标准章节。

<!-- OUSIF-ENGLISH-SECTION -->
## Full English version

[Read the complete English translation](AUTHORIZATION_RISK_REDUCTION.en.md). The Chinese document is the working source of truth; both language versions are updated together.
