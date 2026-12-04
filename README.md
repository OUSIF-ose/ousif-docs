# ousif-docs

> OUSIF 文档中心：架构、接入指南、标准口径与社区流程。

[![License: CC BY 4.0](https://img.shields.io/badge/License-CC%20BY%204.0-lightgrey.svg)](LICENSE)

## 关于 OUSIF

OUSIF（开放式无人系统接口标准体系）用适配器把厂商私有协议翻译为统一开放标准，让设备一次接入、全域互联，平台一次开发、多品牌即插即用。三螺旋：标准组织 + 开源社区 + 商业生态。

- GitHub 国际主站：https://github.com/OUSIF-ose
- Gitee 国内镜像：https://gitee.com/calvinusys
- 运行参考站点：https://152.136.39.242/ousif/ （控制台 v0.6.0）
- 交流与调研演示：http://43.136.64.97/

## 本仓库定位

| 项目 | 内容 |
|---|---|
| 层级 | 文档与社区流程 |
| 格式 | Markdown |
| 责任 SIG | Docs SIG |
| 许可 | CC-BY-4.0 |

## 文档索引

- [社区简介](COMMUNITY_OVERVIEW.md)：定位、15 仓库地图与参与方式
- [调用库简介](LIBRARY_OVERVIEW.md)：Phase 1 参考实现能力与验证结果
- [站点与仓库对齐清单](SITE_ALIGNMENT.md)：两个在线站点的口径、差异与待办
- [接入工具包下载（GitHub Releases）](https://github.com/OUSIF-ose/ousif-cli/releases/download/adapter-kit-v0.6.0/ousif-adapter-kit.zip)

## 标准与协议口径（V1.0 草案）

物模型三要素（属性/事件/服务）；能力分级 L1–L5（V1.0 实现到 L4，L5 保留等级号，小设备 L1–L2 即可接入）；六级 Topic 七通道（遥测/指令/事件/请求/状态/实时遥控）；18 位设备编码（2+4+12，厂商 SN 作别名映射）。

已发布 T/SZUIA 090-2025《全空间无人体系 术语和定义》、T/SSCIA 001-2023《开放式无人系统接口协议指令集（第一阶段）》（覆盖低速无人车）；统一协议 V1.0 在编并内置新老标准桥接。

## 三个关键事实（企业交流口径）

- 对接成本：M 种设备 × N 个平台 = M×N 套对接，适配器模式降为 M+N。
- 接入形态：存量设备零改动（我方开发适配器），新机型可原生实现协议。
- 合规价值：定位 ≤5s 上报、断链 ≥1 万条补传、国密存证；未接入存证平台的事故保险不赔。

## 站点待优化项

站点「开发者共建」与「系统设置」仍显示「尚未关联公开 GitHub / Gitee 仓库」，与当前 15+15 双平台仓库现状不一致；详见 [站点与仓库对齐清单](SITE_ALIGNMENT.md)。

## 参与共建

文档贡献走任一平台 PR，遵循 CLA/DCO 双轨；GitHub/Gitee 通过 `.github/workflows/mirror-to-gitee.yml` 对齐。

## 许可

Creative Commons Attribution 4.0 International (CC-BY-4.0)，见 [LICENSE](LICENSE)。
