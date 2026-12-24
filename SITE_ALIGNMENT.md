# OUSIF 站点与仓库对齐清单

首次记录：2026-12-04 09 时（北京时间）；蓝本复核：2026-12-05

## 0. 修订版蓝本复核结论

下文第 2 节记录的是站点一在 2026-12-04 的实际展示，不代表修订版蓝本继续认可这些口径。站点维护方应按以下目标修改，修改前不得把旧内容作为当前协议依据：

1. 将“物模型三要素（属性／事件／服务）”改为“功能簇由命令、属性、事件三要素组成”；五级对象模型为场景→功能→设备类型→设备种类→设备定义。
2. 将“能力分级 L1–L5”改为 Level 1 基础接入、Level 2 远程控制、Level 3 智能协同；数据保护 L0–L3、一致性认证 L1–L4 和风险档位分别呈现。
3. 南向目标 Topic 改为 `ousif/{tenant_id}/{device_type}/{device_id}/{message_type}/{direction}`，既有 `ousif/v1/{tenant_id}/{device_id}/{channel}/{direction}` 只作为显式迁移输入，不双写控制消息。
4. 18 位“2＋4＋12”编码标注为待标准会议共识的候选内部标识，不替代法定唯一产品识别码、实名登记号或厂商 SN。
5. “未接入存证平台的事故保险不赔”等绝对表述不得作为通用保险承诺；保险责任由保险合同、事实和适用规则确定。
6. 删除新实现中的 MD5、业务报文口令和控制流量 0-RTT 导向；相关蓝本复制残留已进入标准报告 CR-011。
7. “一体”统一为 OUSIF 协议体系；两翼是标准族与开源实现，三底座是通用指令池、功能池、协同中心，四体系是通用指令池体系、协作中心体系、风险减量体系、开源社区生态体系。

仓库侧协议说明、SDK／CLI 和 UAV／USV README 已按以上目标更新。两个在线站点的实际修改仍需分别发布并验收，不能由仓库提交推定已经完成。

## 1. 两个在线站点

| 站点 | 定位 | 技术形态 |
|---|---|---|
| http://43.136.64.97/ | 连接器开源中台 · 企业交流演示；含演示、对接对表、调研名册、问卷管理 | 静态 HTML + 前端脚本 |
| https://152.136.39.242/ousif/ | OUSIF 连接器中台运行控制台（v0.6.0）；`#adapters` 为适配器中心 | React SPA + `/ousif/api` |

公开接口 `https://152.136.39.242/ousif/api/catalog` 与 `/api/system` 给出结构化数据，可作为仓库文档的事实来源。

## 2. 站点一：企业交流口径

- **一句话**：适配器把厂商私有协议统一翻译成 OUSIF 开放标准，让设备一次接入、全域互联，平台一次开发、多品牌即插即用。
- **三个关键事实**：
  - 对接成本从 M×N 套降为 M+N；
  - 存量设备零改动（我方开发适配器），新机型可原生实现协议；
  - 合规价值：定位 ≤5s 上报、断链 ≥1 万条补传、国密存证；未接入存证平台的事故保险不赔。
- **V1.0 草案四个关键设计**：物模型三要素（属性/事件/服务，能力自动发现）；能力分级 L1–L5（V1.0 实现到 L4，L5 保留等级号，小设备 L1–L2 即可接入）；六级 Topic 七通道（遥测/指令/事件/请求/状态/实时遥控）；18 位设备编码（厂商 SN 作别名映射）。
- **标准依据**：T/SZUIA 090-2025《全空间无人体系 术语和定义》、T/SSCIA 001-2023《开放式无人系统接口协议指令集（第一阶段）》（覆盖低速无人车）；统一协议 V1.0 在编，内置新老标准桥接。
- **调研节奏**：六批次时间线、五个设备/平台域。

## 3. 站点二：运行态事实

- 版本 0.6.0；运行环境 Node.js 24 + React + SQLite WAL，单节点联调。
- 接入通道：HTTPS JSON、WebSocket JSON、MQTT 5.0 桥、Modbus TCP 只读桥。
- 消息契约：`message_id` 唯一、`boot_id` + 递增 `sequence`、UTC ISO 8601；指令回报 `ACCEPTED` → `SUCCEEDED`/`FAILED`，不确定记 `UNKNOWN` 并保留资源占用。
- 控制约束：控制租约代次、独占预留、任务时间窗、幂等事务、告警与审计；场景运行等级正常/受限/降级/中止。
- 能力分档：已实现（设备接入、两阶段回执、租约、协议转换、MQTT 5 桥等）；待验证（厂商实机与生产安全）；后续建设（mTLS/PKI、集群高可用、万级压测）。

### 适配器目录（`#adapters`，共 5 项）

| ID | 名称 | 协议 | 版本 | 状态 |
|---|---|---|---|---|
| ousif-http | OUSIF HTTP Connector | HTTPS / JSON | 0.1.0 | 可运行 |
| ousif-ws | OUSIF WebSocket | WSS / JSON | 0.1.0 | 可运行 |
| mqtt5 | MQTT 5.0 Bridge | MQTT 5.0 / TLS | 0.2.0 | 可运行 |
| dji-cloud | DJI Cloud API | MQTT / Cloud API | 待联调 | 待共建 |
| unitree | Unitree Robot | SDK / DDS | 待联调 | 待共建 |

## 4. 仓库映射

下表只记录站点功能与仓库的对应关系，不代表仓库中已有实现。其中 `ousif-adapter-uav`、`ousif-adapter-usv`、`ousif-sdk-go`、`ousif-sdk-python`、`ousif-sim-bridge`、`ousif-cli` 目前没有代码；站点 v0.6.0 的设备代理、HTTP JSON／MQTT 5／Modbus TCP 桥接脚本源码也不在任何 OUSIF-ose 仓库中。

| 仓库 | 对应站点事实 |
|---|---|
| ousif-connector-core | v0.6.0 四通道、两阶段回执、租约与时间窗；Go 核心为规划 |
| ousif-adapter-dji（已并入 ousif-connector-core `adapters/dji-cloud`） | `dji-cloud` 待共建，需厂商接口/型号/固件，不声明兼容 |
| ousif-adapter-ugv（已并入 ousif-connector-core `adapters/delivery-workflow`） | T/SSCIA 001-2023 第一阶段；S1/S2 场景与合规上报口径 |
| ousif-adapter-robot（已并入 ousif-connector-core `adapters/agibot`） | `unitree` 待共建；S3 导览，首期不开放高风险能力 |
| ousif-adapter-usv | 站点设备类型已含无人船；走三条通用通道 |
| ousif-adapter-uav | S1 机场联动 / S2 物流；DJI Cloud 待联调 |
| ousif-sdk-go | Go 核心规划，当前参考栈 Node.js 24 + SQLite WAL |
| ousif-sdk-python | Phase 1 Python 示范代码；契约对齐 |
| ousif-cli | 接入工具包与设备代理脚本；Release 附件：[ousif-adapter-kit.zip](https://github.com/OUSIF-ose/ousif-cli/releases/download/adapter-kit-v0.6.0/ousif-adapter-kit.zip) |
| ousif-console（已并入 ousif-connector-core `apps/console`） | v0.6.0 控制台导航与场景运行等级 |
| ousif-protocol-spec | V1.0 四设计、已发布标准、消息契约 |
| ousif-manifests（已并入 ousif-connector-core `deploy/`） | 单节点现状 → K8s/PostgreSQL/EMQX 迁移目标 |
| ousif-conformance-suite | 已实现/待验证/后续建设三档；软件一致性不等于认证 |
| ousif-sim-bridge | 模拟代理、测试编码、真实设备验证边界 |
| ousif-docs | 标准口径、三关键事实、本文档索引 |

## 5. 站点侧待优化项（需站点维护方修改）

1. 站点二「开发者共建」提示语：`当前为项目内共建工作台，尚未关联公开 GitHub / Gitee 仓库。任务不会自动发布到外部平台。`
   → 建议改为：`共建任务同步归档至 GitHub OUSIF-ose 与 Gitee ousif；公开仓库已开放，提交任务即进入社区共建流程。`
2. 站点二「系统设置 → 开源仓库」显示：`尚未关联外部仓库`。
   → 建议改为 `https://github.com/OUSIF-ose` 与 `https://gitee.com/ousif` 两个可点击链接，并标注镜像关系。
3. 站点二「系统设置 → 协议与资料依据」建议增加本仓库与 `ousif-protocol-spec` 的直链，避免规范与实现脱节。
4. 站点一「已发布标准」段落建议补充 V1.0 在编状态与「新老标准桥接」说明，与 `ousif-protocol-spec` 保持一致。
5. 两个站点建议互链：站点一加运行控制台入口，站点二加企业交流演示入口。

## 6. 本次已执行

- 15/15 GitHub README 按上述事实重写，统一包含定位、双平台链接、站点引用、协议口径、成熟度边界与共建方式。
- 每次 README 提交触发 `mirror-to-gitee.yml`，用于把 Gitee 侧残留的模板 README 同步为正式内容。
- 许可维持：13 仓 Apache-2.0，`ousif-docs` CC-BY-4.0，`ousif-protocol-spec` 双许可。

## 7. 可下载文件迁移（2026-12-04 10 时）

- 运行站点三个下载入口（接入工具包 / 设备代理与接口说明 / 协议转换与桥接工具包）均指向同一个静态文件 `ousif-adapter-kit.zip`；CSV / JSON 导出为运行时生成，不属于静态可下载文件。
- 该 zip 已改为在 GitHub 发布：`ousif-cli` 的 Release `adapter-kit-v0.6.0`，附件下载地址：https://github.com/OUSIF-ose/ousif-cli/releases/download/adapter-kit-v0.6.0/ousif-adapter-kit.zip。
- 站点侧建议把三个下载按钮的目标统一改为上述 GitHub Release 地址，避免用户在站点与仓库之间来回切换。
- 所有 15 个 README 与组织主页概述中的下载地址已统一指向该 Release。
- 镜像工作流已由 `calvinusys/master` 修正为 `ousif/main`，15 个仓库已重新同步。

## 8. 站点三：开源社区网站（2026-12-24）

| 项目 | 内容 |
|---|---|
| 地址 | https://ousif.usys.fun/new/ |
| 源代码 | 本仓库的 [`site/`](site/README.md)。此前的源代码 `ousif-new-portal` 不在 OUSIF-ose 组织里 |
| 内容来源 | 设备手册取自 `devices/`；接口页取自 `ousif-protocol-spec` 的 `openapi.yaml` |

改版时核对出以下问题，新版已更正：

1. 旧版“可调用能力”列出 `GET /connector/v1/demo/insurance/operations/bootstrap`。规范、连接器代码和演示服务器都没有这个接口（演示服务器返回 404）；现有的是 `/insurance/platform/bootstrap`。
2. 旧版的灵犀 X2 示例声明了 `navigation` 能力。导航是 X2 Ultra 的选装功能，X2 EDU 不支持，连接器也不接受这个动作名。
3. 三种文件都叫 Profile。新版写明：连接器只读取 `device-profile.json`，`Profile.md` 是给人和 AI 看的说明。
4. 演示控制台是 HTTP 地址，新版的保险页提醒只放合成数据、不要填写真实信息。

以后只从 `site/` 构建和发布，不要再从其他副本覆盖，否则两边的修改会互相丢失。
