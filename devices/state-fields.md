# 通用状态字段

> 所有厂商的设备用同一套名称、单位和含义上报状态。换一家厂商，控制台和上层系统都不用改。
>
> 试用中，真机测试之后写进规范。格式定义见 [`device-state.schema.json`](https://github.com/OUSIF-ose/ousif-connector-core/blob/main/packages/edge/ousif_edge/schemas/device-state.schema.json)，本页与它保持一致，由检查脚本核对。

## 1. 五条规则

1. 表里有的状态，必须用表里的名称、单位和坐标系。厂商给的单位不同，由边缘代理换算。
2. 读不到就不写这个字段，不要用 0、空文字或 `null` 代替。
3. 厂商的模式名称和故障码按原样写，不翻译，不合并。
4. 表里没有的状态，用厂商名开头，末尾带单位，例如 `acme_arm_load_kg`。
5. 觉得某个状态应该变成通用字段，请[提 Issue](https://github.com/OUSIF-ose/ousif-docs/issues/new)。

例如剩余电量统一写成 `battery_percent`，范围 0–100：智元 D1 Ultra 的 `getBatteryPower()` 直接给出 0–100；示例巡检车的 SDK 给出 0–1，边缘代理乘以 100。

## 2. 字段表

### 2.1 供电

| 名称 | 中文名 | 类型和单位 | 说明 |
| --- | --- | --- | --- |
| `battery_percent` | 剩余电量 | 数字，% | 0–100。SDK 给的是 0–1 时乘以 100 |
| `battery_voltage_v` | 电池电压 | 数字，V | 整组电池的电压 |
| `battery_current_a` | 电池电流 | 数字，A | 充电为正，放电为负 |
| `battery_temperature_c` | 电池温度 | 数字，°C | 有多个测点时取最高值 |
| `charging` | 正在充电 | `true` 或 `false` | 接着充电器并且正在充电时为 `true` |

### 2.2 位置和姿态

| 名称 | 中文名 | 类型和单位 | 说明 |
| --- | --- | --- | --- |
| `position` | 经纬度 | 对象，° 和 m | 写成 `{latitude, longitude, altitude_m}`。坐标系为 WGS-84，GCJ-02 等坐标先换算；`altitude_m` 是海拔 |
| `relative_altitude_m` | 相对高度 | 数字，m | 相对起飞点的高度 |
| `depth_m` | 水深 | 数字，m | 设备到水面的距离，向下为正 |
| `position_m` | 本地位置 | 3 个数字，m | `[x, y, z]`，在设备自己的坐标系里，原点由设备决定，在接口绑定里写明 |
| `heading_deg` | 航向 | 数字，° | 正北为 0，顺时针增大 |
| `rpy_rad` | 姿态 | 3 个数字，rad | `[横滚, 俯仰, 偏航]`。机体坐标系为 X 向前、Y 向左、Z 向上 |

### 2.3 运动

| 名称 | 中文名 | 类型和单位 | 说明 |
| --- | --- | --- | --- |
| `speed_m_s` | 速度 | 数字，m/s | 对地速度的大小，不分方向 |
| `body_velocity_m_s` | 机体速度 | 3 个数字，m/s | `[向前, 向左, 向上]` |
| `joint_positions_rad` | 关节角度 | 一组数字，rad | 关节的顺序在接口绑定里写明 |

### 2.4 模式

| 名称 | 中文名 | 类型和单位 | 说明 |
| --- | --- | --- | --- |
| `control_mode` | 运动控制模式 | 文字或数字 | 厂商的原始代码或名称，不改写 |
| `control_mode_text` | 运动控制模式的含义 | 文字 | `control_mode` 是数字代码时，写它的含义 |
| `system_mode` | 整机模式 | 文字或数字 | 厂商的原始代码或名称，不改写 |
| `system_status` | 整机状态 | 文字或数字 | 厂商的原始代码或名称，例如就绪、切换中 |

### 2.5 故障和提醒

| 名称 | 中文名 | 类型和单位 | 说明 |
| --- | --- | --- | --- |
| `emergency_stop` | 急停已按下 | `true` 或 `false` | `true` 表示急停处于按下状态 |
| `alert_codes` | 故障码 | 一组文字 | 当前的故障码，按厂商原样写；没有故障时写空列表 |
| `warnings` | 提醒 | 一组文字 | 边缘代理自己判断的提醒，用大写英文代码，例如 `LOW_BATTERY` |

边缘代理还会自动加上 `source`（数据来自哪个接口）、`boot_id`、`agent_version` 和 `unread_fields`（这次读不到的字段），不用自己写。

## 3. 怎么核对

边缘代理加 `--once` 运行时，读一次状态并核对名称、类型、范围和 Profile，不一致的地方会写明怎么改。先用示例设备看看效果。示例设备按[实验室电脑准备](lab-setup.md)第 6 节的前两条命令生成：

```bash
cd ~/ousif-rehearsal
python3 adapters/example/edge/rover_readonly.py --config adapters/example/edge/config/rover.example.json --once
```

数值对不对，只能在真机上核对：电量和模式与厂商的 APP 或遥控器对比；能抬动的设备，抬高左侧时横滚应变大，抬高尾部时俯仰应变大。

<!-- OUSIF-ENGLISH-SECTION -->
## Full English version

[Read the complete English translation](state-fields.en.md). The Chinese document is the working source of truth; both language versions must be updated in the same change.
