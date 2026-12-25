# 智元灵犀 X2 接入手册

> 适用于灵犀 X2 Ultra（旗舰版、旗舰焕新版）和 X2 EDU，只读接入：连接器接收状态，不发送任何动作。
>
> 内容取自智元 AimDK_X2 1.1.0 官方文档，核对日期 2026-12-24。**还没有在真机上验证。** 第一次测试时请逐项核对，并填写第 8 节的记录。

第 1–3 节写给硬件工程师，第 4 节两位工程师一起做，第 5–7 节随时查阅。

## 1. 先记住四件事

1. **急停会让机器人全身卸力、瘫倒。** 演练急停或第一次开机时，必须有保护架或移位机。
2. **运控计算单元 PC1（`10.0.1.40`）上不能运行任何自己的程序。** 这是官方的禁止项。
3. 机器人的网络**不接公网，也不接复杂的公共网络**。
4. 只读程序只订阅 3 个状态话题，不发布话题，也不调用服务，所以不会改变遥控器和 APP 的控制权。

不按官方的使用边界操作，会失去厂商的技术支持。

## 2. 设备速查

| 项目 | X2 Ultra、焕新版 | X2 EDU |
| --- | --- | --- |
| 身高、重量 | 约 1.31 m，约 39 kg | 约 1.31 m，约 33 kg |
| 标称最大速度 | 1.8 m/s；日常使用不超过 0.8 m/s | 同左 |
| 续航、充电 | 以 0.5 m/s 行走约 2 小时；充电不超过 1.5 小时 | 同左 |
| 工作温度 | -10–40 °C | 同左 |
| 开发计算单元 | PC2（Orin NX），`10.0.1.41` | 没有，用外部电脑 |
| 从实验室电脑访问的地址 | 有线 `10.0.1.41` | 有线 `10.0.1.40`；Wi-Fi `192.168.88.88` |
| 有线网口 | 2 个 | 1 个 |
| 导航和感知接口 | 有，导航为选装 | 不支持 |
| 接口形式 | ROS 2 服务和话题 | 同左，支持的模式较少 |
| 运行环境 | Ubuntu 22.04、ROS 2 Humble、AimDK_X2 | 同左 |

**AimDK 的版本必须与机器人固件版本一致。** 登录账号和密码由厂商售后提供，不写进任何文件。

## 3. 硬件工程师：检查和接线

### 3.1 场地和人员

1. 选硬质、平整、没有坡度的地面，清空周围至少 1 米，移开椅子以外的杂物。
2. 准备保护架、移位机，或 35–40 cm 高的带靠背椅子，取决于用哪种方式开机。
3. 操作人员受过厂商培训。第一次测试至少两人在场，一人只负责看护机器人。
4. 充电时必须关机，充电过程中不用遥控器或 APP 操作。

### 3.2 记录型号和版本

1. 确认是 Ultra、焕新版还是 EDU，填进 Profile 的 `device.model`。三者的计算单元和接口不同，不能只写“X2”。
2. 在厂商 APP、交付单或通过售后查到固件版本，填进 `device.firmware_version`。
3. 问清楚是否选装了导航。后面的测试阶段要用。

### 3.3 开机

按随机的官方指南操作，这里只列出条件：

- 电量高于 50%。
- 官方有三种开机方式：吊起、平躺、坐着。只用受过培训的那一种。
- 开机后约 1 分钟是初始化时间，不要碰机器人，也不要扳动关节。
- 机器人稳定后，用遥控器和 APP 各试一次停止。

### 3.4 接线

1. 用网线连接机器人**背部网口**和实验室电脑的专用网卡。无线只适合临时调试。
2. 实验室电脑的这块网卡设为固定地址 `10.0.1.2`，子网掩码 `255.255.255.0`，方法见[实验室电脑准备](lab-setup.md)第 1 节。
3. 在实验室电脑上检查，Ultra 用 `10.0.1.41`，EDU 用 `10.0.1.40`：

   ```bash
   ping -c 4 10.0.1.41
   ```

### 3.5 现场怎么停

| 顺序 | 方法 | 结果 |
| --- | --- | --- |
| 1 | 手机 APP 暂停 | 停止当前任务 |
| 2 | 遥控器接管 | 由操作人员控制 |
| 3 | 急停 `L1+R1+创建键` | 全身卸力、瘫倒。只在紧急时用，先扶好保护架 |

按键以随机说明书为准。把实际演练过的方法写进 Profile 的 `integration.onsite_stop`。软件不能触发急停，官方文档写明 SDK 没有这个功能。

## 4. 第一次只读连接

先做完[实验室电脑准备](lab-setup.md)，连接器已经启动。

### 4.1 安装 ROS 2 和 AimDK（部署工程师）

1. 按 [ROS 2 官方步骤](https://docs.ros.org/en/humble/Installation.html)在 Ubuntu 22.04 上安装 Humble。
2. 从厂商取得与固件版本一致的 AimDK_X2，按[官方文档](https://x2-aimdk.agibot.com/zh-cn/latest/index.html)编译。只读程序只用到其中的消息定义。
3. 每次打开新终端都要先加载两个环境。`/opt/aimdk` 换成你的 AimDK 工作区：

   ```bash
   source /opt/ros/humble/setup.bash
   source /opt/aimdk/install/setup.bash
   ```

程序运行在实验室电脑上，不装到机器人里。官方规定从 1.2.0 起，在机器人上运行的程序必须放进容器；在外部电脑上运行不受这一条限制。

### 4.2 确认能看到话题

```bash
ros2 topic list | grep -E "/aima/(hal/pmu/state|sm/system_state|hds/alert_code_list)"
ros2 topic echo --once --qos-reliability best_effort /aima/hal/pmu/state
```

第一条应列出三个话题，第二条应打印电池数据。看不到时，先按第 7 节处理，不要往下做。

### 4.3 填配置和 Profile（两人一起）

按[实验室电脑准备](lab-setup.md)第 5 节复制示例文件，厂商写 `agibot`，型号写 `x2-ultra`。`/etc/ousif/x2-ultra.json` 一般不用改。`/etc/ousif/x2-ultra.device-profile.json` 按[设备 Profile 填写指南](profile-guide.md)填写并校验；`interfaces.adapter_id` 示例里已经写成 `agibot-aimrt`，不要改。X2 EDU 要改这几项：

| 字段 | X2 Ultra | X2 EDU |
| --- | --- | --- |
| `device.device_id` | `x2-ultra-lab-01` | `x2-edu-lab-01` |
| `device.model` | `Lingxi X2 Ultra` | `Lingxi X2 EDU` |
| `interfaces.endpoint` | `10.0.1.41` | `10.0.1.40` |

### 4.4 读一次

```bash
cd /opt/ousif-connector-core
python3 adapters/agibot/edge/x2_readonly.py --config /etc/ousif/x2-ultra.json --once
```

正常时会打印 `battery_percent`、`battery_temperature_c`、`system_mode`、`system_status` 和 `alert_codes`。最后会提示 `battery_voltage_v` 没有写进 Profile：电压的单位还没有在真机上核对，所以没有声明，可以忽略。

如果出现 `unread_fields`，说明这台机器人的消息字段与官方文档不同。程序不会猜，只会列出读不到的字段。请执行下面的命令，把结果连同固件版本[提 Issue](https://github.com/OUSIF-ose/ousif-docs/issues/new)：

```bash
ros2 topic type /aima/sm/system_state | xargs ros2 interface show
ros2 topic type /aima/hal/pmu/state | xargs ros2 interface show
```

### 4.5 持续上报 10 分钟

推荐用自检命令。它一次做完本节和 4.6 节里断线、停止指令两项检查，并生成测试报告。它提示断开时拔掉网线，提示接回时再插上；电量和系统模式两项仍然要人对照着看，做法在 4.6 节：

```bash
cd /opt/ousif-connector-core
set -a; . deploy/lab.env; set +a
python3 -m ousif_edge verify adapters/agibot/edge/x2_readonly.py --config /etc/ousif/x2-ultra.json \
  --operator zhangsan --operator lisi --place lab-2
```

不用自检命令时按下面的手工做法：

```bash
cd /opt/ousif-connector-core
set -a; . deploy/lab.env; set +a
python3 adapters/agibot/edge/x2_readonly.py --config /etc/ousif/x2-ultra.json --record ~/x2-stage1.jsonl
```

控制台“设备与接入”页应出现这台机器人，标签是“真机 · 只读 · 在线”。

### 4.6 四项检查

程序运行时依次做，结果填进第 8 节。

| 检查 | 做法 | 应该看到 |
| --- | --- | --- |
| 电量 | 对比控制台和厂商 APP 显示的电量 | 相差不超过 5 个百分点 |
| 系统模式 | 看控制台“真机状态”里的整机模式和整机状态 | 与 APP 显示的当前状态一致；静止时整机状态为 `IN_READY` |
| 断线 | 拔掉网线，等 20 秒，再插回去 | 程序提示超过 3 秒没有收到状态，控制台变成“离线”；插回后恢复“在线”。1 分钟内没有恢复，就停止程序、重新运行，并记下来 |
| 停止指令 | 另开一个终端执行下面的命令 | 显示 `HTTP 409`，机器人没有任何动作 |

```bash
# 停止指令必须被拒绝；device_id 换成你在 Profile 里填的编号
cd /opt/ousif-connector-core
set -a; . deploy/lab.env; set +a
curl -s -w "\nHTTP %{http_code}\n" -H "X-API-Key: $OUSIF_API_KEY" -H "Content-Type: application/json" \
  -d '{"device_id":"x2-ultra-lab-01","action":"safety.stop","issuer":"operator"}' \
  http://127.0.0.1:18080/connector/v1/demo/tasks
```

按 Ctrl+C 停止程序。只读程序退出不影响机器人。最后保存 `~/x2-stage1.jsonl`、当时用的 Profile 和测试记录。

### 4.7 开机自动运行（可选）

手动运行稳定之后再做。示例见 [`ousif-edge-x2.service.example`](https://github.com/OUSIF-ose/ousif-connector-core/blob/main/adapters/agibot/edge/systemd/ousif-edge-x2.service.example)。

```bash
sudo useradd --system --create-home ousif       # ROS 2 要在主目录里写日志
cd /opt/ousif-connector-core
sudo install -m 600 deploy/lab.env /etc/ousif/edge.env
sudo cp adapters/agibot/edge/systemd/ousif-edge-x2.service.example /etc/systemd/system/ousif-edge-x2.service
sudo vim /etc/systemd/system/ousif-edge-x2.service      # 把 /opt/aimdk 换成你的 AimDK 工作区
sudo systemctl daemon-reload
sudo systemctl enable --now ousif-edge-x2
journalctl -u ousif-edge-x2 -f
```

D1 没有开机自动运行的示例，这是故意的：它一连接就会夺走遥控器的控制权，必须由现场人员手动启动。

## 5. 状态怎么对应

名称和单位对所有厂商相同，见[通用状态字段](state-fields.md)。

| 上报字段 | 官方话题和字段 | 含义 |
| --- | --- | --- |
| `battery_percent` | `/aima/hal/pmu/state` 的 `battery_remaining_capacity_percentage` | 电量，0–100，每秒 1 次 |
| `battery_temperature_c` | 同上，`battery_temperature` | 电池温度，°C |
| `battery_voltage_v` | 同上，`battery_pack_voltage` | 电池电压；单位以实测核对 |
| `system_mode` | `/aima/sm/system_state` 的 `cur_state` | 系统模式，例如 `Ready`、`Business`、`EStop` |
| `system_status` | 同上，`cur_status.value` | `IN_INITIAL` 初始化、`IN_READY` 就绪、`IN_MOVE` 切换中；还有 `IN_ROLLBACK`、`IN_FALLBACK`、`IN_FALLBACK_MOVE`，含义见官方系统状态页 |
| `alert_codes` | `/aima/hds/alert_code_list` 的 `code` | 当前的故障码，每秒 20 次；含义查官方故障码页 |
| `warnings` | 由边缘代理判断 | `BATTERY_BELOW_START_LEVEL`：电量不高于 50%；`ESTOP`：处于急停 |

## 6. 动作怎么对应

以后的测试阶段用，**现在的程序不会执行这些动作**。每条的来源和返回码见 [`x2-remote-guide.binding.json`](https://github.com/OUSIF-ose/ousif-connector-core/blob/main/adapters/agibot/bindings/x2-remote-guide.binding.json)。

| OUSIF 动作 | 官方接口 | 执行前的状态 | 说明 |
| --- | --- | --- | --- |
| `speech.play` | 服务 `PlayTts` | — | 平台播报用 `INTERACTION_L6` 或更低的优先级，不占用安全和告警播报 |
| `pose.perform` | 服务 `SetMcPresetMotion` | 稳定站立 | 挥手 1002、举手 1001、鞠躬 3001 等。返回 0 只表示受理，完成与否要另外查询 |
| `guide.start`、`pause`、`resume`、`stop` | 话题 `/aima/te/pnc_task_request`，结果看 `/aima/pnc/pnc_task_response` | 已用同一张地图完成重定位；站立或行走模式 | 只有选装了导航的 Ultra 才有 |
| `scene.inspect` | 没有对应接口 | — | 只在模拟场景中使用 |
| `safety.stop` | 没有对应接口 | — | 软件不能触发急停。不要用切换到阻尼或失能模式代替：站着的机器人会失去支撑 |

我们以前的资料写过 X2 使用 HTTP JSON RPC，在官方文档里没有找到依据，已经更正。

## 7. 排查

| 现象 | 先查什么 | 处理 |
| --- | --- | --- |
| `ping` 不通 | 网线是不是插在背部网口，电脑地址是不是 `10.0.1.2`，型号对应的地址有没有写错 | 改正后再试 |
| `ping` 通，但看不到话题 | 两边的 `ROS_DOMAIN_ID` 是否一致；电脑有多块网卡时，ROS 2 是否用了接机器人的那一块 | 按 AimDK 文档设置；改完执行 `ros2 daemon stop` 再查 |
| 同上，电脑开着防火墙 | `sudo ufw status` | 允许来自 `10.0.1.0/24` 的访问：`sudo ufw allow from 10.0.1.0/24` |
| `没有加载 ROS 2 环境` | 当前终端是否执行过两条 `source` | 重新执行 4.1 第 3 步 |
| `找不到消息类型` | AimDK 是否编译成功，版本是否与固件一致 | 换用对应版本，重新编译 |
| 出现 `unread_fields` | 固件版本和 AimDK 版本 | 按 4.4 收集消息定义并提 Issue |
| 有话题但读不到数据 | 订阅方式是不是 `BEST_EFFORT` | 命令行加 `--qos-reliability best_effort`；程序已经这样设置 |
| `alert_codes` 有内容 | 官方故障码页 | 按厂商说明处理，必要时联系售后。没有弄清楚之前不要继续测试 |

## 8. 测试记录

用自检命令测试时，它生成的报告就是测试记录，把报告的文件夹保存好。手工测试时复制这张表，每次测试填一份。

| 项目 | 记录 |
| --- | --- |
| 日期、地点 | |
| 硬件工程师、部署工程师、安全负责人 | |
| 型号（Ultra、焕新版、EDU）、资产编号 | |
| 固件版本、AimDK 版本 | |
| 是否选装导航 | |
| 开机方式、开机时电量 | |
| 电脑地址、机器人地址 | |
| Profile 校验结果 | |
| 三个话题是否都能看到，消息类型 | |
| 读一次：是否成功，有没有 `unread_fields` | |
| 持续上报：开始和结束时间，中断次数 | |
| 电量：控制台、APP | |
| 系统模式：程序、APP | |
| 断线：多少秒显示离线，能否自动恢复 | |
| 停止指令：是否返回 409，机器人是否有动作 | |
| 与本手册不一致的地方 | |
| 结论：阶段 1 通过或不通过，签字 | |

## 9. 官方资料

- [AimDK_X2 官方文档](https://x2-aimdk.agibot.com/zh-cn/latest/index.html)，[规格参数](https://x2-aimdk.agibot.com/en/latest/about_agibot_X2/robot_specifications.html)
- [系统状态](https://x2-aimdk.agibot.com/zh-cn/latest/Interface/system_state/index.html)、[电源](https://x2-aimdk.agibot.com/zh-cn/latest/Interface/hal/pmu.html)、[故障](https://x2-aimdk.agibot.com/zh-cn/latest/Interface/FASM/fault.html)、[预设动作](https://x2-aimdk.agibot.com/zh-cn/latest/Interface/control_mod/preset_motion.html)、[语音](https://x2-aimdk.agibot.com/zh-cn/latest/Interface/interactor/voice.html)、[导航](https://x2-aimdk.agibot.com/zh-cn/latest/Interface/perception/navigation.html)
- [二次开发边界](https://x2-aimdk.agibot.com/zh-cn/latest/end_notes.html)

急停按键和开机条件取自我们之前根据随机指南整理的[操作说明书 V1.2](../X2_D1_CIRCUS_DEMO_MANUAL_V1.2.md)，以随机说明书为准。

<!-- OUSIF-ENGLISH-SECTION -->
## Full English version

[Read the complete English translation](agibot-x2.en.md). The Chinese document is the working source of truth; both language versions must be updated in the same change.
