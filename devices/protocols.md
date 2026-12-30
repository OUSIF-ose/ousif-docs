# 按协议接入：MAVLink、VDA 5050、ROS 2

> 写给做设备适配的工程师，包括设备厂商的工程师。设备说这三种标准协议之一时，不用写读取代码：生成一套文件，填好配置，就能只读接入。
>
> 三个通用读取程序都**只接收**，程序里没有能向设备发指令的代码。它们用模拟设备和各协议的参考实现核对过，**还没有接过真机**。第 6 节写明了验证到哪一步。

## 1. 选哪一种

| 设备 | 生成文件时加 | 读取程序怎么读 | 为什么发不出指令 |
| --- | --- | --- | --- |
| 用 ArduPilot、PX4 等飞控的无人机、无人车、无人船，以及其他发送 MAVLink 遥测的设备 | `--interface mavlink` | 监听 UDP 端口、连接 TCP 遥测服务器，或在 Linux 上直接读取串口。MAVLink 1、2 和带签名的报文都能读 | 程序里只有解码，没有编码；不发心跳，不请求数据流，所以也不会触发飞控的地面站失联保护 |
| 按 VDA 5050 2.x 或 3.x 工作的搬运机器人、AGV、AMR | `--interface vda5050` | 订阅 MQTT 代理上这台车的 `state`、`connection`、`visualization` | 自带的 MQTT 客户端只会连接、订阅和保活，不会发布，所以发不出 `order` 和 `instantActions` |
| 发布标准消息的 ROS 2 机器人 | `--interface ros2` | 建一个只有订阅的节点，读电池、里程计、定位、关节、诊断和急停话题 | 节点没有发布者、服务客户端和动作客户端 |
| 其他：厂商自己的 SDK、HTTP 接口、厂商云 | 不加，默认是 `sdk` | 自己写 `connect()` 和 `read()`，见[接入新厂商、新型号](new-device.md)第 5 节 | 用 `ReadOnly` 只放行读取函数 |

## 2. 生成文件，先用模拟设备运行

需要 Python 3.10 以上，在自己的开发电脑上做，不需要真机。下面用厂商 `acme` 举例，三个型号各用一种协议：

```bash
pip install "git+https://github.com/OUSIF-ose/ousif-connector-core.git#subdirectory=packages/edge"
mkdir acme-ousif && cd acme-ousif
ousif-edge new acme x1 --interface mavlink
ousif-edge new acme t100 --interface vda5050
ousif-edge new acme m1 --interface ros2
python3 adapters/acme/edge/x1_readonly.py --config adapters/acme/edge/config/x1.example.json --once
```

最后一条命令马上就能打印出一段状态，因为生成的配置里 `simulate` 是 `true`：读取程序没有连接设备，而是启动了包里自带的模拟设备。

- 模拟的数据必须看得出来。这时每一条状态都带有提醒 `SIMULATED_SOURCE`，启动时也会提示，控制台会显示。
- 接真机的配置里把 `simulate` 改成 `false`。
- 用模拟设备做的测试只算演练，不能作为真机通过测试的证据。

## 3. 配置里填什么

配置文件是 `adapters/acme/edge/config/<型号>.example.json`。连接器地址、Profile 的位置和上报间隔三种协议相同，下面只列各协议自己的设置。

### 3.1 MAVLink

| 设置 | 填什么 | 生成时的值 |
| --- | --- | --- |
| `listen` | 遥测从哪里来。`udp://0.0.0.0:14550` 表示在本机的 14550 端口等飞控或地面站发来；`tcp://地址:端口` 表示去连接一个 TCP 遥测服务器。Linux 上还可以用 `serial:///dev/ttyUSB0?baud=57600` 读取本机的串口 | `udp://0.0.0.0:14550` |
| `system_id`、`component_id` | 只读这一台飞行器的报文。同一个网络里有多台时必须填对 | 1、1 |
| `max_age_s` | 这么久没有收到心跳，就认为设备失联 | 3 |
| `connect_timeout_s` | 启动时等第一个心跳等多久 | 10 |
| `modes` | 飞控的模式编号对应的名称。各家飞控的编号不同，按飞控的文档填 | 示例值，必须改 |

在 Linux 上直接接数传电台时，把 `simulate` 改成 `false`，按电台实际情况填写 `listen` 里的设备路径和波特率。若 `/dev/serial/by-id/` 下有这台电台的唯一链接，优先用它替换 `/dev/ttyUSB0`，保留 `serial://` 和波特率参数。这样重插后端口编号变了，仍能找到同一台电台。程序以只读方式打开串口，使用 8 个数据位、无校验、1 个停止位。如果提示没有读取权限，请检查设备的所属组（例如 `dialout`）和运行代理的用户权限。

连接后，拔掉串口或超过 `max_age_s` 没收到心跳都会触发 `DeviceLost`。下一次采样时，代理会重开同一路径，清空旧读数，最多等 `connect_timeout_s` 秒接收新心跳。仅用伪终端测过，还没有接过真实电台。

在其他系统上，或者需要与地面站共用遥测时，请通过 UDP 或 TCP **转发一份**遥测。可以用 MAVProxy 的 `--out` 参数、mavlink-router 或 QGroundControl 的 MAVLink 转发。读取程序不向飞控发任何报文。

### 3.2 VDA 5050

| 设置 | 填什么 | 生成时的值 |
| --- | --- | --- |
| `broker` | MQTT 代理的地址。`mqtt://地址:1883`；代理要求 TLS 时写 `mqtts://地址:8883` | 示例地址，必须改 |
| `topic` | 这台车的主题前缀，不带最后的 `/state`。版本 2 形如 `uagv/v2/制造商/序列号`，版本 3 形如 `vda5050/v3/制造商/序列号`，以车辆实际发布的为准 | 示例值，必须改 |
| `state_timeout_s` | 这么久没有收到 `state`，就认为设备失联。车辆至少每 30 秒发一次 | 60 |
| `visualization_max_age_s` | `visualization` 里的位置和速度超过这么久就不再使用 | 5 |
| `connect_timeout_s` | 启动时等第一条 `state` 等多久 | 40 |
| `tls_ca` | 代理用自己签发的证书时，写证书文件的路径 | 不填 |

代理要用户名和密码时，放在环境变量 `OUSIF_MQTT_USERNAME` 和 `OUSIF_MQTT_PASSWORD` 里，不写进配置文件。给读取程序的账号只要订阅权限：它本来就不发布，代理上再限制一次更稳妥。

### 3.3 ROS 2

| 设置 | 填什么 | 生成时的值 |
| --- | --- | --- |
| `topics` | 每种状态从哪个话题读：`battery`、`odometry`、`fix`、`joints`、`diagnostics`、`emergency_stop`。设备没有的写 `null` | 常见的话题名，按设备实际的改 |
| `joints` | 要上报的关节名称，上报的顺序就是这里写的顺序 | 不填，表示全部关节 |
| `max_age_s` | 周期发送的话题这么久没有新消息，就认为设备失联 | 3 |
| `connect_timeout_s` | 启动时等话题出现等多久 | 20 |
| `node_name` | 订阅节点的名称 | `ousif_edge_readonly` |

实验室电脑上要装有 ROS 2，发行版与设备的相同最稳妥；运行前先 `source` 它的 `setup.bash`，并和设备在同一个 ROS 域里。厂商自己定义的消息，在生成的读取类里用 `more_topics` 和 `vendor_state()` 补充，名称以厂商名开头。

## 4. 能读到哪些状态

名称、单位和含义都按[通用状态字段](state-fields.md)。设备没有发的，读取程序不上报，不用 0 代替。

| 状态 | MAVLink | VDA 5050 | ROS 2 |
| --- | --- | --- | --- |
| 电量、电压 | 有 | 有 | 有 |
| 电流、电池温度 | 有 | 没有 | 有 |
| 是否在充电 | 有 | 有 | 有 |
| 经纬度和海拔 | 有 | 没有 | 有 `fix` 话题时有经纬度 |
| 本地坐标、速度 | 有 | 有，坐标是车辆地图里的 | 有 |
| 姿态 | 有 | 只有朝向，作为厂商状态上报 | 有 |
| 关节角度 | 没有 | 没有 | 有 |
| 控制模式、系统模式 | 有 | 有控制模式 | 协议没有规定，用 `vendor_state()` 补充 |
| 急停 | 没有 | 有 | 有 `emergency_stop` 话题时有 |
| 告警代码 | 有 | 有 | 有 |

协议里有、通用状态字段里没有的，作为厂商状态上报，名称以厂商名开头，例如飞行器是否落地、车辆当前的订单号。生成的设备 Profile 里已经列出每种协议读到的全部状态，设备没有的要从 `capabilities.properties` 里删掉。

## 5. 设备断线多久能看出来

读取程序先要发现设备失联，然后连接器再过 15 秒没有收到新状态，才显示离线。两段时间相加：

| 协议 | 读取程序怎样发现失联 | 从断线到显示离线 |
| --- | --- | --- |
| MAVLink | `max_age_s` 内没有收到心跳，或串口报错、断开 | 心跳中断时按默认设置推算约 18 秒。拔掉串口后的时长没有实测 |
| ROS 2 | `max_age_s` 内没有收到周期发送的话题 | 约 18 秒。在真实的 ROS 2 环境里切断机器人的电源，实测 18 秒 |
| VDA 5050 | 代理发出这台车的断线通知，或者 `state_timeout_s` 内没有收到 `state` | 取决于车辆与代理之间的保活时间，通常超过 20 秒 |

阶段 1 的通过标准是断线后 20 秒内显示离线。把 `max_age_s` 调大，这段时间也跟着变长。VDA 5050 的车辆断网以后，代理要等车辆的保活超时才发出断线通知，这段时间由车辆决定，所以通常达不到 20 秒：自检会如实写出实测的秒数，记在测试报告“与型号手册不一致的地方”里。这条标准对经代理连接的设备是否另定，见 [Issue #19](https://github.com/OUSIF-ose/ousif-docs/issues/19)。

## 6. 已经验证到哪一步

| 协议 | 做过的核对 | 还没有做的 |
| --- | --- | --- |
| MAVLink | 参考实现 pymavlink 2.4.50 编码的 42 条报文，解码结果逐项相同；报文改动任意一个字节都不会被接受；pymavlink 能读取模拟飞控发出的全部 9 种报文。同一批样例报文通过 UDP 和 Linux 伪终端得到的状态相同 | 没有接过真实或仿真的飞控，也没有接过真实的数传电台 |
| VDA 5050 | 模拟车辆的消息通过官方 2.1.0 和 3.0.1 的 JSON Schema；订阅程序连过真实的 MQTT 代理，代理的记录确认它只订阅、没有发布 | 没有接过真车和厂商的车队管理系统 |
| ROS 2 | 在真实的 ROS 2 Humble 环境里读过用节点代替的机器人，并完整做过一遍阶段 0、1 的自检；每次改动都在官方的 Humble 和 Jazzy 镜像里重新测试 | 没有接过实体机器人 |

第一台真机接通以后，把结果写进型号手册，并更新这张表。

## 7. 接真机

1. 把配置里的 `simulate` 改成 `false`，按第 3 节填好地址和设置。
2. 填设备 Profile：按[设备 Profile 填写指南](profile-guide.md)填写，`capabilities.properties` 只留设备真的会发的状态。
3. 执行 `ousif-edge check`，直到没有 `TODO`。
4. 按[总览](README.md)第 4 节做阶段 0 和阶段 1 的自检。
5. 按[接入新厂商、新型号](new-device.md)第 8 节写型号手册。

<!-- OUSIF-ENGLISH-SECTION -->
## Full English version

[Read the complete English translation](protocols.en.md). The Chinese document is the working source of truth; both language versions must be updated in the same change.
