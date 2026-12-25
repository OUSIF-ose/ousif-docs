# 参与社区

> OUSIF 以开源社区方式运作，接受文档修订、测试记录、适配器和标准评审等各类贡献。所有变更均通过 GitHub 的合并请求（PR）提交。

## 1. 仓库

| 仓库 | 内容 |
| --- | --- |
| [ousif-protocol-spec](https://github.com/OUSIF-ose/ousif-protocol-spec) | 接口规范、消息格式、设备 Profile 格式和示例 |
| [ousif-connector-core](https://github.com/OUSIF-ose/ousif-connector-core) | 参考实现：连接器、适配器、边缘代理、控制台和部署配置 |
| [ousif-conformance-suite](https://github.com/OUSIF-ose/ousif-conformance-suite) | 一致性测试 |
| [ousif-docs](https://github.com/OUSIF-ose/ousif-docs) | 设备手册、标准草案、进展报告和本网站 |
| [.github](https://github.com/OUSIF-ose/.github) | 贡献指南、安全政策和更新审核规程 |

其余仓库已经归档，内容并入上述仓库，仅供查阅。

## 2. 提交流程

1. 先[搜索已有的 Issue](https://github.com/search?q=org%3AOUSIF-ose+is%3Aissue&type=issues)，没有再新建，说明现象、版本和复现方法。
2. Fork 仓库，新建分支，修改后在本地运行 `npm test`。
3. 提交 PR，写明变更原因、验证方法和未验证的部分。
4. 自动检查全部通过后，由维护者合并。

完整要求见[贡献指南](https://github.com/OUSIF-ose/.github/blob/main/CONTRIBUTING.md)和[更新审核规程](https://github.com/OUSIF-ose/.github/blob/main/UPDATE_REVIEW.md)。

## 3. 参与方式

| 已有条件 | 建议的参与方式 |
| --- | --- |
| 第一次参与，想找一件小事做 | 从标着 [good first issue](https://github.com/search?q=org%3AOUSIF-ose+label%3A%22good+first+issue%22+is%3Aopen&type=issues) 的任务里挑一个：每个任务都写明要改哪里、怎样算完成 |
| 一台已经在[设备目录](../../devices/catalog.md)里的设备 | 按型号手册运行自检命令，完成[阶段 0 和阶段 1](../../devices/README.md#s4)。把与手册不一致的地方提交为 Issue，再按[登记规则](../../devices/listing.md)更新目录 |
| 说 MAVLink、VDA 5050 或 ROS 2 标准消息的设备 | [按协议接入](../../devices/protocols.md)，不用写读取代码。三个通用读取程序都还没有接过真机，第一份真机结果很有价值 |
| 其他厂商的设备 | 按[接入新厂商、新型号](../../devices/new-device.md)完成只读适配，再登记进设备目录 |
| 自有业务平台或连接器实现 | 按[接口文档](api.html)对接，以[一致性测试](conformance.md)自检 |
| 标准编写与评审经验 | 评审 [2027 年标准草案](../../standards/2027/README.md) |

## 4. 安全问题报告

发现安全漏洞时，**请勿提交公开的 Issue**。请在对应仓库的 Security 页选择 “Report a vulnerability” 私下报告，说明见[安全政策](https://github.com/OUSIF-ose/.github/blob/main/SECURITY.md)。

## 5. 治理与进展

- [治理基线](https://github.com/OUSIF-ose/.github/blob/main/GOVERNANCE.md)：第一节写的是项目现在实际怎么运作，包括谁负责、怎么做决定、怎么发布。规划中的委员会和 SIG 各有成立的条件，条件满足之前不设立。
- [社区治理说明](../../COMMUNITY.md)：组织、决策、许可和商标。PMT、TSG、SIG 和秘书处的分工以正式公示为准。
- [版本与路线图](roadmap.md)：已发布的版本、下一个版本的工作项和 1.0 的发布条件。
- [每周和每月进展](https://github.com/OUSIF-ose/ousif-docs/tree/main/progress)
- 国内镜像：[Gitee ousif](https://gitee.com/ousif)。Issue 和 PR 请提交到 GitHub。
