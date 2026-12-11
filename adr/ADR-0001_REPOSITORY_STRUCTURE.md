# ADR-0001：实现层合并为单仓库，归档空仓库

> 状态：已采纳
>
> 日期：2026-12-12
>
> 范围：OUSIF-ose 组织的 17 个仓库
>
> 修订：2026-12-12，实现层合并改为合并前当场核对、合并后立即归档，不再等待冻结期约定（见第 5 节）

## 1. 背景

修订版蓝本按“15 个核心仓库、多仓库独立演进”规划仓库。组织在 2026-12-03 至 2026-12-09 建立了 17 个公开仓库。2026-12-11 的核查发现：

- 实现代码约 4,700 行 JS/TS，分散在 ousif-connector-core、ousif-risk-reduction、ousif-console 和 3 个适配器仓库，部署配置在 ousif-manifests。这些仓库靠相邻目录路径（如 `../ousif-risk-reduction`）互相读取文件，任何一个都不能单独构建、测试或发版；镜像由脚本从 6 个仓库拷贝文件拼成，说不清由哪些提交组成。
- ousif-adapter-uav、ousif-adapter-usv、ousif-sdk-go、ousif-sdk-python、ousif-sim-bridge、ousif-cli 6 个仓库没有代码，其中几份 README 把 v0.6.0 站点的能力写成了仓库已有的实现。
- 组织当前套餐不执行组织级规则集，保护规则要逐仓库设置；一次跨仓库改动要开多个 PR、写多份审核记录。

## 2. 决定

实现层合并为一个仓库 `ousif-connector-core`，用 npm workspaces 管理。核心放在 `packages/core`，Python Phase 1 历史模拟器放在 `legacy/phase1`。以下 6 个仓库用 `git subtree` 连同提交历史并入：

| 原仓库 | 新位置 |
|---|---|
| ousif-risk-reduction | `packages/risk-reduction` |
| ousif-adapter-dji | `adapters/dji-cloud` |
| ousif-adapter-ugv | `adapters/delivery-workflow` |
| ousif-adapter-robot | `adapters/agibot` |
| ousif-console | `apps/console` |
| ousif-manifests | `deploy` |

其余仓库按以下方式处理：

- 规范、一致性测试、文档和组织配置保持独立仓库：`ousif-protocol-spec`、`ousif-conformance-suite`、`ousif-docs`、`.github`。
- 6 个没有代码的仓库先在 README 标明“规划中，暂无代码”，再归档。相关需求和认领改到 `ousif-connector-core` 的 Issue 中提出。
- 6 个被并入的仓库在合并完成后，先在 README 顶部写明新位置，再归档。
- 只归档、不删除。归档可以撤销，原仓库的链接和提交历史都保留。Gitee 镜像侧同步处理。

## 3. 理由

- 代码量小、由同一团队维护，改动经常跨越多个组件。单仓库可以一次提交、一次测试、一次发版，镜像对应的提交组合可以追溯。
- 去掉相邻目录耦合后，在干净目录克隆一个仓库，就能跑通全部测试并构建镜像。
- 活跃仓库从 17 个降到 5 个，规则集、审核记录和镜像工作流的维护量随之下降。
- 规范和一致性测试保持独立，第三方实现可以按规范版本自测，符合“协议体系是规则内核”的定位。

## 4. 考虑过但未采用的方案

保持多仓库，改为有版本的包依赖：每个组件单独发版（例如发布到 GitHub Packages），核心按固定版本依赖，CI 从 tag 构建镜像。这条路可行，但在当前规模下，发版、依赖升级和审核的成本明显更高，收益不足以抵消。

## 5. 后果

- 蓝本的 15 个仓库作为社区成熟后的目标。某个组件有了独立维护者和自己的发版节奏（例如厂商自行维护的适配器），并且对外接口已由规范版本约束时，再从单仓库拆出，并另写 ADR。
- 已归档的仓库不再接收提交、Issue 和 PR；外部链接仍可访问，但内容不再更新。组织主页、文档和站点里的仓库链接需要随之更新。
- 规范仓库的路由比对和一致性测试目前仍读取实现源码，属于过渡做法；后续改为由实现按固定版本的规范校验，一致性测试改为黑盒测试。
- 本决定由 Owner 提出，并按双 Owner 更新规程以 PR 留痕采纳；按该规程，另一位 Owner 的复核为可选。实现层合并不等待冻结期约定：合并前当场核对 7 个相关仓库没有新提交，合并后立即归档 6 个旧仓库，使后续改动只能提交到 `ousif-connector-core`。治理章程生效后如需调整，以新的 ADR 修订本决定。

## 6. 相关 PR

- 标注规划仓库、更正主页与站点映射：[.github#2](https://github.com/OUSIF-ose/.github/pull/2)、[ousif-adapter-uav#1](https://github.com/OUSIF-ose/ousif-adapter-uav/pull/1)、[ousif-adapter-usv#1](https://github.com/OUSIF-ose/ousif-adapter-usv/pull/1)、[ousif-sdk-go#1](https://github.com/OUSIF-ose/ousif-sdk-go/pull/1)、[ousif-sdk-python#1](https://github.com/OUSIF-ose/ousif-sdk-python/pull/1)、[ousif-sim-bridge#1](https://github.com/OUSIF-ose/ousif-sim-bridge/pull/1)、[ousif-cli#1](https://github.com/OUSIF-ose/ousif-cli/pull/1)、[ousif-docs#3](https://github.com/OUSIF-ose/ousif-docs/pull/3)
- 配套改动：[ousif-protocol-spec#2](https://github.com/OUSIF-ose/ousif-protocol-spec/pull/2)、[ousif-conformance-suite#1](https://github.com/OUSIF-ose/ousif-conformance-suite/pull/1)
- 实现层合并：[ousif-connector-core#2](https://github.com/OUSIF-ose/ousif-connector-core/pull/2)
- 迁移说明：[ousif-risk-reduction#2](https://github.com/OUSIF-ose/ousif-risk-reduction/pull/2)、[ousif-console#2](https://github.com/OUSIF-ose/ousif-console/pull/2)、[ousif-manifests#3](https://github.com/OUSIF-ose/ousif-manifests/pull/3)、[ousif-adapter-dji#1](https://github.com/OUSIF-ose/ousif-adapter-dji/pull/1)、[ousif-adapter-ugv#1](https://github.com/OUSIF-ose/ousif-adapter-ugv/pull/1)、[ousif-adapter-robot#1](https://github.com/OUSIF-ose/ousif-adapter-robot/pull/1)
- 文档跟进：[ousif-docs#4](https://github.com/OUSIF-ose/ousif-docs/pull/4)、[.github#3](https://github.com/OUSIF-ose/.github/pull/3)

<!-- OUSIF-ENGLISH-SECTION -->
## Full English version

[Read the complete English translation](ADR-0001_REPOSITORY_STRUCTURE.en.md). The Chinese document is the working source of truth; both language versions must be updated in the same change.
