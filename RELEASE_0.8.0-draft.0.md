# OUSIF 0.8.0-draft.0 发布说明

发布日期：2026-12-06
性质：多设备模拟授权、离线协同、独立风险减量与模拟保险接口工程草案；不是正式标准、生产认证、真实保险接入或实机兼容声明

## 一、更新内容

- 新增 `SIMULATED_AUTHORIZATION`：绑定设备、操作员、Profile 摘要、受众、动作白名单、在线锚点、最大离线时长、时钟误差、撤销缓存年龄、启动周期和 nonce。离线过期、撤销、Profile 改变、重放和角色越权均拒绝，恢复联网须重新校验。
- 未适配设备使用 `CONNECTOR_RELAY`，不得通过客户端参数取得离线资格。多成员协同域逐设备验证，任一成员失败即拒绝整个模拟协同，不伪造部分执行。
- 新增北向任务计划，按场景和能力返回候选设备，`execution_granted=false`；新型号只生成 `REVIEW_REQUIRED` 候选适配器，连接和控制默认禁用。
- 新增独立 `ousif-risk-reduction`：事件、演示评分、减量任务、模拟保单、范围预核对和报案材料，明确记录事件 ID、设备 ID、操作员 ID 和证据。
- 保险方仅为 `SIM-INSURER-01`。范围预核对不决定保险责任；`RECEIVED_SIMULATED` 不是实际受理，`PENDING_INSURER_REVIEW` 只表示模拟等待人工审核。
- 控制台新增“授权与离线协同”“风险与保险”两个完整页面，保留 CR-014 接入联调、D1 远遥、X2 导调、S4 马戏表演、审计与品牌页面。

标准候选见[CR-015 中文规范](AUTHORIZATION_RISK_REDUCTION.md)及[完整英文版](AUTHORIZATION_RISK_REDUCTION.en.md)。

## 二、机器可读契约与持久化

- OpenAPI 升级为 `0.8.0-draft.0`，共 42 条路径、52 个操作，其中 18 条为 CR-015 新增路径；授权、风险事件、模拟保单和报案材料包含必要输入约束。
- `domain_records` 保存授权、协同域、北向计划、候选适配器、风险事件、评分、减量、保单与报案记录；`offline_receipts` 保存当前中台可见的防重放账本。
- 旧 JSON 快照缺少新表时按空表恢复；回退 draft.5 时旧实现忽略新增表。快照模式仍不构成生产级多副本一致性或跨入口统一账本。
- `ousif-manifests` 将独立风险模块打入 `vendor/risk-reduction/index.js`，同时校验 `/ousif-lab/` 静态资源基路径和 Dockerfile 的 vendor COPY，防止缺失时静默降级。
- 浏览器演示授权显式使用 `max_clock_skew_ms=5000`，以适应公开网络往返；该值写入授权并校验，不改变服务端默认 250 ms 或 D1 的 250 ms 指令有效期。

## 三、验证结果

| 项目 | 实际结果 |
|---|---|
| 跨仓库回归 | 139 项通过：核心 78、独立风险库 9、DJI 4、配送 3、机器人 20、CR-012 契约级 25 |
| 控制台与契约 | ESLint、生产构建、0 漏洞依赖审计通过；OpenAPI 解析与操作 ID 唯一性通过；中英文标准及 README 检查通过 |
| 本地真实 Chrome | 85 项通过，console／page／HTTP 错误均为 0；从实际打包目录启动，`/healthz` 返回 `0.8.0-draft.0` |
| 腾讯云真实 Chrome | 85 项通过，console／page／HTTP 错误均为 0 |
| NAS 真实 Chrome | 85 项通过，console／page／HTTP 错误均为 0；公开健康接口返回 `0.8.0-draft.0` |
| 视觉与响应式 | 两个新页面的桌面及 375 px 截图复核，无整页横向溢出 |
| 双环境同源镜像 | 腾讯云与 NAS 的镜像 ID 均为 `sha256:f1be41ebb6e0292e6785f8daf7fda01bfa68a9efe05b3869dca98972e52cbbf7`；镜像包 SHA-256 `0976e4f2cfc2f6994c4610cdf89fba36a8987428055d4364a1071d244a33a9d0` |

浏览器验收保留原有 67 项检查，并新增授权绑定、离线判定、恢复复核、双设备协同、撤销、北向计划、候选适配器、风险评分、减量完成、范围预核对、证据清单和模拟提交等检查。

## 四、部署与回退

- 腾讯云：http://43.136.64.97/ousif-lab/ ，发布目录 `/opt/ousif-connector/releases/0.8.0-draft.0/`。
- NAS：http://usys.fun:5000/ousif-lab/ ，发布目录 `/volume1/docker/ousif-connector/releases/0.8.0-draft.0/`；已加载同一镜像并通过健康检查。
- 云端先在独立项目和 `127.0.0.1:18081` 预检版本、风险目录与模拟保险提供方，再备份 `ousif-lab_ousif-data` 并切换正式项目。
- 两端升级前均已备份数据，并保留 `0.7.0-draft.5` 镜像、发布目录和回退配置。NAS 管理员权限仅用于本次镜像加载、备份、切换与健康检查。
- 回退时使用 draft.5 Compose 文件执行 `up -d --no-build`，再核验 `/healthz`、既有设备与关键页面；不得强制覆盖远端 Git 历史。

## 五、边界与后续

当前没有正式 OUSIF 设备认证、生产级证书或密钥体系、跨入口撤销同步、统一生产账本、真实设备连接或真实保险公司接口。离线防重放仅覆盖当前中台可见记录，不能证明其他入口未重复使用额度。

生产推进须完成真实证书、密钥管理、可信启动周期、跨入口撤销和幂等、统一身份与租户授权、离线审计上传、现场安全验收，以及保险合作方的正式 API、条款映射、隐私留存和法律复核。AI 不直接控制设备，模拟评分不直接触发控制动作。

关联报告：[2026-12-06 建设进展](progress/2026-12-06.md)。

<!-- OUSIF-ENGLISH-SECTION -->
## Full English version

[Read the complete English translation](RELEASE_0.8.0-draft.0.en.md). The Chinese document is the working source of truth; both language versions must be updated in the same change.
