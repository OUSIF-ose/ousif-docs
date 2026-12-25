# 设备 Profile 填写指南

> 写给硬件工程师和部署工程师，适用于任何厂商的设备。每台真机一份，两个人一起填。

## 1. 它是什么

设备 Profile 是一份 JSON 文件，说明四件事：这是哪一台设备，装了什么版本，连接器能从它读到什么，现场人员怎么让它停下来。边缘代理启动时读取这份文件，用它向连接器登记设备。

所有厂商、所有设备类型都用同一种格式。它只是填写人的声明，不是身份凭证，也不授权任何动作。写了更多动作，设备也不会因此能被控制。

## 2. 四步填完

1. 取一份起始文件：

   | 情况 | 从哪里取 |
   | --- | --- |
   | 已有手册的型号 | 型号手册第 4 节写明的示例文件 |
   | 新厂商、新型号 | 用命令 `ousif-edge new 厂商 型号` 生成，见[接入新厂商、新型号](new-device.md) |
   | 只想先看格式 | [示例设备的 Profile](https://github.com/OUSIF-ose/ousif-connector-core/blob/main/packages/edge/ousif_edge/templates/adapters/example/profiles/rover.device-profile.json) |

2. 填写第 3 节的 8 个字段。新型号还要填第 4 节的字段。
3. 按[实验室电脑准备](lab-setup.md)第 5 节的命令校验，直到显示 `PASS`。
4. 放到实验室电脑的 `/etc/ousif/`，与边缘代理配置里的 `profile` 路径一致。

## 3. 每台设备都要填的 8 个字段

| 字段 | 填什么 | 谁提供 | 从哪里来 | 例子 |
| --- | --- | --- | --- | --- |
| `device.device_id` | 设备编号，不能重复，定下后不再改。可用字母、数字和 `_ . : -` | 部署 | 自己定，建议“型号-地点-序号” | `d1-ultra-lab-01`、`example-rover-lab-01` |
| `device.name` | 控制台里显示的名字 | 部署 | 自己定 | `示例巡检车 实验室 01` |
| `device.model` | 准确型号，不能只写系列名 | 硬件 | 铭牌、交付单 | `D1 Ultra`、`Lingxi X2 EDU` |
| `device.serial_ref` | 资产台账里的编号，**不写完整序列号** | 硬件 | 资产台账 | `asset-register/d1-ultra-01` |
| `device.firmware_version` | 在设备上实际查到的版本，不照抄手册 | 硬件 | 型号手册第 3 节 | `0.3.4` |
| `interfaces.endpoint` | 从实验室电脑访问设备用的地址；只有云端接口的写接口网址，不带账号和密钥 | 硬件 | 型号手册第 3 节 | `192.168.234.1` |
| `integration.vendor_sdk` | 厂商 SDK 的名称和版本；没有 SDK 的写接口文档或协议的名称和版本 | 部署 | 型号手册第 4 节 | `agibot_D1_Edu-Ultra 0.2.7` |
| `integration.onsite_stop` | 现场人员不靠电脑怎么让它停。写清按哪个键、设备会变成什么样 | 硬件和安全负责人 | 演练过的方法 | `按下车身后部的红色急停按钮，车辆立即刹停` |

## 4. 每个型号定一次的字段

由做适配的工程师填写，同型号的设备都一样。

| 字段 | 填什么 |
| --- | --- |
| `profile_id` | `厂商-型号`，小写英文，以厂商名开头，例如 `acme-r2`。边缘代理靠它确认没有用错 Profile |
| `device.device_type` | 设备类型，见 4.1 |
| `device.vendor` | 厂商名称。同一家厂商始终用同一种写法 |
| `capabilities.properties` | 能读到的状态，从[通用状态字段](state-fields.md)里选，与边缘代理上报的一致 |
| `performance` | 厂商标称值，例如 `{"max_speed_m_s": 1.5, "max_payload_kg": 20}`。单位写在键名里，值只写数字；没有就写 `{}` |
| `interfaces.adapter_id` | 写 `ousif-edge-readonly`，任何厂商都能用。连接器里有专用适配器的型号写适配器的 ID，型号手册会说明 |
| `interfaces.transport` | 厂商提供的是哪种接口，见 4.2 |
| `interfaces.heartbeat_ms`、`clock_source` | 上报间隔，与边缘代理配置一致，一般为 `1000`；时间来源，一般为 `NTP` |
| `safety.minimal_risk_state` | 风险最小的状态，用大写英文描述，由硬件工程师确认。例如机器狗 `DAMPING_LIE_DOWN`（阻尼趴下）、人形机器人 `STABLE_STANDING`（稳定站立）、车辆 `STOPPED_WITH_BRAKE`（刹停）、无人机 `LANDED_MOTORS_OFF`（落地停桨） |

真机目前只读，下面这些字段所有厂商都写同样的值，照示例保留：

| 字段 | 值 |
| --- | --- |
| `profile_version` | `1.1.0` |
| `capabilities.level`、`capabilities.actions` | `Level 1`、`["status.query"]` |
| `collaboration.roles` | `["OBSERVER"]` |
| `safety.offline_policy` | `READ_ONLY` |
| `security.identity_mode`、`profile_signature`、`trust_state` | `API_KEY`、`UNSIGNED_TEST`、`TEST_UNTRUSTED`，三项固定搭配，表示“用访问密钥、未签名、未经认证的测试设备” |
| `security.data_level` | `L1`；状态里有更敏感的数据时写 `L2` 或 `L3` |
| `integration.stage` | `READ_ONLY` |

其余几项不能改：`media_type`、`spec_version`、`collaboration.lease_required`、`collaboration.time_sync_required`、`safety.local_safety`、`safety.software_stop_not_estop`、`security.credential_fields_allowed`。

### 4.1 设备类型

| 设备 | `device_type` |
| --- | --- |
| 无人机 | `UAV` |
| 无人车、巡检车、配送车 | `UGV` |
| 仓储搬运车、AGV、AMR | `AGV` |
| 机器狗 | `ROBOT_DOG` |
| 人形机器人、具身机器人 | `ROBOT` |
| 导览、配送、清洁等服务机器人 | `SERVICE_ROBOT` |
| 其他室内机器人 | `INDOOR_ROBOT` |
| 无人船 | `USV` |
| 潜航器、水下机器人 | `UUV` |
| 自动机场、闸机、充电桩等固定设施 | `INFRA` |

都不合适时，用大写英文新写一个，例如机械臂 `ROBOT_ARM`，并[提 Issue](https://github.com/OUSIF-ose/ousif-docs/issues/new)，让后来的厂商用同一个名称。

### 4.2 接口类型

| 厂商提供的接口 | `transport` |
| --- | --- |
| C++、Python、Java 等 SDK，包括内部使用 DDS 或 gRPC 的 | `VENDOR_SDK` |
| ROS 2 话题和服务 | `ROS2` |
| MQTT | `MQTT5`；厂商用的是 3.1.1 时，在 `integration.vendor_sdk` 里注明 |
| HTTP 接口，或用 WebSocket 推送 JSON | `HTTP_JSON` |
| VDA 5050（AGV、AMR 车队） | `VDA5050` |
| 其他，例如 MAVLink、Modbus、OPC UA、串口 | `VENDOR_SDK`，在 `integration.vendor_sdk` 里写协议名称和版本 |

MAVLink、VDA 5050 和 ROS 2 标准消息有通用的读取程序，见[按协议接入](protocols.md)。

## 5. 校验没通过怎么办

| 提示里出现 | 原因 | 改法 |
| --- | --- | --- |
| `/capabilities/actions` | 写了让设备动作的指令 | 改回 `["status.query"]` |
| `/integration` | 漏了这一段，或停止方法写得太短 | 补全 `stage`、`vendor_sdk`、`onsite_stop` |
| `/interfaces/endpoint` | 地址以 `sim:` 开头，那是模拟设备的写法 | 写设备的实际地址 |
| `/interfaces/transport` | 写了表里没有的接口类型 | 按 4.2 选一个 |
| `/security` | 三项安全字段没有配套 | 按第 4 节写成一套 |
| `/performance` | 值写成了文字，如 `"1.5 m/s"` | 只写数字，单位放在键名里 |
| `/profile_version` | 用了旧版本号 | 写 `1.1.0` |
| `must NOT have additional properties` | 多写了字段，或字段名拼错 | 对照示例，删掉或改正 |
| `is not valid JSON` 或 `Expected …` | 少了逗号、引号，或用了中文标点 | 对照示例检查提示的位置 |

边缘代理启动时提示 `Profile 里还有没填的项目`，说明还留着模板里的 `TODO`，逐项换成实际内容。

## 6. 什么时候要重填

- 设备固件或厂商 SDK 升级之后。
- 换了连接方式，例如从 Wi-Fi 换成有线。
- 现场停止方法变了。
- 换了一台设备。新设备用新的 `device_id`，不要沿用旧编号。

登记时，边缘代理会计算 Profile 内容的 SHA-256 摘要，连接器把它存在设备记录里。内容改了，摘要就会变，所以每次测试用的 Profile 要和测试记录存在一起。

完整的格式定义见 [`device-profile.schema.json`](https://github.com/OUSIF-ose/ousif-protocol-spec/blob/main/schemas/device-profile.schema.json)。

<!-- OUSIF-ENGLISH-SECTION -->
## Full English version

[Read the complete English translation](profile-guide.en.md). The Chinese document is the working source of truth; both language versions must be updated in the same change.
