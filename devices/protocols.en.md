# Connect by protocol: MAVLink, VDA 5050, ROS 2

> For engineers who adapt a device, including the engineers of device vendors. A device that speaks one of these three standard protocols needs no reader code: create a set of files, fill in the configuration, and it is connected read-only.
>
> All three generic readers **only receive**; they contain no code that can send a command to a device. They have been checked against stand-ins and against the reference implementation of each protocol, and they have **not been used with a physical device yet**. Section 6 says how far each has been verified.
>
> This is the full English translation of [`protocols.md`](protocols.md). The Chinese document is the working source of truth; both language versions must be updated in the same change.

## 1. Which one to choose

| Device | Add when creating the files | How the reader reads | Why it cannot send a command |
| --- | --- | --- | --- |
| Drones, vehicles and boats with an ArduPilot, PX4 or other flight controller, and any other device that sends MAVLink telemetry | `--interface mavlink` | Listens on a UDP port, connects to a TCP telemetry server or reads a serial port on Linux. Reads MAVLink 1, 2 and signed frames | The program only decodes and has no encoder; it sends no heartbeat and requests no data stream, so it does not trigger the ground-station failsafe of the flight controller either |
| Transport robots, AGVs and AMRs that work to VDA 5050 2.x or 3.x | `--interface vda5050` | Subscribes to `state`, `connection` and `visualization` of this vehicle on the MQTT broker | Its own MQTT client can only connect, subscribe and keep the connection alive; it cannot publish, so it cannot send `order` or `instantActions` |
| ROS 2 robots that publish standard messages | `--interface ros2` | Creates a node that only subscribes and reads the battery, odometry, fix, joint, diagnostics and emergency stop topics | The node has no publisher, no service client and no action client |
| Anything else: an SDK of the vendor, an HTTP interface, a vendor cloud | Nothing; the default is `sdk` | You write `connect()` and `read()`, see section 5 of [Connect a new vendor or model](new-device.en.md) | `ReadOnly` lets only the reading functions through |

## 2. Create the files and run them with a stand-in first

This needs Python 3.10 or later and is done on your own development computer, without a device. The example uses the vendor `acme` with one model for each protocol:

```bash
pip install "git+https://github.com/OUSIF-ose/ousif-connector-core.git#subdirectory=packages/edge"
mkdir acme-ousif && cd acme-ousif
ousif-edge new acme x1 --interface mavlink
ousif-edge new acme t100 --interface vda5050
ousif-edge new acme m1 --interface ros2
python3 adapters/acme/edge/x1_readonly.py --config adapters/acme/edge/config/x1.example.json --once
```

The last command prints a state at once, because `simulate` is `true` in the configuration that was created: the reader does not connect to a device and starts the stand-in that comes with the package instead.

- Simulated data must be recognisable. Every state then carries the warning `SIMULATED_SOURCE`, the program says so when it starts, and the console shows it.
- In the configuration for a physical device, change `simulate` to `false`.
- A test with a stand-in is only a rehearsal and is no evidence that a device passed a test.

## 3. What to fill in

The configuration file is `adapters/acme/edge/config/<model>.example.json`. The address of the connector, the place of the Profile and the report interval are the same for all three protocols; only the settings of each protocol are listed here.

### 3.1 MAVLink

| Setting | What to write | Value when created |
| --- | --- | --- |
| `listen` | Where the telemetry comes from. `udp://0.0.0.0:14550` waits on port 14550 of this computer for the flight controller or the ground station to send; `tcp://address:port` connects to a TCP telemetry server. On Linux, `serial:///dev/ttyUSB0?baud=57600` reads a local serial port | `udp://0.0.0.0:14550` |
| `system_id`, `component_id` | Only the frames of this one vehicle are read. They must be right when several vehicles share a network | 1, 1 |
| `max_age_s` | Without a heartbeat for this long, the device counts as lost | 3 |
| `connect_timeout_s` | How long to wait for the first heartbeat at the start | 10 |
| `modes` | The names of the mode numbers of the flight controller. The numbers differ between flight controllers; take them from its documentation | Example values, must be changed |

For a serial radio on Linux, set `simulate` to `false` and use the radio’s device path and baud rate in `listen`. If the radio has a unique link under `/dev/serial/by-id/`, replace `/dev/ttyUSB0` with that link, keeping `serial://` and the baud rate query. This lets the agent find the same radio if its port number changes on reconnection. The reader opens the port read-only, with 8 data bits, no parity and one stop bit. If access is denied, check the device group (for example `dialout`) and the permissions of the user running the agent.

After the first connection, unplugging the radio or receiving no heartbeat for `max_age_s` raises `DeviceLost`. At the next sample the agent clears old readings, reopens the same path and waits up to `connect_timeout_s` seconds for a new heartbeat. Tested with pseudo-terminals only. A physical radio has yet to be tested.

On other systems, or to share a feed with a ground station, **forward a copy** of the telemetry over UDP or TCP. Options include MAVProxy’s `--out` argument, mavlink-router and MAVLink forwarding in QGroundControl. The reader sends no frames to the flight controller.

### 3.2 VDA 5050

| Setting | What to write | Value when created |
| --- | --- | --- |
| `broker` | The address of the MQTT broker: `mqtt://address:1883`, or `mqtts://address:8883` if the broker requires TLS | Example address, must be changed |
| `topic` | The topic prefix of this vehicle, without the final `/state`. Version 2 looks like `uagv/v2/manufacturer/serial-number`, version 3 like `vda5050/v3/manufacturer/serial-number`; what the vehicle really publishes decides | Example value, must be changed |
| `state_timeout_s` | Without a `state` for this long, the device counts as lost. A vehicle sends one at least every 30 seconds | 60 |
| `visualization_max_age_s` | Position and velocity from `visualization` are not used when they are older than this | 5 |
| `connect_timeout_s` | How long to wait for the first `state` at the start | 40 |
| `tls_ca` | The path of the certificate file, if the broker uses a certificate that it issued itself | Not set |

If the broker asks for a user name and a password, put them into the environment variables `OUSIF_MQTT_USERNAME` and `OUSIF_MQTT_PASSWORD`, not into the configuration file. The account of the reader needs the right to subscribe only: the reader does not publish anyway, and limiting it on the broker as well is safer.

### 3.3 ROS 2

| Setting | What to write | Value when created |
| --- | --- | --- |
| `topics` | The topic that each kind of state is read from: `battery`, `odometry`, `fix`, `joints`, `diagnostics`, `emergency_stop`. Write `null` for one that the device does not have | Common topic names; change them to those of the device |
| `joints` | The names of the joints to report; they are reported in the order written here | Not set, which means every joint |
| `max_age_s` | Without a new message on the periodically sent topics for this long, the device counts as lost | 3 |
| `connect_timeout_s` | How long to wait for the topics to appear at the start | 20 |
| `node_name` | The name of the subscribing node | `ousif_edge_readonly` |

The lab computer needs ROS 2, most safely the distribution that the device uses; `source` its `setup.bash` before running, and use the ROS domain of the device. Messages that the vendor defined are added in the generated reader class with `more_topics` and `vendor_state()`; their names start with the name of the vendor.

## 4. Which states can be read

Names, units and meanings follow the [common state fields](state-fields.en.md). What the device does not send is not reported; no 0 stands in for it.

| State | MAVLink | VDA 5050 | ROS 2 |
| --- | --- | --- | --- |
| Battery charge, voltage | Yes | Yes | Yes |
| Current, battery temperature | Yes | No | Yes |
| Charging or not | Yes | Yes | Yes |
| Latitude, longitude and altitude above sea level | Yes | No | Latitude and longitude with a `fix` topic |
| Local coordinates, velocity | Yes | Yes; the coordinates are those of the vehicle's map | Yes |
| Attitude | Yes | Only the heading, reported as a state of the vendor | Yes |
| Joint angles | No | No | Yes |
| Control mode, system mode | Yes | The control mode | Not defined by the protocol; add it with `vendor_state()` |
| Emergency stop | No | Yes | With an `emergency_stop` topic |
| Alert codes | Yes | Yes | Yes |

What the protocol has and the common state fields do not have is reported as a state of the vendor, with a name that starts with the vendor, such as whether an aircraft has landed or the current order of a vehicle. The Device Profile that was created lists every state that its protocol can deliver; delete from `capabilities.properties` what the device does not send.

## 5. How soon a lost device is noticed

The reader first has to notice that the device is lost; the connector then shows it offline after another 15 seconds without a new state. The two times add up:

| Protocol | How the reader notices the loss | From the disconnection to the offline display |
| --- | --- | --- |
| MAVLink | No heartbeat within `max_age_s`, or a serial port error or hangup | About 18 seconds for a missing heartbeat with the default settings. Unplug timing has not been measured |
| ROS 2 | No message on the periodically sent topics within `max_age_s` | About 18 seconds. Measured 18 seconds in a real ROS 2 environment when the power of the robot was cut |
| VDA 5050 | The broker publishes the disconnection of this vehicle, or no `state` arrives within `state_timeout_s` | Depends on the keep-alive time between the vehicle and the broker; usually more than 20 seconds |

Stage 1 passes when a device is shown offline within 20 seconds of a disconnection. A larger `max_age_s` makes this time longer as well. When a VDA 5050 vehicle loses its network, the broker publishes the disconnection only after the keep-alive of the vehicle has run out, a time that the vehicle decides; so 20 seconds are usually not met. The self-check reports the seconds it measured, and they go into the test report under "differences from the model manual". Whether devices behind a broker get a criterion of their own is discussed in [issue #19](https://github.com/OUSIF-ose/ousif-docs/issues/19).

## 6. How far each has been verified

| Protocol | Checks that were made | Not done yet |
| --- | --- | --- |
| MAVLink | 42 frames encoded by the reference implementation pymavlink 2.4.50 are decoded with identical values; no frame with a single changed byte is accepted; pymavlink reads all 9 kinds of frames that the stand-in flight controller sends. The same fixtures produce identical state over UDP and a Linux pseudo-terminal | No physical or simulated flight controller and no physical radio tested |
| VDA 5050 | The messages of the stand-in vehicle pass the official JSON Schemas 2.1.0 and 3.0.1; the subscriber was connected to a real MQTT broker, whose record confirms that it only subscribes and never publishes | Not used with a real vehicle or the fleet manager of a vendor |
| ROS 2 | A robot made of a node was read in a real ROS 2 Humble environment, and the self-check of stages 0 and 1 was run on it in full; every change is tested again in the official Humble and Jazzy images | Not used with a physical robot |

When the first physical device has been connected, write the result into its model manual and update this table.

## 7. Connect a physical device

1. Change `simulate` to `false` in the configuration and fill in the address and the settings of section 3.
2. Fill in the Device Profile as the [Device Profile guide](profile-guide.en.md) says; keep in `capabilities.properties` only the states that the device really sends.
3. Run `ousif-edge check` until no `TODO` is left.
4. Run the self-check of stages 0 and 1 as section 4 of the [overview](README.en.md) says.
5. Write the model manual as section 8 of [Connect a new vendor or model](new-device.en.md) says.
