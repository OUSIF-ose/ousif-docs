# OUSIF 中英文内容覆盖与后续翻译清单

> 盘点日期：2026-12-07（新增 2027 年标准草案、会议材料及 X2／D1 V1.2 官网修订文档）
>
> 范围：17 个公开仓库的 Markdown 文档，以及控制台、在线站点和 API 的人读信息。
>
> 原则：优先覆盖国际贡献者必须使用的内容、操作与安全关键内容、长期维护的契约和指南。历史材料、内部清单和已经使用英文的机器文件不重复翻译。

## 1. 当前覆盖情况

本次按当前文件集重新运行清单脚本，共发现 115 个 Markdown 文件（含本清单）：

| 类型 | 数量 | 说明 |
|---|---:|---|
| 完整中英文对照 | 31 组 | 均有独立 `.en.md` 文件和双向链接；关键规范、发布说明、核心 README 与 2027 标准族纳入自动检查 |
| 带英文伴读标记 | 41 个 | 包含英文摘要、入口链接及以上完整对照文件，不等同于全文翻译 |
| 尚无完整英文版的中文文档 | 53 个 | 其中只有部分需要补全，不应全部机械翻译；V1.2 手册与官网修订记录仍属于待全文翻译内容 |
| 已使用英文的机器文件 | 多份 | OpenAPI、AsyncAPI、Protobuf、JSON Schema、Profile、Binding、代码标识符等 |

### 已有完整中英文对照

| 中文源文 | 完整英文版 | 自动检查 |
|---|---|---|
| [协议说明](https://github.com/OUSIF-ose/ousif-protocol-spec/blob/main/README.md) | [README.en.md](https://github.com/OUSIF-ose/ousif-protocol-spec/blob/main/README.en.md) | `ousif-protocol-spec/scripts/check-bilingual.mjs` |
| [契约迁移说明](https://github.com/OUSIF-ose/ousif-protocol-spec/blob/main/MIGRATION.md) | [MIGRATION.en.md](https://github.com/OUSIF-ose/ousif-protocol-spec/blob/main/MIGRATION.en.md) | 同上 |
| [D1 Ultra 部署指南](D1_ULTRA_TELEOP_DEPLOYMENT.md) | [D1_ULTRA_TELEOP_DEPLOYMENT.en.md](D1_ULTRA_TELEOP_DEPLOYMENT.en.md) | `ousif-docs/scripts/check-bilingual.mjs` |
| [灵犀 X2 部署指南](X2_REMOTE_GUIDE_DEPLOYMENT.md) | [X2_REMOTE_GUIDE_DEPLOYMENT.en.md](X2_REMOTE_GUIDE_DEPLOYMENT.en.md) | 同上 |
| [设备接入手册](devices/README.md)，共 6 组（2026-12-24 新增，未计入上表） | [devices/README.en.md](devices/README.en.md) 等 | `ousif-docs/scripts/check-devices.mjs` |
| [标准修订与新版本立项建议](STANDARD_REVIEW_2026-12-04.md) | [STANDARD_REVIEW_2026-12-04.en.md](STANDARD_REVIEW_2026-12-04.en.md) | 同上 |
| [贡献指南](https://github.com/OUSIF-ose/.github/blob/main/CONTRIBUTING.md) | [CONTRIBUTING.en.md](https://github.com/OUSIF-ose/.github/blob/main/CONTRIBUTING.en.md) | `.github/scripts/check-bilingual.mjs` |
| [安全政策](https://github.com/OUSIF-ose/.github/blob/main/SECURITY.md) | [SECURITY.en.md](https://github.com/OUSIF-ose/.github/blob/main/SECURITY.en.md) | 同上 |
| [开源治理基线](https://github.com/OUSIF-ose/.github/blob/main/GOVERNANCE.md) | [GOVERNANCE.en.md](https://github.com/OUSIF-ose/.github/blob/main/GOVERNANCE.en.md) | 同上 |
| [社区行为准则](https://github.com/OUSIF-ose/.github/blob/main/CODE_OF_CONDUCT.md) | [CODE_OF_CONDUCT.en.md](https://github.com/OUSIF-ose/.github/blob/main/CODE_OF_CONDUCT.en.md) | 同上 |
| [社区治理说明](COMMUNITY.md) | [COMMUNITY.en.md](COMMUNITY.en.md) | `ousif-docs/scripts/check-bilingual.mjs` |
| [连接器核心 README](https://github.com/OUSIF-ose/ousif-connector-core/blob/main/packages/core/README.md) | [README.en.md](https://github.com/OUSIF-ose/ousif-connector-core/blob/main/packages/core/README.en.md) | `ousif-connector-core/packages/core/scripts/check-bilingual.mjs` |
| [部署清单 README](https://github.com/OUSIF-ose/ousif-connector-core/blob/main/deploy/README.md) | [README.en.md](https://github.com/OUSIF-ose/ousif-connector-core/blob/main/deploy/README.en.md) | `ousif-connector-core/deploy/scripts/check-bilingual.mjs` |
| [一致性套件 README](https://github.com/OUSIF-ose/ousif-conformance-suite/blob/main/README.md) | [README.en.md](https://github.com/OUSIF-ose/ousif-conformance-suite/blob/main/README.en.md) | `ousif-conformance-suite/scripts/check-bilingual.mjs` |
| [机器人适配器 README](https://github.com/OUSIF-ose/ousif-connector-core/blob/main/adapters/agibot/README.md) | [README.en.md](https://github.com/OUSIF-ose/ousif-connector-core/blob/main/adapters/agibot/README.en.md) | `ousif-connector-core/adapters/agibot/scripts/check-bilingual.mjs` |
| [修订版蓝本对齐记录](BLUEPRINT_ALIGNMENT_2026-12-05.md) | [BLUEPRINT_ALIGNMENT_2026-12-05.en.md](BLUEPRINT_ALIGNMENT_2026-12-05.en.md) | `ousif-docs/scripts/check-bilingual.mjs` |
| [CR-012 Topic 迁移评审包](CR-012_TOPIC_MIGRATION.md) | [CR-012_TOPIC_MIGRATION.en.md](CR-012_TOPIC_MIGRATION.en.md) | `ousif-docs/scripts/check-bilingual.mjs` |
| [品牌、标志与产权说明](BRAND.md) | [BRAND.en.md](BRAND.en.md) | `ousif-docs/scripts/check-bilingual.mjs` |
| [0.7.0-draft.3 发布说明](RELEASE_0.7.0-draft.3.md) | [RELEASE_0.7.0-draft.3.en.md](RELEASE_0.7.0-draft.3.en.md) | `ousif-docs/scripts/check-bilingual.mjs` |
| [0.7.0-draft.4 发布说明](RELEASE_0.7.0-draft.4.md) | [RELEASE_0.7.0-draft.4.en.md](RELEASE_0.7.0-draft.4.en.md) | `ousif-docs/scripts/check-bilingual.mjs` |
| [通用设备 Profile 与接入自检规范](DEVICE_PROFILE_ONBOARDING.md) | [DEVICE_PROFILE_ONBOARDING.en.md](DEVICE_PROFILE_ONBOARDING.en.md) | `ousif-docs/scripts/check-bilingual.mjs` |
| [0.7.0-draft.5 发布说明](RELEASE_0.7.0-draft.5.md) | [RELEASE_0.7.0-draft.5.en.md](RELEASE_0.7.0-draft.5.en.md) | `ousif-docs/scripts/check-bilingual.mjs` |
| [CR-015 授权、离线协同与风险减量规范](AUTHORIZATION_RISK_REDUCTION.md) | [AUTHORIZATION_RISK_REDUCTION.en.md](AUTHORIZATION_RISK_REDUCTION.en.md) | `ousif-docs/scripts/check-bilingual.mjs` |
| [0.8.0-draft.0 发布说明](RELEASE_0.8.0-draft.0.md) | [RELEASE_0.8.0-draft.0.en.md](RELEASE_0.8.0-draft.0.en.md) | `ousif-docs/scripts/check-bilingual.mjs` |
| [独立风险减量库 README](https://github.com/OUSIF-ose/ousif-connector-core/blob/main/packages/risk-reduction/README.md) | [README.en.md](https://github.com/OUSIF-ose/ousif-connector-core/blob/main/packages/risk-reduction/README.en.md) | 双向链接、9 项独立测试与镜像内加载验收 |
| [2027 年标准草案索引](standards/2027/README.md) | [README.en.md](standards/2027/README.en.md) | OUSIF-0／1／2 六个分册的完整英文版；要求编号、测试编号、双向链接与本地链接由 `check-2027-standards.mjs` 检查 |

## 2. P0：已完成完整英文版

P0 的 8 份社区健康、核心运行、部署和一致性文档已于 2026-12-05 全部完成，均已加入双向链接和所属仓库的检查工作流。

| 文件 | 完整英文版 | 检查重点 |
|---|---|---|
| `.github/CONTRIBUTING.md` | [CONTRIBUTING.en.md](https://github.com/OUSIF-ose/.github/blob/main/CONTRIBUTING.en.md) | 贡献流程、DCO／CLA、许可、保密和真实设备贡献门禁 |
| `.github/SECURITY.md` | [SECURITY.en.md](https://github.com/OUSIF-ose/.github/blob/main/SECURITY.en.md) | 私密漏洞报告、响应时限、物理安全红线 |
| `.github/GOVERNANCE.md` | [GOVERNANCE.en.md](https://github.com/OUSIF-ose/.github/blob/main/GOVERNANCE.en.md) | 变更分级、非强制镜像、正式角色与商业隔离 |
| `.github/CODE_OF_CONDUCT.md` | [CODE_OF_CONDUCT.en.md](https://github.com/OUSIF-ose/.github/blob/main/CODE_OF_CONDUCT.en.md) | 社区行为、证据纪律、投诉与隐私保护 |
| `ousif-docs/COMMUNITY.md` | [COMMUNITY.en.md](COMMUNITY.en.md) | 治理规划状态、许可、双平台和真实设备责任 |
| `ousif-connector-core/packages/core/README.md` | [README.en.md](https://github.com/OUSIF-ose/ousif-connector-core/blob/main/packages/core/README.en.md) | 安装、测试、API、存储、远遥会话和生产限制 |
| `ousif-connector-core/deploy/README.md` | [README.en.md](https://github.com/OUSIF-ose/ousif-connector-core/blob/main/deploy/README.en.md) | Docker 构建、端口、限流、离线 NAS、备份与回滚 |
| `ousif-conformance-suite/README.md` | [README.en.md](https://github.com/OUSIF-ose/ousif-conformance-suite/blob/main/README.en.md) | 测试范围、证据分级、PICS／PIXIT 和非认证边界 |

后续完整英文版继续使用“中文源文＋`.en.md`＋双向链接＋自动检查”的成对结构，不再追加新的简短英文摘要替代全文。

## 3. P1：面向开发、适配与大会展示的重点文档

| 文件或内容 | 当前情况 | 建议 |
|---|---|---|
| `ousif-connector-core/adapters/agibot/README.md` | **已完成**：[完整英文版](https://github.com/OUSIF-ose/ousif-connector-core/blob/main/adapters/agibot/README.en.md) | 已覆盖 D1／X2 文件地图、示例、S4、实机门禁，并纳入适配器测试与双语检查 |
| `ousif-connector-core/adapters/dji-cloud/README.md` | 英文摘要 | 补全 Topic、受理与终态、只读映射及实机门槛 |
| `ousif-connector-core/adapters/delivery-workflow/README.md` | 英文摘要 | 补全配送工作流、交接证据、VDA 5050 版本边界 |
| `ousif-connector-core/apps/console/README.md` | 英文摘要 | 补全开发、构建、质量门禁、部署和图片来源说明 |
| `ousif-docs/COMMUNITY_OVERVIEW.md` | 仅中文正文 | 补全社区定位、当前能力、仓库地图和参与路径；版本和测试数字纳入检查 |
| `ousif-docs/DEVELOPER_GUIDE.md` | 英文摘要 | 补全 Phase 1 开发步骤，同时醒目标注其历史定位，避免与 Node.js 当前栈混淆 |
| `ousif-docs/REPORTING.md` | 仅中文正文 | 补全长期报告、证据分级和失败披露要求 |
| `ousif-docs/TECHNOLOGY_TRENDS_2026.md` | 仅中文正文 | 面向国际读者补全；保留来源、日期、适用法域和“研究不等于合规意见” |
| `ousif-docs/RELEASE_0.7.0-draft.2.md` | 仅中文正文 | 补全当前版本能力、双环境证据、S4 和实机限制 |
| `ousif-docs/progress/2026-12-05-circus.md` | 仅中文正文 | 补全大会演示流程、图片版权、事务链和模拟边界 |
| [`ousif-docs/X2_D1_CIRCUS_DEMO_MANUAL_V1.2.md`](X2_D1_CIRCUS_DEMO_MANUAL_V1.2.md) | V1.2 中文正文＋正式 DOCX，已按智元官网修订设备启动、模式迁移、SDK、控制权和异常处置 | 面向国际大会前优先补全设备安全、部署、S4 操作和异常处置；保持实机边界一致；[官网修订记录](VENDOR_DOC_REVIEW_2026-12-07.md) 同为中文工作稿，翻译时须同步 R-01～R-20 |
| `.github/SUPPORT.md` | 英文摘要 | 补全问题、协议、适配器、安全和在线演示的支持入口 |
| `.github/profile/README.md` | 英文摘要 | 可升级为完整组织主页；保持仓库数量、当前版本和许可证同步 |

其中 `ousif-docs/TECHNOLOGY_TRENDS_2026.md` 的时效性较强，翻译前应先复核来源，不应把旧数据或未来规划翻译成既成事实。

## 4. P2：可在能力成熟或国际协作需要时补全

| 文件或内容 | 建议 |
|---|---|
| `ousif-adapter-uav/README.md`、`ousif-adapter-usv/README.md` | 待形成独立可运行适配器后补全；当前英文摘要足够说明待共建边界 |
| `ousif-sdk-python/README.md`、`ousif-sdk-go/README.md` | Python 可补充 Phase 1 历史说明；Go 在规划期不必制作完整操作指南 |
| `ousif-cli/README.md`、`ousif-sim-bridge/README.md` | 工具包和模拟代理流程稳定后补全命令与安全说明 |
| `.github/README.md`、`ousif-docs/README.md` | 属于索引页，维护完整链接比全文翻译更重要 |
| `ousif-connector-core/apps/console/CREDITS.md` | 已是英文；可为中文读者补一段来源与版权摘要，无需完整逐段翻译 |
| Issue／PR 模板 | 建议增加中英双语的标准 CR、适配器提案、实机证据和安全报告模板 |
| API 人读错误信息 | 错误码保持英文和稳定；如需国际化，新增英文消息或 locale 映射，不直接替换中文导致客户端依赖变化 |

## 5. P3：历史材料只需英文归档说明

以下内容不建议优先制作逐段全文英文版：

- `ousif-connector-core/phase1/README.md` 和 `phase1/docs/` 下的历史架构、社区和开发材料。
- `ousif-connector-core/LIBRARY_OVERVIEW.md`、`ousif-docs/LIBRARY_OVERVIEW.md`。
- `ousif-docs/SITE_ALIGNMENT.md` 等内部站点对齐清单。
- `ousif-docs/RELEASE_0.7.0-draft.md`、`RELEASE_0.7.0-draft.1.md` 及早期进展报告。
- `ousif-docs/progress/weekly/` 中由机器生成的历史快照。

如国际读者需要，可在文首提供一段英文说明：文档的历史定位、当前权威入口、不可用于当前实现的旧术语，以及链接到最新英文文档。

## 6. 控制台与在线站点的中英文呈现

界面国际化不能仅靠翻译 README 完成，应作为独立的产品工作评估。

| 对象 | 当前情况 | 建议级别与工作范围 |
|---|---|---|
| `ousif-console` 与 `/ousif-lab/` | 以中文为主，含英文栏目标题和接口标识；没有完整中英文切换 | **P1。** 为导航、按钮、错误提示、D1／X2 安全提示、S4 节目单和连接状态增加语言切换；保持动作 ID 不变 |
| `http://43.136.64.97/` 企业交流站点 | 正文和问卷主要为中文 | **P1／P2。** 若用于国际企业交流，提供独立英文演示页和英文问卷，避免双语混排造成表单字段歧义 |
| `https://152.136.39.242/ousif/` 既有 v0.6.0 控制台 | 既有历史控制台 | **P2。** 仅在继续承担国际演示时补全；优先引导至当前文档和控制台 |
| GitHub／Gitee 仓库简介 | 当前主要为英文 | 可保持英文；如需国内快速理解，可在 README 首段提供中文摘要，不必重复维护两套简介 |

界面翻译必须同时验证按钮功能、错误状态、键盘操作、移动布局和中英文文本长度，不能只做静态文本替换。

## 7. 后续维护规则

1. 新增完整英文版时，采用 `<中文名>.md` 与 `<中文名>.en.md` 成对文件，并互加链接。
2. 中文源文是工作基准；任何版本号、阈值、接口、动作、证据状态和安全限制必须同步修改。
3. `ousif-docs/scripts/check-bilingual.mjs` 与 `ousif-protocol-spec/scripts/check-bilingual.mjs` 应随新文档对加入共享标识符、关键术语和必要章节，而不是只检查文件是否存在。
4. 不用中英文行数、字数或段落比例作为唯一一致性判据；表格、代码和命令可能采用不同但等效的表达。
5. 版本发布、能力变化、镜像地址变化、部署路径变化和安全边界变化必须触发双语复核。
6. 机器可读契约继续以英文标识符为规范；中文解释与英文解释都不得改变字段、枚举和命令语义。

<!-- OUSIF-ENGLISH-SECTION -->
## English summary

The regenerated inventory contains 115 Markdown files, including this checklist, and 31 complete Chinese-English pairs. Forty-one files carry an English companion marker, but these markers are not substitutes for full translations. Fifty-three Chinese documents have no complete English counterpart and are prioritized below rather than translated indiscriminately. The V1.2 field manual and its official-document review record remain pending full translation.

**Completed P0 translations:** `.github/CONTRIBUTING.md`, `.github/SECURITY.md`, `.github/GOVERNANCE.md`, `.github/CODE_OF_CONDUCT.md`, `ousif-docs/COMMUNITY.md`, `ousif-connector-core/packages/core/README.md`, `ousif-manifests/README.md`, and `ousif-conformance-suite/README.md`. All eight now have full English versions, reciprocal links and repository-specific checks.

**Completed P1 milestones:** the `ousif-connector-core/adapters/agibot/README.md` full English version covers D1/X2 examples, S4, live-device gates and safety semantics; the revised-blueprint alignment record and the CR-012 topic-migration review package have complete English versions and automated checks; the bilingual brand and ownership guide and the draft.3 / draft.4 releases document brand and homepage evidence; the CR-014 Device Profile specification and draft.5 release notes add online / offline self-checks, dynamic device types, six-step visual onboarding and synchronized dual-environment acceptance evidence. The V1.2 X2 / D1 deployment and circus-operation manual is now available in Chinese Markdown and formal DOCX, with sourced images, official-document corrections and explicit live-device boundaries; the V1.1 originals remain archived.

**Next documentation and presentation work (P1):** the DJI, UGV and Console READMEs; community overview, developer guide, reporting rules, technology trends and the S4 progress report; the X2 / D1 field-manual translation; support and organization profile pages; and a real language switch for the console UI.

**Do not prioritize full translation for:** historical Phase 1 material, internal checklists, machine-generated weekly archives, older releases, and machine-readable contracts that are already written in English. These should receive short archival English notes and links to current authoritative documentation when required.

Every new full translation must use reciprocal links, a Chinese source of truth and repository-specific checks for shared identifiers, versions, thresholds, actions, required sections and safety semantics.
