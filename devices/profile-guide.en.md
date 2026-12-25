# Device Profile guide

> For hardware engineers and deployment engineers, and for devices of any vendor. One Profile per physical device, filled in by both together.
>
> This is the full English translation of [`profile-guide.md`](profile-guide.md). The Chinese document is the working source of truth; both language versions must be updated in the same change.

## 1. What it is

A Device Profile is a JSON file that states four things: which device this is, which versions it runs, what the connector can read from it, and how people on site make it stop. The edge agent reads this file when it starts and uses it to register the device with the connector.

All vendors and all kinds of devices use the same format. It is a declaration by the people who fill it in, not a credential, and it authorizes no action. Listing more actions does not make a device controllable.

## 2. Four steps

1. Get a file to start from:

   | Case | Where to get it |
   | --- | --- |
   | A model with a manual | The example file named in section 4 of the model's manual |
   | A new vendor or model | Created by the command `ousif-edge new vendor model`, see [Connect a new vendor or model](new-device.en.md) |
   | You only want to see the format | [The Profile of the example device](https://github.com/OUSIF-ose/ousif-connector-core/blob/main/packages/edge/ousif_edge/templates/adapters/example/profiles/rover.device-profile.json) |

2. Fill in the 8 fields of section 3. For a new model, also fill in the fields of section 4.
3. Check it with the command in section 5 of [Prepare the lab computer](lab-setup.en.md) until it prints `PASS`.
4. Put it in `/etc/ousif/` on the lab computer, at the path that `profile` has in the edge agent configuration.

## 3. The 8 fields for every device

| Field | Content | Provided by | Source | Example |
| --- | --- | --- | --- | --- |
| `device.device_id` | Device ID, unique and never changed. Letters, digits and `_ . : -` | Deployment | Your choice; "model-place-number" is a good pattern | `d1-ultra-lab-01`, `example-rover-lab-01` |
| `device.name` | The name shown in the console | Deployment | Your choice | `示例巡检车 实验室 01` |
| `device.model` | The exact model, not just the series | Hardware | Type plate, delivery note | `D1 Ultra`, `Lingxi X2 EDU` |
| `device.serial_ref` | The number in the asset register, **never the full serial number** | Hardware | Asset register | `asset-register/d1-ultra-01` |
| `device.firmware_version` | The version read from the device itself, not copied from a manual | Hardware | Section 3 of the model's manual | `0.3.4` |
| `interfaces.endpoint` | The address of the device as seen from the lab computer; for a cloud interface its URL, without account or key | Hardware | Section 3 of the model's manual | `192.168.234.1` |
| `integration.vendor_sdk` | Name and version of the vendor SDK; without an SDK, name and version of the interface document or protocol | Deployment | Section 4 of the model's manual | `agibot_D1_Edu-Ultra 0.2.7` |
| `integration.onsite_stop` | How people on site stop the device without the computer: which button, and what the device does then | Hardware and safety lead | The method you rehearsed | `按下车身后部的红色急停按钮，车辆立即刹停` |

## 4. Fields that are set once per model

The engineer who adapts the model fills them in; they are the same for every device of the model.

| Field | Content |
| --- | --- |
| `profile_id` | `vendor-model` in lower case, starting with the vendor, such as `acme-r2`. The edge agent uses it to refuse a Profile of another model |
| `device.device_type` | The kind of device, see 4.1 |
| `device.vendor` | Name of the vendor, always written the same way |
| `capabilities.properties` | The state that can be read, chosen from the [common state fields](state-fields.en.md) and equal to what the edge agent reports |
| `performance` | Rated values of the vendor, such as `{"max_speed_m_s": 1.5, "max_payload_kg": 20}`. The unit is part of the name, the value is a number; write `{}` if there are none |
| `interfaces.adapter_id` | `ousif-edge-readonly`, which works for every vendor. A model with an adapter of its own in the connector uses the ID of that adapter; its manual says so |
| `interfaces.transport` | The kind of interface that the vendor offers, see 4.2 |
| `interfaces.heartbeat_ms`, `clock_source` | The report interval, equal to the edge agent configuration, usually `1000`; the source of the time, usually `NTP` |
| `safety.minimal_risk_state` | The state with the least risk, in upper-case English, confirmed by the hardware engineer. Examples: robot dog `DAMPING_LIE_DOWN`, humanoid `STABLE_STANDING`, vehicle `STOPPED_WITH_BRAKE`, drone `LANDED_MOTORS_OFF` |

Physical devices are read-only today, so these fields have the same value for every vendor. Keep them as in the example:

| Field | Value |
| --- | --- |
| `profile_version` | `1.1.0` |
| `capabilities.level`, `capabilities.actions` | `Level 1`, `["status.query"]` |
| `collaboration.roles` | `["OBSERVER"]` |
| `safety.offline_policy` | `READ_ONLY` |
| `security.identity_mode`, `profile_signature`, `trust_state` | `API_KEY`, `UNSIGNED_TEST`, `TEST_UNTRUSTED`; the three belong together and mean "a test device with an API key, unsigned and not certified" |
| `security.data_level` | `L1`; `L2` or `L3` if the state contains more sensitive data |
| `integration.stage` | `READ_ONLY` |

The remaining values must not be changed: `media_type`, `spec_version`, `collaboration.lease_required`, `collaboration.time_sync_required`, `safety.local_safety`, `safety.software_stop_not_estop`, `security.credential_fields_allowed`.

### 4.1 Kinds of devices

| Device | `device_type` |
| --- | --- |
| Drone | `UAV` |
| Unmanned vehicle, inspection or delivery vehicle | `UGV` |
| Warehouse transport vehicle, AGV, AMR | `AGV` |
| Robot dog | `ROBOT_DOG` |
| Humanoid, embodied robot | `ROBOT` |
| Service robot for guidance, delivery or cleaning | `SERVICE_ROBOT` |
| Other indoor robot | `INDOOR_ROBOT` |
| Unmanned boat | `USV` |
| Submersible, underwater robot | `UUV` |
| Fixed equipment such as a drone dock, gate or charging station | `INFRA` |

If none fits, write a new one in upper-case English, such as `ROBOT_ARM` for a robot arm, and [open an issue](https://github.com/OUSIF-ose/ousif-docs/issues/new), so that the next vendor uses the same name.

### 4.2 Kinds of interfaces

| What the vendor offers | `transport` |
| --- | --- |
| An SDK in C++, Python, Java or another language, also if it uses DDS or gRPC inside | `VENDOR_SDK` |
| ROS 2 topics and services | `ROS2` |
| MQTT | `MQTT5`; if the vendor uses 3.1.1, say so in `integration.vendor_sdk` |
| An HTTP interface, or JSON pushed over WebSocket | `HTTP_JSON` |
| VDA 5050 (AGV and AMR fleets) | `VDA5050` |
| Anything else, such as MAVLink, Modbus, OPC UA or a serial port | `VENDOR_SDK`, with the name and version of the protocol in `integration.vendor_sdk` |

MAVLink, VDA 5050 and standard ROS 2 messages have generic readers; see [Connect by protocol](protocols.en.md).

## 5. When the check fails

| The message contains | Cause | Fix |
| --- | --- | --- |
| `/capabilities/actions` | A command that makes the device act is listed | Change it back to `["status.query"]` |
| `/integration` | The section is missing, or the stop method is too short | Complete `stage`, `vendor_sdk` and `onsite_stop` |
| `/interfaces/endpoint` | The address starts with `sim:`, which is for simulated devices | Write the real address of the device |
| `/interfaces/transport` | A kind of interface that is not in the list | Choose one from 4.2 |
| `/security` | The three security values do not belong together | Write them as in section 4 |
| `/performance` | A value is text, such as `"1.5 m/s"` | Write the number only; the unit is part of the name |
| `/profile_version` | An old version number | Write `1.1.0` |
| `must NOT have additional properties` | An extra field or a misspelled name | Compare with the example and remove or correct it |
| `is not valid JSON` or `Expected …` | A missing comma or quotation mark, or Chinese punctuation | Compare the place named in the message with the example |

If the edge agent says `Profile 里还有没填的项目` (open points in the Profile) when it starts, a `TODO` of the template is left. Replace each with the facts.

## 6. When to fill it in again

- After an update of the device firmware or the vendor SDK.
- After a change of the connection, for example from Wi-Fi to a cable.
- When the on-site stop method changes.
- For another device. A new device gets a new `device_id`; never reuse an old one.

When it registers the device, the edge agent computes the SHA-256 digest of the Profile, and the connector stores it in the device record. A changed Profile has another digest, so keep the Profile of every test together with the test record.

The complete format is defined in [`device-profile.schema.json`](https://github.com/OUSIF-ose/ousif-protocol-spec/blob/main/schemas/device-profile.schema.json).
