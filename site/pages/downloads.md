# 下载

> 代码和规范以 GitHub 发布页为准，当前版本为 v{{release}}。文档类文件由本站提供。

## 1. 代码和规范

| 内容 | 下载位置 |
| --- | --- |
| 参考实现：连接器、控制台、适配器、边缘代理 | [ousif-connector-core 发布页](https://github.com/OUSIF-ose/ousif-connector-core/releases) |
| 接口规范和 Profile 示例 | [ousif-protocol-spec 发布页](https://github.com/OUSIF-ose/ousif-protocol-spec/releases) |
| 一致性测试 | [ousif-conformance-suite 发布页](https://github.com/OUSIF-ose/ousif-conformance-suite/releases) |

## 2. 设备接入文件

适用于任何厂商的设备：

| 文件 | 用途 |
| --- | --- |
| 厂商信息表：[中文 Word](../../devices/vendor-form.docx)、[英文 Word](../../devices/vendor-form.en.docx) | 接入新厂商、新型号之前，发给厂商填写 |
| [示例设备的 Profile](https://github.com/OUSIF-ose/ousif-connector-core/blob/main/packages/edge/ousif_edge/templates/adapters/example/profiles/rover.device-profile.json) | 看格式用；自己的设备用[生成工具](../../devices/profile-tool.md)填写 |
| [通用状态字段的格式定义](https://github.com/OUSIF-ose/ousif-connector-core/blob/main/packages/edge/ousif_edge/schemas/device-state.schema.json) | 程序用的 JSON Schema，说明见[通用状态字段](../../devices/state-fields.md) |
| [型号手册模板](../../devices/model-template.md) | 适配完成后，照它写这个型号的手册 |

已有手册的型号：

| 型号 | Profile 示例 | 测试记录表 |
| --- | --- | --- |
| 智元 D1 Ultra | [d1-ultra](https://github.com/OUSIF-ose/ousif-connector-core/blob/main/adapters/agibot/profiles/d1-ultra.device-profile.json) | [手册第 8 节](../../devices/agibot-d1-ultra.md#s8) |
| 智元灵犀 X2 | [x2-ultra](https://github.com/OUSIF-ose/ousif-connector-core/blob/main/adapters/agibot/profiles/x2-ultra.device-profile.json) | [手册第 8 节](../../devices/agibot-x2.md#s8) |

测试记录表可以用浏览器的打印功能打印，或复制到自己的文档。

## 3. 方案与说明

| 文件 | 格式 |
| --- | --- |
| [连接器中台建设方案 V2.1.1](https://ousif.usys.fun/new/documents/02-OUSIF%E8%BF%9E%E6%8E%A5%E5%99%A8%E4%B8%AD%E5%8F%B0%E5%BB%BA%E8%AE%BE%E6%96%B9%E6%A1%88.docx) | Word |
| [保险中台运营机构建设方案](https://ousif.usys.fun/new/documents/OUSIF%E4%BF%9D%E9%99%A9%E4%B8%AD%E5%8F%B0%E8%BF%90%E8%90%A5%E6%9C%BA%E6%9E%84%E5%BB%BA%E8%AE%BE%E6%96%B9%E6%A1%88.docx) | Word |
| [OUSIF 新版开发说明 0.2.0](https://ousif.usys.fun/new/content/OUSIF%E6%96%B0%E7%89%88%E5%BC%80%E5%8F%91%E8%AF%B4%E6%98%8E.md) | Markdown |

建设方案描述的是建设目标，其中的性能和规模数字不是当前的测试结果。

## 4. 设备智能体草案

| 文件 | 用途 |
| --- | --- |
| [Profile.md 示例](https://ousif.usys.fun/new/examples/Profile.md) | 给人和 AI 看的设备说明 |
| [task-collaboration.yaml](https://ousif.usys.fun/new/examples/task-collaboration.yaml) | 多智能体协作 |
| [safety-case.yaml](https://ousif.usys.fun/new/examples/safety-case.yaml) | 安全案例 |
| [Profile 生成器技能包](https://ousif.usys.fun/new/skills/ousif-profile-generator.skill) | 装进支持技能包的 AI 工具 |

这些文件的用途见[设备智能体](agents.md)。
