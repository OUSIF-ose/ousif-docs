# 智元 D1 Ultra 接入手册

> 适用于 D1 Ultra 机器狗，只读接入：连接器接收状态，不发送任何动作。D1 Edu 使用同一套 SDK，但尺寸和遥控器不同，本手册没有核对。
>
> 内容取自智元官方 SDK 仓库（提交 `b5fe0a8`）和官方手册 0.2.7，核对日期 2026-12-24。**还没有在真机上验证。** 第一次测试时请逐项核对，并填写第 8 节的记录。

第 1–3 节写给硬件工程师，第 4 节两位工程师一起做，第 5–7 节随时查阅。

## 1. 先记住三件事

1. **程序一连上，遥控器就失去控制权**，即使只读状态也一样。
2. **程序一断开，约 3 秒后机器狗会进入阻尼并趴下。** 站着的时候断开，它会直接往下趴。
3. 所以连接前，机器狗必须**已经趴在地上**，周围 1 米没有人。

遥控器上最快的停止方法是 `L1+R1`（阻尼，趴下）。官方示例代码把阻尼叫作软急停，官方资料里没有提到硬件急停。

## 2. 设备速查

| 项目 | 内容 |
| --- | --- |
| 重量、站立尺寸 | 16 kg，630 × 360 × 420 mm（长 × 宽 × 高） |
| 工作温度、防护等级 | 0–40 °C，IP54 |
| 续航、充电 | 1–2 小时；从 10% 充到 90% 约 1 小时 |
| 标称最大速度、额定负载 | 3.7 m/s，5 kg |
| 扩展接口 | RJ45 千兆网口 1 个，USB-A 2 个，电源口 2 个（12 V 总功率 ≤ 36 W，电池直出总功率 ≤ 100 W，插头 XT30U-M），SBUS 1 个，UART 1 个 |
| Wi-Fi 热点 | 机器狗地址 `192.168.234.1`，自动给电脑分配地址；热点名称和密码在机身右侧或腹部的标签上 |
| 有线网口 | 机器狗地址 `192.168.168.168`，不会自动分配地址，电脑要设固定地址 |
| SDK 端口 | 电脑一侧 `43988`，不要修改 |
| 登录 | `ssh firefly@192.168.234.1`；默认密码见官方手册 3.4，首次登录后请修改 |
| 最低运控版本 | `0.2.6`；`0.3.4` 起，程序运行时也能用遥控器取回控制权 |

尾灯：

| 灯光 | 含义 |
| --- | --- |
| 蓝色常亮 | 开机完成，遥控器控制 |
| 蓝色闪烁 | 正在开机；一直闪表示启动失败，多见于改了有线设置之后 |
| 绿色常亮 | SDK 控制 |
| 白色常亮 | 实验室模式，可以做特技动作。接入测试时不要用这个模式 |
| 黄色常亮、闪烁 | 电量低于 20%，不能用 SDK；低于 5%，马上充电 |
| 红色常亮、闪烁 | 关节过热，需要冷却；系统异常，联系售后 |

## 3. 硬件工程师：检查和接线

### 3.1 场地和操作

1. 选平整、干燥的地面，清空周围至少 1 米。
2. 充电到 50% 以上。
3. 用遥控器依次试一遍站立、趴下和阻尼（`L1+R1`），确认都有反应。按键以随机说明书为准。

### 3.2 查版本

连上机器狗的 Wi-Fi，登录后执行：

```bash
ssh firefly@192.168.234.1
grep -oP 'motion-control_\K[^_]+' /etc/release/*[^rootfs]*.yaml
```

输出的版本号（例如 `0.2.7`）是运控版本，填进设备 Profile 的 `device.firmware_version`。

- 低于 `0.2.6`：SDK 不支持，先联系售后升级。
- `0.2.6` 到 `0.3.3`：能用，但程序运行时遥控器不能用，要先停程序。建议先升级到 `0.3.4` 以上。

### 3.3 选连接方式

| | Wi-Fi，第一次测试用 | 有线，长期测试用 |
| --- | --- | --- |
| 要改机器狗上的文件 | 1 个 | 3 个 |
| 好处 | 改动少，不影响遥控器 | 信号稳定，电脑地址固定 |
| 风险 | 电脑地址是自动分配的，重新连接后可能变 | 开机时网口没有地址，机器狗的程序可能起不来，遥控器也不能用 |

### 3.4 设置 Wi-Fi 连接

1. 实验室电脑连上机器狗的热点，地址用自动获取。
2. 查电脑分到的地址，例如 `192.168.234.15`：

   ```bash
   ip -4 addr show | grep 192.168.234
   ```

3. 登录机器狗，备份后修改 SDK 配置：

   ```bash
   ssh firefly@192.168.234.1
   sudo cp -n /opt/export/config/sdk_config.yaml /opt/export/config/sdk_config.yaml.ousif-bak
   sudo vim /opt/export/config/sdk_config.yaml
   ```

   `target_ip` 改成第 2 步的电脑地址，`target_port` 保持 `43988`。**不要删除或注释掉 `target_ip`**，否则机器狗的运控服务不能自动启动。

4. 执行 `sudo reboot`，等尾灯变成蓝色常亮。
5. 电脑重新连上热点，再查一次地址。地址变了，就重做第 3、4 步。

### 3.5 设置有线连接

用有线代替 Wi-Fi 时，先通过 Wi-Fi 登录改好下面 3 个文件，再插网线。每个文件都先用 `sudo cp -n 原文件 原文件.ousif-bak` 备份。

| 文件 | 改什么 |
| --- | --- |
| `/opt/export/config/sdk_config.yaml` | `target_ip: "192.168.168.100"`，即电脑有线网卡的地址。官方手册 3.7.2 的例子仍写着 234 网段，不要照抄 |
| `/opt/app_launch/start_motion_control.sh` | 在 `export ROBOT_TYPE=P2` 下面加一行 `export SDK_CLIENT_IP="192.168.168.168"` |
| `/etc/systemd/system/robot-launch.service` | `[Service]` 段里写 `Environment="ROBOT_NET_INTERFACES=eth0"`；已经有这一行就改它的值 |

1. 电脑有线网卡设为 `192.168.168.100/24`，方法见[实验室电脑准备](lab-setup.md)第 1 节。
2. 插好网线，电脑保持开机，再重启机器狗。
3. 以后每次开机狗之前，都要先插好网线、打开电脑。

### 3.6 恢复原样

把 `.ousif-bak` 文件复制回原来的位置，再重启机器狗：

```bash
sudo cp -p /opt/export/config/sdk_config.yaml.ousif-bak /opt/export/config/sdk_config.yaml
```

固件或运控程序升级会覆盖这些设置，升级后要重新设置，并重新核对版本。

## 4. 第一次只读连接

先做完[实验室电脑准备](lab-setup.md)，连接器已经启动。

### 4.1 安装 D1 SDK（部署工程师）

```bash
sudo apt install -y libpython3.10
sudo install -d -o "$USER" /opt/agibot_D1_Edu-Ultra
git clone https://github.com/AgibotTech/agibot_D1_Edu-Ultra.git /opt/agibot_D1_Edu-Ultra
git -C /opt/agibot_D1_Edu-Ultra checkout b5fe0a8
cd /opt/agibot_D1_Edu-Ultra/lib/zsl-1/$(uname -m)
python3 -c "import mc_sdk_zsl_1_py; print('SDK 可以加载')"
```

`b5fe0a8` 是本手册核对过的版本。SDK 只提供 Python 3.10 的库，也就是 Ubuntu 22.04 自带的版本；只读程序不需要编译 SDK。

### 4.2 填配置和 Profile（两人一起）

按[实验室电脑准备](lab-setup.md)第 5 节复制示例文件，厂商写 `agibot`，型号写 `d1-ultra`。`interfaces.adapter_id` 示例里已经写成 `agibot-d1-ultra`，不要改。

| 文件 | 字段 | Wi-Fi | 有线 |
| --- | --- | --- | --- |
| `/etc/ousif/d1-ultra.json` | `d1.local_ip` | 电脑分到的地址，与机器狗上的 `target_ip` 完全相同 | `192.168.168.100` |
| `/etc/ousif/d1-ultra.json` | `d1.robot_ip` | `192.168.234.1` | `192.168.168.168` |
| `/etc/ousif/d1-ultra.device-profile.json` | `interfaces.endpoint` | `192.168.234.1` | `192.168.168.168` |

Profile 其余字段按[设备 Profile 填写指南](profile-guide.md)填写，并校验到显示 `PASS`。运控版本低于 `0.3.4` 时，`integration.onsite_stop` 改写为“停止边缘代理程序，约 3 秒后机器狗自动阻尼趴下”。

### 4.3 读一次

安全负责人先逐项确认：

- [ ] 机器狗趴在平整地面上，周围 1 米没有人和杂物
- [ ] 尾灯蓝色常亮，电量高于 30%
- [ ] 遥控器在安全负责人手里，刚刚试过阻尼 `L1+R1`

然后由部署工程师执行：

```bash
cd /opt/ousif-connector-core
python3 adapters/agibot/edge/d1_readonly.py --config /etc/ousif/d1-ultra.json --robot-is-lying-down --once
```

正常时会打印一段状态，例如 `"battery_percent": 76`、`"control_mode_text": "趴下"`，最后一行是“核对：状态字段与通用字段表和 Profile 一致”。出错时会写明原因，对照第 7 节处理。

程序结束后等约 3 秒，安全负责人长按 `L2+R2+A` 取回控制权。尾灯变蓝后，用遥控器试一次站立和趴下，确认机器狗恢复正常。

### 4.4 持续上报 10 分钟

推荐用自检命令。它一次做完本节和 4.5 节里断线、停止指令两项检查，并生成测试报告：

```bash
cd /opt/ousif-connector-core
set -a; . deploy/lab.env; set +a
python3 -m ousif_edge verify adapters/agibot/edge/d1_readonly.py --config /etc/ousif/d1-ultra.json \
  --operator zhangsan --operator lisi --place lab-2 -- --robot-is-lying-down
```

自检会连接机器狗两次。读完一次以后它停下来等你：这时照 4.3 最后一段取回控制权，确认机器狗正常，再次确认 4.3 的三项，然后按回车。它提示断开时，断开 Wi-Fi 或拔掉网线；提示接回时再接上。D1 Ultra 的读取程序断线后不自动重连，所以“接回后恢复在线”只作记录。结束以后照 4.6 的第 2 步取回控制权。电量和姿态方向两项仍然要人对照着看，做法在 4.5 节。

不用自检命令时按下面的手工做法。再次确认 4.3 的三项，然后执行：

```bash
cd /opt/ousif-connector-core
set -a; . deploy/lab.env; set +a
python3 adapters/agibot/edge/d1_readonly.py --config /etc/ousif/d1-ultra.json --robot-is-lying-down \
  --record ~/d1-stage1.jsonl
```

控制台“设备与接入”页应出现这台机器狗，标签是“真机 · 只读 · 在线”。

### 4.5 四项检查

程序运行时依次做，结果填进第 8 节。

| 检查 | 做法 | 应该看到 |
| --- | --- | --- |
| 电量 | 对比控制台和遥控器（或电池指示灯）的电量 | 相差不超过 5 个百分点 |
| 姿态方向 | 让机器狗趴在一块平板上，从外侧把平板左边抬高约 5 cm，再放平；然后抬高尾部一侧。手不要靠近腿。数值用下面第一条命令看 | 抬高左边时第 1 个数变大；抬高尾部时第 2 个数变大 |
| 断线 | 断开 Wi-Fi 或拔掉网线，等 20 秒，再接回去 | 程序提示读不到设备，控制台变成“离线”；接回后恢复“在线”。1 分钟内没有恢复，就停止程序、重新运行，并记下来 |
| 停止指令 | 另开一个终端执行下面第二条命令 | 显示 `HTTP 409`，机器狗没有任何动作 |

```bash
# 实时看姿态：横滚、俯仰、偏航，单位 rad
tail -f ~/d1-stage1.jsonl | python3 -u -c "import sys, json; [print(json.loads(line)['payload']['rpy_rad']) for line in sys.stdin]"
```

```bash
# 停止指令必须被拒绝；device_id 换成你在 Profile 里填的编号
cd /opt/ousif-connector-core
set -a; . deploy/lab.env; set +a
curl -s -w "\nHTTP %{http_code}\n" -H "X-API-Key: $OUSIF_API_KEY" -H "Content-Type: application/json" \
  -d '{"device_id":"d1-ultra-lab-01","action":"safety.stop","issuer":"operator"}' \
  http://127.0.0.1:18080/connector/v1/demo/tasks
```

### 4.6 结束

1. 部署工程师按 Ctrl+C 停止程序。
2. 等约 3 秒，安全负责人长按 `L2+R2+A` 取回控制权，确认尾灯变蓝、遥控正常。
3. 不再测试时，按 3.6 恢复机器狗上的设置。
4. 保存 `~/d1-stage1.jsonl`、当时用的 Profile 和测试记录。

## 5. 状态怎么对应

名称和单位对所有厂商相同，见[通用状态字段](state-fields.md)。

| 上报字段 | 官方函数 | 含义 |
| --- | --- | --- |
| `battery_percent` | `getBatteryPower()` | 电量，0–100 |
| `control_mode`、`control_mode_text` | `getCurrentCtrlmode()` | 0 趴下（阻尼）、1 站立、10 趴下（电机自由）、18 移动、21 动作、51 趴下。它是最后一次执行的状态，动作做完后不会自己变回来 |
| `rpy_rad` | `getRPY()` | 横滚、俯仰、偏航，单位 rad |
| `body_velocity_m_s` | `getBodyVelocity()` | 前后、左右、上下速度，单位 m/s |
| `position_m` | `getPosition()` | 位置，单位 m，以开机时的位置为原点 |
| `warnings` | 由边缘代理判断 | `LOW_BATTERY`：电量不高于 20%；`NOT_LYING_DOWN`：不是趴下状态 |

坐标系是右手系：X 向前，Y 向左，Z 向上。

## 6. 动作怎么对应

以后的测试阶段用，**现在的程序不会执行这些动作**。每条的来源和返回码见 [`d1-highlevel.binding.json`](https://github.com/OUSIF-ose/ousif-connector-core/blob/main/adapters/agibot/bindings/d1-highlevel.binding.json)。

| OUSIF 动作 | 官方函数 | 执行前的状态 | 说明 |
| --- | --- | --- | --- |
| `robot.stand` | `standUp()` | 阻尼。匍匐时要先调用 `passive()` | 移动中不能直接调用 |
| `robot.lie` | `lieDown()` | 站立 | 匍匐，关节锁定 |
| `robot.stop` | `move(0, 0, 0)` | 站立或移动 | 停止移动，保持站立 |
| `safety.stop` | `passive()` | 任何状态 | 阻尼趴下，是软急停，不是硬件急停 |
| 低速移动 | `move(vx, vy, yaw_rate)` | 站立 | 每秒发 20–50 次。OUSIF 限制前后 1.0 m/s 以内，有人时 0.5；不横移；转向 0.5 rad/s 以内 |
| 建图、导航、围栏、自动回充 | 没有对应函数 | — | 官方手册没有这些接口，也没有 ROS 接口 |

## 7. 排查

| 现象 | 先查什么 | 处理 |
| --- | --- | --- |
| `SDK 没有连上机器狗`，SDK 打印 `connect time out` | 机器狗上的 `target_ip` 与配置里的 `local_ip` 是否完全相同，改完有没有重启 | 改成一致并重启机器狗。有线时再查 `SDK_CLIENT_IP` |
| 上一条都对，仍然连不上 | 在机器狗上执行 `sudo lsof -i -P -n -c mc_ctrl \| grep 43997` | 没有输出，表示运控程序没有绑定到网卡；有线时按 3.5 检查第 3 个文件 |
| `加载不了 D1 SDK`，提到 `libpython3.10.so.1.0` | 是否安装了 `libpython3.10` | `sudo apt install libpython3.10` |
| `加载不了 D1 SDK`，提示当前不是 3.10 | 系统是不是 Ubuntu 22.04 | 换用 Ubuntu 22.04 自带的 `python3` |
| 蓝灯一直闪，遥控器没反应 | 是不是改过有线设置，开机时网线有没有插好 | 插好网线、打开电脑后重启；还不行就用 Wi-Fi 登录，按 3.6 恢复三个文件 |
| 遥控器让它站立，它原地“做俯卧撑” | `SDK_CLIENT_IP` 写的地址是否存在 | 改正或删掉这一行后重启 |
| 长按 `L2+R2+A` 没有取回控制权 | 运控版本是否低于 `0.3.4` | 先按 Ctrl+C 停止程序，再试 |
| 程序运行中突然断开 | 尾灯是不是黄色 | 电量低时 SDK 会自动断开，先充电 |
| 机器狗动作异常 | 不要关机，先取日志 | `scp -r firefly@192.168.234.1:/home/firefly/tmp/log ./d1-log`。重新开机后日志会被清理 |

## 8. 测试记录

用自检命令测试时，它生成的报告就是测试记录，把报告的文件夹保存好，并补上姿态方向一项。手工测试时复制这张表，每次测试填一份。

| 项目 | 记录 |
| --- | --- |
| 日期、地点 | |
| 硬件工程师、部署工程师、安全负责人 | |
| 型号、资产编号 | |
| 运控版本、SDK 提交号 | |
| 连接方式、电脑地址、机器狗地址 | |
| Profile 校验结果 | |
| 读一次：是否成功，电量和模式 | |
| 取回控制权：是否成功，用了几秒，尾灯颜色 | |
| 持续上报：开始和结束时间，中断次数 | |
| 电量：控制台、遥控器 | |
| 姿态方向：横滚、俯仰是否正确 | |
| 静止 10 分钟的位置变化（m） | |
| 断线：多少秒显示离线，能否自动恢复 | |
| 停止指令：是否返回 409，机器狗是否有动作 | |
| 与本手册不一致的地方 | |
| 结论：阶段 1 通过或不通过，签字 | |

## 9. 官方资料和已知笔误

- 仓库：[AgibotTech/agibot_D1_Edu-Ultra](https://github.com/AgibotTech/agibot_D1_Edu-Ultra)
- 网页手册：[agibottech.github.io/agibot_D1_Edu-Ultra](https://agibottech.github.io/agibot_D1_Edu-Ultra/)

| 官方手册写的 | 实际应为 | 依据 |
| --- | --- | --- |
| `checkConnection()` | `checkConnect()` | 头文件和动态库里的函数名 |
| `standUP()` | `standUp()` | 头文件和动态库里的函数名 |
| 3.7.2 有线示例 `target_ip: "192.168.234.xx"` | `192.168.168.xx` | 3.3 的网段表 |
| 5.5 示例把 `local_ip` 和 `dog_ip` 写反 | 先写电脑地址，再写端口和机器狗地址 | 4.1.1 的参数说明 |

<!-- OUSIF-ENGLISH-SECTION -->
## Full English version

[Read the complete English translation](agibot-d1-ultra.en.md). The Chinese document is the working source of truth; both language versions must be updated in the same change.
