# Device Profile guide

> For hardware engineers and deployment engineers. One Profile per physical device, filled in together.
>
> This is the full English translation of [`profile-guide.md`](profile-guide.md). The Chinese document is the working source of truth; both language versions must be updated in the same change.

## 1. What it is

A Device Profile is a JSON file that says four things: which device this is, which versions it runs, what the connector can read from it, and how people on site make it stop. The edge agent reads the file when it starts and uses it to register the device with the connector.

It is a declaration by the people who fill it in. It is not a credential and allows no action: writing more actions into it does not make the device controllable.

## 2. Four steps

1. Copy an example: [D1 Ultra](https://github.com/OUSIF-ose/ousif-connector-core/blob/main/adapters/agibot/profiles/d1-ultra.device-profile.json) or [Lingxi X2 Ultra](https://github.com/OUSIF-ose/ousif-connector-core/blob/main/adapters/agibot/profiles/x2-ultra.device-profile.json).
2. Change the 8 fields of section 3.
3. Check it with the command in section 5 of [Prepare the lab computer](lab-setup.en.md) until it prints `PASS`.
4. Put it in `/etc/ousif/` on the lab computer, at the path given as `profile` in the edge agent configuration.

## 3. The 8 fields to change for every device

| Field | Content | From | Source | Example |
| --- | --- | --- | --- | --- |
| `device.device_id` | Id of the device; unique and never changed later. Letters, digits and `_ . : -` | Deployment | Your choice; "model-place-number" works well | `d1-ultra-lab-01` |
| `device.name` | Name shown in the console | Deployment | Your choice | `D1 Ultra 实验室 01` |
| `device.model` | Exact model, not only the series | Hardware | Type plate, delivery note | `D1 Ultra`, `Lingxi X2 Ultra`, `Lingxi X2 EDU` |
| `device.serial_ref` | Number in the asset register, **not the full serial number** | Hardware | Asset register | `asset-register/d1-ultra-01` |
| `device.firmware_version` | The version read from the device itself, not copied from a manual | Hardware | Section 3 of the device manual | `0.3.4` |
| `interfaces.endpoint` | Address of the device as seen from the lab computer | Hardware | Section 3 of the device manual | `192.168.234.1`, `10.0.1.41` |
| `integration.vendor_sdk` | Name and version of the vendor SDK on the lab computer | Deployment | Section 4 of the device manual | `agibot_D1_Edu-Ultra 0.2.7` |
| `integration.onsite_stop` | How people on site stop the device without the computer: which buttons, and what the device does then | Hardware and safety lead | The method that was rehearsed | See the example files |

## 4. The other fields

Keep the values of the example. This table explains them so that you can check them.

| Field | Meaning | D1 Ultra | Lingxi X2 |
| --- | --- | --- | --- |
| `profile_version` | Version of the Profile format; `1.1.0` for a physical device | `1.1.0` | `1.1.0` |
| `profile_id` | Name of the Profile for this kind of device | `agibot-d1-ultra-highlevel` | `agibot-x2-remote-guide` |
| `device.device_type` | Device class | `ROBOT_DOG` | `ROBOT` |
| `capabilities.level` | Capability level; `Level 1` for read-only | `Level 1` | `Level 1` |
| `capabilities.actions` | Allowed actions; for a physical device only `["status.query"]` today | Same | Same |
| `capabilities.properties` | States that can be read, with the names that the edge agent reports | Battery, control mode, attitude, velocity, position | Battery, battery temperature, system mode, system status, alert codes |
| `performance` | Nominal values of the vendor; the key carries the unit and the value is a number | `max_speed_m_s: 3.7`, `rated_payload_kg: 5` | `max_speed_m_s: 1.8` |
| `interfaces.adapter_id` | The adapter; must match the edge agent | `agibot-d1-ultra` | `agibot-aimrt` |
| `interfaces.transport` | How the computer talks to the device | `VENDOR_SDK` | `ROS2` |
| `interfaces.heartbeat_ms` | Report interval; same as in the edge agent configuration | `1000` | `1000` |
| `interfaces.clock_source` | Source of the time | `NTP` | `NTP` |
| `collaboration.roles` | Role in a scenario; `OBSERVER` for a read-only device | `OBSERVER` | `OBSERVER` |
| `safety.offline_policy` | Behavior without network; `READ_ONLY` for a read-only device | `READ_ONLY` | `READ_ONLY` |
| `safety.minimal_risk_state` | The state with the least risk, confirmed by the hardware engineer | `DAMPING_LIE_DOWN` | `STABLE_STANDING` |
| `security.data_level` | Data protection level `L0`–`L3` | `L1` | `L1` |
| `security.identity_mode`, `profile_signature`, `trust_state` | Three values that belong together: a test device with an API key, unsigned and not certified | `API_KEY`, `UNSIGNED_TEST`, `TEST_UNTRUSTED` | Same |
| `integration.stage` | Test stage; only `READ_ONLY` exists today | `READ_ONLY` | `READ_ONLY` |

These values are fixed and must not be changed: `media_type`, `spec_version`, `collaboration.lease_required`, `collaboration.time_sync_required`, `safety.local_safety`, `safety.software_stop_not_estop`, `security.credential_fields_allowed`.

## 5. When the check fails

| The message contains | Cause | Fix |
| --- | --- | --- |
| `/capabilities/actions` | Actions such as standing or moving are listed | Change it back to `["status.query"]` |
| `/integration` | The section is missing or the stop method is too short | Fill in `stage`, `vendor_sdk` and `onsite_stop` |
| `/interfaces/endpoint` | The address starts with `sim:`, which is for simulated devices | Use the IP address of the device |
| `/security` | The three security values do not match | Use the set in section 4 |
| `/performance` | A value is text, for example `"3.7 m/s"` | Use a number only; the unit belongs in the key |
| `/profile_version` | Old version number | Use `1.1.0` |
| `must NOT have additional properties` | An extra or misspelled field | Compare with the example and remove or correct it |
| `is not valid JSON` or `Expected …` | A comma or quotation mark is missing, or Chinese punctuation was used | Compare the place in the message with the example |

## 6. When to update it

- After an upgrade of the firmware, the motion-control program or the vendor SDK.
- After a change of the connection, for example from Wi-Fi to cable.
- When the on-site stop method changes.
- For another device. A new device gets a new `device_id`; never reuse an old one.

When the device registers, the edge agent computes a SHA-256 digest of the Profile and the connector keeps it in the device record. Any change of the content changes the digest, so store the Profile of each test together with its test record.

The complete format is defined in [`device-profile.schema.json`](https://github.com/OUSIF-ose/ousif-protocol-spec/blob/main/schemas/device-profile.schema.json).
