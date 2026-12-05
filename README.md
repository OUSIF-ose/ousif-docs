# OUSIF 文档与社区

> 开放式无人系统接口标准体系的技术文档、标准修订、工程证据和社区治理入口。

## 快速入口

| 文档 | 用途 |
|---|---|
| [社区简介](COMMUNITY_OVERVIEW.md) | 定位、当前能力、仓库地图与参与方式 |
| [社区治理说明](COMMUNITY.md) | 变更、双平台、许可与贡献流程 |
| [技术趋势与标准体系研究](TECHNOLOGY_TRENDS_2026.md) | 世界模型、物理 AI、具身智能、接口与标准趋势 |
| [标准修订与新版本立项建议](STANDARD_REVIEW_2026-12-04.md) | 旧标准问题、CR 候选和验收门槛 |
| [D1 Ultra 机器狗接口与远遥部署指南](D1_ULTRA_TELEOP_DEPLOYMENT.md) | HighLevel 边界、20 Hz 心跳、双环境模拟部署、实机门禁与回滚 |
| [灵犀 X2 接口与远程导览部署指南](X2_REMOTE_GUIDE_DEPLOYMENT.md) | 低频 RPC、导览／讲解、双环境模拟部署、现场接管与回滚 |
| [站点与仓库对齐清单](SITE_ALIGNMENT.md) | 两个既有站点的定位和待优化项 |
| [Phase 1 历史模拟器](LIBRARY_OVERVIEW.md) | 早期 Python 参考代码及其非生产边界 |
| [长期进展报告机制](REPORTING.md) | 每周真实指标、月度工程报告和大会证据链 |
| [0.7.0-draft.2 发布说明](RELEASE_0.7.0-draft.2.md) | 双设备图片、S4 马戏表演、141 项浏览器检查与实机限制 |
| [2026-12-05 马戏表演追加进展](progress/2026-12-05-circus.md) | 双机连接、虚拟围栏、5 组联动、双环境同源镜像 |
| [0.7.0-draft.1 发布说明](RELEASE_0.7.0-draft.1.md) | D1 远遥、X2 导览、双环境证据与实机限制 |
| [2026-12-05 建设进展报告](progress/2026-12-05.md) | 两类设备接口、123 项浏览器检查、问题修复与下一周期门禁 |
| [0.7.0-draft.0 发布说明](RELEASE_0.7.0-draft.md) | 中台初稿、测试证据、已知限制和下一步 |
| [2026-12-04 建设进展报告](progress/2026-12-04.md) | 双平台、双环境、测试证据、问题与下一周期任务 |

## 工程入口

- 中台核心：[ousif-connector-core](https://github.com/OUSIF-ose/ousif-connector-core)
- 机器可读契约：[ousif-protocol-spec](https://github.com/OUSIF-ose/ousif-protocol-spec)
- 可视化控制台：[ousif-console](https://github.com/OUSIF-ose/ousif-console)
- 双环境部署：[ousif-manifests](https://github.com/OUSIF-ose/ousif-manifests)
- 一致性测试：[ousif-conformance-suite](https://github.com/OUSIF-ose/ousif-conformance-suite)
- 既有运行控制台 v0.6.0：https://152.136.39.242/ousif/
- 企业交流与调研演示：http://43.136.64.97/

## 内容发布纪律

“已实现”“模拟演示”“待联调”“规划中”“已认证”必须分别使用。规划指标不得写成实测结果，模拟结果不得写成厂商实机证据，软件一致性不得写成生产安全认证。涉及法规、保险和认证的内容应由相应专业方复核。

## 许可与镜像

文档默认采用 CC BY 4.0；代码以各仓库 LICENSE 为准。GitHub 主站为 [OUSIF-ose](https://github.com/OUSIF-ose)，Gitee 国内镜像为 [ousif](https://gitee.com/ousif)。同步采用非强制推送，分叉时保留双方历史并人工处理。
