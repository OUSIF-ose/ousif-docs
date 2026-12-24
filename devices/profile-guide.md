# 设备 Profile 填写指南

> 写给硬件工程师和部署工程师。每台真机一份，两个人一起填。

## 1. 它是什么

设备 Profile 是一份 JSON 文件，说明四件事：这是哪一台设备，装了什么版本，连接器能从它读到什么，现场人员怎么让它停下来。边缘代理启动时读取这份文件，用它向连接器登记设备。

它只是填写人的声明，不是身份凭证，也不授权任何动作。写了更多动作，设备也不会因此能被控制。

## 2. 四步填完

1. 复制示例：[D1 Ultra](https://github.com/OUSIF-ose/ousif-connector-core/blob/main/adapters/agibot/profiles/d1-ultra.device-profile.json) 或[灵犀 X2 Ultra](https://github.com/OUSIF-ose/ousif-connector-core/blob/main/adapters/agibot/profiles/x2-ultra.device-profile.json)。
2. 修改第 3 节的 8 个字段。
3. 按[实验室电脑准备](lab-setup.md)第 5 节的命令校验，直到显示 `PASS`。
4. 放到实验室电脑的 `/etc/ousif/`，与边缘代理配置里的 `profile` 路径一致。

## 3. 每台设备都要改的 8 个字段

| 字段 | 填什么 | 谁提供 | 从哪里来 | 例子 |
| --- | --- | --- | --- | --- |
| `device.device_id` | 设备编号，不能重复，定下后不再改。可用字母、数字和 `_ . : -` | 部署 | 自己定，建议“型号-地点-序号” | `d1-ultra-lab-01` |
| `device.name` | 控制台里显示的名字 | 部署 | 自己定 | `D1 Ultra 实验室 01` |
| `device.model` | 准确型号，不能只写系列名 | 硬件 | 铭牌、交付单 | `D1 Ultra`、`Lingxi X2 Ultra`、`Lingxi X2 EDU` |
| `device.serial_ref` | 资产台账里的编号，**不写完整序列号** | 硬件 | 资产台账 | `asset-register/d1-ultra-01` |
| `device.firmware_version` | 在设备上实际查到的版本，不照抄手册 | 硬件 | 设备手册第 3 节 | `0.3.4` |
| `interfaces.endpoint` | 从实验室电脑访问设备用的地址 | 硬件 | 设备手册第 3 节 | `192.168.234.1`、`10.0.1.41` |
| `integration.vendor_sdk` | 实验室电脑上安装的厂商 SDK 名称和版本 | 部署 | 设备手册第 4 节 | `agibot_D1_Edu-Ultra 0.2.7` |
| `integration.onsite_stop` | 现场人员不靠电脑怎么让它停。写清按哪个键、设备会变成什么样 | 硬件和安全负责人 | 演练过的方法 | 见示例文件 |

## 4. 其他字段

照示例填写即可，表中说明含义，方便核对。

| 字段 | 含义 | D1 Ultra | 灵犀 X2 |
| --- | --- | --- | --- |
| `profile_version` | Profile 格式版本，真机写 `1.1.0` | `1.1.0` | `1.1.0` |
| `profile_id` | 这一类设备的 Profile 名称 | `agibot-d1-ultra-highlevel` | `agibot-x2-remote-guide` |
| `device.device_type` | 设备大类 | `ROBOT_DOG` | `ROBOT` |
| `capabilities.level` | 能力等级，只读为 `Level 1` | `Level 1` | `Level 1` |
| `capabilities.actions` | 允许的动作，真机目前只能写 `["status.query"]` | 同左 | 同左 |
| `capabilities.properties` | 能读到的状态，名称与边缘代理上报的字段一致 | 电量、控制模式、姿态、速度、位置 | 电量、电池温度、系统模式、系统状态、故障码 |
| `performance` | 厂商标称值，键名带单位，值是数字 | `max_speed_m_s: 3.7`、`rated_payload_kg: 5` | `max_speed_m_s: 1.8` |
| `interfaces.adapter_id` | 对应哪个适配器，必须与边缘代理一致 | `agibot-d1-ultra` | `agibot-aimrt` |
| `interfaces.transport` | 与设备通信的方式 | `VENDOR_SDK` | `ROS2` |
| `interfaces.heartbeat_ms` | 上报间隔，与边缘代理配置一致 | `1000` | `1000` |
| `interfaces.clock_source` | 时间来源 | `NTP` | `NTP` |
| `collaboration.roles` | 场景里的角色，只读设备为 `OBSERVER` | `OBSERVER` | `OBSERVER` |
| `safety.offline_policy` | 断网时怎么办，只读设备为 `READ_ONLY` | `READ_ONLY` | `READ_ONLY` |
| `safety.minimal_risk_state` | 风险最小的状态，由硬件工程师确认 | `DAMPING_LIE_DOWN`，阻尼趴下 | `STABLE_STANDING`，稳定站立 |
| `security.data_level` | 数据保护级别 `L0`–`L3` | `L1` | `L1` |
| `security.identity_mode`、`profile_signature`、`trust_state` | 三项固定搭配，表示“用访问密钥、未签名、未经认证的测试设备” | `API_KEY`、`UNSIGNED_TEST`、`TEST_UNTRUSTED` | 同左 |
| `integration.stage` | 测试阶段，目前只有 `READ_ONLY` | `READ_ONLY` | `READ_ONLY` |

以下几项的值是固定的，不能改：`media_type`、`spec_version`、`collaboration.lease_required`、`collaboration.time_sync_required`、`safety.local_safety`、`safety.software_stop_not_estop`、`security.credential_fields_allowed`。

## 5. 校验没通过怎么办

| 提示里出现 | 原因 | 改法 |
| --- | --- | --- |
| `/capabilities/actions` | 写了站立、移动等动作 | 改回 `["status.query"]` |
| `/integration` | 漏了这一段，或停止方法写得太短 | 补全 `stage`、`vendor_sdk`、`onsite_stop` |
| `/interfaces/endpoint` | 地址以 `sim:` 开头，那是模拟设备的写法 | 写设备的 IP 地址 |
| `/security` | 三项安全字段没有配套 | 按第 4 节写成一套 |
| `/performance` | 值写成了文字，如 `"3.7 m/s"` | 只写数字，单位放在键名里 |
| `/profile_version` | 用了旧版本号 | 写 `1.1.0` |
| `must NOT have additional properties` | 多写了字段，或字段名拼错 | 对照示例，删掉或改正 |
| `is not valid JSON` 或 `Expected …` | 少了逗号、引号，或用了中文标点 | 对照示例检查提示的位置 |

## 6. 什么时候要重填

- 固件、运控程序或厂商 SDK 升级之后。
- 换了连接方式，例如从 Wi-Fi 换成有线。
- 现场停止方法变了。
- 换了一台设备。新设备用新的 `device_id`，不要沿用旧编号。

登记时，边缘代理会计算 Profile 内容的 SHA-256 摘要，连接器把它存在设备记录里。内容改了，摘要就会变，所以每次测试用的 Profile 要和测试记录存在一起。

完整的格式定义见 [`device-profile.schema.json`](https://github.com/OUSIF-ose/ousif-protocol-spec/blob/main/schemas/device-profile.schema.json)。

<!-- OUSIF-ENGLISH-SECTION -->
## Full English version

[Read the complete English translation](profile-guide.en.md). The Chinese document is the working source of truth; both language versions must be updated in the same change.
