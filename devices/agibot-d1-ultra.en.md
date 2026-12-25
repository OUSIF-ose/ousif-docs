# AgiBot D1 Ultra manual

> For the D1 Ultra robot dog, read-only: the connector receives its state and sends no motion. The D1 Edu uses the same SDK, but its size and remote controller differ and this manual was not checked against it.
>
> The content comes from AgiBot's official SDK repository (commit `b5fe0a8`) and the official manual 0.2.7, checked on 2026-12-24. **It has not been verified on a physical robot.** In the first test, check every item and fill in the record in section 8.
>
> This is the full English translation of [`agibot-d1-ultra.md`](agibot-d1-ultra.md). The Chinese document is the working source of truth; both language versions must be updated in the same change.

Sections 1–3 are for the hardware engineer, both engineers do section 4 together, and sections 5–7 are for reference.

## 1. Three things to remember

1. **As soon as the program connects, the remote controller loses control**, even if only the state is read.
2. **About 3 seconds after the program disconnects, the robot goes into damping and lies down.** If it is standing at that moment, it goes straight down.
3. So before connecting, the robot must **already lie on the floor**, with nobody within 1 meter.

The fastest stop on the remote controller is `L1+R1` (damping, the robot lies down). The official sample code calls damping a soft emergency stop; the official documents mention no hardware emergency stop.

## 2. Quick facts

| Item | Value |
| --- | --- |
| Weight, size when standing | 16 kg, 630 × 360 × 420 mm (length × width × height) |
| Operating temperature, protection | 0–40 °C, IP54 |
| Battery life, charging | 1–2 hours; about 1 hour from 10 % to 90 % |
| Nominal top speed, rated load | 3.7 m/s, 5 kg |
| Extension ports | 1 × RJ45 (1000 Mbps), 2 × USB-A, 2 × power (12 V, at most 36 W in total; battery output, at most 100 W in total; connector XT30U-M), 1 × SBUS, 1 × UART |
| Wi-Fi hotspot | Robot address `192.168.234.1`; it assigns an address to the computer. Name and password are on the label on the right side or belly |
| Wired port | Robot address `192.168.168.168`; it assigns no address, so the computer needs a fixed one |
| SDK port | `43988` on the computer; do not change it |
| Login | `ssh firefly@192.168.234.1`; the default password is in section 3.4 of the official manual. Change it after the first login |
| Minimum motion-control version | `0.2.6`; from `0.3.4` the remote controller can take control back while the program runs |

Tail light:

| Light | Meaning |
| --- | --- |
| Blue | Started; the remote controller is in control |
| Blue, blinking | Starting. If it keeps blinking, the start failed, often after a change of the wired settings |
| Green | The SDK is in control |
| White | Lab mode, in which stunts are possible. Do not use it for integration tests |
| Yellow, yellow blinking | Battery below 20 %, the SDK cannot be used; below 5 %, charge at once |
| Red, red blinking | Joints too hot, let them cool; system fault, contact AgiBot support |

## 3. Hardware engineer: checks and wiring

### 3.1 Place and handling

1. Choose a level, dry floor and clear at least 1 meter around the robot.
2. Charge to more than 50 %.
3. With the remote controller, try standing up, lying down and damping (`L1+R1`), and make sure that each works. The vendor's user manual decides which buttons to use.

### 3.2 Read the version

Join the Wi-Fi of the robot, log in and run:

```bash
ssh firefly@192.168.234.1
grep -oP 'motion-control_\K[^_]+' /etc/release/*[^rootfs]*.yaml
```

The number it prints (for example `0.2.7`) is the motion-control version. Enter it as `device.firmware_version` in the Device Profile.

- Below `0.2.6`: not supported by the SDK. Ask AgiBot support for an upgrade first.
- `0.2.6` to `0.3.3`: works, but the remote controller cannot be used while the program runs; stop the program first. Upgrading to `0.3.4` or later is recommended.

### 3.3 Choose the connection

| | Wi-Fi, for the first test | Cable, for long-term tests |
| --- | --- | --- |
| Files to change on the robot | 1 | 3 |
| Advantage | Small change, no effect on the remote controller | Stable signal, fixed computer address |
| Risk | The computer address is assigned automatically and may change after reconnecting | If the port has no address when the robot starts, its program may not start and the remote controller does not work |

### 3.4 Set up the Wi-Fi connection

1. Join the hotspot of the robot on the lab computer with automatic addressing.
2. Look up the address of the computer, for example `192.168.234.15`:

   ```bash
   ip -4 addr show | grep 192.168.234
   ```

3. Log in to the robot, make a backup and edit the SDK configuration:

   ```bash
   ssh firefly@192.168.234.1
   sudo cp -n /opt/export/config/sdk_config.yaml /opt/export/config/sdk_config.yaml.ousif-bak
   sudo vim /opt/export/config/sdk_config.yaml
   ```

   Set `target_ip` to the computer address from step 2 and leave `target_port` at `43988`. **Never delete or comment out `target_ip`**, or the motion-control service of the robot does not start by itself.

4. Run `sudo reboot` and wait until the tail light is steady blue.
5. Join the hotspot again and check the computer address once more. If it changed, repeat steps 3 and 4.

### 3.5 Set up the cable connection

To use the cable instead of Wi-Fi, first log in over Wi-Fi and change the three files below, then plug in the cable. Back up each file first with `sudo cp -n FILE FILE.ousif-bak`.

| File | Change |
| --- | --- |
| `/opt/export/config/sdk_config.yaml` | `target_ip: "192.168.168.100"`, the address of the wired card of the computer. The example in section 3.7.2 of the official manual still shows the 234 network; do not copy it |
| `/opt/app_launch/start_motion_control.sh` | Below `export ROBOT_TYPE=P2`, add the line `export SDK_CLIENT_IP="192.168.168.168"` |
| `/etc/systemd/system/robot-launch.service` | In the `[Service]` section, set `Environment="ROBOT_NET_INTERFACES=eth0"`; if the line exists, change its value |

1. Give the wired card of the computer the address `192.168.168.100/24`, see section 1 of [Prepare the lab computer](lab-setup.en.md).
2. Plug in the cable, leave the computer on and restart the robot.
3. From then on, always plug in the cable and switch on the computer before you start the robot.

### 3.6 Restore the original settings

Copy the `.ousif-bak` files back to their places and restart the robot:

```bash
sudo cp -p /opt/export/config/sdk_config.yaml.ousif-bak /opt/export/config/sdk_config.yaml
```

An upgrade of the firmware or the motion-control program overwrites these settings. Set them again after an upgrade and check the versions again.

## 4. First read-only connection

First finish [Prepare the lab computer](lab-setup.en.md); the connector is running.

### 4.1 Install the D1 SDK (deployment engineer)

```bash
sudo apt install -y libpython3.10
sudo install -d -o "$USER" /opt/agibot_D1_Edu-Ultra
git clone https://github.com/AgibotTech/agibot_D1_Edu-Ultra.git /opt/agibot_D1_Edu-Ultra
git -C /opt/agibot_D1_Edu-Ultra checkout b5fe0a8
cd /opt/agibot_D1_Edu-Ultra/lib/zsl-1/$(uname -m)
python3 -c "import mc_sdk_zsl_1_py; print('SDK 可以加载')"
```

`b5fe0a8` is the version that this manual was checked against. The SDK has a library for Python 3.10 only, the version that comes with Ubuntu 22.04. The read-only program does not need the SDK to be compiled. The last command prints “SDK 可以加载” (the SDK can be loaded).

### 4.2 Fill in the configuration and the Profile (together)

Copy the example files as described in section 5 of [Prepare the lab computer](lab-setup.en.md), with the vendor `agibot` and the model `d1-ultra`. The example already has `agibot-d1-ultra` in `interfaces.adapter_id`; do not change it.

| File | Field | Wi-Fi | Cable |
| --- | --- | --- | --- |
| `/etc/ousif/d1-ultra.json` | `d1.local_ip` | The address assigned to the computer, exactly the same as `target_ip` on the robot | `192.168.168.100` |
| `/etc/ousif/d1-ultra.json` | `d1.robot_ip` | `192.168.234.1` | `192.168.168.168` |
| `/etc/ousif/d1-ultra.device-profile.json` | `interfaces.endpoint` | `192.168.234.1` | `192.168.168.168` |

Fill in the rest of the Profile with the [Device Profile guide](profile-guide.en.md) and check it until it prints `PASS`. If the motion-control version is below `0.3.4`, write in `integration.onsite_stop` that the edge agent has to be stopped and that the robot damps and lies down about 3 seconds later.

### 4.3 Read once

The safety lead first confirms each item:

- [ ] The robot lies on a level floor; there are no people or objects within 1 meter
- [ ] The tail light is steady blue and the battery is above 30 %
- [ ] The safety lead holds the remote controller and has just tried damping with `L1+R1`

Then the deployment engineer runs:

```bash
cd /opt/ousif-connector-core
python3 adapters/agibot/edge/d1_readonly.py --config /etc/ousif/d1-ultra.json --robot-is-lying-down --once
```

It prints a block of state, for example `"battery_percent": 76` and `"control_mode_text": "趴下"` (lying). The last line says “核对：状态字段与通用字段表和 Profile 一致”: the state matches the common fields and the Profile. If it fails, it gives the reason; see section 7.

About 3 seconds after the program ends, the safety lead holds `L2+R2+A` to take control back. When the tail light is blue, try standing up and lying down with the remote controller to make sure that the robot is back to normal.

### 4.4 Report for 10 minutes

The self-check is the recommended way. It does this section and, of section 4.5, the disconnection and the stop command in one go, and writes a test report:

```bash
cd /opt/ousif-connector-core
set -a; . deploy/lab.env; set +a
python3 -m ousif_edge verify adapters/agibot/edge/d1_readonly.py --config /etc/ousif/d1-ultra.json \
  --operator zhangsan --operator lisi --place lab-2 -- --robot-is-lying-down
```

The self-check connects to the robot twice. After the single reading it stops and waits for you: take control back as the last paragraph of 4.3 says, make sure that the robot is back to normal, confirm the three items of 4.3 again, then press Enter. When it asks you to disconnect, switch off the Wi-Fi or unplug the cable; when it asks you to connect again, do so. The reader of the D1 Ultra does not reconnect after a disconnection, so coming back online is only recorded. At the end take control back as step 2 of 4.6 says. Battery and attitude are still compared by a person, as section 4.5 says.

Without the self-check, do it by hand as follows. Confirm the three items of 4.3 again, then run:

```bash
cd /opt/ousif-connector-core
set -a; . deploy/lab.env; set +a
python3 adapters/agibot/edge/d1_readonly.py --config /etc/ousif/d1-ultra.json --robot-is-lying-down \
  --record ~/d1-stage1.jsonl
```

The robot must appear on the page “设备与接入” (devices) of the console with the label “真机 · 只读 · 在线” (physical, read-only, online).

### 4.5 Four checks

Do them one after the other while the program runs, and enter the results in section 8.

| Check | How | Expected |
| --- | --- | --- |
| Battery | Compare the console with the remote controller or the battery light | At most 5 percentage points apart |
| Attitude | Let the robot lie on a board. From outside, raise the left side of the board by about 5 cm and put it down; then raise the tail end. Keep your hands away from the legs. The first command below shows the values | The first number grows when the left side is raised, the second when the tail is raised |
| Disconnection | Leave the Wi-Fi or unplug the cable, wait 20 seconds, connect again | The program reports that it cannot read the device and the console shows “离线” (offline); after reconnecting it is online again. If that takes longer than 1 minute, stop and start the program, and write it down |
| Stop command | Run the second command below in another terminal | It shows `HTTP 409` and the robot does not move at all |

```bash
# Live attitude: roll, pitch, yaw in rad
tail -f ~/d1-stage1.jsonl | python3 -u -c "import sys, json; [print(json.loads(line)['payload']['rpy_rad']) for line in sys.stdin]"
```

```bash
# The stop command must be refused; use the device_id of your Profile
cd /opt/ousif-connector-core
set -a; . deploy/lab.env; set +a
curl -s -w "\nHTTP %{http_code}\n" -H "X-API-Key: $OUSIF_API_KEY" -H "Content-Type: application/json" \
  -d '{"device_id":"d1-ultra-lab-01","action":"safety.stop","issuer":"operator"}' \
  http://127.0.0.1:18080/connector/v1/demo/tasks
```

### 4.6 Finish

1. The deployment engineer stops the program with Ctrl+C.
2. About 3 seconds later the safety lead holds `L2+R2+A` to take control back and checks that the tail light is blue and the remote controller works.
3. If no more tests follow, restore the settings on the robot as described in 3.6.
4. Store `~/d1-stage1.jsonl`, the Profile that was used and the test record.

## 5. State mapping

Names and units are the same for every vendor, see [Common state fields](state-fields.en.md).

| Reported field | Official function | Meaning |
| --- | --- | --- |
| `battery_percent` | `getBatteryPower()` | Battery, 0–100 |
| `control_mode`, `control_mode_text` | `getCurrentCtrlmode()` | 0 lying (damping), 1 standing, 10 lying (motors free), 18 moving, 21 performing an action, 51 lying. It is the last state that was executed and does not change back by itself after an action |
| `rpy_rad` | `getRPY()` | Roll, pitch, yaw in rad |
| `body_velocity_m_s` | `getBodyVelocity()` | Velocity forward, left, up in m/s |
| `position_m` | `getPosition()` | Position in m; the origin is where the robot was switched on |
| `warnings` | Decided by the edge agent | `LOW_BATTERY`: battery at 20 % or less; `NOT_LYING_DOWN`: the robot is not lying |

The coordinate system is right-handed: X forward, Y left, Z up.

## 6. Action mapping

For later test stages. **The current program does not perform these actions.** Sources and return codes are in [`d1-highlevel.binding.json`](https://github.com/OUSIF-ose/ousif-connector-core/blob/main/adapters/agibot/bindings/d1-highlevel.binding.json).

| OUSIF action | Official function | State before | Notes |
| --- | --- | --- | --- |
| `robot.stand` | `standUp()` | Damping. From the crouched position call `passive()` first | Not directly from motion |
| `robot.lie` | `lieDown()` | Standing | Crouched, joints locked |
| `robot.stop` | `move(0, 0, 0)` | Standing or moving | Stops moving and stays standing |
| `safety.stop` | `passive()` | Any | Damps and lies down; a soft emergency stop, not a hardware one |
| Slow motion | `move(vx, vy, yaw_rate)` | Standing | Send 20–50 times per second. OUSIF limits: 1.0 m/s forward and backward, 0.5 with people around; no sideways motion; 0.5 rad/s turning |
| Mapping, navigation, geofence, automatic charging | None | — | The official manual has no such interfaces, and no ROS interface |

## 7. Troubleshooting

| Symptom | Check first | What to do |
| --- | --- | --- |
| `SDK 没有连上机器狗` (no SDK connection); the SDK prints `connect time out` | Is `target_ip` on the robot exactly the same as `local_ip` in the configuration, and was the robot restarted after the change? | Make them equal and restart the robot. With a cable, also check `SDK_CLIENT_IP` |
| Both are right, still no connection | Run `sudo lsof -i -P -n -c mc_ctrl \| grep 43997` on the robot | No output means that the motion-control program is not bound to the network card; with a cable, check the third file of 3.5 |
| `加载不了 D1 SDK` (cannot load the SDK) and `libpython3.10.so.1.0` | Is `libpython3.10` installed? | `sudo apt install libpython3.10` |
| `加载不了 D1 SDK` and a Python version other than 3.10 | Is this Ubuntu 22.04? | Use the `python3` of Ubuntu 22.04 |
| The blue light keeps blinking and the remote controller does not react | Were the wired settings changed, and was the cable plugged in at the start? | Plug in the cable, switch on the computer and restart. If that fails, log in over Wi-Fi and restore the three files as in 3.6 |
| The robot does "push-ups" when told to stand up | Does the address in `SDK_CLIENT_IP` exist? | Correct or delete that line and restart |
| `L2+R2+A` does not return control | Is the motion-control version below `0.3.4`? | Stop the program with Ctrl+C first, then try again |
| The program loses the connection while running | Is the tail light yellow? | The SDK disconnects by itself on a low battery; charge first |
| The robot behaves strangely | Do not switch it off; get the logs first | `scp -r firefly@192.168.234.1:/home/firefly/tmp/log ./d1-log`. The logs are cleaned at the next start |

## 8. Test record

When the self-check is used, the report that it writes is the test record: keep its folder, and add the attitude check. For a test by hand, copy this table and fill in one for every test.

| Item | Record |
| --- | --- |
| Date, place | |
| Hardware engineer, deployment engineer, safety lead | |
| Model, asset number | |
| Motion-control version, SDK commit | |
| Connection, computer address, robot address | |
| Result of the Profile check | |
| Read once: successful? battery and mode | |
| Control taken back: successful? seconds, color of the tail light | |
| Continuous report: start, end, number of interruptions | |
| Battery: console, remote controller | |
| Attitude: roll and pitch correct? | |
| Position change during 10 minutes without motion (m) | |
| Disconnection: seconds until offline; did it recover by itself? | |
| Stop command: 409? did the robot move? | |
| Differences from this manual | |
| Result: stage 1 passed or not; signatures | |

## 9. Official documents and known misprints

- Repository: [AgibotTech/agibot_D1_Edu-Ultra](https://github.com/AgibotTech/agibot_D1_Edu-Ultra)
- Web manual: [agibottech.github.io/agibot_D1_Edu-Ultra](https://agibottech.github.io/agibot_D1_Edu-Ultra/)

| The official manual says | Correct | Evidence |
| --- | --- | --- |
| `checkConnection()` | `checkConnect()` | Function name in the header and the library |
| `standUP()` | `standUp()` | Function name in the header and the library |
| 3.7.2, cable example `target_ip: "192.168.234.xx"` | `192.168.168.xx` | Network table in 3.3 |
| 5.5, example with `local_ip` and `dog_ip` swapped | Computer address first, then the port and the robot address | Parameters in 4.1.1 |
