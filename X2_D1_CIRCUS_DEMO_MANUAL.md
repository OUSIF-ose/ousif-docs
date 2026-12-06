# OUSIF 灵犀 X2 与 D1 Ultra 接入部署及“马戏表演”示范操作说明书

> 文档编号：OUSIF-DEMO-X2-D1-001｜版本：V1.0｜对应软件：0.7.0-draft.5｜日期：2026-12-06

> 公开工程文档｜不含账号、密码、Token 或真实设备凭据

**发起方与统筹方：深圳市中安无人系统研究院（USYS Research）**

Copyright © 2026 USYS Research. All rights reserved.

## 文档控制

- 文档编号：OUSIF-DEMO-X2-D1-001；文档版本：V1.0
- 对应软件：0.7.0-draft.5；编制日期：2026-12-06
- 适用对象：灵犀 X2 旗舰版／实际交付型号、D1 Ultra ZYCXD105U；运行性质：模拟联调与受控演示
- 发起与统筹：深圳市中安无人系统研究院（USYS Research）；公开边界：不宣称实机兼容、认证或无人值守

> **实机边界：本说明书只指导模拟部署与受控演示。实机联动须另行取得厂商授权、接口审核、现场安全与实机验收证据。**


## 一、阅读指南与安全声明

本说明书面向部署工程师、设备操作员、演示讲解人员、验收人员及厂商接口工程师，指导用户在本地、腾讯云和 NAS 上部署 OUSIF 连接器中台，使用灵犀 X2 作为指挥者、D1 Ultra 作为表演者，完成“马戏表演”模拟协同示范，并理解后续实机接入所需证据。

> **安全／边界：**当前公开版本只连接模拟适配器。实机可以按厂商安全流程作为展示设备出镜，但 OUSIF 页面不会向其发送运动、语音、关节或姿势指令。跳跃、后空翻、语音和预设姿势均为模拟编排。

- “已受理”只表示模拟适配器接受事务，不代表设备动作完成。
- “SUCCEEDED”在当前公开环境中是模拟器终态，不是实机终态。
- “软件停止”不是硬件急停；现场急停、保护架和人工接管优先。
- Profile 是设备声明，不是身份凭证；SHA-256 摘要不是数字签名。
- 任何真实设备接入都必须另行完成型号、固件、接口、授权、现场安全和实机证据审核。

建议先完整阅读第四章“资料基线与版本核验”和第十六章“实机接入门禁”。若只进行公开模拟演示，可依次执行第五至第十章；第十一章和第十二章用于扩展远遥与导览示范。


### 1.1 证据等级

| 标识 | 含义 | 本手册示例 |
| --- | --- | --- |
| DECLARED | 设备或实现方的声明，尚未验证 | Profile 中声明支持 scene.inspect |
| SIMULATED | 模拟器、公开样例或模拟适配器通过 | S4 的 18 项事务与五组 cue |
| VENDOR_ACCEPTED | 厂商服务已受理，仍非动作完成 | 本公开环境不产生此实机证据 |
| DEVICE_VERIFIED | 指定型号和固件的实机报告 | 当前未完成，需独立签字报告 |
| INTEROPERABLE | 至少两种异构实现完成端到端交叉验证 | 当前未完成，不宣称互操作认证 |


### 1.2 演示模式选择

| 模式 | 当前可用性 | 设备行为 | 使用场合 |
| --- | --- | --- | --- |
| 纯模拟演示 | 已实现并可复现 | 所有结果由 OUSIF 模拟服务生成 | 开发、培训、开发者大会预演 |
| 实机出镜＋模拟执行 | 推荐的当前现场模式 | 设备按厂商流程静态展示或独立表演；OUSIF 只展示模拟链 | 展厅、评审、交流演示 |
| 实机联动 | 未完成，默认禁止 | 需另行开发真实绑定并通过门禁 | 仅限获批的受控试验 |
| 无人值守表演 | 禁止声明 | 需要更多安全、运维和应急证据 | 不在本说明书授权范围内 |


## 二、演示目标与最终效果

S4“马戏表演”展示的是异构设备接入后的可审计协同过程：灵犀 X2 负责场地探查、作业区域生成和节目指挥，D1 Ultra 接收虚拟作业围栏并按节目单执行模拟动作。连接器中台负责适配器边界、租约、幂等、事务、证据和审计。

![图 1　S4 马戏表演实际界面：双机、虚拟围栏、节目单与联动清单。](assets/demos/x2-d1-circus/circus-overview.png)

*图 1　S4 马戏表演实际界面：双机、虚拟围栏、节目单与联动清单。*

| 角色 | 演示实例 | 适配器 | 当前职责 |
| --- | --- | --- | --- |
| 指挥者 | sim-agibot-x2-01 | agibot-aimrt | 模拟场地探查、围栏生成、语音名称与预设姿势联动 |
| 表演者 | sim-agibot-d1-ultra-01 | agibot-d1-ultra | 接收虚拟围栏，执行模拟跳跃、后空翻和移动动作 |
| 连接器中台 | demo 工作区 | ousif-connector-core | 会话、事务、租约、审计、快照与准入证据 |


### 2.1 节目单与任务数量核算

一次 S4 执行形成 9 个节目阶段和 18 项任务。连接动作单独写审计，不伪造任务数量。

| 阶段 | 指挥者／平台动作 | 表演者动作 | 任务数 |
| --- | --- | --- | --- |
| 1. 连接 | 连接 X2 模拟适配器 | 连接 D1 模拟适配器 | 0（连接审计） |
| 2. 场地探查 | scene.inspect，生成虚拟作业区域 | 等待 | 1 |
| 3. 围栏下发 | 平台转发虚拟区域 | zone.set | 1 |
| 4. 跳跃 | speech.play＋pose.perform | performance.jump | 3 |
| 5. 后空翻 | speech.play＋pose.perform | performance.backflip | 3 |
| 6. 向前 | speech.play＋pose.perform | performance.forward | 3 |
| 7. 向后 | speech.play＋pose.perform | performance.backward | 3 |
| 8. 绕着转圈 | speech.play＋pose.perform | performance.circle | 3 |
| 9. 停止 | 场景收尾 | robot.stop | 1 |
| 合计 | 连接、探查、五组指挥 cue | 围栏、五组表演、停止 | 18 |


### 2.2 五组联动节目单

| 序号 | 动作名称 | X2 语音文本 | X2 预设姿势 ID | D1 标准动作 |
| --- | --- | --- | --- | --- |
| 1 | 跳跃 | 请执行跳跃 | circus-jump-cue | performance.jump |
| 2 | 后空翻 | 请执行后空翻 | circus-backflip-cue | performance.backflip |
| 3 | 向前 | 请执行向前 | circus-forward-cue | performance.forward |
| 4 | 向后 | 请执行向后 | circus-backward-cue | performance.backward |
| 5 | 绕着转圈 | 请执行绕着转圈 | circus-circle-cue | performance.circle |

> **安全／边界：**语音文本和姿势 ID 是 OUSIF 模拟节目单字段，不是厂商已审核的语音文件或动作接口。实机需要另行绑定经审核的内容 ID 与厂商动作。


### 2.3 虚拟作业区域

当前 S4 生成的演示区域为 SIM-ZONE-CIRCUS_A，类型为虚拟圆形围栏，半径 3 m，坐标框架为 SIMULATION_LOCAL。它只用于模拟节目编排，不代表 X2 已完成真实建图、测量或场地安全确认。

- 真实场地围栏必须来自有权或受信来源，并带版本、基准、标定、有效时间和设备回读。
- 真实设备本地硬约束可以比平台更严格，但不得自行放宽。
- 人员进入、定位不明、地面不满足或设备状态异常时，不得开始实机动作。


## 三、系统组成与接口边界

```text
操作员浏览器
  │ HTTPS／HTTP（当前公开演示为 HTTP）
  ▼
OUSIF Console（React＋TypeScript）
  │ REST／JSON，/connector/v1/demo
  ▼
OUSIF Connector Core（Node.js 24）
  ├── 设备目录与 Device Profile
  ├── 控制租约与幂等事务
  ├── 场景协同与两阶段回执
  ├── 审计与 JSON 快照
  └── 适配器注册表
        ├── agibot-aimrt → 模拟 X2
        └── agibot-d1-ultra → 模拟 D1
```

| 层次 | 本版本实现 | 明确不实现 |
| --- | --- | --- |
| 北向界面 | 设备类型、Profile、六步接入、场景、远遥、审计和下载 | 账号体系、生产权限管理 |
| 连接器核心 | Node.js 单节点、SQLite／显式 JSON 快照 | 集群、高可用、生产数据库 |
| X2 适配器 | 低频导览、讲解、场地探查和姿势模拟 | 真实 RPC 路径、ROS 2 实机、关节／速度控制 |
| D1 适配器 | HighLevel 语义、远遥会话和表演模拟 | 真实 SDK 绑定、LowLevel、自主导航和硬件急停 |
| 独立安全面 | 文档与门禁要求 | 不得由云端或 AI 替代设备本地安全机制 |


### 3.1 演示用机图片与权利

![图 2　灵犀 X2 演示用机。来源：用户提供的智元《导览导购导引解决方案》P12。](assets/demos/x2-d1-circus/x2-device.png)

*图 2　灵犀 X2 演示用机。来源：用户提供的智元《导览导购导引解决方案》P12。*

![图 3　D1 Ultra 演示用机。来源：用户提供的智元《安防巡检解决方案》P17。](assets/demos/x2-d1-circus/d1-device.png)

*图 3　D1 Ultra 演示用机。来源：用户提供的智元《安防巡检解决方案》P17。*

设备图片保留原权利人权利，仅用于本次 OUSIF 工程示范说明，不因本手册或开源代码而获得独立开源许可。OUSIF 与 USYS Research 标志按公开品牌指南使用。


## 四、资料基线与版本核验

本手册以用户提供的两份二开指南、OUSIF 当前源码与实际浏览器验收为主，并用厂商公开资料交叉核对。任何网页参数都不能自动覆盖设备随附手册、合同或厂商书面交付记录。

| 资料 | 本手册采用的信息 | 使用限制 |
| --- | --- | --- |
| D1 Ultra 使用和二次开发指南 V1.0 | 型号、SDK 候选版本、网络、HighLevel 边界、3 秒断流和控制权风险 | 以实际交付型号、铭牌和厂商书面答复为准 |
| D1 官方 SDK 仓库 | 公开列出 standUp、lieDown、move、jump、frontJump、backflip 等候选接口 | 存在公开方法不等于本项目已审核、绑定或验收；OUSIF 仍不直接调用 |
| 灵犀 X2 机器人使用和二开指南 V1.1 | 安全距离、低频 RPC、导览包、AimDK、接管和订阅管理 | 导览包细节以合同和厂商交付为准 |
| X2 AimDK 在线文档 | Ubuntu 22.04、ROS 2 Humble、候选网络；v1.2.0 起机上二开应使用容器 | 必须按实际固件选择开发模式，提前备份数据 |
| OUSIF draft.5 源码与验收 | 实际 API、界面、事务数量、部署路径和测试结果 | 只支持模拟证据，不替代实机报告 |


### 4.1 资料冲突与处理原则

| 主题 | 资料差异 | 现场处理 |
| --- | --- | --- |
| D1 最大速度 | 规格书为 3.7 m/s，说明书注意事项出现 3.5 m/s | 项目限速另行审批；人员同场使用更保守策略，禁止按上限演示 |
| D1 电池容量 | 标称 5 Ah、额定 4.6 Ah | 按实际铭牌和额定口径核算，记录电量与续航实测 |
| D1 自动充电 | 规格书列充电座，说明书未提供自动对接步骤 | 未获书面确认前只使用人工充电，不宣称自动回充 |
| X2 型号与规格 | 不同网页和指南可能对应不同版本、配置与计算单元 | 记录完整型号、硬件变体、固件、APP、导览包和 AimDK 版本，禁止混用 |
| X2 二开模式 | v1.1.0 指南与 v1.2.0 起容器要求存在时代差异 | v1.2.0 起按官方容器开发模式；旧版本也必须规划迁移与回滚 |
| 跳跃／后空翻 | D1 官方 SDK 有候选方法，OUSIF 有模拟动作 | 二者不能直接画等号；需审核精确签名、前置条件、场地和实机证据 |


### 4.2 每场次必须冻结的版本记录

- 设备：完整型号、序列号受控引用、硬件变体、末端执行器和载荷。
- 软件：固件、运动控制、厂商 SDK／AimDK、APP、官方导览包、OUSIF Release、适配器提交号。
- 场地：平面图、虚拟／真实围栏版本、地面与照明、网络拓扑、应急通道。
- 内容：节目单、讲解文本、语音内容 ID、预设姿势 ID、审核人和生效时间。
- 证据：测试报告、截图、审计快照、异常记录、授权和签字记录。


## 五、部署前准备

| 项目 | 最低要求 | 检查方法 |
| --- | --- | --- |
| 本地开发机 | Node.js 24＋、npm、Git、现代 Chrome／Edge | node --version；浏览器打开控制台 |
| 云端／NAS 主机 | Docker 与 Compose；充足磁盘；现有反向代理可配置 | docker version；docker compose version 或群晖 docker-compose version |
| 浏览器 | 支持下载、桌面与手机视图、无禁用 JavaScript 插件 | 打开首页并检查控制台错误 |
| 网络 | 本地 7100／18080；宿主回环 18080；公开／局域网代理按现有配置 | 健康接口与页面均实际访问 |
| 文件 | 七个相关仓库、发布镜像、Compose、环境模板和品牌资产 | 核对文件清单与镜像 SHA-256 |
| 安全 | 不在公开环境放真实凭据、设备地址、个人信息或生产数据 | 检查 .env、Profile、日志和 Git 状态 |

> **安全／边界：**本说明书故意不记录 SSH 密码、GitHub／Gitee Token、NAS 账号密码或厂商初始凭据。实际部署由授权人员通过受控秘密管理方式提供。


### 5.1 部署路径与访问入口

| 环境 | 发布目录 | 访问入口 | 说明 |
| --- | --- | --- | --- |
| 本地 | 开发工作区中的同级仓库 | http://localhost:7100/ | npm run dev 同时启动 API 与 Vite |
| 腾讯云 | /opt/ousif-connector/releases/0.7.0-draft.5/ | http://43.136.64.97/ousif-lab/ | 容器回环 127.0.0.1:18080 |
| NAS | /volume1/docker/ousif-connector/releases/0.7.0-draft.5/ | http://usys.fun:5000/ousif-lab/ | 局域网可按现有 NAS 地址与端口调试 |


### 5.2 现场人员与物料

| 角色／物料 | 最低配置 | 职责 |
| --- | --- | --- |
| 演示操作员 | 1 人 | 按本手册点击、暂停、核对状态和下载证据 |
| 讲解人员 | 1 人，可由操作员兼任 | 解释声明、验证、授权与模拟边界 |
| 设备安全负责人 | 实机出镜时 1 人 | 负责场地、清场、设备状态、接管与应急 |
| 主／备设备操作员 | 实机运动时按厂商要求配置 | 使用官方遥控器／APP，执行真实接管 |
| 显示与记录 | 大屏、浏览器、计时与录像设备 | 展示操作、保存审计、记录异常 |
| 隔离与保护 | 隔离带、保护架／吊装等按设备要求 | 防止观众进入和控制设备倒地风险 |


## 六、本地模拟部署

以下命令在同级仓库父目录执行。首次安装依赖后，先运行测试再启动页面，避免用旧进程结果冒充当前版本。

```text
ousif-connector-core
ousif-console
ousif-adapter-dji
ousif-adapter-ugv
ousif-adapter-robot
ousif-manifests
ousif-protocol-spec
```

1. 在 ousif-adapter-robot 执行 npm test，确认 D1／X2 适配器行为通过。
2. 在 ousif-connector-core 执行 npm test，确认核心与接入生命周期通过。
3. 在 ousif-protocol-spec 执行 npm ci && npm test，验证 CR-012、CR-014 和 Profile Schema。
4. 在 ousif-console 执行 npm ci、npm run lint 和 npm run build。
5. 执行 npm run dev -- --host 0.0.0.0 --port 7100，等待核心与 Vite 就绪。
6. 执行 curl --fail http://127.0.0.1:18080/healthz，版本必须为 0.7.0-draft.5。
7. 打开 http://localhost:7100/，检查“接入与联调”和“远遥示范”导航。

```text
cd ousif-console
npm ci
npm run lint
npm run build
npm run dev -- --host 0.0.0.0 --port 7100

# 另一个终端
curl --fail http://127.0.0.1:18080/healthz
curl --fail http://127.0.0.1:18080/connector/v1/demo/onboarding/catalog
```

> **安全／边界：**如果健康接口仍显示旧版本，停止整个开发任务并检查残留核心／Vite 子进程。不要只刷新页面，也不要沿用旧进程的验收截图。


### 6.1 本地功能自检

- 首页设备、在线、事务和待对账数字来自当前 API，四种颜色清晰可辨。
- 接入目录返回九类设备、Profile 版本、S1–S4 场景和角色。
- 适配器中心包含 agibot-aimrt 与 agibot-d1-ultra，且 live=false。
- 所有页面明确显示“仅模拟联调”，页脚包含 USYS Research 发起／统筹与版权信息。
- 控制台无 JavaScript 异常、资源 404 或接口 4xx／5xx。


## 七、腾讯云部署

先在开发机完成生产构建和打包，再上传独立版本目录。云端先用 18081 预检，不直接影响现有 18080 服务；预检通过后备份并切换。

```text
cd ousif-console
npm ci
MSYS_NO_PATHCONV=1 VITE_BASE=/ousif-lab/ npm run build

cd ../ousif-manifests
bash build-local.sh
```

Windows Git Bash 使用 MSYS_NO_PATHCONV=1；Linux／macOS 只需 VITE_BASE=/ousif-lab/。build-local.sh 必须显示四个 PACKAGED_ADAPTER_OK，并生成 .build。


### 7.1 上传与独立预检

1. 在云端创建新的 /opt/ousif-connector/releases/0.7.0-draft.5/，不得覆盖 draft.4。
2. 上传 .build、compose.yml、env.example 和代理配置示例；由授权人员从上一版本受控复制 .env。
3. 在发布目录执行 docker compose -p ousif-lab-draft5-check -f compose.yml build。
4. 用 OUSIF_BIND_HOST=127.0.0.1、OUSIF_BIND_PORT=18081 启动独立预检项目。
5. 读取 18081 的 /healthz 和 /connector/v1/demo/onboarding/catalog，确认 draft.5 与 Profile 目录。
6. 预检结束后执行 down -v，仅清理独立预检容器、网络和预检卷。

```text
cd /opt/ousif-connector/releases/0.7.0-draft.5
docker compose -p ousif-lab-draft5-check -f compose.yml build
OUSIF_BIND_HOST=127.0.0.1 OUSIF_BIND_PORT=18081   docker compose -p ousif-lab-draft5-check -f compose.yml up -d --no-build
curl --fail http://127.0.0.1:18081/healthz
curl --fail http://127.0.0.1:18081/connector/v1/demo/onboarding/catalog
OUSIF_BIND_HOST=127.0.0.1 OUSIF_BIND_PORT=18081   docker compose -p ousif-lab-draft5-check -f compose.yml down -v
```


### 7.2 备份、切换与验证

1. 备份 ousif-lab_ousif-data 对应数据卷；记录备份文件路径和时间。
2. 确认 draft.4 的发布目录、Compose 和镜像仍可用。
3. 在 draft.5 目录执行 docker compose -p ousif-lab -f compose.yml up -d --no-build。
4. 等待健康检查，通过 127.0.0.1:18080 和公网入口分别读取 /healthz。
5. 在浏览器完成 S4、D1 远遥、X2 导览和六步接入流程，检查控制台、下载和审计。
6. 导出最终镜像供 NAS 使用，并计算压缩包 SHA-256。

```text
docker save ousif-connector:0.7.0-draft.5 | gzip > ousif-connector-image.tar.gz
sha256sum ousif-connector-image.tar.gz
docker image inspect ousif-connector:0.7.0-draft.5 --format '{{.Id}}'
```

> **说明：**draft.5 已验收镜像 ID 为 sha256:9413203e3eea2c1a0fe5d322b9f8a499f10a6f8789688a5539343a8f80896715；镜像压缩包 SHA-256 为 2368752cf848fdae4464b37df8bccd72891642bab57964f22458aed113fe4bd5。重新构建后必须重新核对，不得沿用旧摘要。

已有反向代理继续复用 /ousif-lab/ 配置。若为新装主机，必须由管理员审核并合并代理示例，先备份配置，再执行 nginx -t；不得覆盖既有企业交流首页或其他站点。


## 八、NAS 模拟调试环境

NAS 使用云端已通过验收的同一镜像包，不重新联网构建。群晖兼容上传使用 scp -O -P 7177；实际账号和主机由授权人员提供。

```text
scp -O -P 7177 ousif-connector-image.tar.gz   <nas-user>@<nas-host>:/volume1/docker/ousif-connector/releases/0.7.0-draft.5/
```

1. 将镜像包、compose.yml 和必要模板放入新的 draft.5 发布目录。
2. 核对镜像包 SHA-256 与云端一致，再执行 gzip -dc ousif-connector-image.tar.gz | /usr/local/bin/docker load。
3. 备份 /volume1/@docker/volumes/ousif-lab_ousif-data/_data，保留 draft.4 目录与镜像。
4. 从受控的上一版本复制 .env，保持 OUSIF_ALLOW_LIVE=false。
5. 执行 /usr/local/bin/docker-compose -p ousif-lab -f compose.yml up -d --no-build。
6. 读取本机 18080 健康接口和 usys.fun:5000 入口，并独立完成同一套浏览器验收。

```text
cd /volume1/docker/ousif-connector/releases/0.7.0-draft.5
sha256sum -c <已审核的摘要校验文件>
gzip -dc ousif-connector-image.tar.gz | /usr/local/bin/docker load
/usr/local/bin/docker-compose -p ousif-lab -f compose.yml up -d --no-build
curl --fail http://127.0.0.1:18080/healthz
```

> **安全／边界：**两端数据卷相互独立。云端产生的模拟事务不能冒充 NAS 验收，NAS 必须在本地实际执行并保存自己的证据。


## 九、双机 Profile 与接入配置

CR-014 用统一 Device Profile 描述设备身份、能力、性能、接口、协同、安全和授权需求。内置 S4 演示实例已在 demo 工作区预注册，不要再次用相同 ID 创建接入会话。接入向导用于训练新增设备，或评审即将接入的真实设备资料。

| 项目 | 约定 | 说明 |
| --- | --- | --- |
| 推荐 POSIX 文件 | /etc/ousif/device-profile.json | 由设备接入代理读取；限制写入并记录变更 |
| 逻辑 URI | ousif://local/device-profile.json | 用于非 POSIX 或资源受限设备映射 |
| 信任目录 | /etc/ousif/trust/ | 信任锚或受控引用，不放业务口令 |
| 状态目录 | /var/lib/ousif/ | 自检、序号、缓存授权和对账状态 |
| 机器 Schema | ousif-protocol-spec/schemas/device-profile.schema.json | JSON Schema Draft 2020-12 |
| 完整示例 | ousif-protocol-spec/examples/device-profile.ugv.json | 可下载、可校验的参考样例 |

> **安全／边界：**文件路径、Profile 内容和摘要都不构成信任。真实授权来自受信签发方、平台和场景责任方的独立验证。


### 9.1 Profile 必填内容核对

| 字段组 | 必须回答的问题 | X2／D1 示例 |
| --- | --- | --- |
| device | 是哪一台设备，型号、固件和受控序列号引用是什么 | ROBOT／ROBOT_DOG；实际交付型号与固件 |
| capabilities | 声明哪些标准动作、属性和事件 | X2：scene.inspect、speech.play、pose.perform；D1：zone.set、performance.* |
| performance | 声明值的单位、版本和测量边界是什么 | 速度、载荷等仅为声明，不当作实测 |
| interfaces | 使用哪个适配器、传输、端点、心跳和时钟 | 公开训练使用 ousif-simulator 与 sim:// 端点 |
| collaboration | 可承担哪些场景角色，是否需要租约和授时 | X2：COMMANDER；D1：PERFORMER |
| safety | 本地安全面、离线策略和最小风险状态是什么 | DEVICE_DEFINED_SAFE_STATE；软件停止不等于硬件急停 |
| security | 身份模式、数据级别、签名和可信状态是什么 | 公开模拟固定 SIMULATED_UNTRUSTED、UNSIGNED_SIMULATION |


### 9.2 使用接入向导训练双机角色

1. 进入“接入与联调”，选择“具身机器人”或“机器狗”。没有合适类型时，点击“新建设备类型”，定义动作、角色和参数。
2. 点击“下一步：填写 Profile”，使用新的训练实例 ID，例如 sim-x2-training-01 或 sim-d1-training-01，避免覆盖内置设备。
3. 填写设备名称、厂商、型号、固件及必选／可选参数；不填写任何真实密码、Token 或私钥。
4. 点击“生成 Profile 并创建会话”，核对 Profile ID、摘要和 SIMULATED_UNTRUSTED 状态；需要时下载 JSON。
5. 选择线上或离线自检。可先注入 PROFILE_READABLE、LOCAL_SAFETY 或 TIME_SYNC 故障，确认 FAIL 会阻断后续步骤。
6. 排除故障后重新自检，再执行模拟连通验证，检查三节点拓扑、健康状态和实测处理耗时。
7. 进入场景协同。X2 训练实例选择 S4／COMMANDER，D1 训练实例选择 S4／PERFORMER；系统执行角色探测并运行既有模拟场景任务。
8. 下载接入证据包，核对 session_id、profile_digest、角色、探测事务和场景任务 ID。

![图 4　启动自检页：逐项证据、可信状态和故障注入。](assets/demos/x2-d1-circus/onboarding-self-check.png)

*图 4　启动自检页：逐项证据、可信状态和故障注入。*

![图 5　连通验证页：设备、适配器和中台三节点同排展示。](assets/demos/x2-d1-circus/onboarding-connectivity.png)

*图 5　连通验证页：设备、适配器和中台三节点同排展示。*

![图 6　协同调试页：场景、角色、探测动作和参与者。](assets/demos/x2-d1-circus/onboarding-scene.png)

*图 6　协同调试页：场景、角色、探测动作和参与者。*


### 9.3 自定义类型与参数规则

- 自定义 ID 使用 custom.&lt;name&gt;，在租户内隔离，不覆盖标准类型。
- 参数键采用小写 snake_case，类型为 string、number、boolean 或 enum。
- 必选参数缺失、数值非有限、枚举越界或未知字段均被显式拒绝。
- 通用心跳、时钟、本地安全和离线策略自动继承，类型只添加特有参数。
- 自定义类型在公开环境仅绑定通用模拟适配器，不虚构厂商 RPC 或 SDK 支持。
- 类型、参数或固件变化后，必须重新执行受影响的自检、协同和授权复核。


## 十、S4“马戏表演”标准操作程序

本章为当前可复现的核心演示。操作员不需要修改代码，也不需要连接真实 X2 或 D1。建议首次由两人配合，一人操作，一人核对节目单和安全边界。


### 10.1 开始条件检查

- 健康接口返回 0.7.0-draft.5、simulation_only=true；浏览器无连接错误。
- 设备目录存在 sim-agibot-x2-01 和 sim-agibot-d1-ultra-01，适配器 live=false。
- 当前没有其他人正在操作同一公开工作区；如有未结束会话，先正常停止和释放。
- 大屏能完整显示设备图片、执行按钮、节目单和联动清单；浏览器缩放建议 100%。
- 实机若出镜，由设备安全负责人确认其处于厂商允许的安全状态；OUSIF 不承担该设备动作控制。
- 讲解人员明确说明“以下为模拟编排，不是实机运动证据”。


### 10.2 一键执行马戏表演

1. 进入“远遥示范”，找到 S4“马戏表演”。也可在“运行总览”选择 S4 后点击运行。
2. 核对角色：灵犀 X2 为指挥者，D1 Ultra 为表演者；核对页面“模拟编排·不连接实机”标识。
3. 点击“连接并执行马戏表演”。只点击一次，不因短暂等待反复点击。
4. 观察双机状态变为“已连接·模拟”；该状态来自适配器连接审计，不是实机在线。
5. 观察 X2 场地探查和虚拟区域生成：SIM-ZONE-CIRCUS_A、半径 3 m、SIMULATION_LOCAL。
6. 观察围栏下发，以及跳跃、后空翻、向前、向后、绕着转圈五组节目依次展示。
7. 核对每组节目均包含 X2 speech.play、pose.perform 和 D1 performance.* 三项独立任务。
8. 等待“停止与结束”阶段；确认总计 18 项任务，并查看 robot.stop 的软件停止语义。
9. 进入“事件与审计”和“指令工作台”，按事务 ID 回读受理、模拟终态、设备与证据类型。
10. 需要保存时下载运行快照或接入证据包；记录演示日期、环境、版本和操作员。

> **安全／边界：**若页面仍在展示节目单，请等待当前执行结束并刷新数据。不得用重复点击制造第二批事务；需要重演时，先确认上一轮已停止并记录本轮结果。


### 10.3 观众讲解参考词

“大家看到的是 OUSIF 对异构设备接入和协同过程的模拟示范。灵犀 X2 扮演指挥者，先完成模拟场地探查并生成作业区域；D1 Ultra 扮演表演者，接收虚拟围栏后执行五组模拟节目。每一个语音、姿势和动作都有独立事务与审计记录。当前页面不控制真实设备，实机动作仍需厂商接口审核和现场安全验收。”

讲解时不得使用“已经完成实机兼容”“机器人已经自主建图”“平台已通过安全认证”“可无人值守表演”等超出证据的表述。


### 10.4 完成判定

| 检查点 | 通过标准 | 证据 |
| --- | --- | --- |
| 双机连接 | X2 与 D1 均显示模拟已连接，live=false | 连接审计与页面截图 |
| 场地与围栏 | 存在 SIM-ZONE-CIRCUS_A、3 m、SIMULATION_LOCAL | scene.inspect／zone.set 事务 |
| 五组节目 | 跳跃、后空翻、向前、向后、绕着转圈顺序完整 | 15 项 cue 任务与节目单 |
| 停止 | 生成 robot.stop，未宣称硬件急停 | 停止事务和审计 |
| 任务数量 | 1 探查＋1 围栏＋15 cue＋1 停止＝18 | 任务列表与快照 |
| 浏览器健康 | 无 console、page、HTTP 错误 | 验收报告 |


## 十一、D1 Ultra 远遥扩展示范

该示范展示短时控制会话、站立门禁、方向输入和失效保护。当前仍只操作模拟设备，不能用于真实机器狗运动。

![图 7　D1 Ultra 远遥示范：会话、方向、心跳和软件停止。](assets/demos/x2-d1-circus/d1-teleop.png)

*图 7　D1 Ultra 远遥示范：会话、方向、心跳和软件停止。*


### 11.1 页面操作顺序

1. 在“远遥示范”找到“机器狗远遥示范”，点击“建立远遥会话”。
2. 确认会话建立后方向键仍禁用，零速度心跳开始；未站立不得运动。
3. 点击“确认站立”，确认方向键可用。
4. 按住“前进”，观察方向状态和递增 SEQ；松开必须回到“静止”。
5. 分别验证后退、左转、右转；界面不发送横移，速度输入不得超限或为非有限数。
6. 点击“软件停止并清零”，确认方向键再次禁用。该按钮不是硬件急停。
7. 点击“结束会话”，等待在途心跳结束后释放租约。
8. 在“事件与审计”检查创建、离散动作、软件停止和释放；高频心跳不刷审计。


### 11.2 项目演示策略参数

| 参数 | 当前示范值 | 解释 |
| --- | --- | --- |
| 心跳 | 20 Hz | 页面 50 ms 周期；不等于实机边缘发送频率 |
| 指令有效期 | 250 ms | 服务端拒绝过期指令 |
| 会话超时 | 1200 ms | 超时进入零速度停止并释放 |
| 默认页面速度 | 0.2 m/s | 仅模拟输入；项目实机限速需另行审批 |
| 项目速度上限 | 1.0 m/s；有人场景候选 0.5 m/s | OUSIF 项目策略，不是厂商最高速度或安全认证 |
| 横移 | 不支持 | 不静默改成其他方向 |
| 运动重试 | 禁止自动重试 | 异常先停止、查询和人工对账 |

> **安全／边界：**D1 官方 SDK 资料指出：SDK 运行时遥控器不能直接接管，连续 3 秒无 SDK 数据可能阻尼趴下，且 SDK 无电池保护。实机必须先验证程序终止、资源释放、人工接管和独立看门狗。


## 十二、灵犀 X2 远程导览扩展示范

X2 使用低频 HTTP JSON RPC 表达状态、导览和讲解语义，不提供高频摇杆、关节、速度或力矩控制。现场接管登记不表示真实控制器已经切换。

![图 8　X2 远程导览：点位、讲解、导览状态与现场接管登记。](assets/demos/x2-d1-circus/x2-guide.png)

*图 8　X2 远程导览：点位、讲解、导览状态与现场接管登记。*


### 12.1 页面操作顺序

1. 在“远遥示范”找到“具身机器人远程导览”，选择“迎宾点／welcome”和已审核讲解内容 ID。
2. 点击“查询状态”，生成 status.query 模拟事务。
3. 点击“开始导览”，等待状态显示 RUNNING。
4. 点击“触发讲解”，核对只提交 content_id 和点位，不发送运动字段。
5. 点击“暂停”，等待 PAUSED；点击“继续”，等待 RUNNING。
6. 点击“登记现场接管”，生成 guide.stop，等待 TAKEOVER；讲解人员说明这只是登记。
7. 再次“开始导览”，然后点击“停止导览”，等待 STOPPED。
8. 在“指令工作台”和“事件与审计”回读事务、受理和独立模拟终态。


### 12.2 动作与允许边界

| 标准动作 | 用途 | 不得据此推断 |
| --- | --- | --- |
| status.query | 状态查询 | 实际机器人已在线或健康 |
| guide.start／pause／resume／stop | 低频导览生命周期 | 真实路径、导航或点位已经执行 |
| speech.play | 按已审核内容 ID 调度讲解 | 真实语音已播放或现场可听清 |
| scene.inspect／pose.perform | S4 场地探查和预设姿势模拟 | 自主建图、真实姿势或群控已完成 |
| safety.stop | 软件安全停止语义 | 硬件急停或真实关节卸力流程 |

> **安全／边界：**X2 官方在线文档要求按固件选择开发模式；v1.2.0 起机上二开程序应使用容器。真实 RPC 路径、Topic、鉴权、模式影响和回滚必须按交付版本核验。


## 十三、验收、证据导出与记录

每次演示至少保存健康回读、运行截图、关键事务和异常记录。开发者大会或正式评审建议同时保存 draft.5 发布说明、浏览器验收报告、镜像 ID 和镜像包摘要。

![图 9　准入与运行页：模拟证据闭环及实机门禁差距。](assets/demos/x2-d1-circus/onboarding-final.png)

*图 9　准入与运行页：模拟证据闭环及实机门禁差距。*


### 13.1 证据文件与用途

| 证据 | 获取方式 | 必须核对 |
| --- | --- | --- |
| Device Profile | 接入向导步骤 3“下载 Profile” | 实例 ID、Profile 版本、动作、角色、安全与可信状态 |
| 接入证据包 | 完成协同后“下载接入证据包” | session_id、摘要、自检、连接、角色探测和场景任务 ID |
| 运行快照 | “契约与共建”→“导出当前运行快照” | 系统版本、设备、任务、适配器和审计均来自当前环境 |
| 浏览器验收报告 | 运行项目浏览器检查脚本 | 检查数量、console、page、HTTP 错误与截图 |
| 镜像证据 | docker image inspect 与 sha256sum | 云端和 NAS 镜像 ID 一致，传输包摘要一致 |
| 现场记录 | 本手册检查表和签字记录 | 人员、时间、场地、版本、异常与处置 |


### 13.2 当前软件验收基线

| 项目 | 当前实测结果 | 边界 |
| --- | --- | --- |
| 跨仓库回归 | 120 项通过：核心 68、DJI 4、配送 3、机器人 20、CR-012 契约级 25 | 软件测试，不是认证 |
| 新增接入测试 | CR-014 核心新增 9 项 | 覆盖 Profile、动态参数、线上／离线、阻断、协同和恢复 |
| Profile Schema | 完整 UGV 示例通过；3 类负向样例被拒绝 | 不替代真实设备行为验证 |
| 本地浏览器 | 67 项通过，console／page／HTTP 错误为 0 | 干净启动后健康版本为 draft.5 |
| 腾讯云浏览器 | 67 项通过，错误为 0 | 云端独立证据 |
| NAS 浏览器 | 67 项通过，错误为 0 | NAS 独立证据 |


### 13.3 单次演示记录模板

| 记录项 | 填写内容 |
| --- | --- |
| 演示编号／日期／环境 | 填写本地、腾讯云或 NAS；记录具体 URL |
| 软件／镜像／Profile 版本 | draft.5、镜像 ID、Profile 版本与摘要 |
| 设备实例与角色 | X2 COMMANDER、D1 PERFORMER 或训练实例 |
| 节目与任务 | 五组节目、18 项任务、停止与审计结果 |
| 浏览器与下载 | 错误数量、Profile／证据包／快照文件名 |
| 人员 | 操作员、讲解员、安全负责人、设备操作员 |
| 异常与处置 | 现象、时间、影响、恢复、责任人和复核 |
| 结论 | 仅填写实际达到的证据等级，不写未验证能力 |


## 十四、现场演示 Runbook

| 时间点 | 操作员 | 讲解员 | 安全／设备人员 |
| --- | --- | --- | --- |
| T-30 分钟 | 检查版本、网络、浏览器和上一会话 | 核对讲解词与模拟边界 | 检查设备、场地、隔离、接管和应急 |
| T-15 分钟 | 执行一次完整模拟彩排并保存证据 | 确认节目顺序与时间 | 确认实机出镜状态或撤下异常设备 |
| T-5 分钟 | 回到远遥示范首页，关闭无关窗口 | 邀请观众并说明演示性质 | 完成清场和最终授权 |
| 正式演示 | 一键执行 S4，按需展示远遥与导览 | 按节目单解释 Profile、事务和证据 | 持续观察现场，不与平台争夺设备控制 |
| 结束后 | 停止会话、导出证据、登记异常 | 回答边界与后续实机门禁 | 按厂商流程关机、充电、撤场 |


### 14.1 建议时间分配（10 分钟）

| 环节 | 建议时间 | 重点 |
| --- | --- | --- |
| 背景与边界 | 1 分钟 | 异构接入、模拟证据、非实机声明 |
| Profile 与接入 | 2 分钟 | 类型、参数、自检、可信状态 |
| S4 马戏表演 | 3 分钟 | 连接、围栏、五组联动、18 项任务 |
| 远遥／导览扩展 | 2 分钟 | D1 站立门禁与停止、X2 低频导览与接管 |
| 证据与实机路线 | 2 分钟 | 审计、下载、门禁、厂商确认与现场验证 |


### 14.2 观众提问的准确回答

| 问题 | 建议回答 |
| --- | --- |
| X2 刚才真的在探查场地吗？ | 当前是模拟场地探查和虚拟区域；真实建图与测量需要厂商接口和现场证据。 |
| D1 是否能做后空翻？ | 官方 SDK 公开了候选方法，但本项目尚未审核和绑定；当前 OUSIF 只展示模拟动作。 |
| 页面显示成功就是设备完成吗？ | 不是。受理、模拟终态、厂商受理和实机终态是不同证据。 |
| 能否直接用于生产？ | 不能。还需身份、授权、监管、现场安全、实机和运维验收。 |
| 是否可以无人值守？ | 当前不允许这样声明。无人值守需要独立风险评估、隔离、监控、应急和批准。 |


## 十五、常见故障与处置

| 现象 | 优先检查 | 处置与禁止事项 |
| --- | --- | --- |
| 健康版本不是 draft.5 | 残留核心进程、旧容器、浏览器缓存 | 干净重启并回读；不得沿用旧截图 |
| Profile 参数校验失败 | 必选字段、数值类型、枚举和未知字段 | 按错误逐项修正；不得把凭据写入 Profile |
| 自检出现 FAIL | PROFILE_SCHEMA、LOCAL_SAFETY、TIME_SYNC | 后续阶段保持阻断；排除后重新自检 |
| 自检出现 WARN | 真实验签未执行、离线权限受限 | 阅读限制，不把 WARN 写成实机通过 |
| 无法进入协同 | 未完成自检或连通，角色不在 Profile | 返回前一步；不得绕过状态机 |
| 场景角色不可选 | 设备种类与角色映射、声明动作 | 选择允许角色或修订类型并重新验证 |
| 409 租约／冲突 | 他人会话、上一轮未结束、同事务不同载荷 | 正常停止并释放；不要盲目重发动作 |
| 429 限流 | 普通请求与 20 Hz 心跳分桶 | 降低操作频率；不要通过合并限流掩盖心跳问题 |
| D1 松开方向未静止 | 浏览器事件、在途心跳、网络异常 | 触发软件停止并结束会话；实机按现场接管流程 |
| X2 状态未变化 | 等待受理和模拟终态、浏览器渲染 | 等待并回读事务；不要连续点击 |
| 页面资源 404 | VITE_BASE、代理路径、静态资产打包 | 重新生产构建并检查浏览器网络请求 |
| NAS 上传失败 | 群晖 SCP 兼容性、端口 7177、目标权限 | 使用 scp -O；不重装无关系统工具 |
| 镜像摘要不同 | 传输损坏或误用了其他构建 | 停止部署，重新取得云端已验收包并核验 |
| 实机异常或人员进入 | 现场安全条件已失效 | 立即停止相关活动并由受训人员接管；不要“再试一次” |


## 十六、实机接入门禁与禁止事项

> **安全／边界：**只有门禁全部完成并形成独立证据后，才可另行建立受控实机分支。修改 OUSIF_ALLOW_LIVE、填写真实地址或调用公开 SDK 方法，都不会自动形成安全接入。


### 16.1 D1 Ultra 实机门禁

- 核对 D1 Ultra ZYCXD105U／ZSL-1，排除 Ultra-W、Max 或 Edu 配置误用。
- 取得二开、保修、硬件和载荷的书面授权；核对 SDK、运动控制和机身版本兼容矩阵。
- 审核 HighLevel 精确函数签名、坐标系、单位、前置条件、停止语义、错误码和资源释放。
- 候选 SDK／运控最低版本 0.2.6、本体 0.2.0 仅作资料基线；以实际交付为准，不自动升级。
- 候选网络 192.168.168.168／43988、192.168.234.1 仅在隔离环境使用，不暴露公网。
- 验证 SDK 与遥控器互斥、程序终止、端口释放和恢复遥控器的完整流程。
- 边缘代理独立执行限速、序列、过期、零速度和资源释放，不能只依赖网页或云端定时器。
- 跳跃、后空翻等动作即使在官方 SDK 中存在，也必须单独审核、清场、保护并取得实机验收。
- 禁止 LowLevel、未经审核的自动导航／回充、无人值守和人群环境高动态动作。


### 16.2 灵犀 X2 实机门禁

- 明确旗舰版／焕新版等完整型号、硬件变体、计算单元、末端执行器、固件、APP、导览包和 AimDK 版本。
- 先由受训人员完成开关机、遥控、APP、语音、模式切换、真实急停和关机闭环。
- 先用官方导览包建立最短动线基线，记录地图、点位、讲解词、任务、异常和接管。
- 官方导览包按年订阅并可能绑定序列号；建立到期台账，T-90 天启动续费或 AimDK 接管决策。
- v1.2.0 起机上二开按官方要求使用容器；固件升降级前备份，确认数据保留范围。
- 取得精确 RPC Base URL、路径、方法、Schema、鉴权、超时、错误码和状态前置条件。
- 按需审核 ROS 2 Topic、消息类型、频率、时间戳和异常事件；不使用 RPC 做实时运动。
- 完成受控低频调用测试并记录成功率、平均与 P95；超时先查询状态，不盲目重发。
- 现场接管按 APP 暂停→遥控器接管→必要时真实急停；真实急停可能全身卸力瘫倒，须有保护架。


### 16.3 实机演示禁止事项

- 禁止把公开 HTTP 页面直接作为真实机器人控制链。
- 禁止把 Profile、模拟成功或软件停止当作身份、授权、硬件急停或安全认证。
- 禁止在观众、台阶、坡面、湿滑地面、未知围栏或未审核载荷条件下测试高动态动作。
- 禁止在厂商方法、内容 ID、接口版本或权限不明确时自行猜测调用。
- 禁止在异常后不留记录地反复重启、重试或继续演示。
- 禁止宣称自动巡检、自主建图、无人值守、厂商兼容或正式认证，除非已有对应有效证据。


## 十七、回退、恢复与撤场

1. 停止新会话和新场景，保存健康接口、容器日志、浏览器错误、事务、审计和现场记录。
2. 云端或 NAS 使用 draft.4 原发布目录和 Compose 执行 up -d --no-build。
3. 核验旧版本健康接口、设备列表、原首页和关键页面；需要时恢复升级前数据备份。
4. 旧实现会忽略 draft.5 新增类型和接入表；不要删除数据卷，也不要在未知状态下强行迁移。
5. 实机发生异常时，网页回退不是安全处置。先由现场人员按厂商流程接管、急停和保护，再处理软件。
6. 原因未查明、证据未审核、场地未重新放行前，不恢复实机测试。

```text
# 仅示例：在对应主机使用实际上一版本目录
cd <draft.4-release-directory>
docker compose -p ousif-lab -f compose.yml up -d --no-build
curl --fail http://127.0.0.1:18080/healthz
```

> **安全／边界：**NAS 可使用等价的 /usr/local/bin/docker-compose。回退后必须重新验收，不以容器启动成功代替功能恢复。


## 附录 A：关键 API 速查

| 用途 | 方法与路径（均位于 /connector/v1/demo） |
| --- | --- |
| 接入目录 | GET /onboarding/catalog |
| 新建自定义类型 | POST /onboarding/device-types |
| 创建／读取接入会话 | POST／GET /onboarding/sessions[/{session}] |
| 启动自检 | POST /onboarding/sessions/{session}/self-check |
| 模拟连通 | POST /onboarding/sessions/{session}/connectivity |
| 场景协同 | POST /onboarding/sessions/{session}/scenario-check |
| 执行 S4 | POST /scenarios/S4/run |
| D1 会话 | POST /teleop/sessions；heartbeat／action／stop；DELETE 释放 |
| X2 导览 | POST /tasks，动作见第十二章 |
| 任务与审计 | GET /tasks；GET /audit |
| 健康 | GET /healthz（不带 demo 前缀） |


## 附录 B：术语表

| 术语 | 说明 |
| --- | --- |
| Device Profile | 设备类型与实例能力、性能、接口、安全和协同声明的机器可读文件 |
| Connector | 连接设备、适配器、业务平台和场景的中台参考实现 |
| Adapter | 承担厂商协议与 OUSIF 语义边界的插件；公开演示为模拟适配器 |
| Control Lease | 控制资源的带代次和有效期租约；不是法定授权 |
| ACCEPTED | 适配器或平台受理，不等于执行完成 |
| SIMULATED | 模拟器或公开样例证据，不是实机证据 |
| UNKNOWN | 结果不明，保留资源并对账，不自动重发 |
| Function Pool | 按在线、授权和健康状态管理可调度能力的目录 |
| MRC | 设备或场景定义的最小风险状态／策略 |
| PICS／PIXIT | 一致性声明与测试所需实现信息 |
| T-90 | X2 订阅到期前 90 天启动续费／切换决策的管理节点 |


## 附录 C：资料与公开链接

| 资料 | 链接／位置 |
| --- | --- |
| OUSIF CR-014 规范 | https://github.com/OUSIF-ose/ousif-docs/blob/main/DEVICE_PROFILE_ONBOARDING.md |
| draft.5 发布说明 | https://github.com/OUSIF-ose/ousif-docs/blob/main/RELEASE_0.7.0-draft.5.md |
| D1 Ultra 部署指南 | ousif-docs/D1_ULTRA_TELEOP_DEPLOYMENT.md |
| X2 远程导览部署指南 | ousif-docs/X2_REMOTE_GUIDE_DEPLOYMENT.md |
| D1 Ultra 官方产品页 | https://www.agibot.com.cn/products/D1Ultra |
| D1 官方 SDK 仓库 | https://github.com/AgibotTech/agibot_D1_Edu-Ultra |
| D1 官方 SDK 文档 | https://agibottech.github.io/agibot_D1_Edu-Ultra/ |
| X2 官方产品页 | https://www.agibot.com.cn/products/X2 |
| X2 AimDK 开发准备 | https://x2-aimdk.agibot.com/zh-cn/latest/quick_start/prerequisites.html |
| 用户提供 D1 二开指南 | reference/agibot-secondary/D1 Ultra 使用和二次开发指南.md（工作区副本） |
| 用户提供 X2 二开指南 | reference/agibot-secondary/灵犀X2机器人使用和二开指南.md（工作区副本） |

公开网页内容可能更新。正式演示前必须复核链接、发布日期和适用型号；如与设备随附资料或合同冲突，暂停相关操作并请求厂商书面确认。


## 附录 D：演示前最终签字检查表

| 检查项 | 确认结果／签字 |
| --- | --- |
| draft.5 健康、版本、镜像摘要与入口已核对 |  |
| 所有演示实例和适配器均为 simulation／live=false |  |
| S4 五组节目、18 项任务和停止流程已彩排 |  |
| Profile、证据包和快照能够下载并解析 |  |
| 浏览器无 console、page、HTTP 错误 |  |
| 讲解词不含实机、认证或无人值守误导 |  |
| 实机型号、版本、场地、内容和授权已冻结（如出镜） |  |
| 设备操作员、安全负责人、接管与应急流程在场可用 |  |
| 异常、回退和撤场流程已演练 |  |
| 演示记录与证据归档责任人已确定 |  |

本说明书到此结束。实际结论以当前环境回读、演示记录和签字证据为准。


---

Copyright © 2026 USYS Research. All rights reserved.
