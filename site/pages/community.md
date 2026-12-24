# 参与社区

> 文档改错、测试记录、模拟适配器都是很好的开始。所有改动都通过 GitHub 的 PR 提交。

## 1. 仓库

| 仓库 | 放什么 |
| --- | --- |
| [ousif-connector-core](https://github.com/OUSIF-ose/ousif-connector-core) | 连接器、适配器、边缘代理、控制台和部署配置 |
| [ousif-protocol-spec](https://github.com/OUSIF-ose/ousif-protocol-spec) | 接口规范、消息格式、设备 Profile 格式和示例 |
| [ousif-conformance-suite](https://github.com/OUSIF-ose/ousif-conformance-suite) | 一致性测试 |
| [ousif-docs](https://github.com/OUSIF-ose/ousif-docs) | 设备手册、标准草案、进展报告和本网站 |
| [.github](https://github.com/OUSIF-ose/.github) | 贡献指南、安全政策和更新规则 |

其他仓库已经归档，内容并入了上面几个，只供查阅。

## 2. 怎么提交

1. 先[搜索已有的 Issue](https://github.com/search?q=org%3AOUSIF-ose+is%3Aissue&type=issues)，没有再新建。说明现象、版本和复现方法。
2. Fork 仓库，新建分支，修改并在本地运行 `npm test`。
3. 开 PR，写清为什么改、怎么验证、哪些没有验证。
4. 自动检查全部通过后，由维护者合并。

完整要求见[贡献指南](https://github.com/OUSIF-ose/.github/blob/main/CONTRIBUTING.md)。

## 3. 按你的情况开始

| 你有 | 可以做 |
| --- | --- |
| 一台 D1 Ultra 或灵犀 X2 | 按[设备手册](../../devices/README.md)做阶段 1，把测试记录和不一致的地方提成 Issue |
| 其他型号的设备 | 按[接入新型号](../../devices/new-device.md)写只读边缘代理 |
| 自己的平台 | 按[接口](api.html)接入，用[一致性测试](conformance.md)检查 |
| 标准编写经验 | 评审 [2027 年标准草案](../../standards/2027/README.md) |

## 4. 安全问题

发现安全漏洞，**不要开公开的 Issue**。到对应仓库的 Security 页点 “Report a vulnerability” 私下报告，说明见[安全政策](https://github.com/OUSIF-ose/.github/blob/main/SECURITY.md)。

## 5. 治理和进展

- [社区治理说明](../../COMMUNITY.md)：组织、决策、许可和商标。PMT、TSG、SIG 和秘书处的分工以正式公示为准。
- [每周和每月进展](https://github.com/OUSIF-ose/ousif-docs/tree/main/progress)
- 国内镜像：[Gitee ousif](https://gitee.com/ousif)。问题和 PR 请提到 GitHub。
