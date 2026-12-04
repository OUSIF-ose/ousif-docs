# OUSIF Connector 0.7.0-draft.0 发布说明

日期：2026-12-04
状态：工程初稿 / 模拟联调，不是正式标准或生产认证版本

## 本次交付

- Node.js 24 连接器核心：设备注册、遥测去重、统一信封、控制租约、幂等事务、两阶段回执与审计。
- React＋TypeScript 控制台：三类场景、模拟设备注册、适配器样例、事务重放、审计搜索和快照导出。
- DJI Cloud API 只读映射与非实机任务报文预览。
- 美团物流场景的 OUSIF 订单／运输段／交接契约，不虚构私有 API。
- 智元 AimDK／ROS 2／AimRT 任务边界演示，不生成关节、速度或实机导航指令。
- Protobuf、JSON Schema、OpenAPI、AsyncAPI 和旧版迁移说明。
- 腾讯云与群晖 NAS 共用的非 root 容器部署包。

## 验证证据

| 验证项 | 结果 |
|---|---|
| 核心测试 | 26／26 通过，含 JSON 快照恢复与损坏快照拒绝 |
| 适配器测试 | 10／10 通过（DJI 4、配送 3、智元 3） |
| 浏览器验收 | 21 项检查通过；控制台错误、页面异常和 HTTP 4xx／5xx 均为 0 |
| 控制台静态质量 | lint、TypeScript、生产构建通过；npm 审计 0 漏洞 |
| 契约语法 | Protobuf、OpenAPI、AsyncAPI、JSON Schema 与 Compose 解析通过 |
| 最新 GitHub CI | 核心、DJI、配送、智元、控制台均通过 |

开发中曾发现租约代次重置、服务器默认过期时间破坏幂等摘要、无效厂商报文进入遥测等问题，均已修复并加入回归测试。核心 CI 初次因缺少适配器仓库检出而失败，修复依赖检出后已在最新提交通过；历史失败记录保留供审查。

## 当前不支持

- 真实设备生产控制、实机兼容认证和 OUSIF-CERT 正式证书。
- mTLS/PKI、完整 Sidecar 沙箱、EMQX 集群、Kubernetes 高可用和万级压测。
- 美团无人机私有调度 API、智元实机运动控制、DJI DRC／FTS 或真实飞行任务。
- 法定监管审批、支付结算、保险承诺或设备本地安全认证。

## 环境部署

腾讯云入口 http://43.136.64.97/ousif-lab/ 与 NAS 入口 http://usys.fun:5000/ousif-lab/ 均已通过同一套 21 项浏览器验收。两端容器重启前后的设备与事务数量一致，JSON 快照数据得到保留。部署文档见 [ousif-manifests](https://github.com/OUSIF-ose/ousif-manifests)，持续报告规则见 [REPORTING.md](REPORTING.md)，完整事实与限制见 [当日进展报告](progress/2026-12-04.md)。

## 下一步

1. 取得厂商公开或授权接口资料，先完成只读实机遥测和异常恢复。
2. 扩展 PICS／PIXIT 与完整负向测试集，建立条款—测试追溯。
3. 评审标准 CR，统一编号、Topic、状态机和身份别名规则。
4. 在开发者大会上演示同版本场景，并公开已知限制和共建任务。
