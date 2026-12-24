# Adapt a new model

> For engineers who adapt a new device, device vendors included. The first goal is read-only access; actions are added later, one by one.
>
> This is the full English translation of [`new-device.md`](new-device.md). The Chinese document is the working source of truth; both language versions must be updated in the same change.

Five things have to be delivered: an interface binding, an edge agent, an adapter declaration, an example Device Profile and a device manual. The D1 Ultra and the Lingxi X2 are complete examples.

## 1. Ask the vendor first

If there is no answer, write "not confirmed". Do not guess.

| Question | Why it matters |
| --- | --- |
| Exact model and hardware version; how to read the firmware version | Interfaces may differ between versions |
| Name, version, supported systems and languages, and license of the SDK | Decides what the edge agent is written in and whether it can be published |
| Interfaces for reading the state: functions or topics, fields, units, rates, coordinate system | The main content of the binding |
| **Does reading the state change who controls the device?** What does the device do on connecting and disconnecting? | The D1 takes control away from the remote controller as soon as something connects. Such a device must be in a safe posture first |
| How to stop it on site: remote controller, app, hardware emergency stop; its posture after an emergency stop | Goes into the Profile and section 1 of the manual |
| What the device does by itself on a low battery, network loss or the end of the SDK program | Decides the safety distance and posture for tests |
| Addresses and ports; settings to change on the device; are they overwritten by a firmware upgrade? | Goes into the wiring steps |
| Interfaces for actions: required state, return codes, how completion is confirmed, whether they can be cancelled | For later test stages |

## 2. Write the interface binding

Put it in `ousif-connector-core/adapters/<vendor>/bindings/<model>.binding.json`; see the [binding of the D1](https://github.com/OUSIF-ose/ousif-connector-core/blob/main/adapters/agibot/bindings/d1-highlevel.binding.json). Every entry gives:

- the OUSIF field or action, and the vendor's function, topic or service;
- unit, coordinate system, range and rate;
- the state required before it, and the meaning of the return codes;
- the source: document, section and version;
- the status: `documented` (checked against documents only), `verified` (checked on a physical device) or `null` (no such interface).

If the vendor's manual and header files differ, use what can really be called and note the misprint.

## 3. Write the edge agent

The shared part exists: [`ousif_edge.py`](https://github.com/OUSIF-ose/ousif-connector-core/blob/main/adapters/agibot/edge/ousif_edge.py) reads the configuration, registers the device, reports at intervals, and handles disconnections and exit codes. A new device needs only one reader class:

```python
#!/usr/bin/env python3
"""Read-only edge agent for the Example Robot."""
import sys

from ousif_edge import ConfigError, DeviceLost, main


class Reader:
    source = "example-robot-sdk"  # stored with every sample: which interface the data came from

    def __init__(self, config: dict):
        self.settings = config["example"]
        self.robot = None

    def connect(self) -> None:
        try:
            import example_sdk
        except ImportError as error:
            raise ConfigError(f"cannot load the vendor SDK: {error}") from None
        self.robot = example_sdk.connect(self.settings["robot_ip"], timeout=10)
        if self.robot is None:
            raise DeviceLost("no connection; check the cable and robot_ip")

    def read(self) -> dict:
        if not self.robot.is_connected():
            raise DeviceLost("the connection was lost")
        return {"battery_percent": int(self.robot.battery()), "warnings": []}

    def close(self) -> None:
        if self.robot is not None:
            self.robot.disconnect()


if __name__ == "__main__":
    sys.exit(main("example-robot", Reader, "Read-only edge agent for the Example Robot: reports state, sends no motion"))
```

Four rules:

1. Call read functions only. Like the D1 agent, wrap the SDK object in a shell that allows the read functions and raises an error for every other call.
2. Raise `DeviceLost` when nothing can be read. Never return old values, and never use 0 instead.
3. Field names carry the unit, for example `body_velocity_m_s`. Convert units and coordinates as the binding says.
4. If connecting changes who controls the device, require a confirmation that has to be typed, like `--robot-is-lying-down` for the D1.

## 4. Add the adapter declaration

The connector identifies the kind of device by `adapter_id`, so an adapter file with that name is needed. For a read-only device it declares only the name, the capabilities and `live: false`; see [`dji-cloud`](https://github.com/OUSIF-ose/ousif-connector-core/blob/main/adapters/dji-cloud/src/index.js). Then add it to `OUSIF_ADAPTER_PATHS` in the root `Dockerfile` and to the list in `deploy/smoke-adapters.mjs`.

## 5. Write the example Device Profile

Copy the closest example, then change and check it with the [Device Profile guide](profile-guide.en.md). The names in `capabilities.properties` must be the field names that the edge agent reports.

## 6. Test

1. Write a fake SDK that returns fixed data; see [`edge/test/fakes`](https://github.com/OUSIF-ose/ousif-connector-core/tree/main/adapters/agibot/edge/test/fakes).
2. Test at least: normal reading, no connection, loss of the connection while reading, empty data, SDK not installed, missing configuration field.
3. Run everything against a real connector process: register, report, online, disconnect, and a stop command that returns 409.
4. Run `npm test` in the root of the connector repository; everything must pass.

## 7. Write the device manual

Copy the [D1 manual](agibot-d1-ultra.en.md) and keep its nine sections: things to remember, quick facts, checks and wiring for the hardware engineer, first read-only connection, state mapping, action mapping, troubleshooting, test record, official documents. Say at the top what has not been verified on a physical device.

## 8. Submit

Send the code to `ousif-connector-core` and the manual to `ousif-docs`, one pull request each. Say which vendor documents and versions you used, what you tested, and what has not been verified on a physical device. Never add SDK files that the vendor has not licensed for publication.
