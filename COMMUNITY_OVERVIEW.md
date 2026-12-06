# OUSIF 开源社区简介

> Open Unmanned Systems Interconnection Framework（面向系统与场景互联）
> Open Unmanned Systems Interface Framework（面向产品接口标准化）
> 面向无人机、无人车、无人船、具身机器人、自动机场与城市基础设施的开放接口和连接底座。

## 定位

OUSIF 用版本化契约和厂商适配器，将 M 类设备接入 N 个平台的重复定制转化为可复用的 M＋N 标准接入。它不替代设备操作系统、业务平台或法定监管程序，而是提供接口标准体系、连接器中台与开源社区三位一体的基础设施。

依据修订版《OUSIF 系统架构规划》，总体架构统一为“一体两翼三底座四体系”：**一体是 OUSIF 协议体系**；两翼是标准族和开源实现；三底座是通用指令池、功能池、协同中心；四体系是通用指令池体系、协作中心体系、风险减量体系和开源社区生态体系。任何后续口径变化均须通过 ADR 和公开变更记录处理。本次逐项对照见[修订版蓝本对齐记录](BLUEPRINT_ALIGNMENT_2026-12-05.md)。

## 当前可验证能力

| 项目 | 当前状态 |
|---|---|
| 双平台 | GitHub `OUSIF-ose` 与 Gitee `ousif`，15 个主题仓库＋社区配置仓库 |
| 中台初稿 | `0.7.0-draft.5`；Node.js 24＋SQLite／显式 JSON 快照，设备、遥测、适配器、租约、幂等事务和审计 |
| 控制台 | 首页 OUSIF × USYS Research 联合品牌区与四色实时统计；CR-014 六步接入联调、九类设备、自定义类型、线上／离线自检、连接拓扑和 S1–S4 协同证据；保留 D1 远遥、X2 导览、S4 双机马戏表演与审计 |
| 适配器 | DJI Cloud 只读映射、配送工作流、D1／X2 模拟接口与双机编排；均为模拟演示 |
| 软件测试 | 跨仓库 120 项测试（含核心 68、CR-012 契约级 25 和 CR-014 新增 9 项）；统一运行器可重复执行 |
| 契约 | Protobuf、Device Profile／Envelope JSON Schema、OpenAPI、AsyncAPI、CR-014 与迁移说明 |
| 部署 | 腾讯云与群晖共用容器化初稿；以实际健康检查和发布记录为准 |

既有 `phase1` Python 代码仍可作为零依赖历史模拟器运行。其旧数据分级、任务状态和适配器结果不作为新版标准语义；新版以 `ousif-protocol-spec` 与 Node 中台为工程基线。蓝本中的 Go／Kubernetes／EMQX、8 款内置适配器、万级并发、99.9% 可用性和正式认证属于目标或计划，须由独立证据验收，不计入上述当前能力。

## 仓库地图

| 分类 | 仓库 |
|---|---|
| 核心与控制台 | `ousif-connector-core`、`ousif-console` |
| 适配器 | `ousif-adapter-dji`、`ugv`、`robot`、`usv`、`uav` |
| SDK 与工具 | `ousif-sdk-python`、`ousif-sdk-go`、`ousif-cli` |
| 契约与部署 | `ousif-protocol-spec`、`ousif-manifests` |
| 质量与仿真 | `ousif-conformance-suite`、`ousif-sim-bridge` |
| 文档 | `ousif-docs` |

## 参与路径

1. 阅读[贡献指南](https://github.com/OUSIF-ose/.github/blob/main/CONTRIBUTING.md)和[安全政策](https://github.com/OUSIF-ose/.github/blob/main/SECURITY.md)。
2. 从文档纠错、公开样例、负向测试或模拟适配器开始。
3. 协议变更同步提交 CR、契约、参考实现、迁移说明和测试。
4. 真实设备贡献须说明型号、固件、接口版本、授权、异常恢复与实机证据。

## 不会误解的承诺

模拟成功不等于实机成功，厂商受理不等于动作完成，软件测试不等于认证，路线图不等于已经交付。社区以此作为公开内容和大会演示的共同底线。

GitHub：[OUSIF-ose](https://github.com/OUSIF-ose) ｜ Gitee：[ousif](https://gitee.com/ousif)
