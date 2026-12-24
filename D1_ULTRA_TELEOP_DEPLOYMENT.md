# 智元 D1 Ultra 机器狗接口与远遥部署指南

> 版本：0.7.0-draft.2
>
> 当前结论：**模拟接口、远遥会话、控制台和双环境部署可验收；真实机器人控制未接入、未验收。**
>
> 本文中的项目限速和超时是 OUSIF 示范策略，不是厂商官方参数，也不构成安全认证。
>
> **要接入真机，请看[智元 D1 Ultra 接入手册](devices/agibot-d1-ultra.md)（2026-12-24）。** 本文是 0.7.0 时期的模拟远遥部署指南，保留作参考；其中“所有厂商函数为 `null`”的说法已被手册里的官方接口对照取代。

## 1. 交付范围与不可逾越的边界

本指南对应 `ousif-adapter-robot` 中的 D1 Profile、JSON Schema、HighLevel 语义绑定、边缘代理配置和示例客户端，以及 `ousif-console` 的“远遥示范”页面。

已实现：

- 内存远遥会话和单设备控制租约；进程重启后会话失效。
- 20 Hz 心跳、严格递增 `sequence`、250 ms 服务端指令有效期、1200 ms 会话超时。
- 站立前禁止运动，停止／趴下后禁止直接恢复运动；方向键松开、窗口失焦、页面隐藏和请求异常清零或停止。
- 线速度与角速度超限、非有限数值、横移和旧序列拒绝；不静默截断错误指令。
- 创建、离散动作、软件停止、超时和释放写审计；高频心跳不刷审计。
- 模拟状态解析、控制台、命令行客户端和自动化测试。

未实现或不支持：

- 官方 ROS、建图、导航、航点、自动巡检和自动回充接口。
- LowLevel 关节／电机控制、未经厂商审核的实机跳跃／后空翻和无人值守。S4 中的跳跃、后空翻及其他表演仅为模拟编排，不改变此边界。
- 厂商 C++ SDK 的真实函数绑定、云端直连实机、生产级边缘安全通道和硬件急停。

`vendor_method=null` 是有意的安全边界：未取得并审核官方函数签名前，不猜测 SDK 调用。

## 2. 接口文件

| 文件 | 用途 |
|---|---|
| `ousif-adapter-robot/src/agibot-d1-ultra.js` | D1 模拟适配器和远遥策略 |
| `ousif-adapter-robot/profiles/d1-ultra.json` | 型号、SDK 候选版本、网络与项目安全策略 |
| `ousif-adapter-robot/interfaces/d1-ultra-teleop.schema.json` | 机器可读运动指令 Schema |
| `ousif-adapter-robot/bindings/d1-highlevel.binding.json` | OUSIF 语义和待审核 SDK 映射 |
| `ousif-adapter-robot/examples/d1-edge-agent.example.yaml` | 边缘代理配置模板 |
| `ousif-adapter-robot/examples/d1-teleop-client.mjs` | HTTP 端到端示范 |
| `ousif-connector-core/src/teleop.js` | 会话、心跳、超时、停止和租约实现 |
| `ousif-protocol-spec/openapi.yaml` | 北向远遥 API 定义 |

核心接口：

```text
POST   /connector/v1/{tenant}/teleop/sessions
POST   /connector/v1/{tenant}/teleop/sessions/{id}/heartbeat
POST   /connector/v1/{tenant}/teleop/sessions/{id}/action
POST   /connector/v1/{tenant}/teleop/sessions/{id}/stop
DELETE /connector/v1/{tenant}/teleop/sessions/{id}
```

## 3. 本地模拟部署

> 结构变更说明（2026-12-11）：`ousif-console`、`ousif-risk-reduction`、`ousif-manifests` 和各适配器仓库已并入 `ousif-connector-core`，`build-local.sh` 已移除。本节及后续构建、部署步骤保留编写时的多仓库历史做法；按当前结构构建和部署，请见 `ousif-connector-core` 根目录的 README 和 `deploy/README.md`。

### 3.1 准备

安装 Node.js 24+ 和 npm。将以下仓库放在同一父目录：

```text
ousif-connector-core
ousif-console
ousif-adapter-dji
ousif-adapter-ugv
ousif-adapter-robot
ousif-manifests
ousif-protocol-spec
```

运行：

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

打开 `http://localhost:7100/`，进入“远遥示范”。开发命令会同时启动核心 API 和完整适配器；关闭控制台开发进程时应一并停止核心进程。

### 3.2 页面验收

1. 点击“建立远遥会话”，确认方向键仍禁用，零速度心跳已开始。
2. 点击“确认站立”，确认方向键可用。
3. 按住“前进”，观察状态为“前进”和递增的 SEQ；松开后必须回到“静止”。
4. 分别验证后退、左转、右转；不发送横移。
5. 点击“软件停止并清零”，确认方向键再次禁用。
6. 点击“结束会话”，确认租约释放；在“事件与审计”检查创建、动作、停止和释放记录。

也可以直接运行命令行示范：

```bash
cd ousif-adapter-robot
OUSIF_API_ROOT=http://127.0.0.1:8080/connector/v1/demo node examples/d1-teleop-client.mjs
```

Windows PowerShell 设置环境变量时使用 `$env:OUSIF_API_ROOT="http://127.0.0.1:8080/connector/v1/demo"`。

## 4. 腾讯轻量云模拟环境

公开入口：`http://43.136.64.97/ousif-lab/`。该入口仅用于公开模拟，不放置真实设备数据或凭据。

### 4.1 开发机构建

```bash
cd ousif-console
npm ci
VITE_BASE=/ousif-lab/ npm run build

cd ../ousif-manifests
bash build-local.sh
```

Windows Git Bash 如发生路径转换，可使用：

```bash
MSYS_NO_PATHCONV=1 VITE_BASE=/ousif-lab/ npm run build
```

`build-local.sh` 必须完成打包后适配器动态导入检查，并包含 `agibot-d1-ultra.js`。将 `.build/`、`compose.dev.yml` 和必要的环境变量模板复制到云端 `/opt/ousif-connector/releases/0.7.0-draft.2/`。不要把本机 `.env`、TOKEN、SSH 密码或真实设备配置复制到公开仓库。

### 4.2 云端启动与验证

在发布目录执行：

```bash
docker compose -p ousif-lab -f compose.dev.yml up -d --build
curl --fail http://127.0.0.1:18080/healthz
curl --fail http://127.0.0.1:18080/connector/v1/demo/adapters
```

健康结果应包含：

```json
{ "ok": true, "version": "0.7.0-draft.2", "simulation_only": true, "storage_mode": "json-snapshot" }
```

确认 `agibot-d1-ultra` 和 `agibot-aimrt` 均已加载，再验证公网入口。Compose 中普通写入 `OUSIF_RATE_LIMIT=600`，心跳使用独立的 `OUSIF_TELEOP_RATE_LIMIT=1800`；不要把二者重新合并为 600，否则持续 20 Hz 心跳会被限流。

## 5. NAS 模拟调试环境

公网入口：`http://usys.fun:5000/ousif-lab/`；局域网可按现有网络配置使用 NAS 地址和端口。仅在可信网络开放，公网使用应另有 TLS 和访问控制评审。

### 5.1 离线镜像迁移

在云端最终镜像通过健康检查后导出：

```bash
docker save ousif-connector:0.7.0-draft.2 | gzip > ousif-connector-0.7.0-draft.2.tar.gz
```

将镜像、`.build/`、`compose.dev.yml` 和环境变量模板复制到 NAS `/volume1/docker/ousif-connector/releases/0.7.0-draft.2/`。使用群晖兼容 SCP 时：

```bash
scp -O -P 7177 ousif-connector-0.7.0-draft.2.tar.gz <nas-user>@<nas-host>:/volume1/docker/ousif-connector/releases/0.7.0-draft.2/
```

在 NAS 执行：

```bash
docker load -i ousif-connector-0.7.0-draft.2.tar.gz
/usr/local/bin/docker-compose -p ousif-lab -f compose.dev.yml up -d --no-build
curl --fail http://127.0.0.1:18080/healthz
```

NAS 不应重新联网构建；云端和 NAS 使用同一镜像内容。两端的数据卷相互独立，不能把一端的模拟审计当作另一端的验收证据。

## 6. 实机接入门禁

只有以下门禁全部完成，才可另行建立受控实机分支。当前公开镜像固定 `OUSIF_ALLOW_LIVE=false`，即使修改环境变量也不代表真实绑定已经存在。

### 6.1 文档、版本与现场

- 核对 D1 Ultra 型号、硬件变体、固件和交付 SDK。指南候选为型号 `ZYCXD105U`、SDK 模型 `ZSL-1`，以实际交付为准。
- 候选最低版本：SDK／运控 `0.2.6`、本体 `0.2.0`；必须用厂商交付记录确认，而非自动升级。
- 候选开发环境：Ubuntu 22.04、GCC 11+、CMake 3.8+、Boost 1.74、Eigen3。
- 审核 HighLevel 函数签名、坐标系、单位、站立／趴下前置条件、停止语义、错误码和资源释放。
- 主／备操作员、安全负责人和开发负责人在场；完成空场、清场、保护、低电和接管演练。
- 明确 SDK 运行期间遥控器不能接管；必须先验证终止 SDK、释放控制资源和恢复遥控器的完整流程。

### 6.2 网络与边缘代理

候选有线地址为 `192.168.168.168`、端口 `43988`，WiFi 地址为 `192.168.234.1`；均须按实际交付复核。

- 优先有线连接和隔离机器人 VLAN，SDK 端口不得暴露到办公网或公网。
- 边缘代理部署在机器人近端，北向只开放经认证的 OUSIF 会话协议。
- 当前仓库只有边缘代理配置模板，没有已验收的云端到边缘实时传输实现；不得把公网 HTTP 心跳直接当成实机控制链。
- 凭据使用厂商交付凭据并首次修改，存放在受控秘密管理系统，不写入 Profile、YAML、镜像或 Git。

### 6.3 独立看门狗与控制策略

- 北向示范：20 Hz 心跳、250 ms 指令 TTL、1200 ms 会话超时；边缘到本体发送频率须按审核后的 SDK 要求确定。
- 边缘代理必须独立执行限速、序列检查、过期拒绝、零速度和资源释放；不能只依赖网页或云端定时器。
- 运动指令不自动重试；序列回退、时钟异常、网络中断、进程退出和页面失联都进入停止流程。
- 厂商“3 秒无 SDK 数据后阻尼趴下”是最后防线，不替代项目 250 ms／1200 ms 看门狗。
- SDK 无电池保护：新会话和低电停止阈值必须经现场审批并独立监控。配置中的 30%／20% 仅为示例项目阈值。
- 有人场景应采用更保守限速；不在人群、台阶、坡面或未知地面测试。

## 7. 故障恢复与回滚

### 模拟环境

1. 停止建立新会话，保存健康接口、审计和容器日志。
2. 切回上一镜像 `ousif-connector:0.7.0-draft.1` 和对应 Compose 配置。
3. 用 `docker compose ... up -d --no-build` 启动旧镜像；需要时恢复升级前的数据卷备份。
4. 验证旧版本健康接口和原首页，再分析新版本问题。

### 实机试验

出现心跳丢失、异常运动、低电、定位／姿态异常或控制权不明时：

1. 松开所有输入，边缘代理提交零速度并禁止新会话。
2. 按已演练流程终止 SDK 进程、释放端口和控制资源，再由现场遥控器接管。
3. 必要时由受训人员执行官方真实急停；网页“软件停止”不能替代它。
4. 保留时钟、序列、审计、SDK 日志和现场记录；未查明原因前不得“再试一次”。
5. 回滚到已验证配置，重新完成空场门禁后才可恢复测试。

## 8. 验收记录模板

| 层级 | 必测项 | 通过证据 |
|---|---|---|
| 单元 | 限速、非有限数、横移、序列、状态解析 | 适配器测试报告 |
| 核心 | 未站立拒绝、心跳不刷审计、超时零速度、租约释放 | 核心测试报告 |
| HTTP | 两个示例客户端实际运行 | 端到端测试输出 |
| 浏览器 | 按下／松开、停止、失焦、页面隐藏、移动端 | 截图、零 console／page／HTTP 错误 |
| 双环境 | 云端／NAS 版本、适配器、会话和回滚 | 各环境独立回读 |
| 实机 | SDK 绑定、看门狗、控制权、低电、接管、急停演练 | **待授权实机报告；当前未完成** |

任何模拟证据都不得改写为“实机兼容”“自主巡检”或“安全认证”。

<!-- OUSIF-ENGLISH-SECTION -->
## Full English version

[Read the complete English translation](D1_ULTRA_TELEOP_DEPLOYMENT.en.md). The Chinese document is the working source of truth; both language versions must be updated in the same change.
