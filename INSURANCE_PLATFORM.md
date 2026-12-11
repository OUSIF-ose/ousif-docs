# OUSIF 保险中台架构、数据库与部署说明

| 项目 | 内容 |
| --- | --- |
| 工程版本 | 连接器／控制台／协议 `0.9.0-draft.0`；风险减量与保险模块 `0.2.0-draft.0` |
| 状态 | 可运行的模拟联调初稿 |
| 发起与统筹 | 深圳市中安无人系统研究院（USYS Research） |
| 更新日期 | 2026-12-09 |

[Read the complete English translation](INSURANCE_PLATFORM.en.md)

> 本版本不连接真实保险公司，既有模拟提供方仅为 `SIM-INSURER-01`；数据库包含 16 张投影表。平台不自动决定费率、承保、保险责任或赔付，不签发检测认证，也不控制实机。公开环境只能使用合成数据。

## 1. 定位与分层

保险中台不是另建一套脱离设备体系的业务孤岛，而是在 OUSIF 连接器中台上增加四类能力：

1. **生态与资产底数**：参与机构、主机厂型号、整机实例、零部件型号、零部件实例和操作者。
2. **生命周期证据**：运行观察、控制责任、检测报告、资质、装拆更换、校准、维保工单和残值处置。
3. **服务与保险协作**：服务计划、维保权益、保险产品条款、合作关系、模拟保单、范围预核对和报案材料。
4. **风险减量联动**：非 PASS 检测在具备设备关联时复用既有 RiskEvent、演示 RiskAssessment 和 Mitigation，不另造互不兼容的风险模型。

北向仍面向任务系统、运营平台和参与方工作台；南向复用设备注册、Device Profile、适配器、授权、控制会话和审计。新增保险能力不改变 CR-012 Topic、CR-014 Profile 门禁和 CR-015 授权／离线边界。

## 2. 代码与运行组件

| 仓库／模块 | 责任 |
| --- | --- |
| `ousif-connector-core/packages/risk-reduction/src/index.js` | 既有风险事件、演示评分、减量措施、模拟保单、范围预核对和报案材料 |
| `ousif-connector-core/packages/risk-reduction/src/insurance-platform.js` | 机构、资产、零部件、操作者、运行、检测、维保、服务、产品、合作、导入及联动领域服务 |
| `ousif-connector-core/packages/risk-reduction/examples/insurance/` | 12 类 UTF-8 CSV 合成示例、机器可读 `manifest.json` 和中英文使用说明 |
| `ousif-connector-core/packages/core/src/insurance-store.js` | 16 张规范化 SQL 投影表、外键、租户主键、索引、计数和记录投影 |
| `ousif-connector-core/packages/core/src/store.js` | 同一事务内保存权威领域记录和投影；JSON 快照及恢复后投影重建 |
| `ousif-connector-core/packages/core/src/risk-runtime.js` | 通过 npm workspaces 加载 `@ousif/risk-reduction`；缺少保险模块时明确失败 |
| `ousif-connector-core/packages/core/src/server.js` | 显式 HTTP 路由、聚合 bootstrap、限流、安全头和静态控制台托管 |
| `ousif-connector-core/apps/console/src/InsurancePlatform.tsx` | 六个工作区、真实 API 写入、CSV 两阶段导入、单机档案导出和责任人标识 |
| `ousif-protocol-spec/openapi.yaml` | 65 个路径、89 个操作；其中保险平台 23 个路径、37 个操作 |
| `ousif-protocol-spec/schemas/insurance-platform.schema.json` | 请求字段、枚举、必填项、日期时间、导入限制和安全注释 |
| `ousif-connector-core/Dockerfile`、`ousif-connector-core/deploy/` | 从同一仓库构建镜像、双环境 Compose、Nginx 路径和回滚基线 |

`RiskRuntime` 同时加载 `RiskReductionService` 与 `InsurancePlatformService`。开发环境和容器都通过 npm workspaces 解析 `@ousif/risk-reduction`，使用同一份代码；缺少 `insurance-platform.js` 或服务类导出时，启动即失败。

## 3. 数据库设计

### 3.1 权威记录与投影

`domain_records` 保存版本化的完整 JSON 权威记录；16 张保险表提供可查询的规范化投影。每次写入在同一 Store 事务中保存完整记录和投影，防止只更新索引而丢失证据字段。恢复快照后重建投影。

文件级 SQLite 可用时使用实际 SQLite 数据库；`json-snapshot` 模式使用内存 SQL 加 JSON 快照。后者只用于单节点模拟联调，不承诺多副本一致性、容灾或高并发事务。生产部署应更换为经验证的正式存储、身份认证和租户授权。

### 3.2 十六张投影表

| 分组 | 表 | 核心关系 |
| --- | --- | --- |
| 参与方 | `insurance_organizations` | 机构角色、名称、登记引用、服务区域、状态和公开审批 |
| 主机厂 | `insurance_models` | 型号所属 OEM、设备大类、名称和规格 |
| 整机 | `insurance_assets` | 型号、连接器设备、所有／运营机构、序列引用和生命周期 |
| 零部件 | `insurance_components` | 部件类型、型号、生产企业、来源和认证状态 |
| 零部件实例 | `insurance_component_instances` | 部件型号、实例序列引用、批次和状态 |
| 部件履历 | `insurance_installations` | 整机、零部件实例、工单、动作、操作员、校准和证据 |
| 操作者 | `insurance_operators` | 去标识化主体、所属机构、角色、目的、告知和保存期限 |
| 资质 | `insurance_credentials` | 主体类型／ID、签发方、范围、有效期、核验和证据 |
| 运行 | `insurance_observations` | 资产、操作者、控制模式／会话、健康、电量和读数 |
| 检测 | `insurance_inspections` | 资产、机构、类型、标准、结果、发现项、有效期和核验 |
| 维保 | `insurance_maintenance` | 资产、服务方、工单类型、状态、诊断、完成、校准和残值 |
| 服务 | `insurance_service_plans` | 提供方、计划类型、资产集合、权益、期限和文档引用 |
| 产品 | `insurance_products` | 保险方、经纪方、条款、保障类别、期限和审核状态 |
| 合作 | `insurance_partner_links` | 双方、关系类型、协议、期限、核验和公开状态 |
| 导入 | `insurance_import_batches` | 资源、预览标志、行数、成功／失败、逐行结果和操作员 |
| 联动 | `insurance_interventions` | 检测、资产、风险事件、演示评分、减量任务和操作员 |

所有投影主键为 `(tenant_id, entity_id)`，外键引用相同租户内的父记录。一个机构只设一个主角色，避免角色数组造成的权限歧义；多角色业务通过明确合作关系表达。所有业务记录都带有模拟证据类型或 `simulation=true`。

### 3.3 单机档案

`GET /insurance/platform/assets/{asset}/dossier` 汇总整机、型号、所有方、相关零部件实例、装拆履历、操作者 ID、运行、检测、维保、服务计划、既有风险事件和模拟保单。控制台可下载 JSON。档案是当前模拟工作区的证据视图，不是正式保险或认证证书。

## 4. API 与两阶段导入

保险平台路径统一位于：

```text
/connector/v1/{tenant}/insurance/platform
```

主要端点：

- `GET /bootstrap`：一次返回目录、总览、全部平台集合、既有模拟保单和提供方，避免页面每次刷新发起大量并行请求。
- `GET /catalog`、`GET /overview`：枚举、边界、计数和数据库投影状态。
- `GET|POST /organizations`、`/models`、`/assets`、`/components`、`/component-instances`、`/operators`、`/credentials`、`/observations`、`/inspections`、`/maintenance`、`/service-plans`、`/products`、`/partner-links`。
- `POST /component-actions`、`POST /maintenance/{workorder}/complete`、`POST /inspections/{inspection}/risk-link`。
- `GET /installations`、`GET /interventions`、`GET|POST /imports`、`GET /assets/{asset}/dossier`。

CSV 导入资源为 `organizations、models、assets、component_models、component_instances、operators、credentials、observations、inspections、service_plans、insurance_products、partner_links`。每批 1–500 行，控制台文件不超过 1 MB。

1. `dry_run=true` 逐行执行字段和引用校验，不写入业务记录；保存 `VALIDATED` 或 `VALIDATION_FAILED` 预览批次。
2. 控制台计算当前规范化内容摘要式字符串；只有内容未变化且预览为 `VALIDATED` 才允许正式写入。
3. `dry_run=false` 逐行写入并返回 `COMPLETED`、`PARTIAL` 或 `FAILED`。部分失败不得伪报全部成功；修正后用不冲突的新 ID 重试。

## 5. 风险减量联动

只有非 PASS 检测、已关联连接器设备的资产可触发联动。服务执行：

```text
检测报告
  → 既有 RiskEvent（设备＋操作员＋证据）
  → OUSIF-DEMO-RISK@1.0.0 演示评分
  → 既有 Mitigation（负责人＋期限）
  → InsuranceIntervention（全部关联 ID）
```

同一检测重复点击返回既有 `intervention_{inspection_id}`，不重复创建减量任务。检测通过时拒绝自动异常联动；资产未关联设备时明确要求先完成接入。`automatic_device_control=false`、`coverage_determined=false`，联动不触发设备动作，也不决定保险责任。

## 6. 本地构建

要求 Node.js 24 或更高版本。核心、风险库、适配器、控制台和部署清单都在 `ousif-connector-core` 中；协议校验另需同级的 `ousif-protocol-spec`。

```bash
cd ousif-connector-core && npm ci && npm test && npm run test:adapters
npm run console:install && npm run console:lint && npm run console:build
docker build -t ousif-connector:0.9.0-draft.0 .
cd ../ousif-protocol-spec && npm ci && npm test
```

镜像中的控制台以 `VITE_BASE=/ousif-lab/` 构建。协议校验需同级 `ousif-connector-core` 以比对真实路由；CI 显式检出经审核的连接器主线。

本地完整预览：

```bash
cd ousif-connector-core/apps/console
npm run dev -- --host 0.0.0.0 --port 7100
```

## 7. 腾讯云与 NAS 部署约定

目标发布目录：

```text
腾讯云：/opt/ousif-connector/releases/0.9.0-draft.0/
NAS：/volume1/docker/ousif-connector/releases/0.9.0-draft.0/
```

部署前应备份既有 `ousif-lab_ousif-data` 卷，保留 `0.8.0-draft.0` 发布目录和镜像。新版本先在独立 `18081` 端口预检，再切换正式项目；不得上传开发机多轮测试数据库。两端使用相同构建上下文和镜像 SHA-256。

公开入口约定为：

- 腾讯云：`http://43.136.64.97/ousif-lab/`
- NAS 公网映射：`http://usys.fun:5000/ousif-lab/`
- NAS 局域网：沿用既有地址和端口，不应把局域网服务无保护地暴露到公网。

容器固定 `OUSIF_ALLOW_LIVE=false`。既有站点、其他 Nginx server 块和业务数据不应被覆盖。完成健康检查、真实浏览器业务链、重启后回读及截图后，方可在发布说明中把对应环境标为已验收。

## 8. 安全与合规清单

- 启用合适的身份认证、租户级授权、API 密钥或更强机制，并配置 TLS；全局 API Key 不等于完整账号权限体系。
- 不在事件、CSV、证据引用或日志中写密码、Token、私钥、个人证件、金融账户或不必要的精确轨迹。
- 操作者默认去标识化，记录处理目的、告知和保存期限；自动化结果提供人工复核。
- 真实合作和公开分别审核。`DECLARED`、`VERIFIED`、`PUBLIC_APPROVED` 不得由前端文字自行冒充外部事实。
- 保险产品始终保留 `regulatory_filing_state=NOT_VERIFIED`、`automatic_pricing=false`、`automatic_underwriting=false`，直到由有权限的机构完成独立流程并升级相应实现。
- 真实投保、承保、理赔、检测认证和实机控制均须独立的专业接口、合同、安全和现场验收，不由本模拟版本自动获得。

详细角色操作见 `INSURANCE_PARTICIPANT_GUIDE.md`；标准候选见 `standards/insurance/`；调研来源见 `INSURANCE_RESEARCH_2026-12-09.md`。
