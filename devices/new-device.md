# 接入新型号

> 写给要给新设备做适配的工程师，包括设备厂商的工程师。目标是先做到只读接入，动作以后再逐项增加。

要交付五样东西：接口绑定、边缘代理、适配器声明、设备 Profile 示例、设备手册。D1 Ultra 和灵犀 X2 已经做过一遍，可以照着做。

## 1. 先向厂商问清楚

答不上来的，写“未确认”，不要猜。

| 问题 | 为什么要问 |
| --- | --- |
| 准确型号、硬件版本；固件版本怎么查 | 不同版本的接口可能不同 |
| SDK 的名称、版本、支持的系统和语言、许可证 | 决定边缘代理用什么写、能不能公开 |
| 读取状态的接口：函数或话题名、字段、单位、频率、坐标系 | 接口绑定的主要内容 |
| **只读状态会不会改变控制权？** 连接和断开时，设备会做什么 | D1 一连接就夺走遥控器的控制权。这类设备必须先处于安全姿态 |
| 现场怎么停：遥控器、APP、硬件急停；急停后是什么姿态 | 写进 Profile 和手册第 1 节 |
| 低电量、断网、SDK 退出时，设备自己会怎么做 | 决定测试时的安全距离和姿态 |
| 地址、端口，要不要改设备上的设置；固件升级会不会覆盖 | 写进接线步骤 |
| 动作接口：执行前要求的状态、返回码、怎么确认做完、能否取消 | 以后的测试阶段用 |

## 2. 写接口绑定

放在 `ousif-connector-core/adapters/<厂商>/bindings/<型号>.binding.json`，参考 [D1 的绑定文件](https://github.com/OUSIF-ose/ousif-connector-core/blob/main/adapters/agibot/bindings/d1-highlevel.binding.json)。每一条都写明：

- OUSIF 的字段或动作名；厂商的函数、话题或服务名。
- 单位、坐标系、取值范围、频率。
- 执行前要求的状态，返回码的含义。
- 来源：哪份文件、哪一节、哪个版本。
- 状态：`documented`（只在文档里核对过）、`verified`（在真机上验证过）或 `null`（没有对应接口）。

厂商手册和头文件不一致时，以实际能调用的为准，并把笔误记下来。

## 3. 写边缘代理

公共部分已经写好：[`ousif_edge.py`](https://github.com/OUSIF-ose/ousif-connector-core/blob/main/adapters/agibot/edge/ousif_edge.py) 负责读配置、登记设备、定时上报、断线处理和退出码。新设备只需要写一个读取类：

```python
#!/usr/bin/env python3
"""Read-only edge agent for the Example Robot."""
import sys

from ousif_edge import ConfigError, DeviceLost, main


class Reader:
    source = "example-robot-sdk"  # 写进每一条状态，说明数据来自哪个接口

    def __init__(self, config: dict):
        self.settings = config["example"]
        self.robot = None

    def connect(self) -> None:
        try:
            import example_sdk
        except ImportError as error:
            raise ConfigError(f"加载不了厂商 SDK：{error}") from None
        self.robot = example_sdk.connect(self.settings["robot_ip"], timeout=10)
        if self.robot is None:
            raise DeviceLost("连不上设备。先核对网线和 robot_ip")

    def read(self) -> dict:
        if not self.robot.is_connected():
            raise DeviceLost("连接已经断开")
        return {"battery_percent": int(self.robot.battery()), "warnings": []}

    def close(self) -> None:
        if self.robot is not None:
            self.robot.disconnect()


if __name__ == "__main__":
    sys.exit(main("example-robot", Reader, "Example Robot 只读边缘代理：只上报状态，不发送任何动作"))
```

四条规则：

1. 只调用读取函数。像 D1 那样，用一个只允许读取函数的外壳包住 SDK 对象，其他函数一调用就报错。
2. 读不到就抛出 `DeviceLost`，不要返回上一次的旧数据，也不要用 0 代替。
3. 字段名带单位，例如 `body_velocity_m_s`；单位和坐标系按绑定文件换算。
4. 连接会改变控制权的设备，要加一个必须手动写上的确认参数，像 D1 的 `--robot-is-lying-down`。

## 4. 加适配器声明

连接器按 `adapter_id` 识别设备类型，所以还要有一个同名的适配器文件，只读设备只需要声明名称、能力和 `live: false`。可以参考 [`dji-cloud`](https://github.com/OUSIF-ose/ousif-connector-core/blob/main/adapters/dji-cloud/src/index.js)。写好后加进根目录 `Dockerfile` 的 `OUSIF_ADAPTER_PATHS` 和 `deploy/smoke-adapters.mjs` 的清单。

## 5. 写设备 Profile 示例

复制最接近的一份，按[设备 Profile 填写指南](profile-guide.md)修改并校验。`capabilities.properties` 列出的名称要与边缘代理上报的字段一致。

## 6. 测试

1. 写一个假的 SDK，返回固定数据，参考 [`edge/test/fakes`](https://github.com/OUSIF-ose/ousif-connector-core/tree/main/adapters/agibot/edge/test/fakes)。
2. 至少测这几种情况：正常读取、连不上、读到一半断开、数据为空、SDK 没安装、配置缺字段。
3. 用真实的连接器进程跑一遍完整过程：登记、上报、在线、断线、停止指令返回 409。
4. 在连接器仓库根目录执行 `npm test`，全部通过。

## 7. 写设备手册

复制 [D1 的手册](agibot-d1-ultra.md)，保留同样的九节：先记住的事、设备速查、硬件工程师的检查和接线、第一次只读连接、状态对应、动作对应、排查、测试记录、官方资料。没有在真机上验证过的内容，在开头写明。

## 8. 提交

代码提交到 `ousif-connector-core`，手册提交到 `ousif-docs`，各开一个 PR。说明里写清：厂商资料的来源和版本，做过哪些测试，哪些还没有在真机上验证。厂商没有公开授权的 SDK 文件不要放进仓库。

<!-- OUSIF-ENGLISH-SECTION -->
## Full English version

[Read the complete English translation](new-device.en.md). The Chinese document is the working source of truth; both language versions must be updated in the same change.
