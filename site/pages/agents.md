# 设备智能体

> 设备智能体是装在设备一侧的受控程序：它理解任务、选择技能，但动作仍然受本地安全限制和人工接管约束。这一页是开发指引草案，对应开发说明 0.2.0。

## 1. 和连接器是什么关系

适配器做确定的协议转换，设备智能体做任务理解和技能选择。两者用同一份设备身份，职责不能混。

**连接器目前只读取 `device-profile.json`。** 其余文件供评审使用，还没有程序自动执行它们。

## 2. 文件清单

| 文件 | 写什么 | 现在谁读 |
| --- | --- | --- |
| `device-profile.json` | 设备身份、版本、能力、地址和安全信息。格式固定，必须通过校验 | 连接器和边缘代理 |
| `Profile.md` | 给人和 AI 看的说明：是什么类型、有什么基础能力、怎么对接 | 评审人员、AI 工具 |
| `agent-manifest.yaml` | 智能体编号、模型、运行环境、技能、工具和权限 | 评审人员 |
| `skills/<编号>/skill.yaml` | 一个技能的输入输出、前置条件、超时和停止条件 | 评审人员 |
| `interfaces/tools.json` | 可以调用的工具，分清只读和写入 | 评审人员 |
| `evidence/validation.json` | 做过哪些验证，仿真和真机分开写 | 评审人员 |
| `task-collaboration.yaml` | 多个智能体合作时的目标、角色、边界和停止方式 | 评审人员 |
| `safety-case.yaml` | 威胁、监测、人工接管和回退。真机或生产使用前必须有 | 评审人员 |

`device-profile.json` 和 `Profile.md` 描述同一台设备，内容要一致。两者不一致时，以通过校验的 `device-profile.json` 为准。

## 3. 从哪里开始

1. 接一台真机：用[生成和校验 Profile](../../devices/profile-tool.md) 得到 `device-profile.json`。
2. 需要 `Profile.md` 时，用[原来的分步生成器](https://ousif.usys.fun/new/index-2026-12-24.html#agent)，或者把下面的技能包装进 AI 工具，让它逐项提问。
3. 按[社区](community.md)页的方式提交评审。

技能包：[ousif-profile-generator.skill](https://ousif.usys.fun/new/skills/ousif-profile-generator.skill)，[使用说明](https://ousif.usys.fun/new/skills/ousif-profile-generator-SKILL.md)。它只生成草案，不会自动提交到 GitHub，也不需要任何密码。

## 4. 必须遵守的边界

- 工具默认只读。写操作单独授权，并绑定控制租约。
- 模型的输出不是控制权限。AI 不能绕过人工审查直接控制设备。
- 仿真结果不能写成真机结果。
- 停止、避障和急停由设备本地保证，不依赖网络和平台。
