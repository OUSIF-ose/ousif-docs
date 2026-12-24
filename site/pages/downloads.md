# 下载

> 代码和规范以 GitHub 的发布页为准。文档类文件放在本站。

## 1. 代码和规范

| 内容 | 从哪里下载 |
| --- | --- |
| 连接器、控制台、适配器、边缘代理 | [ousif-connector-core 发布页](https://github.com/OUSIF-ose/ousif-connector-core/releases) |
| 接口规范和 Profile 示例 | [ousif-protocol-spec 发布页](https://github.com/OUSIF-ose/ousif-protocol-spec/releases) |
| 一致性测试 | [ousif-conformance-suite 发布页](https://github.com/OUSIF-ose/ousif-conformance-suite/releases) |

## 2. 设备接入用的文件

| 文件 | 用途 |
| --- | --- |
| [D1 Ultra 设备 Profile 示例](https://github.com/OUSIF-ose/ousif-connector-core/blob/main/adapters/agibot/profiles/d1-ultra.device-profile.json) | 复制后修改，或用[生成工具](../../devices/profile-tool.md) |
| [灵犀 X2 Ultra 设备 Profile 示例](https://github.com/OUSIF-ose/ousif-connector-core/blob/main/adapters/agibot/profiles/x2-ultra.device-profile.json) | 同上 |
| [测试记录表：D1 Ultra](../../devices/agibot-d1-ultra.md#s8)、[灵犀 X2](../../devices/agibot-x2.md#s8) | 用浏览器的打印功能打印，或复制到自己的文档 |

## 3. 方案和说明

| 文件 | 格式 |
| --- | --- |
| [连接器中台建设方案 V2.1.1](https://ousif.usys.fun/new/documents/02-OUSIF%E8%BF%9E%E6%8E%A5%E5%99%A8%E4%B8%AD%E5%8F%B0%E5%BB%BA%E8%AE%BE%E6%96%B9%E6%A1%88.docx) | Word |
| [保险中台运营机构建设方案](https://ousif.usys.fun/new/documents/OUSIF%E4%BF%9D%E9%99%A9%E4%B8%AD%E5%8F%B0%E8%BF%90%E8%90%A5%E6%9C%BA%E6%9E%84%E5%BB%BA%E8%AE%BE%E6%96%B9%E6%A1%88.docx) | Word |
| [OUSIF 新版开发说明 0.2.0](https://ousif.usys.fun/new/content/OUSIF%E6%96%B0%E7%89%88%E5%BC%80%E5%8F%91%E8%AF%B4%E6%98%8E.md) | Markdown |

建设方案写的是目标，其中的性能和规模数字不是当前的测试结果。

## 4. 设备智能体草案

| 文件 | 用途 |
| --- | --- |
| [Profile.md 示例](https://ousif.usys.fun/new/examples/Profile.md) | 给人和 AI 看的设备说明 |
| [task-collaboration.yaml](https://ousif.usys.fun/new/examples/task-collaboration.yaml) | 多智能体协作 |
| [safety-case.yaml](https://ousif.usys.fun/new/examples/safety-case.yaml) | 安全案例 |
| [Profile 生成器技能包](https://ousif.usys.fun/new/skills/ousif-profile-generator.skill) | 装进支持技能包的 AI 工具 |

这些文件怎么用，见[设备智能体](agents.md)。
