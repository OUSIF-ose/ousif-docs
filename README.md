# OUSIF 文档与社区

[![Checks](https://github.com/OUSIF-ose/ousif-docs/actions/workflows/check-bilingual.yml/badge.svg?branch=main)](https://github.com/OUSIF-ose/ousif-docs/actions/workflows/check-bilingual.yml)
[![License](https://img.shields.io/badge/license-CC_BY_4.0-blue)](LICENSE)

> 开放式无人系统接口标准体系的技术文档、标准修订、工程证据和社区治理入口。

## 从这里开始

| 我要做的事 | 看这里 |
|---|---|
| 把一台真机接进来（硬件工程师、部署工程师） | [设备接入手册](devices/README.md)，适用于任何厂商：[设备 Profile 填写指南](devices/profile-guide.md)、[通用状态字段](devices/state-fields.md)；已登记的型号和各自的证据等级见[设备目录](devices/catalog.md) |
| 给新厂商、新型号做适配 | [接入新厂商、新型号](devices/new-device.md)、[按协议接入](devices/protocols.md)（MAVLink、VDA 5050、ROS 2）、[厂商信息表](devices/vendor-form.md)（[Word](devices/vendor-form.docx)）、[型号手册模板](devices/model-template.md)、[设备目录的登记规则](devices/listing.md) |
| 部署连接器 | [ousif-connector-core/deploy](https://github.com/OUSIF-ose/ousif-connector-core/blob/main/deploy/README.md) |
| 调用接口 | [ousif-protocol-spec](https://github.com/OUSIF-ose/ousif-protocol-spec)：OpenAPI、AsyncAPI、设备 Profile 格式和示例 |
| 检查自己的实现是否符合规范 | [ousif-conformance-suite](https://github.com/OUSIF-ose/ousif-conformance-suite) |
| 修改网站 https://ousif.usys.fun/new/ | [site/README.md](site/README.md) |
| 参与社区 | [社区治理说明](COMMUNITY.md)、[贡献指南](https://github.com/OUSIF-ose/.github/blob/main/CONTRIBUTING.md) |

## 全部文档

| 文档 | 用途 |
|---|---|
| [ADR-0002 设备能力用功能簇定义文件描述](adr/ADR-0002_CAPABILITY_CLUSTERS.md) | 架构决定：命令的参数与结果格式、三类控制类别、标准功能簇与扩展包、实施顺序 |
| [ADR-0002 — English](adr/ADR-0002_CAPABILITY_CLUSTERS.en.md) | Full English translation of the decision on capability clusters and extension packs |
| [ADR-0001 实现层合并为单仓库](adr/ADR-0001_REPOSITORY_STRUCTURE.md) | 架构决定：实现层合并为一个仓库、空仓库归档的理由和后果 |
| [ADR-0001 — English](adr/ADR-0001_REPOSITORY_STRUCTURE.en.md) | Full English translation of the decision on the repository structure |
| [0.9.0-draft.0 保险中台发布说明](RELEASE_0.9.0-draft.0.md) | 数据库、保险协作、CSV、风险联动、双环境验收和审核证据 |
| [2026-12-09 保险中台建设进展](progress/2026-12-09.md) | 本周期功能、实测证据、缺陷修复、时钟治理和下一周期任务 |
| [0.9.0-draft.0 Release Notes — English](RELEASE_0.9.0-draft.0.en.md) | Full English translation of the insurance-platform release notes |
| [保险中台标准工作稿](standards/insurance/README.md) | RD-01～RD-03、38 条要求、28 个测试设计、编制说明与正式 DOCX |
| [保险中台架构、数据库与部署](INSURANCE_PLATFORM.md) | 16 张投影表、37 个保险操作、两阶段导入、部署与安全边界 |
| [Insurance Platform — English](INSURANCE_PLATFORM.en.md) | Full English translation of the architecture, database and deployment guide |
| [各方参与者操作指南](INSURANCE_PARTICIPANT_GUIDE.md) | 主机厂、零部件、运营、维保、检测认证、保险、经纪和平台的分角色步骤；[正式 DOCX](OUSIF保险中台各方参与者操作指南.docx) |
| [Participant Guide — English](INSURANCE_PARTICIPANT_GUIDE.en.md) | Full English translation of the participant guide |
| [保险、检测认证与维保调研记录](INSURANCE_RESEARCH_2026-12-09.md) | 监管、标准、苹果／大疆／华为、ACORD／ISO／AAS 和方案纠偏 |
| [Insurance Research — English](INSURANCE_RESEARCH_2026-12-09.en.md) | English companion with the same public sources and implementation boundaries |
| [2027 年标准草案与会议审议材料](standards/2027/README.md) | 18 份标准草案、6 份完整英文版、会议总册、编制说明、预研报告、DOCX 与条款追踪 |
| [2027 Standards Review Package — English](standards/2027/README.en.md) | English index and complete translations for OUSIF-0／1／2 |
| [2026-12-07 标准草案编制进展](progress/2026-12-07.md) | 现行编写依据、145 条要求、27 份 DOCX 验证、会议裁决与发布边界 |
| [CR-015 多设备授权、离线协同与风险减量接口](AUTHORIZATION_RISK_REDUCTION.md) | 南北向适配、授权时限、撤销、防重放、风险事件、减量措施与模拟保险预核对 |
| [CR-015 Authorization and Risk Reduction — English](AUTHORIZATION_RISK_REDUCTION.en.md) | Full English translation of the authorization, offline coordination and risk-reduction candidate |
| [0.8.0-draft.0 发布说明](RELEASE_0.8.0-draft.0.md) | 授权、离线协同、独立风险库、模拟保险接口与双环境验收 |
| [0.8.0-draft.0 Release Notes — English](RELEASE_0.8.0-draft.0.en.md) | Full English translation of the authorization and risk-reduction release notes |
| [修订版蓝本对齐记录](BLUEPRINT_ALIGNMENT_2026-12-05.md) | 架构、社区、中台、标准立项与编制说明的统一口径及后续事项 |
| [Blueprint Alignment — English](BLUEPRINT_ALIGNMENT_2026-12-05.en.md) | Full English translation of the revised-blueprint alignment record |
| [品牌、标志与产权说明](BRAND.md) | OUSIF／USYS Research 标志、标准色、发起方、版权和许可边界 |
| [Brand and Ownership — English](BRAND.en.md) | Full English translation of the OUSIF brand and ownership guide |
| [通用设备 Profile 与接入自检规范（CR-014）](DEVICE_PROFILE_ONBOARDING.md) | 设备声明、受控发现、线上／离线自检、动态参数、协同调试和实机六环节 |
| [Device Profile and Onboarding — English](DEVICE_PROFILE_ONBOARDING.en.md) | Full English translation of the CR-014 device Profile and onboarding specification |
| [灵犀 X2 与 D1 Ultra 接入部署及马戏表演示范操作说明书 V1.2](X2_D1_CIRCUS_DEMO_MANUAL_V1.2.md) | 智元官网资料修订版：三种启动方式、模式迁移异步确认、容器开发、D1 只读验收与控制权切换、高动态动作门禁；[正式 DOCX](OUSIF灵犀X2与D1Ultra接入部署及马戏表演示范操作说明书V1.2.docx) |
| [V1.2 官网资料逐项修订记录](VENDOR_DOC_REVIEW_2026-12-07.md) | R-01～R-20 差异、O-01～O-15 官方来源、实际校验结果与未验证边界 |
| [V1.1 原始手册](X2_D1_CIRCUS_DEMO_MANUAL.md) | 保留作历史基线；[原始 DOCX](OUSIF灵犀X2与D1Ultra接入部署及马戏表演示范操作说明书.docx) |
| [社区简介](COMMUNITY_OVERVIEW.md) | 定位、当前能力、仓库地图与参与方式 |
| [社区治理说明](COMMUNITY.md) | 变更、双平台、许可与贡献流程 |
| [Community Governance — English](COMMUNITY.en.md) | Full English translation of the OUSIF community governance document |
| [技术趋势与标准体系研究](TECHNOLOGY_TRENDS_2026.md) | 世界模型、物理 AI、具身智能、接口与标准趋势 |
| [标准修订与新版本立项建议](STANDARD_REVIEW_2026-12-04.md) | 蓝本批次、旧标准 CR、六阶段编制流程和验收门槛 |
| [Standards Revision Proposal — English](STANDARD_REVIEW_2026-12-04.en.md) | Full English translation of the standards revision and new-version proposal |
| [CR-012 Topic 迁移评审包](CR-012_TOPIC_MIGRATION.md) | 映射规则、迁移样例、参考实现、正负向测试、灰度与回退原则 |
| [CR-012 Topic Migration — English](CR-012_TOPIC_MIGRATION.en.md) | Full English translation of the CR-012 engineering review package |
| [中英文内容覆盖与后续翻译清单](BILINGUAL_COVERAGE.md) | 双语现状、优先级、控制台与 API 国际化建议 |
| [D1 Ultra 机器狗接口与远遥部署指南](D1_ULTRA_TELEOP_DEPLOYMENT.md) | 0.7.0 时期的模拟远遥部署，保留作参考；接真机请看[设备接入手册](devices/README.md) |
| [D1 Ultra Guide — English](D1_ULTRA_TELEOP_DEPLOYMENT.en.md) | Full English translation of the D1 interface and teleoperation deployment guide |
| [灵犀 X2 接口与远程导览部署指南](X2_REMOTE_GUIDE_DEPLOYMENT.md) | 0.7.0 时期的模拟导览部署，保留作参考；接真机请看[设备接入手册](devices/README.md) |
| [Lingxi X2 Guide — English](X2_REMOTE_GUIDE_DEPLOYMENT.en.md) | Full English translation of the X2 interface and remote-guide deployment guide |
| [站点与仓库对齐清单](SITE_ALIGNMENT.md) | 两个既有站点的定位和待优化项 |
| [Phase 1 历史模拟器](LIBRARY_OVERVIEW.md) | 早期 Python 参考代码及其非生产边界 |
| [长期进展报告机制](REPORTING.md) | 每周真实指标、月度工程报告和大会证据链 |
| [0.7.0-draft.5 发布说明](RELEASE_0.7.0-draft.5.md) | CR-014 Device Profile、六步接入联调、120 项回归、三地各 67 项浏览器验收 |
| [draft.5 Release Notes — English](RELEASE_0.7.0-draft.5.en.md) | Full English translation of the Device Profile and onboarding release notes |
| [0.7.0-draft.4 发布说明](RELEASE_0.7.0-draft.4.md) | 首页联合品牌区、四色实时统计、三地各 53 项浏览器验收和双环境同源镜像 |
| [draft.4 Release Notes — English](RELEASE_0.7.0-draft.4.en.md) | Full English translation of the homepage branding and deployment release notes |
| [0.7.0-draft.3 发布说明](RELEASE_0.7.0-draft.3.md) | 双 VI 品牌改版、Copyright、三地各 51 项浏览器验收和双环境镜像 |
| [draft.3 Release Notes — English](RELEASE_0.7.0-draft.3.en.md) | Full English translation of the branding and deployment release notes |
| [2026-12-06 CR-012／CR-014 与品牌改版进展](progress/2026-12-06.md) | Topic 映射、设备 Profile、接入联调、品牌产权和双环境发布证据 |
| [0.7.0-draft.2 发布说明](RELEASE_0.7.0-draft.2.md) | 双设备图片、S4 马戏表演、141 项浏览器检查与实机限制 |
| [2026-12-05 马戏表演追加进展](progress/2026-12-05-circus.md) | 双机连接、虚拟围栏、5 组联动、双环境同源镜像 |
| [0.7.0-draft.1 发布说明](RELEASE_0.7.0-draft.1.md) | D1 远遥、X2 导览、双环境证据与实机限制 |
| [2026-12-05 建设进展报告](progress/2026-12-05.md) | 两类设备接口、123 项浏览器检查、问题修复与下一周期门禁 |
| [0.7.0-draft.0 发布说明](RELEASE_0.7.0-draft.md) | 中台初稿、测试证据、已知限制和下一步 |
| [2026-12-04 建设进展报告](progress/2026-12-04.md) | 双平台、双环境、测试证据、问题与下一周期任务 |

## 工程入口

- 中台核心：[ousif-connector-core](https://github.com/OUSIF-ose/ousif-connector-core)
- 机器可读契约：[ousif-protocol-spec](https://github.com/OUSIF-ose/ousif-protocol-spec)
- 可视化控制台：[ousif-connector-core/apps/console](https://github.com/OUSIF-ose/ousif-connector-core/tree/main/apps/console)
- 独立风险减量库：[ousif-connector-core/packages/risk-reduction](https://github.com/OUSIF-ose/ousif-connector-core/tree/main/packages/risk-reduction)
- 双环境部署：[ousif-connector-core/deploy](https://github.com/OUSIF-ose/ousif-connector-core/tree/main/deploy)
- 一致性测试：[ousif-conformance-suite](https://github.com/OUSIF-ose/ousif-conformance-suite)
- 既有运行控制台 v0.6.0：https://152.136.39.242/ousif/
- 企业交流与调研演示：http://43.136.64.97/

## 内容发布纪律

“已实现”“模拟演示”“待联调”“规划中”“已认证”必须分别使用。规划指标不得写成实测结果，模拟结果不得写成厂商实机证据，软件一致性不得写成生产安全认证。涉及法规、保险和认证的内容应由相应专业方复核。

## 双语同步检查

设备接入手册、D1 与 X2 部署指南、社区治理、标准立项报告、蓝本对齐记录和 CR-012 评审包的中英文文件必须成对修改。`scripts/check-devices.mjs` 检查 `devices/` 里两种语言的章节、表格和命令是否一致，以及相对链接是否有效。`scripts/check-bilingual.mjs` 检查双向链接、版本号、网络参数、接口动作、章节覆盖和关键安全语义。后续翻译优先级见[中英文内容覆盖与后续翻译清单](BILINGUAL_COVERAGE.md)。提交前运行：

```bash
npm test
```

`check-bilingual.yml` 会在 push、pull request 和手动触发时执行同一检查，防止只更新一种语言。

## 许可与镜像

文档默认采用 CC BY 4.0；`site/` 里的代码采用 Apache-2.0；其他代码以各仓库 LICENSE 为准。GitHub 主站为 [OUSIF-ose](https://github.com/OUSIF-ose)，Gitee 国内镜像为 [ousif](https://gitee.com/ousif)。同步采用非强制推送，分叉时保留双方历史并人工处理。

<!-- OUSIF-ENGLISH-SECTION -->
## English

> English companion for international contributors. The Chinese text above is the working source of truth; this section is maintained in sync with it.

**Scope:** Documentation, standard revision records, engineering evidence and community governance entry point for OUSIF.

**Start here:** [device integration manuals](devices/README.en.md) for connecting physical devices of any vendor ([Device Profile guide](devices/profile-guide.en.md), [common state fields](devices/state-fields.en.md), [new vendors and models](devices/new-device.en.md), [connecting by protocol](devices/protocols.en.md), [vendor form](devices/vendor-form.en.md)); the listed models and the evidence for each are in the [device catalog](devices/catalog.en.md), whose [rules](devices/listing.en.md) say how a model is added.

**Quick map:** [0.9.0-draft.0 insurance-platform release notes](RELEASE_0.9.0-draft.0.en.md), [insurance standards working drafts](standards/insurance/README.en.md), [insurance architecture and deployment](INSURANCE_PLATFORM.en.md), [participant guide](INSURANCE_PARTICIPANT_GUIDE.en.md), [public insurance/service research](INSURANCE_RESEARCH_2026-12-09.en.md), [2027 standards meeting-review package](standards/2027/README.en.md), [2026-12-07 standards-drafting progress](progress/2026-12-07.md), [0.8.0-draft.0 authorization and risk-reduction release notes](RELEASE_0.8.0-draft.0.en.md), [CR-015 authorization, offline coordination and risk-reduction candidate](AUTHORIZATION_RISK_REDUCTION.en.md), [draft.5 Device Profile and onboarding release notes](RELEASE_0.7.0-draft.5.en.md), [CR-014 Device Profile and onboarding specification](DEVICE_PROFILE_ONBOARDING.en.md), [Chinese X2 / D1 V1.2 deployment and circus-operation field manual](X2_D1_CIRCUS_DEMO_MANUAL_V1.2.md), [official-document review and validation record](VENDOR_DOC_REVIEW_2026-12-07.md), [V1.1 archived manual](X2_D1_CIRCUS_DEMO_MANUAL.md), [draft.4 homepage branding and deployment release notes](RELEASE_0.7.0-draft.4.en.md), [brand and ownership guide](BRAND.en.md), [revised-blueprint alignment](BLUEPRINT_ALIGNMENT_2026-12-05.en.md), [CR-012 topic-migration package](CR-012_TOPIC_MIGRATION.en.md), [community overview](COMMUNITY_OVERVIEW.md), [community governance](COMMUNITY.en.md), [technology trends](TECHNOLOGY_TRENDS_2026.md), [standard review proposal](STANDARD_REVIEW_2026-12-04.en.md), [D1 Ultra deployment guide](D1_ULTRA_TELEOP_DEPLOYMENT.en.md), [X2 remote guide deployment guide](X2_REMOTE_GUIDE_DEPLOYMENT.en.md), [site alignment checklist](SITE_ALIGNMENT.md), [Phase 1 history](LIBRARY_OVERVIEW.md), [reporting mechanism](REPORTING.md), the [2026-12-06 engineering and branding progress report](progress/2026-12-06.md), release notes in the repository root and progress reports under `progress/`.
**Engineering entries:** [connector core](https://github.com/OUSIF-ose/ousif-connector-core), [protocol spec](https://github.com/OUSIF-ose/ousif-protocol-spec), [console](https://github.com/OUSIF-ose/ousif-connector-core/tree/main/apps/console), [deployment](https://github.com/OUSIF-ose/ousif-connector-core/tree/main/deploy), [conformance suite](https://github.com/OUSIF-ose/ousif-conformance-suite). Reference site: https://152.136.39.242/ousif/ ; industry demo: http://43.136.64.97/ .
**Publication discipline:** keep *implemented*, *simulated demo*, *pending integration*, *planned* and *certified* strictly separate. Plans are not measurements; simulations are not vendor device evidence; software conformance is not production safety certification.
**Mirror:** non-force push from GitHub `main` and `v*` tags; a Gitee-side divergence is a manual-merge event, not an overwrite.

**Contributing:** Issues and pull requests are welcome. See [CONTRIBUTING.md](https://github.com/OUSIF-ose/.github/blob/main/CONTRIBUTING.md) and [ousif-docs/COMMUNITY.md](https://github.com/OUSIF-ose/ousif-docs/blob/main/COMMUNITY.md). Please label evidence as *implemented*, *simulated*, *pending integration* or *planned*; never present plans or simulations as certified results.

**License:** CC BY 4.0 for documentation.

**Mirrors:** [GitHub OUSIF-ose](https://github.com/OUSIF-ose) (international primary) | [Gitee ousif](https://gitee.com/ousif) (China mirror).
