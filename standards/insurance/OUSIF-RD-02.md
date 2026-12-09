# OUSIF 无人系统保险协同数据规范——整机、零部件、运行、操作者、维保与残值

| 项目 | 内容 |
| --- | --- |
| 工作稿编号 | OUSIF-WD-RD-02-2027 |
| 英文名称 | OUSIF data specification for unmanned-system insurance collaboration — assets, components, operations, operators, maintenance and residual disposition |
| 版本 | V0.1（会议审议工作稿） |
| 提出与统筹 | 深圳市中安无人系统研究院（USYS Research） |
| 建议工作组 | WG-CORE 核心协议组、WG-APP 应用组联合审议 |
| 编制日期 | 2026-12-09 |

> 本工作稿编号不是正式团体标准编号。本文件未经过立项批准、征求意见、技术审查或发布。字段和枚举应与同版 JSON Schema、OpenAPI、参考实现和测试共同审议。

## 前言

本文件按照 GB/T 1.1—2020 的规定起草，规范标准的条款组织参照 GB/T 20001.5—2017。请注意本文件的某些内容可能涉及专利；参与单位应按程序披露已知必要专利及专利申请并提供许可声明。

本文件由深圳市中安无人系统研究院提出并统筹。归口单位、起草单位和主要起草人由正式程序及编制任务书确定。

## 引言

主机厂、零部件企业、运营方和维保方对同一设备的命名、序列号、状态与履历常不一致。单纯汇集表格不能证明部件来源、维修质量或运行责任。本文件以型号与实例分离、部件动作留痕、操作者去标识化、证据引用和两阶段导入建立可验证的数据基础。

## 1 范围

本文件规定无人系统保险协同所需机构、整机型号、整机实例、零部件型号、零部件实例、装拆履历、操作者、资质、运行观察、检测报告、维保工单、残值处置、批量导入和单机档案的数据要求。

本文件适用于连接器中台、风险减量库、主机厂和零部件数据库、运营及维保系统的模拟联调和接口评审。

本文件不替代法定唯一产品识别码、实名登记、执照、检测认证、保险保单、会计资产或残值评估报告。

## 2 规范性引用文件

下列文件中的内容通过文中的规范性引用而构成本文件必不可少的条款。注日期引用仅适用所注日期版本；不注日期引用适用最新版本（包括所有修改单）。工作稿引用用于同步审议，不表示其已发布。

- OUSIF-0《术语与总体架构》（会议审议工作稿）。
- OUSIF-1.1《消息契约：统一信封与幂等》（会议审议工作稿）。
- OUSIF-3.2《数据分级与法定作业门禁》（会议审议工作稿）。
- OUSIF-6.1《一致性与认证：测试方法》（会议审议工作稿）。
- OUSIF-WD-RD-01-2027《风险减量与保险中台通用要求》（会议审议工作稿）。
- ISO 14224:2016, Petroleum, petrochemical and natural gas industries — Collection and exchange of reliability and maintenance data for equipment（数据结构参考，适用性需按无人系统裁剪）。

## 3 术语和定义

| 术语 | 英文 | 定义 |
| --- | --- | --- |
| 整机型号 | asset model | 由主机厂声明的设备类别、型号、固件基线和技术规格集合。 |
| 整机实例 | asset instance | 对应一台具体设备的资产记录，可与连接器设备实例关联。 |
| 零部件型号 | component model | 某类零部件的类型、型号、来源、规格和维护要求集合。 |
| 零部件实例 | component instance | 具有独立序列或批次引用的具体零部件记录。 |
| 部件动作 | component action | 零部件在整机上的安装、拆除、替换、校准或检查履历。 |
| 运行观察 | runtime observation | 在明确时间和责任上下文中记录的资产健康、控制模式、会话和读数。 |
| 去标识化主体引用 | pseudonymous subject reference | 用于在受控系统外关联操作者而不直接暴露其完整身份的映射键。 |
| 残值处置 | residual disposition | 对维修或更换后对象作出再用、维修、回收、处置或未知的记录。 |
| 单机档案 | asset dossier | 以整机实例为主键汇集相关型号、零部件、运行、检测、维保、服务和风险记录的证据视图。 |

## 4 数据原则

1. 型号和实例应分离，整机与零部件应分离，主角色与人员应分离。
2. 法定标识、厂商序列号、登记号和 OUSIF 内部 ID 应分别保存，不应相互替代。
3. 每条业务记录应包含 `tenant_id`、稳定实体 ID、创建或责任操作员、时间和证据类型。
4. 外部报告、证件和合同保存受控引用、来源、范围和有效期；公开环境不应保存无关敏感附件。
5. 声明、外部核验、平台模拟和正式认证应分别表示。
6. ISO 13374 的状态监测处理与通信思想可用于运行观察分层；AAS 数字铭牌、技术数据和维护指令可作为外部映射参考，均不应未经映射直接复制字段。[[1]][[2]]

## 5 实体与关系要求

| 要求编号 | 规范性要求 | 验证证据 |
| --- | --- | --- |
| OUSIF-RD-02-REQ-001 | 应分别建立机构、整机型号、整机实例、零部件型号和零部件实例集合，不应以单个“设备表”混合所有层级。 | 数据模型、Schema 和回读 |
| OUSIF-RD-02-REQ-002 | 所有记录应以 `(tenant_id, entity_id)` 或等价组合唯一标识；引用应指向同租户父对象，跨租户引用应拒绝。 | 主外键与跨租户测试 |
| OUSIF-RD-02-REQ-003 | 整机型号应记录 `model_id`、`oem_org_id`、`model_name`、`asset_class` 和规格；所引用 OEM 应具有 `OEM` 角色。 | 型号记录、角色负向测试 |
| OUSIF-RD-02-REQ-004 | 整机实例应记录 `asset_id`、`model_id`、`owner_org_id` 和序列引用；可选 `device_id` 应指向已登记连接器设备。 | 资产记录、设备门禁测试 |
| OUSIF-RD-02-REQ-005 | `regulatory_id_ref`、`serial_ref`、`asset_id` 和 `device_id` 应分别解释；不应把固定长度内部编码当作法定唯一产品识别码。 | 字段映射审查 |
| OUSIF-RD-02-REQ-006 | 零部件实例应引用已登记零部件型号；来源、认证或状态未知时应使用 `UNKNOWN` 等真实状态，不应推定合格。 | 实例记录、枚举负向测试 |
| OUSIF-RD-02-REQ-007 | 装拆、更换、校准和检查应记录整机、部件实例、动作、操作员、发生时间和证据；有工单时应同时关联工单。 | 履历记录、工单关联测试 |
| OUSIF-RD-02-REQ-008 | 运行观察应绑定资产与去标识化操作者，记录控制模式、健康状态、观察时间和证据；电量应为 0–100 的有限数值。 | 运行记录、边界值测试 |
| OUSIF-RD-02-REQ-009 | 操作者记录应包含别名、去标识化主体引用、角色、隐私告知引用、处理目的和保存截止时间，不应直接存储不必要的完整身份或金融信息。 | 隐私字段检查 |
| OUSIF-RD-02-REQ-010 | 维保工单应区分创建人与实际完成人，并记录诊断、状态、完成时间、完成报告、校准状态、残值处置和完成证据。 | 工单状态与完成测试 |
| OUSIF-RD-02-REQ-011 | 批量导入应先执行不写业务记录的预览，再对同一内容正式写入；每批应返回逐行结果和部分失败状态。 | 两阶段导入测试 |
| OUSIF-RD-02-REQ-012 | 单机档案应按整机实例汇集相关记录，不应仅返回孤立资产行；导出不构成保险、检测或认证证明。 | 档案内容和公开文本检查 |

## 6 核心字段与枚举

### 6.1 机构与型号

| 字段 | 必备度 | 要求 |
| --- | --- | --- |
| `organization_id` | 必选 | 稳定机构 ID，不使用许可证号本身作为公开标识 |
| `role` | 必选 | `INSURER／BROKER／OEM／COMPONENT_SUPPLIER／OPERATOR／MAINTAINER／INSPECTION／CERTIFICATION／FINANCER／PLATFORM／REGULATOR` |
| `registration_ref` | 可选 | 受控登记引用，不等于平台已核验 |
| `public_profile_approved` | 可选 | 是否已获公开审批，默认 `false` |
| `model_id` | 必选 | 整机型号 ID |
| `asset_class` | 必选 | `UAV／UGV／ROBOT／ROBOT_DOG／USV／UUV／INFRA／OTHER` |
| `specifications` | 可选 | JSON 对象，不含凭据或无关个人信息 |

### 6.2 整机与零部件

| 字段 | 必备度 | 要求 |
| --- | --- | --- |
| `asset_id` | 必选 | OUSIF 内部整机资产 ID |
| `device_id` | 条件必选 | 需要复用连接器与风险链时必填，且设备须已登记 |
| `serial_ref` | 必选 | 合成或受控序列引用，公开环境不用真实敏感序列 |
| `lifecycle_state` | 可选 | `REGISTERED／ACTIVE／SUSPENDED／UNDER_MAINTENANCE／RETIRED` |
| `component_type` | 必选 | `FLIGHT_CONTROL／POWER_MOTOR／ESC／BATTERY／PROPELLER／STRUCTURE／NAVIGATION／COMMUNICATION／PAYLOAD／SENSOR／LANDING_ATTACHMENT／SOFTWARE_FIRMWARE／OTHER` |
| `origin_state` | 可选 | `OEM_NEW／OEM_USED／THIRD_PARTY／UNKNOWN` |
| `certification_state` | 可选 | `CERTIFIED／NOT_CERTIFIED／EXPIRED／REVOKED／UNKNOWN`；不由平台自行推定 |
| `status`（部件实例） | 可选 | `IN_STOCK／IN_SERVICE／REMOVED／UNDER_REVIEW／RECYCLED／DISPOSED` |

### 6.3 操作者、运行和检测

| 字段 | 必备度 | 要求 |
| --- | --- | --- |
| `subject_ref` | 必选 | 去标识化主体映射键，不是身份证号或金融账户 |
| `privacy_notice_ref` | 必选 | 隐私告知受控引用 |
| `data_purpose` | 必选 | 明确、限定且与实际处理一致的目的 |
| `retention_until` | 必选 | 带时区的保存截止时间 |
| `control_mode` | 必选 | `AUTONOMOUS／MANUAL／REMOTE／SUPERVISED／MAINTENANCE／UNKNOWN` |
| `control_session_id` | 可选 | 与授权或远遥会话关联的受控 ID |
| `health_state` | 必选 | `NORMAL／WARNING／FAULT／UNKNOWN` |
| `battery_percent` | 可选 | 0–100 数值 |
| `readings` | 可选 | JSON 对象；精度、单位和来源应按子类型补充 |
| `standard_refs` | 检测必选 | 适用标准或方法列表，须核对版本和范围 |
| `result`（检测） | 检测必选 | `PASS／FAIL／CONDITIONAL／UNKNOWN` |

## 7 部件与维保状态规则

部件 `INSTALL` 或 `REPLACE` 后应记录为 `IN_SERVICE`，`REMOVE` 后应记录为 `REMOVED`。`CALIBRATE` 和 `INSPECT` 不应在无额外证据时自动改变在役状态。替换需要表达旧件与新件关系时，应使用多条动作或后续扩展明确前后实例，不应覆盖历史。

工单初始状态为 `OPEN`；完成后为 `COMPLETED`。校准使用 `NOT_REQUIRED／PENDING／COMPLETED／FAILED／UNKNOWN`；残值处置使用 `REUSE／REPAIR／RECYCLE／DISPOSE／UNKNOWN`。校准失败或待完成不应被显示为已校准。

设备可靠性、故障原因、维修活动和停机数据可参照 ISO 14224 的结构思想，但无人系统具体分类、原因代码和后果等级应通过附录或行业映射另行确认。[[3]]

## 8 批量导入与单机档案

导入资源包括 `organizations`、`models`、`assets`、`component_models`、`component_instances`、`operators`、`credentials`、`observations`、`inspections`、`service_plans`、`insurance_products` 和 `partner_links`。每批应为 1–500 行；控制台文件上限为 1 MB，服务端仍应重新校验。

`dry_run=true` 的结果仅为 `VALIDATED` 或 `VALIDATION_FAILED`；正式写入结果为 `COMPLETED`、`PARTIAL` 或 `FAILED`。`PARTIAL` 不应被解释为全部成功。预览后内容改变时，原预览不应作为正式写入依据。

单机档案至少应包含整机、型号、所有方、相关零部件实例、装拆履历、操作者 ID、运行、检测、维保、服务计划及适用风险事件；有关联设备时可包含既有模拟保单。导出文件应带模拟或证据类型标识。

## 9 持久化、质量与安全

权威完整记录与查询投影应在同一事务中更新；恢复后应重建投影并核对计数。JSON 快照只用于单节点模拟联调，不应被宣称为生产数据库。

应建立必填、类型、枚举、引用、时间窗口、重复 ID 和跨租户检查。错误应定位到行和字段；日志不得记录完整敏感载荷。数据修改、导出、删除和公开应保留审计。法定保存、争议或理赔保全与普通到期删除冲突时，应由有权限主体按适用规则决定，不能由定时任务自动覆盖。

## 10 一致性与测试

| 用例编号 | 测试方法 | 覆盖要求 |
| --- | --- | --- |
| OUSIF-RD-02-T01 | 检查五类基础实体和 16 张投影表是否分别存在且关系正确。 | REQ-001、REQ-002 |
| OUSIF-RD-02-T02 | 以非 OEM 机构创建型号、以不存在型号创建资产，均应拒绝。 | REQ-003、REQ-004 |
| OUSIF-RD-02-T03 | 输入法定标识、厂商 SN、内部资产和设备 ID，检查字段未互相覆盖。 | REQ-005 |
| OUSIF-RD-02-T04 | 使用未知来源和认证状态，检查不会自动形成合格结论。 | REQ-006 |
| OUSIF-RD-02-T05 | 执行安装、拆除、替换、校准和检查，核对状态、工单、操作员和证据。 | REQ-007 |
| OUSIF-RD-02-T06 | 输入电量 -1、100.1 和非有限值，均应拒绝；检查控制模式枚举。 | REQ-008 |
| OUSIF-RD-02-T07 | 缺少告知、目的或保存期限时拒绝操作者记录。 | REQ-009 |
| OUSIF-RD-02-T08 | 完成工单并重复提交，核对完成人、校准、残值和幂等结果。 | REQ-010 |
| OUSIF-RD-02-T09 | 对同批数据预览、修改后尝试写入，检查旧预览不能作为依据；制造部分失败并核对 `PARTIAL`。 | REQ-011 |
| OUSIF-RD-02-T10 | 导出整机档案并重启恢复，核对关联记录、计数和模拟标识。 | REQ-012 |

## 附录 A（规范性）PICS 与数据实现声明

| PICS 编号 | 声明内容 | 必备度 |
| --- | --- | --- |
| PICS-RD-02-01 | 型号、实例、整机和部件分层 | 必选 |
| PICS-RD-02-02 | 法定标识与内部标识分离 | 必选 |
| PICS-RD-02-03 | 部件动作、工单、校准和残值履历 | 条件必选：支持维保数据时 |
| PICS-RD-02-04 | 操作者去标识化与保存期限 | 必选 |
| PICS-RD-02-05 | 运行观察和检测引用 | 条件必选：支持运行或检测时 |
| PICS-RD-02-06 | 两阶段批量导入 | 条件必选：支持批量导入时 |
| PICS-RD-02-07 | 单机档案导出与恢复 | 必选 |

## 附录 B（资料性）机器可读映射

| 内容 | 文件 |
| --- | --- |
| 请求 Schema | `ousif-protocol-spec/schemas/insurance-platform.schema.json` |
| API | `ousif-protocol-spec/openapi.yaml` |
| 数据投影 | `ousif-connector-core/src/insurance-store.js` |
| CSV 资源与顺序 | `ousif-risk-reduction/examples/insurance/manifest.json` |
| 合成样例 | `ousif-risk-reduction/examples/insurance/*.csv` |

## 参考文献

[[1]] ISO 13374-2:2007, Condition monitoring and diagnostics of machines — Data processing, communication and presentation — Part 2: Data processing. https://www.iso.org/standard/36645.html

[[2]] Industrial Digital Twin Association, Asset Administration Shell submodels. https://industrialdigitaltwin.org/en/content-hub/submodels

[[3]] ISO 14224:2016, Collection and exchange of reliability and maintenance data for equipment. https://www.iso.org/standard/64076.html
