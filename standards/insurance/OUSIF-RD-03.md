# OUSIF 检测认证、服务权益与保险合作材料接口规范

| 项目 | 内容 |
| --- | --- |
| 工作稿编号 | OUSIF-WD-RD-03-2027 |
| 英文名称 | OUSIF interface specification for testing and certification references, service entitlements and insurance-collaboration materials |
| 版本 | V0.1（会议审议工作稿） |
| 提出与统筹 | 深圳市中安无人系统研究院（USYS Research） |
| 建议工作组 | WG-TEST 测试认证组、WG-APP 应用组、WG-SEC 安全组联合审议 |
| 编制日期 | 2026-12-09 |

> 本工作稿编号不是正式团体标准编号。本文件未经过立项批准、征求意见、技术审查或发布，不构成检测认证规则、保险条款、监管备案证明或法律意见。

## 前言

本文件按照 GB/T 1.1—2020 的规定起草，规范标准的条款组织参照 GB/T 20001.5—2017。请注意本文件的某些内容可能涉及专利；参与单位应披露已知必要专利及专利申请并提供许可声明。

本文件由深圳市中安无人系统研究院提出并统筹。归口单位、起草单位和主要起草人由正式程序及编制任务书确定。

## 引言

售后维保、服务权益、检测认证和保险材料常围绕同一设备发生，但其签发主体、法律依据、有效期和责任不同。平台若把它们合并为“保障”或“认证”，容易误导参与者。本文件建立分型、版本、范围、证据和人工决定的接口边界。

## 1 范围

本文件规定无人系统检测报告与认证引用、机构与操作者资质、保修与服务计划、维保权益、保险产品与条款版本、合作关系、模拟保单、覆盖范围预核对、报案材料及真实对接前置条件。

本文件适用于主机厂、零部件企业、运营方、维保方、检测认证机构、保险公司、保险经纪公司、融资租赁机构和平台之间的数据交换与模拟联调。

本文件不规定具体产品价格、费率、佣金、承保条件、保险责任、赔付金额或监管审批结论，不授权任何主体出租、出借或转让许可证。

## 2 规范性引用文件

下列文件中的内容通过文中的规范性引用而构成本文件必不可少的条款。注日期引用仅适用所注日期版本；不注日期引用适用最新版本（包括所有修改单）。工作稿引用用于同步审议，不表示其已发布。

- OUSIF-0《术语与总体架构》（会议审议工作稿）。
- OUSIF-1.1《消息契约：统一信封与幂等》（会议审议工作稿）。
- OUSIF-3.1《安全与身份：证书与授权》（会议审议工作稿）。
- OUSIF-3.2《数据分级与法定作业门禁》（会议审议工作稿）。
- OUSIF-6.1《一致性与认证：测试方法》（会议审议工作稿）。
- OUSIF-WD-RD-01-2027《风险减量与保险中台通用要求》（会议审议工作稿）。
- OUSIF-WD-RD-02-2027《无人系统保险协同数据规范》（会议审议工作稿）。

## 3 术语和定义

| 术语 | 英文 | 定义 |
| --- | --- | --- |
| 检测报告引用 | inspection-report reference | 对特定对象、标准、结果、发现项、签发方和有效期的受控报告引用。 |
| 认证引用 | certification reference | 对具备相应权限主体所签发证书及其范围、状态和有效期的引用。 |
| 服务计划 | service plan | 由服务提供方承担的保修、延保、服务合同或维保权益记录。 |
| 保险产品记录 | insurance-product record | 对保险产品、条款版本、保障类别、有效期和审核状态的结构化描述。 |
| 覆盖范围预核对 | coverage precheck | 按模拟保单的事件时间、设备范围和事件类型进行材料核对，不是保险责任判断。 |
| 报案材料 | claim-evidence package | 将保单、事件、操作员和证据清单关联起来供人工复核的材料集合。 |
| 合作关系 | partner link | 两方机构之间具有类型、协议、期限、核验和公开状态的关系记录。 |
| 公开审批 | publicity approval | 对合作关系或机构公开资料进行独立披露授权的过程。 |

## 4 总体原则

1. 检测、认证、维修、服务和保险应分别记录签发或责任主体、对象、范围、版本、有效期、证据和状态。
2. 技术测试、产品认证、事故调查、保险责任认定和赔付决定是不同活动，不应相互替代。
3. 外部标准语义可参考 ACORD 的政策、参与方和理赔概念，但不得复制受限文本或未经验证直接宣称兼容。[[1]]
4. 数字合格证明交换可参考 GB/Z 261-2026；平台生成的记录不应自动称为法定数字合格证明。[[2]]
5. 所有真实合作、产品销售、投保、承保、理赔和公开披露均须独立授权和专业复核。

## 5 检测、认证与资质接口要求

| 要求编号 | 规范性要求 | 验证证据 |
| --- | --- | --- |
| OUSIF-RD-03-REQ-001 | 检测报告应绑定整机资产、检测或认证机构、报告类型、标准引用、结果、证据引用和创建人；宜包含签发时间、有效期和发现项。 | 报告记录、必填项测试 |
| OUSIF-RD-03-REQ-002 | 检测机构、标准、对象、型号和能力范围应分别核对；具有某项 CMA 或其他资质不应被解释为所有无人系统项目均在能力范围内。 | 能力范围审查、负向测试 |
| OUSIF-RD-03-REQ-003 | `DECLARED` 仅表示声明登记；`VERIFIED` 仅表示所引用的外部证据已核验。二者均不应被显示为 OUSIF 自行签发检测或认证。 | 页面文本、状态测试 |
| OUSIF-RD-03-REQ-004 | 资质记录应包含主体类型、主体 ID、类型、签发方、有效期、范围和证据；过期、撤销、未知或范围不匹配时不应形成有效资格结论。 | 资质状态与时间测试 |
| OUSIF-RD-03-REQ-005 | 检测结果为非 PASS 时可按 OUSIF-RD-01 触发风险减量联动；检测结果不应自动决定保险责任或赔付。 | 联动记录、保险隔离测试 |

## 6 服务计划与保险分型要求

| 要求编号 | 规范性要求 | 验证证据 |
| --- | --- | --- |
| OUSIF-RD-03-REQ-006 | 保修、延保、服务合同、维保权益和保险保单应使用不同计划类型或对象，不应以一个“保障计划”字段混写。 | 数据模型和类型测试 |
| OUSIF-RD-03-REQ-007 | 服务计划应记录提供方、计划类型、适用资产、有效期、权益和文档引用；保险责任不得从维修或置换权益自动推导。 | 服务计划记录、条款映射 |
| OUSIF-RD-03-REQ-008 | 保险产品记录应绑定保险方和条款版本，可绑定经纪方；保障类别、有效期和文档引用应完整。 | 产品记录、角色测试 |
| OUSIF-RD-03-REQ-009 | 模拟产品应保持 `regulatory_filing_state=NOT_VERIFIED`、`automatic_pricing=false`、`automatic_underwriting=false`；内部审核状态不应被解释为监管备案或销售许可。 | 固定边界和页面检查 |
| OUSIF-RD-03-REQ-010 | 合作关系应记录双方、关系类型、协议引用、有效期、核验状态和公开状态；默认应为 `PRIVATE`，公开前应取得独立授权。 | 合作记录、公开负向测试 |
| OUSIF-RD-03-REQ-011 | 保险经纪或其他受许可业务应由具备相应资格的主体承担；平台不应实现出租、出借或转让许可证的业务流程。 | 主体资格审查、流程检查 |
| OUSIF-RD-03-REQ-012 | 模拟保单应明确标记 `SIMULATED_UNVERIFIED`，覆盖范围预核对应分别返回时间、设备与事件类型检查结果，并保持 `coverage_determined=false`、`liability_determined=false`。 | 预核对响应、负向测试 |
| OUSIF-RD-03-REQ-013 | 报案材料应关联模拟保单、已评估事件和同一材料操作员；模拟提交只产生模拟回执和人工待审状态，不应显示为真实受理、批准、拒赔或赔付。 | 报案材料、状态和文本检查 |
| OUSIF-RD-03-REQ-014 | 真实保险对接前应完成合作方身份、合法资格、正式接口、授权、字段与条款映射、证据保全、隐私、留存、安全和人工复核评审。 | 上线门禁与专业评审记录 |

## 7 数据字段与状态

### 7.1 检测与资质

| 字段 | 必备度 | 要求 |
| --- | --- | --- |
| `report_type` | 必选 | `PRE_OPERATION／PERIODIC／DAMAGE／CALIBRATION／CERTIFICATION／OTHER` |
| `standard_refs` | 必选 | 一个或多个适用标准／方法，保留版本和范围 |
| `result` | 必选 | `PASS／FAIL／CONDITIONAL／UNKNOWN` |
| `verification_state` | 可选 | 检测为 `DECLARED／VERIFIED／UNKNOWN／REJECTED`；资质另含 `EXPIRED／REVOKED` |
| `valid_until` | 条件必选 | 有有效期的报告、资质、产品或合作应填写 |
| `scope` | 资质必选 | 明确能力或许可范围，不应使用无限定表述 |

### 7.2 服务与保险

| 字段 | 必备度 | 要求 |
| --- | --- | --- |
| `plan_type` | 服务计划必选 | `WARRANTY／EXTENDED_WARRANTY／SERVICE_CONTRACT／INSURANCE_POLICY／MAINTENANCE_PACKAGE` |
| `entitlements` | 服务计划必选 | 权益对象数组，至少包含名称或权益类型及适用范围 |
| `coverage` | 产品必选 | `THIRD_PARTY_LIABILITY／HULL_DAMAGE／OPERATOR_ACCIDENT／CARGO／CYBER_DATA／RECALL／OTHER` |
| `terms_version` | 产品、模拟保单必选 | 对应实际条款文档版本 |
| `review_state` | 产品可选 | `DRAFT／UNDER_REVIEW／PILOT_AUTHORIZED／SUSPENDED`，不是监管状态 |
| `regulatory_filing_state` | 产品系统生成 | 本模拟实现固定 `NOT_VERIFIED` |
| `relation_type` | 合作关系必选 | `UNDERWRITING／BROKERAGE／MAINTENANCE／INSPECTION／CERTIFICATION／DATA_SERVICE／FINANCING／REINSURANCE／OTHER` |
| `publicity_state` | 合作关系可选 | `PRIVATE／PUBLIC_APPROVED`，默认 `PRIVATE` |

## 8 模拟保单和报案材料流程

1. 登记模拟保单，核对保险方、产品、期限、覆盖事件、设备清单、条款版本、适用域、文档和操作员。
2. 对已评估事件执行覆盖范围预核对。`ELIGIBLE_FOR_REVIEW` 仅表示可进入人工材料复核，`NOT_ELIGIBLE` 仅表示当前预核对不满足。
3. 创建报案材料，保存事件集合、材料操作员和证据清单摘要。
4. 由同一材料操作员执行模拟提交。通过后状态为 `PENDING_INSURER_REVIEW`，外部回执为 `RECEIVED_SIMULATED`。
5. 真实保险方决定只能来自经授权的独立外部系统或人员；本模拟实现不写入批准、拒赔或赔付结论。

低空保险信息平台与数据共享应按适用政策探索，具体数据范围、共享目的和权限须逐项确认，不应把探索方向写成已完成的监管接口。[[3]]

## 9 安全、隐私与公开

个人身份、金融账户、精确轨迹和保险材料应根据目的最小化处理。自动化决策应透明，并在适用时提供人工复核。个人信息的告知、保存期限和单独同意等要求应按实际处理活动落实。[[4]]

平台应防止跨租户读取、未授权导出、证据替换和合作关系未经审批公开。公开仓库不得包含真实报价、佣金、股权、意向方、未签协议、访问凭据或生产数据。

## 10 一致性与测试

| 用例编号 | 测试方法 | 覆盖要求 |
| --- | --- | --- |
| OUSIF-RD-03-T01 | 缺少资产、机构、标准或证据时提交检测报告，检查拒绝。 | REQ-001 |
| OUSIF-RD-03-T02 | 以不匹配的能力范围或过期资质形成资格结论，检查阻断。 | REQ-002、REQ-004 |
| OUSIF-RD-03-T03 | 检查 DECLARED、VERIFIED 和 OUSIF 认证的页面与导出文本不会混淆。 | REQ-003 |
| OUSIF-RD-03-T04 | 对 PASS 和非 PASS 报告分别联动，核对边界及无保险决定。 | REQ-005 |
| OUSIF-RD-03-T05 | 分别登记服务合同、维保权益和模拟保险计划，核对类型与责任不混用。 | REQ-006、REQ-007 |
| OUSIF-RD-03-T06 | 登记保险产品并尝试自动定价或备案通过，检查固定拒绝或不可用。 | REQ-008、REQ-009 |
| OUSIF-RD-03-T07 | 未获公开审批时尝试公开合作，检查保持 PRIVATE。 | REQ-010、REQ-011 |
| OUSIF-RD-03-T08 | 对过期保单、设备未覆盖、事件未覆盖分别预核对，核对不构成责任决定。 | REQ-012 |
| OUSIF-RD-03-T09 | 对未评估事件、操作员不一致和重复提交分别测试，检查拒绝或幂等回执。 | REQ-013 |
| OUSIF-RD-03-T10 | 未提供真实授权、接口和隐私评审时尝试开启真实连接，检查上线门禁不通过。 | REQ-014 |

## 附录 A（规范性）PICS 与专业复核声明

| PICS 编号 | 声明内容 | 必备度 |
| --- | --- | --- |
| PICS-RD-03-01 | 检测对象、标准、范围、结果和证据 | 必选 |
| PICS-RD-03-02 | 资质有效期和核验状态 | 必选 |
| PICS-RD-03-03 | 服务计划与保险分型 | 必选 |
| PICS-RD-03-04 | 产品条款版本与备案未核验边界 | 必选 |
| PICS-RD-03-05 | 合作核验与公开审批 | 条件必选：支持合作网络时 |
| PICS-RD-03-06 | 模拟保单预核对与材料提交 | 条件必选：支持模拟保险材料时 |
| PICS-RD-03-07 | 真实对接专业评审 | 条件必选：申请真实对接时 |

## 附录 B（资料性）参考实现映射

| 内容 | 参考接口／文件 |
| --- | --- |
| 检测与资质 | `insurance/platform/inspections`、`insurance/platform/credentials` |
| 服务计划 | `insurance/platform/service-plans` |
| 保险产品和合作 | `insurance/platform/products`、`insurance/platform/partner-links` |
| 模拟保单与预核对 | `insurance/policies`、`insurance/coverage/check` |
| 报案材料 | `insurance/claims`、`insurance/claims/{claim}/submit` |
| 领域实现 | `ousif-risk-reduction/src/index.js`、`insurance-platform.js` |

## 参考文献

[[1]] ACORD, Property & Casualty Data Standards and Reference Architecture. https://www.acord.org/standards-architecture/acord-data-standards/Property_Casualty_Data_Standards

[[2]] 国家标准全文公开系统，GB/Z 261-2026《产品数字合格证明交换指南》。https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=004DE6CB3F5AEBCB358AE0CB92B65EDA

[[3]] 中国民用航空局，2026 年《推动低空保险高质量发展的实施意见》。http://www.caac.gov.cn/XXGK/XXGK/ZCFB/202602/t20260212_230056.html

[[4]] 全国人民代表大会，《中华人民共和国个人信息保护法》。http://www.npc.gov.cn/c2/c30834/202108/t20210820_313088.html
