# Template for the manual of a model

> For the engineers who adapt a new model. The manuals of all models have the same nine sections, so hardware and deployment engineers find everything in the same place with every device.
>
> This is the full English translation of [`model-template.md`](model-template.md). The Chinese document is the working source of truth; both language versions must be updated in the same change.

How to use it:

1. Copy this page in Chinese and in English and name the files `vendor-model`, such as `acme-r2.md` and `acme-r2.en.md`.
2. Replace the notes in `【】` with the facts and delete rows that do not apply. Do not delete a section.
3. Write only what you have checked, with its source. State at the top what has not been verified on a physical device.

Finished examples: [AgiBot D1 Ultra](agibot-d1-ultra.en.md) (vendor SDK) and [AgiBot Lingxi X2](agibot-x2.en.md) (ROS 2).

## 0. Title and introduction

The title is "【vendor model】 manual". The introduction states three things: which models it covers; which documents and versions it is based on, and when they were checked; and **whether it has been verified on a physical device**.

## 1. Remember these points first

At most four points that can hurt people or damage the device:

- 【What the device does as soon as a program connects, and whether the remote controller loses control】
- 【What the device does after the program ends or the network fails, and after how long】
- 【So: the posture of the device before connecting, and the distance people must keep】
- 【Whether it falls over, rolls away or falls down after an emergency stop】

End with one sentence on the fastest way to stop it.

## 2. The device at a glance

| Item | Content |
| --- | --- |
| Weight and dimensions | 【】 |
| Operating temperature, protection class | 【】 |
| Battery life and charging | 【】 |
| Rated maximum speed and payload | 【】 |
| Network ports, Wi-Fi and other interfaces | 【】 |
| Device address and ports | 【】 |
| Lowest firmware version and the matching SDK version | 【】 |
| Meaning of the indicator lights | 【】 |

For a default password write only "see section … of the vendor's manual", never the password itself.

## 3. Hardware engineer: check and connect

1. Area and people: 【how much free space, whether a protection frame is needed, whether operators need training】
2. Model and firmware version: 【where to look, which command to use】
3. Wiring and addresses: 【which port, which address for the computer, how to confirm the connection】
4. Settings to change on the device: 【which file, how to back it up first, how to restore it】
5. How to stop it on site: 【every method in the order of use, and the posture of the device after each】

## 4. First read-only connection

| Subsection | Content |
| --- | --- |
| 4.1 Install the SDK | Commands to copy and the version that was checked |
| 4.2 Fill in the configuration and the Profile | Where the example files are, which fields change, what `interfaces.adapter_id` is |
| 4.3 Read once | What to confirm before starting, the command, and what a normal result looks like |
| 4.4 Self-check | The complete `ousif-edge verify` command for this model, with the confirmation argument that its reader asks for; what the console should show |
| 4.5 Four checks | Where battery and mode or attitude are seen on the device; where to disconnect when the self-check asks for it and how to connect again; what to watch on the device when the stop command is sent |
| 4.6 Finish | How to restore the device, which files to keep |

## 5. State mapping

| Reported field | Vendor interface | Meaning and unit |
| --- | --- | --- |
| `battery_percent` | 【function, topic or URL】 | 【conversion】 |
| 【other [common state fields](state-fields.en.md)】 | 【】 | 【】 |
| `warnings` | Judged by the edge agent | 【meaning of each code】 |

State the coordinate frame, its origin and the positive directions.

## 6. Action mapping

For later test stages. State that **the current program does not perform these actions**.

| OUSIF action | Vendor interface | State before | Notes |
| --- | --- | --- | --- |
| `robot.stop` | 【】 | 【】 | 【】 |
| `safety.stop` | 【"no interface" if there is none】 | 【】 | 【a software stop is not a hardware emergency stop】 |

## 7. Troubleshooting

| Symptom | Check first | What to do |
| --- | --- | --- |
| 【the exact message of the program】 | 【】 | 【】 |

Problems that every device can have are in section 8 of [Prepare the lab computer](lab-setup.en.md). List only those of this model here.

## 8. Test record

The report that `ousif-edge verify` writes already has the rows below: what a program can fill in is filled in, and what people confirm is left empty. Attach every report here or say where it is kept, and add the checks that only this model needs. Where the self-check cannot be run, record by hand with this table.

| Item | Record |
| --- | --- |
| Date, place | |
| Hardware engineer, deployment engineer, safety lead | |
| Model, asset number | |
| Firmware version, SDK version | |
| Connection, computer address, device address | |
| Result of the Profile check | |
| Read once: success, and the remarks it printed | |
| Continuous reports: start and end time, number of interruptions | |
| Battery: console, vendor app or remote controller | |
| Mode or attitude: console, reality | |
| Disconnection: seconds until offline, recovery without help | |
| Stop command: 409 or not, any motion of the device | |
| Differences from this manual | |
| Result: stage 1 passed or not, signature | |

## 9. Official documents

List the addresses, versions and check dates of the documents. If you find mistakes in them, add a table: what the document says, what is right, and the evidence.
