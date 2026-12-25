# Common state fields

> Devices of every vendor report their state with the same names, units and meanings. With another vendor, neither the console nor the systems above it have to change.
>
> On trial; the fields move into the specification after the tests on physical devices. They are defined in [`device-state.schema.json`](https://github.com/OUSIF-ose/ousif-connector-core/blob/main/packages/edge/ousif_edge/schemas/device-state.schema.json), and a script checks that this page says the same.
>
> This is the full English translation of [`state-fields.md`](state-fields.md). The Chinese document is the working source of truth; both language versions must be updated in the same change.

## 1. Five rules

1. A state that is in the list uses the name, unit and coordinate frame of the list. If the vendor uses another unit, the edge agent converts it.
2. A value that cannot be read is left out. Never write 0, an empty text or `null` instead.
3. Mode names and fault codes of the vendor stay as they are: no translation, no merging.
4. A state that is not in the list starts with the name of the vendor and ends with its unit, such as `acme_arm_load_kg`.
5. If you think a state should become common, [open an issue](https://github.com/OUSIF-ose/ousif-docs/issues/new).

The battery level, for example, is always `battery_percent` from 0 to 100. `getBatteryPower()` of the AgiBot D1 Ultra returns 0 to 100 already; the SDK of the Example Rover returns 0 to 1, and the edge agent multiplies it by 100.

## 2. The fields

### 2.1 Power

| Name | Title | Type and unit | Notes |
| --- | --- | --- | --- |
| `battery_percent` | Battery level | Number, % | 0 to 100; multiply by 100 if the SDK returns 0 to 1 |
| `battery_voltage_v` | Battery voltage | Number, V | Voltage of the whole pack |
| `battery_current_a` | Battery current | Number, A | Positive while charging, negative while discharging |
| `battery_temperature_c` | Battery temperature | Number, °C | The highest value if there are several sensors |
| `charging` | Charging | `true` or `false` | `true` while connected to a charger and charging |

### 2.2 Position and attitude

| Name | Title | Type and unit | Notes |
| --- | --- | --- | --- |
| `position` | Geographic position | Object, ° and m | An object with `latitude`, `longitude` and `altitude_m`, in WGS-84. Convert GCJ-02 and other systems first; `altitude_m` is above sea level |
| `relative_altitude_m` | Relative altitude | Number, m | Height above the take-off point |
| `depth_m` | Depth | Number, m | Distance from the surface to the device, positive downwards |
| `position_m` | Local position | 3 numbers, m | `[x, y, z]` in the device's own frame; the binding file states its origin |
| `heading_deg` | Heading | Number, ° | 0 is true north, increasing clockwise |
| `rpy_rad` | Attitude | 3 numbers, rad | `[roll, pitch, yaw]`. Body frame: X forward, Y left, Z up |

### 2.3 Motion

| Name | Title | Type and unit | Notes |
| --- | --- | --- | --- |
| `speed_m_s` | Speed | Number, m/s | Magnitude of the ground speed |
| `body_velocity_m_s` | Body velocity | 3 numbers, m/s | `[forward, left, up]` |
| `joint_positions_rad` | Joint angles | List of numbers, rad | The binding file states the order of the joints |

### 2.4 Modes

| Name | Title | Type and unit | Notes |
| --- | --- | --- | --- |
| `control_mode` | Motion control mode | Text or number | The vendor's own code or name, unchanged |
| `control_mode_text` | Meaning of the motion control mode | Text | What the code means if `control_mode` is a number |
| `system_mode` | System mode | Text or number | The vendor's own code or name, unchanged |
| `system_status` | System status | Text or number | The vendor's own code or name, such as ready or switching |

### 2.5 Faults and warnings

| Name | Title | Type and unit | Notes |
| --- | --- | --- | --- |
| `emergency_stop` | Emergency stop engaged | `true` or `false` | `true` while the emergency stop is engaged |
| `alert_codes` | Fault codes | List of texts | The current fault codes as the vendor writes them; an empty list if there is none |
| `warnings` | Warnings | List of texts | Raised by the edge agent itself, as upper-case codes such as `LOW_BATTERY` |

The edge agent adds `source` (the interface that the values come from), `boot_id`, `agent_version` and `unread_fields` (fields that could not be read this time) by itself.

## 3. How to check

With `--once` the edge agent reads the state once and checks names, types, ranges and the Profile. If something does not match, it says how to correct it. Try it with the example device first; the first two commands in section 6 of [Prepare the lab computer](lab-setup.en.md) create it:

```bash
cd ~/ousif-rehearsal
python3 adapters/example/edge/rover_readonly.py --config adapters/example/edge/config/rover.example.json --once
```

Whether the values are right can only be checked on the physical device: compare battery and mode with the vendor's app or remote controller. If the device can be lifted, the roll must grow when its left side goes up, and the pitch when its rear goes up.
