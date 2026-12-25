# AgiBot Lingxi X2 manual

> For the Lingxi X2 Ultra (first and new version) and the X2 EDU, read-only: the connector receives the state and sends no motion.
>
> The content comes from AgiBot's official AimDK_X2 1.1.0 documentation, checked on 2026-12-24. **It has not been verified on a physical robot.** In the first test, check every item and fill in the record in section 8.
>
> This is the full English translation of [`agibot-x2.md`](agibot-x2.md). The Chinese document is the working source of truth; both language versions must be updated in the same change.

Sections 1–3 are for the hardware engineer, both engineers do section 4 together, and sections 5–7 are for reference.

## 1. Four things to remember

1. **The emergency stop cuts the power of all joints and the robot collapses.** Use a protection frame or a hoist when you rehearse it and at the first start.
2. **Never run your own programs on the motion-control unit PC1 (`10.0.1.40`).** AgiBot forbids it.
3. **Never connect the robot network to the internet** or to a complex public network.
4. The read-only program only subscribes to 3 state topics. It publishes nothing and calls no service, so the remote controller and the app keep control.

AgiBot ends its technical support if its usage limits are not respected.

## 2. Quick facts

| Item | X2 Ultra, new version | X2 EDU |
| --- | --- | --- |
| Height, weight | About 1.31 m, about 39 kg | About 1.31 m, about 33 kg |
| Nominal top speed | 1.8 m/s; at most 0.8 m/s in daily use | Same |
| Battery life, charging | About 2 hours of walking at 0.5 m/s; at most 1.5 hours to charge | Same |
| Operating temperature | -10–40 °C | Same |
| Development unit | PC2 (Orin NX), `10.0.1.41` | None; use an external computer |
| Address seen from the lab computer | Cable `10.0.1.41` | Cable `10.0.1.40`; Wi-Fi `192.168.88.88` |
| Wired ports | 2 | 1 |
| Navigation and perception interfaces | Yes; navigation is optional | Not supported |
| Interfaces | ROS 2 services and topics | Same, with fewer modes |
| Runtime | Ubuntu 22.04, ROS 2 Humble, AimDK_X2 | Same |

**The AimDK version must be the same as the firmware version of the robot.** AgiBot support provides the login; never write it into a file.

## 3. Hardware engineer: checks and wiring

### 3.1 Place and people

1. Choose a hard, level floor without a slope and clear at least 1 meter around the robot.
2. Prepare a protection frame, a hoist, or a chair with a backrest and a seat height of 35–40 cm, depending on how you start the robot.
3. Operators have been trained by the vendor. The first test needs at least two people on site, one of them only to watch the robot.
4. Switch the robot off for charging, and do not use the remote controller or the app while it charges.

### 3.2 Record model and versions

1. Find out whether it is an Ultra, a new version or an EDU, and enter that as `device.model`. Their computing units and interfaces differ, so "X2" is not enough.
2. Find the firmware version in the vendor app, on the delivery note or through support, and enter it as `device.firmware_version`.
3. Ask whether navigation was ordered. Later test stages need to know.

### 3.3 Start

Follow the vendor's guide that came with the robot. Only the conditions are listed here:

- Battery above 50 %.
- There are three official ways to start: hoisted, lying and seated. Use only the one you were trained for.
- The robot initializes for about 1 minute after the start. Do not touch it or move its joints.
- When it is stable, try one stop with the remote controller and one with the app.

### 3.4 Wiring

1. Connect the **rear network port** of the robot to the separate network card of the lab computer. Wireless is for occasional debugging only.
2. Give this network card the fixed address `10.0.1.2` with the mask `255.255.255.0`, see section 1 of [Prepare the lab computer](lab-setup.en.md).
3. Check it from the lab computer, with `10.0.1.41` for the Ultra and `10.0.1.40` for the EDU:

   ```bash
   ping -c 4 10.0.1.41
   ```

### 3.5 How to stop it on site

| Order | Method | Result |
| --- | --- | --- |
| 1 | Pause in the phone app | The current task stops |
| 2 | Take over with the remote controller | The operator is in control |
| 3 | Emergency stop `L1+R1+Create (创建键)` | All joints lose power and the robot collapses. Only in an emergency; secure the protection frame first |

The vendor's user manual decides which buttons to use. Write the method that you really rehearsed into `integration.onsite_stop` of the Profile. Software cannot trigger the emergency stop; the official documentation says that the SDK has no such function.

## 4. First read-only connection

First finish [Prepare the lab computer](lab-setup.en.md); the connector is running.

### 4.1 Install ROS 2 and AimDK (deployment engineer)

1. Install Humble on Ubuntu 22.04 with the [official ROS 2 steps](https://docs.ros.org/en/humble/Installation.html).
2. Get the AimDK_X2 that matches the firmware from the vendor and build it as its [documentation](https://x2-aimdk.agibot.com/zh-cn/latest/index.html) says. The read-only program uses only its message definitions.
3. Load both environments in every new terminal. Replace `/opt/aimdk` with your AimDK workspace:

   ```bash
   source /opt/ros/humble/setup.bash
   source /opt/aimdk/install/setup.bash
   ```

The program runs on the lab computer and is not installed in the robot. From version 1.2.0, AgiBot requires programs on the robot to run in a container; this does not apply to programs on an external computer.

### 4.2 Make sure that the topics are visible

```bash
ros2 topic list | grep -E "/aima/(hal/pmu/state|sm/system_state|hds/alert_code_list)"
ros2 topic echo --once --qos-reliability best_effort /aima/hal/pmu/state
```

The first command must list three topics and the second must print battery data. If not, go to section 7 before you continue.

### 4.3 Fill in the configuration and the Profile (together)

Copy the example files as described in section 5 of [Prepare the lab computer](lab-setup.en.md), with the vendor `agibot` and the model `x2-ultra`. `/etc/ousif/x2-ultra.json` usually needs no change. Fill in and check `/etc/ousif/x2-ultra.device-profile.json` with the [Device Profile guide](profile-guide.en.md); the example already has `agibot-aimrt` in `interfaces.adapter_id`, do not change it. For the X2 EDU, change these fields:

| Field | X2 Ultra | X2 EDU |
| --- | --- | --- |
| `device.device_id` | `x2-ultra-lab-01` | `x2-edu-lab-01` |
| `device.model` | `Lingxi X2 Ultra` | `Lingxi X2 EDU` |
| `interfaces.endpoint` | `10.0.1.41` | `10.0.1.40` |

### 4.4 Read once

```bash
cd /opt/ousif-connector-core
python3 adapters/agibot/edge/x2_readonly.py --config /etc/ousif/x2-ultra.json --once
```

It prints `battery_percent`, `battery_temperature_c`, `system_mode`, `system_status` and `alert_codes`. At the end it remarks that the Profile does not declare `battery_voltage_v`. That is intended, because the unit of the voltage has not been confirmed on a robot yet; you can ignore it.

If `unread_fields` appears, the messages of this robot differ from the official documentation. The program does not guess; it only lists the fields it could not read. Run the commands below and [open an issue](https://github.com/OUSIF-ose/ousif-docs/issues/new) with the output and the firmware version:

```bash
ros2 topic type /aima/sm/system_state | xargs ros2 interface show
ros2 topic type /aima/hal/pmu/state | xargs ros2 interface show
```

### 4.5 Report for 10 minutes

The self-check is the recommended way. It does this section and, of section 4.6, the disconnection and the stop command in one go, and writes a test report. Unplug the cable when it asks you to disconnect and plug it in when it asks you to connect again; battery and system mode are still compared by a person, as section 4.6 says:

```bash
cd /opt/ousif-connector-core
set -a; . deploy/lab.env; set +a
python3 -m ousif_edge verify adapters/agibot/edge/x2_readonly.py --config /etc/ousif/x2-ultra.json \
  --operator zhangsan --operator lisi --place lab-2
```

Without the self-check, do it by hand as follows:

```bash
cd /opt/ousif-connector-core
set -a; . deploy/lab.env; set +a
python3 adapters/agibot/edge/x2_readonly.py --config /etc/ousif/x2-ultra.json --record ~/x2-stage1.jsonl
```

The robot must appear on the page “设备与接入” (devices) of the console with the label “真机 · 只读 · 在线” (physical, read-only, online).

### 4.6 Four checks

Do them one after the other while the program runs, and enter the results in section 8.

| Check | How | Expected |
| --- | --- | --- |
| Battery | Compare the console with the vendor app | At most 5 percentage points apart |
| System mode | Read “整机模式” (system mode) and “整机状态” (system status) under “真机状态” in the console | Same as in the app; the system status is `IN_READY` when nothing happens |
| Disconnection | Unplug the cable, wait 20 seconds, plug it in again | The program reports no state for more than 3 seconds and the console shows “离线” (offline); after reconnecting it is online again. If that takes longer than 1 minute, stop and start the program, and write it down |
| Stop command | Run the command below in another terminal | It shows `HTTP 409` and the robot does not move at all |

```bash
# The stop command must be refused; use the device_id of your Profile
cd /opt/ousif-connector-core
set -a; . deploy/lab.env; set +a
curl -s -w "\nHTTP %{http_code}\n" -H "X-API-Key: $OUSIF_API_KEY" -H "Content-Type: application/json" \
  -d '{"device_id":"x2-ultra-lab-01","action":"safety.stop","issuer":"operator"}' \
  http://127.0.0.1:18080/connector/v1/demo/tasks
```

Stop the program with Ctrl+C; that does not affect the robot. Store `~/x2-stage1.jsonl`, the Profile that was used and the test record.

### 4.7 Start automatically (optional)

Do this only after manual runs are stable. The example is [`ousif-edge-x2.service.example`](https://github.com/OUSIF-ose/ousif-connector-core/blob/main/adapters/agibot/edge/systemd/ousif-edge-x2.service.example).

```bash
sudo useradd --system --create-home ousif       # ROS 2 writes its logs to the home directory
cd /opt/ousif-connector-core
sudo install -m 600 deploy/lab.env /etc/ousif/edge.env
sudo cp adapters/agibot/edge/systemd/ousif-edge-x2.service.example /etc/systemd/system/ousif-edge-x2.service
sudo vim /etc/systemd/system/ousif-edge-x2.service      # replace /opt/aimdk with your AimDK workspace
sudo systemctl daemon-reload
sudo systemctl enable --now ousif-edge-x2
journalctl -u ousif-edge-x2 -f
```

There is no such example for the D1, on purpose: connecting it takes control away from the remote controller, so a person on site has to start it by hand.

## 5. State mapping

Names and units are the same for every vendor, see [Common state fields](state-fields.en.md).

| Reported field | Official topic and field | Meaning |
| --- | --- | --- |
| `battery_percent` | `battery_remaining_capacity_percentage` of `/aima/hal/pmu/state` | Battery, 0–100, once per second |
| `battery_temperature_c` | `battery_temperature` of the same topic | Battery temperature in °C |
| `battery_voltage_v` | `battery_pack_voltage` of the same topic | Battery voltage; check the unit on the robot |
| `system_mode` | `cur_state` of `/aima/sm/system_state` | System mode, for example `Ready`, `Business`, `EStop` |
| `system_status` | `cur_status.value` of the same topic | `IN_INITIAL` starting, `IN_READY` ready, `IN_MOVE` changing; also `IN_ROLLBACK`, `IN_FALLBACK` and `IN_FALLBACK_MOVE`, see the official system-state page |
| `alert_codes` | `code` of `/aima/hds/alert_code_list` | Current fault codes, 20 times per second; see the official fault page |
| `warnings` | Decided by the edge agent | `BATTERY_BELOW_START_LEVEL`: battery at 50 % or less; `ESTOP`: emergency stop active |

## 6. Action mapping

For later test stages. **The current program does not perform these actions.** Sources and return codes are in [`x2-remote-guide.binding.json`](https://github.com/OUSIF-ose/ousif-connector-core/blob/main/adapters/agibot/bindings/x2-remote-guide.binding.json).

| OUSIF action | Official interface | State before | Notes |
| --- | --- | --- | --- |
| `speech.play` | Service `PlayTts` | — | Platform speech uses `INTERACTION_L6` or a lower priority and never the safety or warning levels |
| `pose.perform` | Service `SetMcPresetMotion` | Stable standing | Wave 1002, raise a hand 1001, bow 3001 and others. The answer 0 only means accepted; completion is a separate query |
| `guide.start`, `pause`, `resume`, `stop` | Topic `/aima/te/pnc_task_request`; results on `/aima/pnc/pnc_task_response` | Relocalized on the same map; standing or walking mode | Only on an Ultra with the navigation option |
| `scene.inspect` | None | — | Used in simulated scenarios only |
| `safety.stop` | None | — | Software cannot trigger the emergency stop. Do not switch to a damping or passive mode instead: a standing robot loses its support |

Our earlier documents said that the X2 uses HTTP JSON RPC. The official documentation does not support that, and it has been corrected.

## 7. Troubleshooting

| Symptom | Check first | What to do |
| --- | --- | --- |
| `ping` fails | Is the cable in the rear port, is the computer `10.0.1.2`, and is the address right for this model? | Correct it and try again |
| `ping` works, but no topics | Is `ROS_DOMAIN_ID` the same on both sides? With several network cards, does ROS 2 use the one connected to the robot? | Set them as the AimDK documentation says, run `ros2 daemon stop`, then look again |
| The same, with a firewall on the computer | `sudo ufw status` | Allow the robot network: `sudo ufw allow from 10.0.1.0/24` |
| `没有加载 ROS 2 环境` (ROS 2 is not loaded) | Were both `source` commands run in this terminal? | Repeat step 3 of 4.1 |
| `找不到消息类型` (message type not found) | Was AimDK built, and does its version match the firmware? | Use the matching version and build it again |
| `unread_fields` appears | Firmware and AimDK version | Collect the message definitions as in 4.4 and open an issue |
| The topics exist, but no data arrives | Does the subscriber use `BEST_EFFORT`? | Add `--qos-reliability best_effort` on the command line; the program already does |
| `alert_codes` is not empty | The official fault page | Follow the vendor's instructions or contact support. Do not go on testing until it is explained |

## 8. Test record

When the self-check is used, the report that it writes is the test record: keep its folder. For a test by hand, copy this table and fill in one for every test.

| Item | Record |
| --- | --- |
| Date, place | |
| Hardware engineer, deployment engineer, safety lead | |
| Model (Ultra, new version, EDU), asset number | |
| Firmware version, AimDK version | |
| Navigation option? | |
| How it was started, battery at the start | |
| Computer address, robot address | |
| Result of the Profile check | |
| All three topics visible? message types | |
| Read once: successful? any `unread_fields`? | |
| Continuous report: start, end, number of interruptions | |
| Battery: console, app | |
| System mode: program, app | |
| Disconnection: seconds until offline; did it recover by itself? | |
| Stop command: 409? did the robot move? | |
| Differences from this manual | |
| Result: stage 1 passed or not; signatures | |

## 9. Official documents

- [AimDK_X2 documentation](https://x2-aimdk.agibot.com/zh-cn/latest/index.html), [robot specifications](https://x2-aimdk.agibot.com/en/latest/about_agibot_X2/robot_specifications.html)
- [System state](https://x2-aimdk.agibot.com/zh-cn/latest/Interface/system_state/index.html), [power](https://x2-aimdk.agibot.com/zh-cn/latest/Interface/hal/pmu.html), [faults](https://x2-aimdk.agibot.com/zh-cn/latest/Interface/FASM/fault.html), [preset motions](https://x2-aimdk.agibot.com/zh-cn/latest/Interface/control_mod/preset_motion.html), [speech](https://x2-aimdk.agibot.com/zh-cn/latest/Interface/interactor/voice.html), [navigation](https://x2-aimdk.agibot.com/zh-cn/latest/Interface/perception/navigation.html)
- [Limits of secondary development](https://x2-aimdk.agibot.com/zh-cn/latest/end_notes.html)

The emergency-stop buttons and the start conditions come from our earlier [field manual V1.2](../X2_D1_CIRCUS_DEMO_MANUAL_V1.2.md) (Chinese), which was based on the vendor's printed guide. The guide that came with your robot takes precedence.
