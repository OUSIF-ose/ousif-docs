# OUSIF 0.7.0-draft.3 发布说明

发布日期：2026-12-06
性质：品牌与展示层工程草案；不构成正式标准、生产认证或实机兼容声明

## 一、更新内容

本次依据用户提供的 OUSIF 与 USYS Research 两套 VI 文件，对 GitHub 组织主页及腾讯云／NAS 共用控制台进行统一品牌改版：

- 使用从原始矢量 PDF 提取的 OUSIF 正式字标，替换导航栏中的简化占位标志。
- 使用六边形环绕 O 图形作为 favicon 和小尺寸识别标志。
- 控制台采用深海军蓝 `#192350`、青绿 `#009FAD` 与品牌紫蓝 `#4653A2` 的语义化令牌，工作区改为浅色面板。
- 全部页面保留原有导航、场景执行、设备注册、适配器、D1 远遥、X2 导览、事务、审计和快照下载功能。
- 全站页脚加入中安院中英文组合标志、发起与统筹说明及 USYS Research Copyright。
- 新增中英文《品牌、标志与产权说明》，记录素材来源、使用规则、标准色、版权和开源许可边界。
- 包含 CR-012 纯映射参考模块和测试，但不改变在线 Topic 路由，也不开放控制发布。

## 二、发起方与产权

**深圳市中安无人系统研究院是 OUSIF 的发起方和统筹方。**

Copyright © 2026 深圳市中安无人系统研究院（USYS Research）。保留所有权利。

OUSIF 与 USYS Research 的名称、标志及视觉识别资料的相关知识产权归该院或相应权利人所有。源代码与文档继续按照各仓库许可证授权，品牌声明不改变 Apache-2.0／CC BY 4.0 的许可内容，也不构成对第三方素材权利的扩张主张。

详细规则见[品牌、标志与产权说明](BRAND.md)及[完整英文版](BRAND.en.md)。

## 三、验证结果

| 项目 | 实际结果 |
|---|---|
| 控制台静态检查 | ESLint 通过 |
| 生产构建 | TypeScript＋Vite 构建通过 |
| 依赖审计 | 0 个漏洞 |
| 跨仓库回归 | 111 项通过，含核心 59、DJI 4、配送 3、机器人 20、CR-012 契约级 25 |
| 本地真实 Chrome | 51 项通过，console／page／HTTP 错误均为 0 |
| 腾讯云真实 Chrome | 51 项通过，console／page／HTTP 错误均为 0 |
| NAS 真实 Chrome | 51 项通过，console／page／HTTP 错误均为 0 |
| 响应式与视觉 | 桌面及 375 px 窄屏截图逐张复核；标志不变形，无整页横向滚动 |
| 双环境镜像 | 同一镜像 ID：`sha256: c58a2494c9df7718cd7963abd2251e333330bd3b97ae5c51deeeb8dd5f530eb1` |
| 镜像传输文件 | SHA-256：`4e01c0fb5200fd40d4498b11203ce5a281f3765b8e8500f92859a284b4c1eb8e` |

浏览器验收覆盖品牌资源、全部导航、S1／S4 执行、模拟设备注册、五类适配器样例、S4 双机连接与 18 项事务、D1 按下／松开／停止／释放、X2 开始／暂停／继续／接管／停止、幂等重放、审计搜索和快照下载。

## 四、部署与回退

- 腾讯云：http://43.136.64.97/ousif-lab/
- NAS：http://usys.fun:5000/ousif-lab/
- 云端发布目录：`/opt/ousif-connector/releases/0.7.0-draft.3/`
- NAS 发布目录：`/volume1/docker/ousif-connector/releases/0.7.0-draft.3/`
- 两端均保留 `0.7.0-draft.2` 镜像、原发布目录和升级前数据备份。
- 数据卷 `ousif-lab_ousif-data` 继续挂载；部署未修改其他容器或既有企业交流首页。

若需回退，在对应主机使用原 `draft.2` 发布目录及 Compose 文件执行 `up -d --no-build`，再核验 `/healthz` 和关键页面。任何真实设备部署仍需独立完成 TLS、授权、现场安全和本体看门狗验收。

## 五、边界

本版本仍是模拟联调工程初稿。品牌展示不等于标准批准，测试通过不等于厂商实机兼容、生产安全认证或高可用验收。S4 的跳跃和后空翻仍是模拟编排，软件停止不等于硬件急停。

关联报告：[2026-12-06 建设与品牌改版进展](progress/2026-12-06.md)。

<!-- OUSIF-ENGLISH-SECTION -->
## Full English version

[Read the complete English translation](RELEASE_0.7.0-draft.3.en.md). The Chinese document is the working source of truth; both language versions must be updated in the same change.
