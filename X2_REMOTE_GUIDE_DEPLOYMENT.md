# 智元灵犀 X2 具身机器人接口与远程导览部署指南

> 版本：0.7.0-draft.2
>
> 当前结论：**低频远程导览接口、模拟 RPC、控制台和双环境部署可验收；实际 RPC 路径／方法和真实机器人执行未接入、未验收。**
>
> 本指南不提供高频摇杆、关节、速度或力矩控制，也不把软件停止描述为硬件急停。
>
> **要接入真机，请看[智元灵犀 X2 接入手册](devices/agibot-x2.md)（2026-12-24）。** 本文是 0.7.0 时期的模拟导览部署指南，保留作参考。更正：本文所说的 HTTP JSON RPC 在官方 AimDK 1.1.0 文档里没有找到依据，官方接口是 ROS 2 服务和话题。

## 1. 技术路线

依据用户提供的使用与二开指南，采用“官方导览包建立基线，AimDK 按缺口接续”的路线：

- **HTTP JSON RPC**：低频状态查询、导览开始／暂停／继续／停止、讲解调度。
- **ROS 2 Topic**：只在确有需要时订阅位姿、导航状态、任务状态和异常事件。
- **本地安全面**：本体避障、联锁、APP、遥控器和真实急停优先于平台。
- **开发与生产隔离**：开发模式可能覆盖官方业务，必须能够回到 `Ready` 或重启恢复官方应用。

当前不采用 RPC 做实时运动，不接入社区 `/cmd_vel` 导航增强，不做无人值守或自动回充承诺。S4 马戏表演中的多机角色、场地探查、语音和预设姿势仅为模拟编排，不构成实机群控或自主建图声明。

## 2. 接口文件

| 文件 | 用途 |
|---|---|
| `ousif-adapter-robot/src/agibot-aimrt.js` | X2 低频业务适配器和状态边界 |
| `ousif-adapter-robot/profiles/agibot-x2-boundary.json` | 能力、运行时候选、未支持项和实机门禁 |
| `ousif-adapter-robot/interfaces/x2-remote-guide.schema.json` | 远程导览请求 Schema |
| `ousif-adapter-robot/bindings/x2-remote-guide.binding.json` | OUSIF 动作和待审核 RPC 绑定 |
| `ousif-adapter-robot/examples/x2-edge-agent.example.yaml` | 边缘代理、候选网络、接管与回滚配置 |
| `ousif-adapter-robot/examples/x2-remote-guide-client.mjs` | 完整 HTTP 示例客户端 |
| `ousif-console/src/TeleopLab.tsx` | 点位、讲解、导览与现场接管登记界面 |

标准动作：

```text
status.query
guide.start
guide.pause
guide.resume
guide.stop
speech.play
safety.stop（仅软件安全停止语义，不是硬件急停）
```

`vendor_path=null`、`vendor_method=null` 和 `vendor_topic=null` 表示实际厂商接口仍需审核。适配器会拒绝 `cmd_vel`、`velocity`、`linear_x_m_s`、`angular_z_rad_s`、`joints`、`torque` 等运动字段，包括嵌套字段。

## 3. 本地模拟部署

> 结构变更说明（2026-12-11）：`ousif-console`、`ousif-risk-reduction`、`ousif-manifests` 和各适配器仓库已并入 `ousif-connector-core`，`build-local.sh` 已移除。本节及后续构建、部署步骤保留编写时的多仓库历史做法；按当前结构构建和部署，请见 `ousif-connector-core` 根目录的 README 和 `deploy/README.md`。

### 3.1 准备与启动

安装 Node.js 24+ 和 npm，将核心、控制台、适配器和清单仓库放在同一父目录：

```bash
cd ousif-adapter-robot
npm test

cd ../ousif-connector-core
npm test

cd ../ousif-console
npm ci
npm run lint
npm run build
npm run dev
```

打开 `http://localhost:7100/`，进入“远遥示范”，找到“具身机器人远程导览”。

### 3.2 页面验收

1. 选择“迎宾点 / welcome”和已审核讲解内容。
2. 点击“查询状态”，生成 `status.query` 模拟事务。
3. 点击“开始导览”，状态变为 `RUNNING`。
4. 点击“触发讲解”，确认只提交 `content_id`，不发送自由运动参数。
5. 点击“暂停”，状态变为 `PAUSED`；点击“继续”，恢复 `RUNNING`。
6. 点击“登记现场接管”，生成 `guide.stop`，状态显示 `TAKEOVER`；这不代表真实控制器已切换。
7. 再次开始导览后点击“停止导览”，状态变为 `STOPPED`。
8. 在“指令工作台”和“事件与审计”回读事务、受理和独立模拟终态。

命令行示范：

```bash
cd ousif-adapter-robot
OUSIF_API_ROOT=http://127.0.0.1:8080/connector/v1/demo node examples/x2-remote-guide-client.mjs
```

示例依次执行状态、开始、讲解、暂停、继续和停止，不创建 D1 式远遥会话。

## 4. 腾讯轻量云模拟环境

公开入口：`http://43.136.64.97/ousif-lab/`。只部署模拟设备，不配置真实 RPC 地址或厂商凭据。

### 4.1 构建和发布

```bash
cd ousif-console
npm ci
VITE_BASE=/ousif-lab/ npm run build

cd ../ousif-manifests
bash build-local.sh
```

Windows Git Bash 可使用 `MSYS_NO_PATHCONV=1 VITE_BASE=/ousif-lab/ npm run build`。

将 `.build/`、`compose.dev.yml` 和环境变量模板复制到 `/opt/ousif-connector/releases/0.7.0-draft.2/`，在发布目录执行：

```bash
docker compose -p ousif-lab -f compose.dev.yml up -d --build
curl --fail http://127.0.0.1:18080/healthz
curl --fail http://127.0.0.1:18080/connector/v1/demo/adapters
```

健康结果应为 `version=0.7.0-draft.2`、`simulation_only=true`、`storage_mode=json-snapshot`。确认 `agibot-aimrt` 的 `version=0.3.0-draft.0`、`live=false`，动作中包含场地探查、导览暂停／继续／停止、讲解与预设姿势。

## 5. NAS 模拟调试环境

公网入口：`http://usys.fun:5000/ousif-lab/`。局域网可按现有网络配置直接调试；公网暴露需另行完成 TLS、访问控制和安全评审。

在云端验证最终镜像后导出：

```bash
docker save ousif-connector:0.7.0-draft.2 | gzip > ousif-connector-0.7.0-draft.2.tar.gz
```

复制镜像和发布文件到 NAS `/volume1/docker/ousif-connector/releases/0.7.0-draft.2/`。群晖兼容 SCP 示例：

```bash
scp -O -P 7177 ousif-connector-0.7.0-draft.2.tar.gz <nas-user>@<nas-host>:/volume1/docker/ousif-connector/releases/0.7.0-draft.2/
```

在 NAS 发布目录执行：

```bash
docker load -i ousif-connector-0.7.0-draft.2.tar.gz
/usr/local/bin/docker-compose -p ousif-lab -f compose.dev.yml up -d --no-build
curl --fail http://127.0.0.1:18080/healthz
```

NAS 使用云端同一最终镜像，不重新联网构建。分别在两端执行导览流程并保存各自审计，不以单端结果代替双端验收。

## 6. 实机接入门禁

### 6.1 先完成官方基线，再做 RPC 外挂

- P0：责任人、安全基线、场地网络和官方导览包订阅条款已批准。
- P1：开关机、遥控、APP、语音、模式切换和真实急停闭环由受训人员完成并签字。
- P2：使用官方导览包跑通最短动线，地图、点位、讲解词、任务配置和异常接管有基线记录。
- P3A-D01：外部系统边界和接口选型批准后才开发真实 RPC 绑定。
- P3A-D04：联调记录与一键回滚方案通过评审后才进入业务验收。

导览包按年订阅并可能绑定序列号。必须确认到期后地图、点位、导航、讲解和语音的可用性，提前备份可导出内容，并在到期前完成续费或 AimDK 接管决策。

### 6.2 版本与网络

候选开发环境为 Ubuntu 22.04、ROS 2 Humble、Python／C++、AimDK 源码、`aimdk_msgs` 和官方示例。实际 AimDK、固件、APP 和导览包版本必须来自同一交付兼容矩阵。

指南中的候选网络：

- 有线直连：`10.0.1.2` / `10.0.1.41`。
- AP 热点：`192.168.88.88`。

这些地址不是可盲目套用的默认配置，必须按厂商交付核验。真实 RPC 和 ROS 2 不得直接暴露到公网；边缘代理放在机器人近端，北向使用经认证和加密的受控通道。当前公开仓库不包含已验收的实机边缘传输服务。

### 6.3 RPC 与 Topic 审核清单

真实绑定前必须取得：

- 精确 RPC Base URL、路径、方法、请求／响应 Schema、鉴权、超时和错误码。
- 导览开始、暂停、继续、停止的状态前置条件和幂等语义。
- 讲解内容 ID、文本审核、打断、恢复和音量策略。
- `Ready`、`Develop_Audio`、`Develop_Motion` 等模式对官方业务的影响。
- 按需 Topic 清单、消息类型、频率、时间戳和异常事件定义。

实机联调建议完成连续 100 次只读／低频业务调用，记录成功率、平均和 P95 时延。控制请求示例超时为 3000 ms、自动重试为 0；超时先查询状态并对账，不盲目重发开始或停止。

## 7. 现场安全与接管

- 清场安全距离至少 1 m；开机前电量大于 50%；充电时关机且禁止控制。
- 硬质、平整、无坡度地面，避开台阶、崎岖路面和大曲率坡道。
- 连续两次避障失败、定位丢失、讲解连续失败、观众进入危险区、异常抖动或异响，立即通知现场人员。
- 接管顺序：APP 暂停 → 遥控器接管 → 必要时真实急停 → 引导观众 → 记录上报。
- 真实急停 `L1+R1+创建键` 会导致全身关节卸力瘫倒，必须使用保护架并由受训人员执行；非紧急不得触发。
- 软件 `guide.stop`／`safety.stop` 只表示业务停止语义，不能代替真实急停或现场保护。

## 8. 回滚

### 模拟环境

1. 保存容器日志、健康回读、事务和审计。
2. 恢复上一镜像 `ousif-connector:0.7.0-draft.1` 和对应 Compose 配置。
3. 启动旧镜像并验证健康接口、控制台和原站点；需要时恢复数据卷备份。

### 实机试验

1. 停止新的 RPC 请求，按状态查询确认当前任务，不盲目重试。
2. 由现场人员 APP 暂停并遥控器接管；必要时执行已演练的真实急停流程。
3. 退出开发模式，切回 `Ready` 或按官方流程重启恢复官方应用。
4. 恢复已验收的地图、点位、讲解内容和官方导览包配置。
5. 保留 RPC 请求 ID、响应、任务状态、Topic 事件和现场记录；原因未查明前不恢复测试。

## 9. 验收记录模板

| 层级 | 必测项 | 通过证据 |
|---|---|---|
| 单元 | 导览动作、内容 ID、嵌套运动字段拒绝、状态解析 | 适配器测试报告 |
| HTTP | 状态、开始、讲解、暂停、继续、停止完整链 | 示例客户端端到端输出 |
| 浏览器 | 点位、讲解、暂停／继续、接管登记、移动端 | 截图、零 console／page／HTTP 错误 |
| 双环境 | 云端／NAS 版本、适配器、任务与回滚 | 各环境独立回读 |
| 实机 RPC | 100 次调用、平均／P95、错误码、状态对账 | **待授权实机报告；当前未完成** |
| 现场 | 官方基线、异常通知、APP／遥控接管、真实急停演练 | **待签字记录；当前未完成** |

“模拟导览任务受理”不等于机器人已到达点位，“软件停止”不等于硬件急停，“接口草案”不等于厂商兼容或安全认证。

<!-- OUSIF-ENGLISH-SECTION -->
## Full English version

[Read the complete English translation](X2_REMOTE_GUIDE_DEPLOYMENT.en.md). The Chinese document is the working source of truth; both language versions must be updated in the same change.
