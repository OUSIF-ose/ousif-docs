# OUSIF 保险中台、检测认证与售后维保体系调研记录

| 项目 | 内容 |
| --- | --- |
| 文件编号 | OUSIF-RES-INS-2026-12-09 |
| 版本 | V1.0（公开调研稿） |
| 发起与统筹 | 深圳市中安无人系统研究院（USYS Research） |
| 调研日期 | 2026-12-09 |
| 适用范围 | 连接器中台、风险减量库、主机厂与零部件数据库、检测认证及保险协同工作稿 |

[Read the English companion](INSURANCE_RESEARCH_2026-12-09.en.md)

> 本记录只使用公开监管、标准组织、厂商和保险服务资料。会议材料用于识别业务需求，不作为公开事实、费率、合作关系或保险结论的来源。本文不是法律、精算、认证或承保意见。

## 1. 调研问题与结论

本次调研回答四个问题：哪些数据可以用于风险减量；整机、零部件、操作者、运行、检测与维保如何形成证据链；苹果、大疆、华为的服务体系有哪些可移植机制；哪些保险、认证和合作表述必须保留专业复核。

结论如下：

1. 保险中台应是连接器中台之上的**数据与协作层**，不应成为自动销售、自动费率、自动承保或自动赔付系统。
2. 主机厂型号库、整机实例库、零部件型号库和零部件实例库应分开建设；装拆、更换、校准和维修工单构成其间的关系记录。
3. 服务合同、延保、维保权益和保险保单应分别建模。设备维修权益不能被表述为保险责任，保险保单也不能替代产品法定责任或安全义务。
4. 检测报告、资质、认证和保险材料应保存签发方、范围、标准、有效期、证据引用和核验状态。平台自我声明不等于第三方核验，第三方检测也不等于事故责任认定。
5. 苹果、大疆、华为的可借鉴重点是资产资格、零件溯源、授权维修、权益边界、隐私隔离和服务闭环，不是照搬其价格、承保方或消费电子设备条款。

## 2. 监管与标准边界

### 2.1 风险减量服务

原银保监会办公厅《关于财产保险业积极开展风险减量服务的意见》（银保监办发〔2023〕7 号）支持风险评估、隐患排查、监测预警、培训及第三方服务，同时要求协商一致、数据保护、费用管理和评价回溯。[^R1] 因此，OUSIF 可提供事件、状态、检测、措施和证据的结构化支撑，但保险机构的决策责任与数据安全主体责任不能转移给平台。

2026 年低空保险政策提出建设低空保险信息平台、完善数据规范，并探索承保理赔、飞行运行、企业信用、违法违规、地理、气象和电磁数据共享；到 2027 年的表述是“无人驾驶航空器责任保险强制投保制度初步建立”。[^R2] 这不等于当前所有无人机、无人车和机器人已经适用同一个强制投保规则。

《无人驾驶航空器飞行管理暂行条例》第十二条区分经营性飞行，以及小型、中型、大型无人驾驶航空器的非经营性飞行等情形。[^R3] 平台应保存适用范围、业务性质和法规依据，不宜用单一“全部必须投保”开关替代法律判断。

### 2.2 产品、运行与信息交互

- GB 42590-2023《民用无人驾驶航空器系统安全要求》自 2024-06-01 实施，是相关产品安全要求的重要引用。[^R4]
- GB 46761-2025 与 GB 46750-2025 均自 2026-05-01 实施；具体条款适用性应按产品和运行场景核对。[^R5]
- GB/T 47575-2026《无人驾驶航空器飞行管理与服务信息交互规范》已公布，实施日期为 2026-09-01；接口映射前应核对其正式文本和适用范围。[^R6]
- GB/Z 261-2026《产品数字合格证明交换指南》可用于数字合格证明交换的参考，不应被简化为平台自签“数字合格证”。[^R7]

无人机唯一产品识别码应依据适用的生产管理和编码要求，使用生产者名称代码、型号代码、序列号等法定或标准要素。[^R8][^R9] OUSIF 内部 `asset_id`、厂商 SN、法定唯一产品识别码和实名登记号应分别保存，不沿用未经验证的固定“18 位编码”作为法定标识。

### 2.3 检测与认证

CQC 公开范围包含无人机产品认证或技术评价，但任何具体报告都应核对产品、标准、型号和证书状态。[^R10] CMA 管理强调“一单一库”和能力范围查询，不能把某机构具有 CMA 资质写成“所有无人系统项目均可检”。[^R11]

本中台把 `verification_state=DECLARED` 与 `VERIFIED` 分开。即使记录为 `VERIFIED`，也只表示引用的外部证据已经核验，不表示 OUSIF 具有法定检测、认证或保险审批权限。

## 3. 苹果、大疆、华为服务体系对照

| 观察维度 | 公开做法 | 对 OUSIF 的可移植设计 | 不应照搬的内容 |
| --- | --- | --- | --- |
| 苹果 AppleCare／AppleCare+ | 区分服务计划、设备资格、维修或替换、免赔／服务费及授权服务网络；不同保障文件和地区条款分别说明。[^R12][^R13] | `WARRANTY`、`EXTENDED_WARRANTY`、`SERVICE_CONTRACT`、`INSURANCE_POLICY` 分型；按资产和条款版本确定权益 | 不把某个历史或地区承保方写成苹果全球统一保险方 |
| 苹果零件与维修历史 | 展示 Genuine、Used、Unknown 等零件状态，以及校准完成和装拆历史。[^R14][^R15] | 零部件实例、来源状态、工单、装拆、更换、校准、完成证据和残值处置 | 不把手机零件状态枚举原样当作无人机或机器人的法规分级 |
| 大疆行业无忧 | 按产品提供维修、置换、飞丢、保养等服务，部分产品另含三者险，须读取具体条款。[^R16] | 型号—资产—服务计划—权益—条款版本的绑定；服务履约与保险材料分层 | 不以“行业无忧”名称推导所有机型均有相同保障 |
| 大疆农业关怀计划 | 公开页面列示不同保障项目及合作保险方，并涉及 SN、激活、部件信息、维修额度、免赔和授权维修要求。[^R17] | 整机与零部件信息导入、资格和有效期、维修工单、额度或权益引用的结构化记录 | 不公开或复制商业报价，不把页面列示伙伴外推为 OUSIF 已签约伙伴 |
| 大疆三者险说明 | 具体保险人和责任以电子保单为准。[^R18] | 保存 `terms_version`、`document_ref`、适用期限和人工核验状态 | 不用中台评分替代保险责任和赔付决定 |
| 华为 HUAWEI Care+ | 强调原厂部件、维修网络、权益查询、部分电池服务和维修模式隐私保护。[^R19] | 原厂／来源部件追溯、服务权益查询、维修数据最小化和维修模式隔离 | 不将消费设备权益直接当作无人系统保险条款 |
| 鸿蒙智行服务与保险合作 | 公开服务页面列示车辆保险伙伴，并涉及实名投保支付等要求。[^R20] | 合作关系保存公开审批状态、协议引用和有效期；真实投保另行完成身份与授权 | 不把车辆保险合作方式外推为所有无人系统的统一规则 |

由此可见，适合无人系统的共同骨架是：**设备身份与资格、部件来源与维修履历、运行状态、服务权益、保险材料、独立核验和人工决定**。

## 4. 数据库与接口参考

- ACORD P&C 数据标准与参考架构可用于政策、参与方和理赔语义对照；本项目只借鉴公开概念，不复制受限标准文本。[^R21][^R22]
- ISO 14224:2016 可用于设备分类、故障原因与后果、维修活动、资源、后果和停机数据结构。[^R23]
- ISO 13374-2:2007 与 ISO 13374-3:2012 分别提供状态监测处理／通信和开放架构参考。[^R24][^R25]
- IEC 63278 资产管理壳体系及 IDTA 公开子模型可参考数字铭牌、层级结构、技术数据、维护指令和资产生命周期文件。[^R26]
- 智能网联汽车测试与示范管理材料涉及车辆识别、检测、保险凭证、远程监控平台和运行记录，可用于无人车运行证据映射，但不能直接替代不同地区的道路准入规则。[^R27]
- ISO 13482:2014 当前仍应按官方状态使用；第二版处于出版流程时不能提前写成现行版本。[^R28][^R29]
- ISO 3691-4:2023 可为无人驾驶工业车辆及维护模式提供参考，适用前仍须核对设备类别。[^R30]

这些来源不会自动合并为一张“万能表”。OUSIF 只建立稳定的内部语义和外部引用，具体标准映射应有版本、适用范围和测试用例。

## 5. 对建设方案的纠偏

| 待纠偏设想 | 本阶段采用口径 |
| --- | --- |
| 通过“借用”保险经纪牌照开展业务 | 不采用。保险经纪许可证不得出租、出借或转让；合作主体和职责须依法确认。[^R31] |
| 平台接管保险机构全部数据安全责任 | 不采用。保险机构不能将数据安全主体责任外包，平台按合同和授权承担自身义务。[^R32][^R33] |
| 以分数自动生成费率、保险责任或赔付 | 不采用。`OUSIF-DEMO-RISK@1.0.0` 仅用于演示优先级，所有保险决定由有权限的主体人工处理。 |
| 一次登记即形成真实合作关系 | 不采用。合作关系默认 `PRIVATE`，只有独立公开审批后才可标记 `PUBLIC_APPROVED`。 |
| 有检测或 CMA 即证明所有项目合规 | 不采用。必须核对检测标准、对象、能力范围、报告和有效期。 |
| 导入操作者完整身份和金融信息以便追溯 | 不采用。默认去标识化主体引用，并记录目的、告知和保存期限；敏感信息交由有权限的受控系统处理。 |

个人信息处理应遵循最小必要、目的限定、保存期限、告知和适用的单独同意；涉及自动化决策时应保证透明并提供人工复核等机制。[^R34]

## 6. 工程落地映射

| 调研结论 | 已实现模拟模块 | 标准工作稿 |
| --- | --- | --- |
| 机构角色与责任边界 | `InsurancePlatformService.registerOrganization`、资质及合作记录 | RD-01、RD-03 |
| 主机厂与整机底数 | 型号库、整机实例库、连接器设备关联 | RD-02 |
| 零部件与维修历史 | 零部件型号／实例、装拆更换、校准、工单和残值处置 | RD-02 |
| 运行与操作者责任 | 去标识化操作者、控制模式、控制会话、健康及证据 | RD-01、RD-02 |
| 检测认证与范围核验 | 报告、标准引用、结果、有效期、核验状态和证据 | RD-03 |
| 风险减量联动 | 非 PASS 检测→既有 RiskEvent→演示评分→Mitigation | RD-01 |
| 服务与保险分层 | 服务计划、产品条款、模拟保单、范围预核对和材料提交 | RD-03 |
| 可审计批量导入 | 12 类资源、1–500 行、预览验证、原内容写入、逐行结果 | RD-02、RD-03 |

实现与 API 见 `ousif-risk-reduction/src/insurance-platform.js`、`ousif-connector-core/src/insurance-store.js` 和 `ousif-protocol-spec/openapi.yaml`。上述均为模拟实现，不代表真实保险、检测认证或实机连接已经建立。

## 7. 后续需专业方确认

1. 由保险及法律专业方确认业务资格、产品条款、数据授权、告知文本、保存期限和地区适用规则。
2. 由检测认证机构确认标准、能力范围、报告核验和认证标识使用条件。
3. 由主机厂和零部件企业确认型号、序列、维修和校准数据的权威来源及共享范围。
4. 由运营方确认操作者、控制会话、事件、现场处置和证据保全流程。
5. 由标准会议决定 RD-01～RD-03 与现有 OUSIF-3.2、6.1、6.2、ADP 及场景分册的继承和归并关系。

## 参考资料

[^R1]: 中国政府网，银保监办发〔2023〕7 号《关于财产保险业积极开展风险减量服务的意见》。https://www.gov.cn/zhengce/zhengceku/2023-01/31/content_5739343.htm
[^R2]: 中国民用航空局，2026 年《推动低空保险高质量发展的实施意见》。http://www.caac.gov.cn/XXGK/XXGK/ZCFB/202602/t20260212_230056.html
[^R3]: 中国政府网，《无人驾驶航空器飞行管理暂行条例》。https://www.gov.cn/zhengce/zhengceku/202306/content_6888800.htm
[^R4]: 国家市场监督管理总局，GB 42590-2023《民用无人驾驶航空器系统安全要求》发布说明。https://www.samr.gov.cn:8890/xw/zj/art/2023/art_c6f510fdf6fb4a59836770b68fb5a2cc.html
[^R5]: 国家市场监督管理总局，GB 46761-2025、GB 46750-2025 相关发布信息。https://www.samr.gov.cn/xw/sj/art/2025/art_d802799857c248f7b42b2d33abf0d68a.html
[^R6]: 国家标准全文公开系统，GB/T 47575-2026《无人驾驶航空器飞行管理与服务信息交互规范》。https://openstd.samr.gov.cn/bzgk/std/showGb?type=online&hcno=F5C4C49E2761CC5EAB22130B73F14229&request_locale=zh
[^R7]: 国家标准全文公开系统，GB/Z 261-2026《产品数字合格证明交换指南》。https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=004DE6CB3F5AEBCB358AE0CB92B65EDA
[^R8]: 工业和信息化部，民用无人驾驶航空器唯一产品识别码相关生产管理规定。https://www.miit.gov.cn/gyhxxhb/jgsj/cyzcyfgs/bmgz/jdcjxl/art/2024/art_60819d411ad149d58ac3b0a03fd05fcb.html
[^R9]: 工业和信息化部，民用无人驾驶航空器生产管理若干规定政策解读。https://www.miit.gov.cn/zwgk/zcjd/art/2023/art_33c81673ed0245ee85e46d3be04ad332.html
[^R10]: 中国质量认证中心，无人机认证相关业务范围。https://www.cqc.com.cn/www/chinese/c/2021-08-20/553764.shtml
[^R11]: 国家市场监督管理总局，检验检测机构资质认定“一单一库”及能力范围管理。https://www.samr.gov.cn/rzjgs/xczl/art/2026/art_b1a54b8398da4f03a910ad0f8c1c2afb.html
[^R12]: Apple, AppleCare products. https://www.apple.com/applecare/
[^R13]: Apple Support, Theft and loss claims for iPhone. https://support.apple.com/iphone/theft-loss-claims
[^R14]: Apple Support, iPhone parts and service history. https://support.apple.com/en-us/102658
[^R15]: Apple Support, Parts and repair history and calibration information. https://support.apple.com/en-us/123123
[^R16]: DJI Enterprise，DJI Care 行业无忧。https://enterprise.dji.com/cn/djicare-enterprise
[^R17]: DJI，农业关怀计划公开说明。https://repair.dji.com/help/content?customId=01700009250&spaceId=17&re=CN&lang=zh-CN&documentType=&paperDocType=ARTICLE
[^R18]: DJI 支持，第三者责任险相关说明。https://support.dji.com/help/content?customId=zh-cn03400006899&spaceId=34&re=CN&lang=zh-CN
[^R19]: 华为消费者业务，HUAWEI Care+ 服务说明。https://consumer.huawei.com/cn/support/huawei-care/
[^R20]: 鸿蒙智行，服务与保险合作公开说明。https://hima.auto/zhijie/service/
[^R21]: ACORD, Property & Casualty Data Standards. https://www.acord.org/standards-architecture/acord-data-standards/Property_Casualty_Data_Standards
[^R22]: ACORD, Reference Architecture. https://www.acord.org/standards-architecture/reference-architecture
[^R23]: ISO, ISO 14224:2016. https://www.iso.org/standard/64076.html
[^R24]: ISO, ISO 13374-2:2007. https://www.iso.org/standard/36645.html
[^R25]: ISO, ISO 13374-3:2012. https://www.iso.org/standard/37611.html
[^R26]: Industrial Digital Twin Association, Asset Administration Shell submodels. https://industrialdigitaltwin.org/en/content-hub/submodels
[^R27]: 中国政府网，智能网联汽车道路测试与示范应用管理规范（试行）相关材料。https://www.gov.cn/zhengce/zhengceku/2021-08/03/content_5629199.htm
[^R28]: ISO, ISO 13482:2014. https://www.iso.org/standard/53820.html
[^R29]: ISO, ISO 13482 second-edition development record. https://www.iso.org/standard/83498.html
[^R30]: ISO, ISO 3691-4:2023. https://www.iso.org/standard/83545.html
[^R31]: 国家金融监督管理总局，保险经纪监管相关规定。https://www.nfra.gov.cn/cn/view/pages/rulesDetail.html?docId=1025629
[^R32]: 国家金融监督管理总局，银行保险机构数据安全管理办法。https://www.nfra.gov.cn/cn/view/pages/governmentDetail.html?docId=1192311&itemId=861&generaltype=1
[^R33]: 国家金融监督管理总局，数据安全与外包责任相关监管说明。https://www.nfra.gov.cn/cn/view/pages/ItemDetail.html?docId=1029035
[^R34]: 全国人民代表大会，《中华人民共和国个人信息保护法》。http://www.npc.gov.cn/c2/c30834/202108/t20210820_313088.html
