# OUSIF 社区治理说明

版本：V1.1 · 2026-12-04
许可：文档 CC BY 4.0；代码以各仓库 LICENSE 为准

## 1. 社区目标

OUSIF 围绕开放式无人系统接口标准体系建设技术与产业共同体，通过公共契约、开源参考实现、适配器和一致性测试，让异构设备与业务平台以可验证的方式互联。社区服务于物理 AI 和全空间无人系统的协同，但不取代本体、业务运营或法定监管。

## 2. 技术组织与决策

规划中的组织包括理事会、技术委员会、主题 SIG、运营和法务合规机制。具体成员、职务、任期和表决权以正式公示为准；在公示前，不把规划名单写成已经成立的治理事实。

技术变更分为编辑性修订、向后兼容变更、破坏性变更和安全紧急修复。协议语义、命令状态、安全规则、Topic 或 Profile 的破坏性变更必须有变更请求、影响分析、迁移方案和测试证据。决策记录优先通过公开 Issue／PR 归档。

## 3. 双平台与版本

GitHub `OUSIF-ose` 是国际协作主站，Gitee `ousif` 是国内镜像。代码同步仅使用非强制推送；出现分叉时保留双方历史并人工处理，不直接覆盖国内侧贡献。

每个 Release 应标识规范、参考实现和测试套件版本。当前 `.proto` 是语义基线，OpenAPI／AsyncAPI 描述对应接口；自动正文生成、跨语言绑定发布和完整认证流水线仍需持续建设，不把目标机制写成全部已完成。

## 4. 许可、商标与商业边界

代码默认 Apache-2.0，文档默认 CC BY 4.0。贡献者须保证提交内容的来源与授权清晰。轻量贡献可使用 DCO；需要 CLA 的贡献以仓库公示流程为准。

OUSIF 商标、兼容性标识、培训、托管和认证规则应独立公示。赞助和商业合作不得购买技术结论，商业运营与社区技术决策保持隔离。任何规划中的收费或认证安排不构成已生效承诺。

## 5. 安全与真实设备

安全漏洞按[安全政策](https://github.com/OUSIF-ose/.github/blob/main/SECURITY.md)私密报告。不得为测试漏洞而控制他人设备、访问他人数据或中断服务。

真实设备接入前必须完成授权、接口与固件版本登记、异常恢复、本地安全和现场验证。设备本地急停、避障、联锁和最小风险处置不得依赖平台在线。AI 只参与建议、映射和测试辅助，不绕过人工审查直接控制设备。

## 6. 参与

从文档、样例、测试或模拟适配器开始，提交清晰、可复现的 PR。维护者依据证据、兼容性和安全性审查。社区欢迎不同技术路线，但要求如实标注假设、局限和验证范围。

主站：https://github.com/OUSIF-ose
镜像：https://gitee.com/ousif

<!-- OUSIF-ENGLISH-SECTION -->
## English

> English companion for international contributors. The Chinese text above is the working source of truth; this section is maintained in sync with it.

**Scope:** OUSIF community governance: change process, dual-platform policy, licensing and contribution workflow.

**Organization:** the community organizes work through the standard working group and topic SIGs; formal membership, terms and voting rules are subject to separate publication and are not assumed before publication.
**Change process:** editorial changes, backward-compatible changes, breaking changes and emergency security fixes follow different review paths; breaking changes require a change request and migration plan.
**Dual-platform:** GitHub is the international primary site; Gitee is the China mirror and collaboration entry. Mirroring is non-force; divergence is resolved manually while preserving both histories.
**Licensing and evidence:** code is Apache-2.0, documentation is CC BY 4.0; implemented, simulated, planned, pending integration and certified states must be kept distinct.

**Contributing:** Issues and pull requests are welcome. See [CONTRIBUTING.md](https://github.com/OUSIF-ose/.github/blob/main/CONTRIBUTING.md) and [ousif-docs/COMMUNITY.md](https://github.com/OUSIF-ose/ousif-docs/blob/main/COMMUNITY.md). Please label evidence as *implemented*, *simulated*, *pending integration* or *planned*; never present plans or simulations as certified results.

**License:** CC BY 4.0.

**Mirrors:** [GitHub OUSIF-ose](https://github.com/OUSIF-ose) (international primary) | [Gitee ousif](https://gitee.com/ousif) (China mirror).
