# Vendor form

> Before a new vendor or model is connected, send this form to the vendor's engineers; the hardware engineer checks the answers. It fits every kind of device.
>
> You can send the Word version: [Chinese](vendor-form.docx), [English](vendor-form.en.docx).
>
> This is the full English translation of [`vendor-form.md`](vendor-form.md). The Chinese document is the working source of truth; both language versions must be updated in the same change.

How to fill it in:

- One form per model. Write "not confirmed" for what you do not know and "none" for what does not exist. Leave nothing empty, and do not guess.
- No passwords, keys or full serial numbers. If an account is needed, name only the person to ask.
- Section 6 is for later test stages and can wait.
- The answers are used inside the project only. Please mark what is confidential; it never goes into a public repository.

## 1. Device

| Item | Answer |
| --- | --- |
| Vendor, technical contact and date | |
| Exact model and hardware version | |
| Kind of device (drone, unmanned vehicle, robot dog, humanoid, service robot, robot arm, fixed equipment or other) | |
| Current firmware version, and how to read it from the device | |
| Weight and dimensions; rated maximum speed and payload | |
| Battery life and charging time; operating temperature and protection class | |

## 2. Interfaces

| Item | Answer |
| --- | --- |
| Interfaces offered (local SDK, ROS 2, MQTT, HTTP or WebSocket, VDA 5050, vendor cloud, other) | |
| Name, version and download address of the SDK or interface document | |
| Which SDK version belongs to which firmware version | |
| Supported operating systems, processor architectures, programming languages and versions | |
| Licence; may it be placed in a public code repository; is a non-disclosure agreement needed | |
| Permissions, certificates or accounts needed, and whom to ask for them | |
| For a cloud interface only: call limits, and where the data is stored | |

## 3. Connection

| Item | Answer |
| --- | --- |
| Possible connections (cable, Wi-Fi, mobile network, serial port and so on), and the recommended one | |
| Address and ports of the device; the address that the computer needs | |
| Settings to change on the device; does a firmware update overwrite them | |
| **What does the device do as soon as a program connects? Does the remote controller lose control?** | |
| **What does the device do after the program ends or the network fails, and after how long?** | |
| How many programs can connect at the same time; is there a part of the device on which no program may run | |

## 4. State that can be read

Give the function, topic or URL, the unit and the update rate. Write "none" if it does not exist.

| State | Vendor interface | Unit and range | Update rate |
| --- | --- | --- | --- |
| Battery level | | | |
| Battery voltage, current and temperature | | | |
| Current mode (idle, moving, charging and so on), with every possible value | | | |
| Position (geographic or local), coordinate system and origin | | | |
| Attitude and heading, with the positive directions | | | |
| Speed, with the positive directions | | | |
| Fault codes, and where they are explained | | | |
| Whether the emergency stop is engaged | | | |
| Any other state worth reporting | | | |

## 5. Safety on site

| Item | Answer |
| --- | --- |
| **How people on site stop the device**: which button on the remote controller, in the app and for the hardware emergency stop | |
| The posture of the device after the stop; can it fall over, roll away or fall down | |
| How to recover from the stop | |
| What the device does by itself on low battery, overheating or loss of signal | |
| The distance people must keep, and what the area must be like | |
| Training or qualification that operators need | |

## 6. Actions

For later test stages.

| Item | Answer |
| --- | --- |
| The available actions and their interfaces | |
| The state required before each action | |
| Return codes and their meaning; does success mean received or completed | |
| How to confirm that an action is completed; can it be cancelled | |
| Allowed ranges of speed and other parameters; the rate at which commands are sent | |

## 7. Please also provide

- [ ] User manual and safety instructions
- [ ] SDK or interface document, in the version that matches the firmware
- [ ] Sample code
- [ ] List of fault codes
- [ ] Contact for technical support

When the completed form comes back, continue with section 2 of [Connect a new vendor or model](new-device.en.md).
