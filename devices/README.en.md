# Device integration manuals

> For hardware engineers and deployment engineers, and for devices of **any vendor**: how to connect a physical device to the OUSIF connector, and how to adapt a new vendor or model.
>
> This is the full English translation of [`README.md`](README.md). The Chinese document is the working source of truth; both language versions must be updated in the same change.

## 1. What works today

**Read-only access** is supported: the connector receives and shows the state of the device and sends it no command, not even a software stop. How the device moves is decided by the people on site, with the vendor's remote controller or app.

Devices of all vendors use the same steps, the same Device Profile and the same names for their state. Models differ in three things only: how to wire them, which vendor interface to use, and how to stop them on site. The manual of each model covers these three.

| Vendor | Model | Manual | Status |
| --- | --- | --- | --- |
| AgiBot | D1 Ultra (robot dog) | [AgiBot D1 Ultra](agibot-d1-ultra.en.md) | Read-only program finished and tested with a simulated SDK; **not yet run on a physical robot** |
| AgiBot | Lingxi X2 Ultra, X2 EDU (humanoid) | [AgiBot Lingxi X2](agibot-x2.en.md) | Read-only program finished and tested with a simulated ROS 2; **not yet run on a physical robot** |
| Others | Any model | [Connect a new vendor or model](new-device.en.md) | Adapt it step by step, then add it to this table |

The first test on a physical device has two purposes: to connect the device, and to check whether the manual is right. If something differs, write it down and [open an issue](https://github.com/OUSIF-ose/ousif-docs/issues/new).

## 2. How it is connected

```text
Device A ──cable or Wi-Fi──┐
Device B ──cable or Wi-Fi──┤
                           └─ Lab computer (Ubuntu 22.04, next to the devices)
                              ├─ Edge agent: one per device, reads the state through the vendor's interface
                              ├─ Connector: Docker container, open only on this computer at 127.0.0.1:18080
                              └─ Browser: the console shows every device
```

- Devices are connected to the lab computer only, never to the office network or the internet.
- Some vendors offer a cloud interface only. Then the edge agent talks to the vendor's cloud, and the connector is still open on this computer only.
- The public demonstration server runs simulated devices only; never connect a physical device to it.

## 3. Who does what

| | Hardware engineer | Deployment engineer |
| --- | --- | --- |
| Responsible for | The device, power, wiring, network settings on the device, remote controller and on-site stop | Lab computer, vendor SDK, edge agent, connector, console |
| Hands over | Exact model, firmware version, device address, how to stop it on site | Address of the lab computer, start and end time of the test |
| Reads first | Sections 1–3 of the model's manual | [Prepare the lab computer](lab-setup.en.md), then section 4 of the model's manual |
| Together | Device Profile, first connection, disconnection test, test record | The same |

Every test on a physical device also needs a **safety lead**, who clears the area, holds the remote controller and can stop the test at any time. The hardware engineer may take this role; the person at the computer may not.

## 4. Order of the tests

| Stage | What | Passed when | Possible today? |
| --- | --- | --- | --- |
| 0 Desk check | Enter model, firmware, SDK version, address and stop method in the Device Profile | The check prints `PASS`; every open point of the manual has an answer | Yes |
| 1 Read-only connection | The edge agent reports the state; the console shows the device | Online for 10 minutes without a break; battery and mode match the device; offline is shown within 20 seconds after a disconnection; a stop command returns 409 and the device does not move | Yes |
| 2 Stationary actions | Actions without travel, such as standing up, speech or lights | Each action 10 times, receipts match reality; on-site stop rehearsed | No, the control code does not exist yet |
| 3 Slow motion | Slow motion or navigation to one point in an empty area; low hovering for a drone | Stopping distance and time are measured; the device stops as expected on network loss and low battery | No |
| 4 Scenario | Several devices work together, also from different vendors | Each device has passed stage 3 on its own; all stop if any one fails | No |

No stage starts before the one before it has passed. The control code for stage 2 will be written from the records of stage 1, and its safety measures get their own review.

## 5. What goes into which file

| File | Content | Written by | Location |
| --- | --- | --- | --- |
| [Vendor form](vendor-form.en.md) | What **this vendor** offers: interfaces, connection, how to stop | The vendor; checked by the hardware engineer | Kept internally |
| [Device Profile](profile-guide.en.md) | **This one device**: id, firmware, address, what can be read, how to stop it on site | Hardware and deployment engineer together | `/etc/ousif/` on the lab computer |
| Interface binding | **This model**: which vendor interface provides each [common state field](state-fields.en.md) and OUSIF action | The engineer who adapts the model | `adapters/<vendor>/bindings/` in `ousif-connector-core` |
| Edge agent configuration | **This one computer**: where the SDK is installed, network addresses, report interval | Deployment engineer | `/etc/ousif/` on the lab computer |
| Manual of the model | **This model**: wiring, first connection, troubleshooting and test record | The engineer who adapts the model, from the [template](model-template.en.md) | This folder |

## 6. The first day

1. Both engineers read this page and section 1 of the model's manual, and appoint the safety lead. If the model has no manual yet, start with [Connect a new vendor or model](new-device.en.md).
2. The deployment engineer installs the connector as described in [Prepare the lab computer](lab-setup.en.md) and rehearses with the example device. No physical device is needed for this.
3. The hardware engineer checks the device, records its versions and connects it, following section 3 of the model's manual.
4. Together, fill in and check the Device Profile. Stage 0 is done.
5. Make the first read-only connection, following section 4 of the model's manual, and fill in the test record at its end. Stage 1 is done.
6. Store the test record together with the `.jsonl` file that the edge agent saved.

## 7. Rules

1. Physical devices connect only to the connector in the lab, never to a public server.
2. Devices are stopped on site with the remote controller, the app or the emergency stop. Never rely on the web page, the command line or a "software stop".
3. Passwords, API keys and full serial numbers never go into a Profile, Git, an issue or a screenshot.
4. After any change of firmware, SDK, network or wiring, go back to stage 0.
5. Test records are internal by default. Remove serial numbers, places and names before publishing one.
6. Documents that a vendor marks as confidential, and SDKs without a public licence, never go into a public repository.
