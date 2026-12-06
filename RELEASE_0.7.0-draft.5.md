# OUSIF 0.7.0-draft.5 发布说明

发布日期：2026-12-06  
性质：设备 Profile、启动自检与可视化接入联调工程草案；不构成正式标准、生产认证或实机兼容声明

## 一、更新内容

本版本把修订版蓝本的设备门禁和接入六环节转化为可操作的软件流程：

- 新增通用 Device Profile，覆盖设备身份、功能动作、性能声明、接口、协同角色、本地安全和授权需求；推荐 POSIX 路径为 `/etc/ousif/device-profile.json`，其他系统使用 `ousif://local/device-profile.json` 映射。
- 新增九类内置设备：无人机、无人车、机器狗、具身机器人、服务机器人、无人船、潜航器／水下机器人、室内机器人和自动机场／协同设施。
- 支持租户自定义 `custom.<name>` 设备类型及必选／可选参数，动态生成表单；拒绝未知参数和凭据字段，自定义类型仅绑定通用模拟适配器。
- 新增“接入与联调”六步向导：设备类型、Profile 参数、启动自检、连通验证、场景协同、准入与运行。
- 支持线上／离线自检和读取、安全、时钟故障注入；每项生成 PASS／FAIL／WARN 证据，失败即阻断后续步骤。离线通过不授予新增在线权限。
- 连通页展示设备—适配器—中台拓扑、健康状态和实测处理耗时；协同页实际创建新设备角色探测事务，并运行既有模拟场景设备任务。
- Profile 与接入证据包均可下载并解析。Profile 和 SHA-256 摘要不是签名或可信授权，公开实现固定标记 `SIMULATED_UNTRUSTED`。
- 保留首页联合品牌、四色统计、D1 远遥、X2 导览、S4 马戏表演、事务、审计和快照能力；未改变在线 Topic 路由。

标准候选见[通用设备 Profile 与接入自检规范（CR-014）](DEVICE_PROFILE_ONBOARDING.md)及[完整英文版](DEVICE_PROFILE_ONBOARDING.en.md)。

## 二、机器可读契约与持久化

- `ousif-protocol-spec/schemas/device-profile.schema.json`：JSON Schema Draft 2020-12。
- `ousif-protocol-spec/examples/device-profile.ugv.json`：完整 UGV 示例。
- `ousif-protocol-spec/openapi.yaml`：新增 7 类接入路径，覆盖目录、自定义类型、会话读取与创建、自检、连通和场景检查。
- 核心新增 `device-profile.js`、`onboarding.js` 和 `test/onboarding.test.js`；自定义类型与接入会话进入 SQLite／显式 JSON 快照。
- 旧快照缺少新表时按空表恢复；回退到 draft.4 时旧实现忽略新增表，不覆盖既有设备、事务或审计。

## 三、验证结果

| 项目 | 实际结果 |
|---|---|
| 控制台静态检查与构建 | ESLint、TypeScript＋Vite 生产构建通过 |
| 控制台依赖审计 | 0 个漏洞 |
| Device Profile Schema | Ajv Draft 2020-12 完整示例通过；缺本地安全项、未知动作、启用凭据字段三类负向样例均被拒绝 |
| 跨仓库回归 | 120 项通过：核心 68、DJI 4、配送 3、机器人 20、CR-012 契约级 25 |
| 本地真实 Chrome | 67 项通过，console／page／HTTP 错误均为 0；干净启动后 `/healthz` 返回 `0.7.0-draft.5` |
| 腾讯云真实 Chrome | 67 项通过，console／page／HTTP 错误均为 0 |
| NAS 真实 Chrome | 67 项通过，console／page／HTTP 错误均为 0 |
| 视觉与响应式 | 自检、三节点拓扑、场景协同、最终证据页及 375 px 类型页截图逐张复核 |
| 双环境镜像 | 同一镜像 ID：`sha256: 9413203e3eea2c1a0fe5d322b9f8a499f10a6f8789688a5539343a8f80896715` |
| 镜像传输文件 | SHA-256：`2368752cf848fdae4464b37df8bccd72891642bab57964f22458aed113fe4bd5` |

浏览器验收实际覆盖九类目录、内置类型选择、Profile 创建与下载、离线故障阻断、线上自检、模拟连通、S1 新设备 `inspection.start` 探测、两项既有场景任务、自定义类型必选参数、证据包下载，以及全部既有导航和远遥／审计流程。

## 四、部署与回退

- 腾讯云：http://43.136.64.97/ousif-lab/
- NAS：http://usys.fun:5000/ousif-lab/
- 云端发布目录：`/opt/ousif-connector/releases/0.7.0-draft.5/`
- NAS 发布目录：`/volume1/docker/ousif-connector/releases/0.7.0-draft.5/`
- 云端先在独立项目和 `127.0.0.1:18081` 预检版本及 Profile 目录，再切换正式项目；NAS 校验同源镜像包后加载。
- 两端升级前均已备份 `ousif-lab_ousif-data`，并保留 `0.7.0-draft.4` 镜像、发布目录和回退配置。
- 部署未修改其他容器或既有企业交流首页。

回退时在对应主机使用 draft.4 的 Compose 文件执行 `up -d --no-build`，再核验 `/healthz`、设备列表和关键页面。真实设备仍需独立完成 TLS、身份、授权、现场安全和本体看门狗验收。

## 五、边界与后续

当前版本是模拟联调初稿。设备自述、自检和场景模拟不能替代 mTLS、设备证明、法定／运营前置条件、场景授权或实机安全验证。CR-014 尚需标准工作组评审和至少一种真实设备类型的受控现场验证。

后续实机工作按“备案与预注册→入网鉴权→感知与发现→握手与能力协商→日常通信与场景协同→退出与异常处置”推进；任何必要项失效即退出相关调度能力，恢复后重新核验。

关联报告：[2026-12-06 建设进展](progress/2026-12-06.md)。

<!-- OUSIF-ENGLISH-SECTION -->
## Full English version

[Read the complete English translation](RELEASE_0.7.0-draft.5.en.md). The Chinese document is the working source of truth; both language versions must be updated in the same change.
