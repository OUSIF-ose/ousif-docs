# OUSIF 开源社区简介

> **O**pen **U**nmanned **S**ystems **I**nterconnection **F**ramework —— 面向全空间无人系统的开放互连标准与开源社区
> 一页纸版本 · 2026-12-03 · 完整版见 [《OUSIF 开源社区说明书》](COMMUNITY.md)

## 一句话定位

OUSIF 面向无人机、无人车、具身机器人、机器狗、无人艇与城市基础设施，用「统一指令集 + 连接器中台 + 开源参考实现」把 **M 种设备 × N 个平台 = M×N 次点对点对接**降为 **M+N 次标准接入**，构建无人系统领域的开放连接生态。

它不是运营平台，不替代设备操作系统，也不替代法定监管程序；它是物理 AI / 世界模型体系下，支撑机器人对机器人（R2R）并扩展到无人系统对无人系统（U2U）协同作业的连接底座。

## 当前进展（截至 2026-12-03）

| 项目 | 状态 |
|---|---|
| GitHub 国际主站 | [`OUSIF-ose`](https://github.com/OUSIF-ose)，15 个公开仓库 |
| 国内镜像 | Gitee `calvinusys`（镜像工作流已就绪，公开与 Secret 待人工配置） |
| 第一期示范代码 | [`ousif-connector-core/phase1`](https://github.com/OUSIF-ose/ousif-connector-core/tree/main/phase1) 已发布 |
| 一致性自检 | **11/11 PASS，0 failure** |
| 示范场景 | 4 个场景全部跑通：5 台设备注册、28 条审计事件 |
| 能力覆盖 | 25 个通用动词、5 种协议适配器、5 类装备 profile |
| 接口真源 | [`ousif/v1/ousif_v1.proto`](https://github.com/OUSIF-ose/ousif-protocol-spec) |
| 许可 | 代码 Apache-2.0；文档与标准文本 CC-BY-4.0 |

## 解决什么问题

1. **语法互通不够**：行业痛点已从“报文能通”转向“任务生命周期、能力与健康、权限与停止、时间与证据”五层语义与行为互操作。
2. **硬件异构**：无人机、无人车、机器人、无人艇协议各异（MAVLink / VDA 5050 / ROS 2 / Modbus），接入成本随设备与平台数量乘性增长。
3. **安全与可信**：一机一证、授权与证书分离、数据分级、风险减量门禁、全链路审计必须内建，而非事后补丁。
4. **物理 AI 落地**：2026 年世界模型共识是“先在模型中预演，再到物理世界执行”，需要标准接口把预测结果前置到动作链路。

## 架构：一体两翼三底座四体系

- **一体**：连接器中台（Connector Hub）——注册、鉴权、路由、任务生命周期、证据留痕、北向 API。
- **两翼**：接口标准体系（场景→功能→设备类型→设备种类→设备定义）+ 开源实现生态（参考实现、适配器、仿真、一致性认证）。
- **三底座**：通用指令池（Universal Verbs）+ 功能池（Function Pool）+ 协同中心（Collaboration）。
- **四体系**：标准族 + 开源实现 + 示范场景 + OUSIF-CERT 认证体系。

第一期已在代码层落位 D1/D2/D3/D4/D5/D6/D7/D8/D9/D11/D12 共 11 个开发域，按 `.proto` 唯一真源做到文码同发。

## 仓库地图（15 个）

| 分类 | 仓库 |
|---|---|
| 核心 | [ousif-connector-core](https://github.com/OUSIF-ose/ousif-connector-core) |
| 适配器 | [ousif-adapter-dji](https://github.com/OUSIF-ose/ousif-adapter-dji) · [ugv](https://github.com/OUSIF-ose/ousif-adapter-ugv) · [robot](https://github.com/OUSIF-ose/ousif-adapter-robot) · [usv](https://github.com/OUSIF-ose/ousif-adapter-usv) · [uav](https://github.com/OUSIF-ose/ousif-adapter-uav) |
| SDK | [ousif-sdk-python](https://github.com/OUSIF-ose/ousif-sdk-python) · [ousif-sdk-go](https://github.com/OUSIF-ose/ousif-sdk-go) |
| 工具 | [ousif-cli](https://github.com/OUSIF-ose/ousif-cli) · [ousif-console](https://github.com/OUSIF-ose/ousif-console) |
| 标准 | [ousif-protocol-spec](https://github.com/OUSIF-ose/ousif-protocol-spec) · [ousif-manifests](https://github.com/OUSIF-ose/ousif-manifests) |
| 质量 | [ousif-conformance-suite](https://github.com/OUSIF-ose/ousif-conformance-suite) · [ousif-sim-bridge](https://github.com/OUSIF-ose/ousif-sim-bridge) |
| 社区 | [ousif-docs](https://github.com/OUSIF-ose/ousif-docs) |

## 第一期已交付什么

- **可运行的调用库**：零第三方依赖的 Python 参考实现，设备注册、统一指令、鉴权、风险门禁、能力调用、世界模型预测、审计留痕一条链打通。详见 [《调用库简介》](LIBRARY_OVERVIEW.md)。
- **五类装备 profile**：UAV（DJI M30T）、UGV（新石器 X3）、具身机器人（Walker S）、机器狗（Unitree B2）、USV（云洲 MP40）。
- **五个协议适配器**：MAVLink、VDA 5050、ROS 2、Modbus、Simulator。
- **四个示范场景接口**：城市治理与治安巡逻、物流综合配送、文旅景区与商超融合、应急救援联动。
- **开发者工具链**：CLI（`profiles / devices / run / send / audit`）、一致性自检、示例脚本、Makefile。
- **文档体系**：社区说明书、开发者指南、架构说明、proto 契约。

## 如何参与

1. 阅读[社区说明书](COMMUNITY.md)与[开发者指南](DEVELOPER_GUIDE.md)，跑一遍 `python conformance.py`。
2. 从 good-first-issue 或适配器模板入手，按 SIG（协议 / 适配器 / 安全 / 场景 / 仿真 / 风险减量）认领任务。
3. 提交 PR，通过 CI、一致性测试与代码评审；签署 CLA 或 DCO。
4. 贡献者路径：使用者 → 贡献者 → Committer → PMC 成员；技术决策采用懒共识 + 表决双轨。

入口：GitHub Issues / Discussions；国内镜像 Gitee Issues。

## 版本与认证

- 版本火车：**v1.0（2026-12，互连互操作）→ v2.0（2027，互协同）→ v3.0（2028，仿真先行与国际互操作）**。Profile 发布即冻结，扩展包叠加。
- OUSIF-CERT 四级：L1 协议、L2 功能簇、L3 安全、L4 互操作；由 `ousif-conformance-suite` 执行，证书有效期 1 年。
- `.proto` 为唯一真源，文字标准由 proto 生成、代码由 proto 编译；FRAND 承诺与必要专利披露随标准发布。

## 许可与联系

代码 **Apache License 2.0**（商业友好、含专利授权），文档与标准文本 **CC BY 4.0**。OUSIF® 商标与兼容性标识由治理主体持有，使用需认证授权。

- 国际主站：<https://github.com/OUSIF-ose>
- 国内镜像：<https://gitee.com/calvinusys>
- 文档中心：<https://github.com/OUSIF-ose/ousif-docs>
