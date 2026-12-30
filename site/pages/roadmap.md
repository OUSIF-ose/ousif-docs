# 版本与路线图

> 接口规范、参考实现和一致性测试使用同一个版本号，同步发布。本页记录已发布的版本、当前版本的验证结果、下一个版本的工作项和 1.0 的发布条件。

## 1. 版本规则

- 三个仓库使用同一个版本号，按固定顺序发布：接口规范、一致性测试、参考实现。
- 每次发布前自动运行全部测试，并以一致性测试验证参考实现的容器镜像。测试报告附在发布页。
- 从 0.9.0 起，版本号不再带“草案”后缀。

发布页：[接口规范](https://github.com/OUSIF-ose/ousif-protocol-spec/releases)、[参考实现](https://github.com/OUSIF-ose/ousif-connector-core/releases)、[一致性测试](https://github.com/OUSIF-ose/ousif-conformance-suite/releases)。

## 2. 已发布的版本

| 版本 | 发布日期 | 主要内容 |
| --- | --- | --- |
| v0.10.0 | 2026‑12‑24 | 真机只读接入：规范支持登记只读测试的真机；边缘代理、状态字段和适配模板适用于任何厂商；对真机的指令请求（包括软件停止）一律拒绝；一致性测试新增 3 条真机边界用例 |
| v0.9.1 | 2026‑12‑12 | 规范补全通用错误响应；参考实现统一租户校验；一致性测试新增 4 条通用请求检查和接口覆盖统计 |
| v0.9.0 | 2026‑12‑12 | 第一个正式版本：实现代码合并为单一仓库；规范独立编号，由参考实现和一致性测试按版本引用；一致性测试改为黑盒测试 |

更早的草案版本记录在 [ousif-docs](https://github.com/OUSIF-ose/ousif-docs) 仓库。

## 3. v{{release}} 的验证结果

| 项目 | 结果 |
| --- | --- |
| 一致性测试 | {{cases}} 条用例：{{passed}} 条通过，{{failed}} 条失败，{{skipped}} 条暂不适用。暂不适用的是南向消息的两条用例，待南向传输规范确定后测试 |
| 规范缺口 | 0 处，即没有发现实现与规范不一致的地方 |
| 参考实现的自动化测试 | {{tests}} 项，全部通过 |
| 接口覆盖 | 规范共 {{operations}} 个操作。功能用例调用其中 {{functional}} 个，通用请求检查调用 {{shared}} 个 |

报告原文见[参考实现的发布页](https://github.com/OUSIF-ose/ousif-connector-core/releases)。一致性测试只产生模拟环境的证据，各证据等级的含义见[一致性测试](conformance.md)第 3 节。

## 4. v0.11.0 的工作项

下表前三项已经合并到主分支，随 0.11.0 发布；其余还在进行。

| 工作项 | 内容 | 跟踪 |
| --- | --- | --- |
| 接入自助化 | 边缘代理做成安装包 `ousif-edge`：一条命令生成适配文件，一条命令检查，一条命令完成阶段 0、1 的自检并生成测试报告。适配文件可以留在厂商自己的仓库 | 已合并：[connector#29](https://github.com/OUSIF-ose/ousif-connector-core/pull/29)、[connector#31](https://github.com/OUSIF-ose/ousif-connector-core/pull/31) |
| 按协议接入 | MAVLink、VDA 5050、ROS 2 三个通用的只读读取程序，设备说这些协议时不用写读取代码。用模拟设备和各协议的参考实现核对过，还没有接过真机 | 已合并：[connector#30](https://github.com/OUSIF-ose/ousif-connector-core/pull/30) |
| 设备目录 | 每个型号一个登记文件，目录页面由它生成；登记规则规定证据等级、评审和有效期 | 已合并：[docs#21](https://github.com/OUSIF-ose/ousif-docs/pull/21) |
| 真机验证 | 智元 D1 Ultra、智元灵犀 X2 完成阶段 0 和阶段 1，并按实测结果修订型号手册 | [connector#25](https://github.com/OUSIF-ose/ousif-connector-core/issues/25)、[connector#26](https://github.com/OUSIF-ose/ousif-connector-core/issues/26) |
| 通用状态字段写入规范 | 以真机读数核对字段、单位与坐标系，再把格式定义移入规范仓库 | [spec#12](https://github.com/OUSIF-ose/ousif-protocol-spec/issues/12) |
| 一致性测试覆盖 | 每个操作至少一条功能用例，v{{release}} 发布时 {{operations}} 个操作里有 {{functional}} 个；引入实现能力声明（PICS） | [conformance#13](https://github.com/OUSIF-ose/ousif-conformance-suite/issues/13)，其中适合第一次参与的是 [conformance#12](https://github.com/OUSIF-ose/ousif-conformance-suite/issues/12) |
| 规范质量 | 自动对比两个版本之间的不兼容变更；接入 OpenAPI 规则检查 | |
| 控制台依赖升级 | 按新的 React Hooks 规则修改代码后，升级构建工具的主版本 | [connector#19](https://github.com/OUSIF-ose/ousif-connector-core/issues/19) |

## 5. 1.0 的发布条件

1.0 不预设日期，以下条件全部满足后发布：

1. 南向传输与消息格式定稿，并有对应的一致性测试。现在只有草案，没有实现和用例，要做的事列在 [spec#13](https://github.com/OUSIF-ose/ousif-protocol-spec/issues/13)。
2. 至少一个独立于参考实现的实现通过一致性测试。
3. [2027 年标准草案](../../standards/2027/README.md)通过评审。
4. 公布接口的兼容与弃用政策。
5. 命令的参数和结果格式定稿：每个功能簇有机器可读的定义文件，厂商自有的能力通过扩展包声明。决定记录在 [ADR-0002](../../adr/ADR-0002_CAPABILITY_CLUSTERS.md)，要做的事列在 [spec#15](https://github.com/OUSIF-ose/ousif-protocol-spec/issues/15)。

## 6. 成熟度的含义

本站用三个词说明一项能力的成熟度。各项能力的现状见[首页的“能力范围与成熟度”](index.html#maturity)。

| 成熟度 | 含义 |
| --- | --- |
| 已发布 | 规范、实现与测试已随正式版本发布 |
| 模拟验证 | 仅在模拟设备和合成数据上运行，未接入真机或真实机构 |
| 规划中 | 尚未实现 |
