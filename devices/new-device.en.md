# Connect a new vendor or model

> For the engineers who adapt a device, including those of the device vendor. The goal is read-only access first; actions follow one by one later.
>
> The code of the connector does not change. A model needs one reader class and a few files filled in. The examples below use the vendor `acme` and the model `r2`.
>
> This is the full English translation of [`new-device.md`](new-device.md). The Chinese document is the working source of truth; both language versions must be updated in the same change.

## 1. What you deliver

| Deliverable | Purpose | How |
| --- | --- | --- |
| Vendor form | Interfaces, connection and stop methods of the vendor | Section 2 |
| Interface binding | Which vendor interface provides each state and action | Section 4 |
| Reader | Reads the state from the vendor interface and converts it to the common units | Section 5 |
| Example Device Profile and configuration | The starting point for every device of the model | Section 6 |
| Manual of the model | Wiring, first connection, troubleshooting and test record | Section 8 |

## 2. Ask the vendor

Send the [vendor form](vendor-form.en.md) to the vendor. When it comes back, look at two answers first, because they decide how the reader is written:

- **Does the remote controller lose control as soon as a program connects?** If so, the device must be in a safe posture first, and the program starts only after a person on site confirms it. The AgiBot D1 Ultra is such a device.
- **What does the device do after the program ends or the network fails?** If it falls over, rolls away or falls down, prepare the area and the protection before the first test.

## 3. Create the files

This needs Python 3.10 or later on your development computer. It needs no physical device and no copy of any repository:

```bash
pip install "git+https://github.com/OUSIF-ose/ousif-connector-core.git#subdirectory=packages/edge"
mkdir acme-ousif && cd acme-ousif
ousif-edge new acme r2
```

The first command installs [`ousif-edge`](https://github.com/OUSIF-ose/ousif-connector-core/blob/main/packages/edge/README.en.md), the package that every edge agent shares; it uses the Python standard library only. `acme-ousif` can be any folder, for example a repository of the vendor. On Windows, write `python` instead of `python3` in the commands below.

For a device that speaks MAVLink, VDA 5050 or standard ROS 2 messages, add `--interface`. The reader is then not written by you, and section 5 can be skipped; what to fill in and which states can be read is in [Connect by protocol](protocols.en.md).

```bash
ousif-edge new acme x1 --interface mavlink
ousif-edge new acme t100 --interface vda5050
ousif-edge new acme m1 --interface ros2
```

The vendor is written in lower-case letters and digits; the model may also contain hyphens, such as `scout-pro`. For a further model of the same vendor, run the command again with the other model. All files are in `adapters/acme/`:

| File | Content |
| --- | --- |
| `bindings/r2.binding.json` | Interface binding |
| `edge/r2_readonly.py` | Reader |
| `edge/config/r2.example.json` | Edge agent configuration |
| `edge/fake_sdk/acme_sdk.py` | Stands in for the vendor SDK in the tests. A model created with `--interface` has no such file; its stand-in is in the package `ousif-edge` |
| `edge/test/test_r2.py` | Tests of the reader |
| `profiles/r2.device-profile.json` | Device Profile |

They run at once with the stand-in for the SDK or for the device. Every state that is read this way carries the warning `SIMULATED_SOURCE`, which says that the values do not come from a physical device:

```bash
python3 adapters/acme/edge/r2_readonly.py --config adapters/acme/edge/config/r2.example.json --once
```

Everything you have to fill in is marked `TODO`; `ousif-edge check` lists the lines, file by file. Until all of it is done, the check fails and no physical device can be registered.

## 4. Write the interface binding

Open `bindings/r2.binding.json` and enter the answers from section 4 of the vendor form. The format is checked by [`binding.schema.json`](https://github.com/OUSIF-ose/ousif-connector-core/blob/main/packages/edge/ousif_edge/schemas/binding.schema.json). The main points:

- `state` has one entry per state: the name of the [common state field](state-fields.en.md), the vendor interface, the unit and the conversion.
- `connection.takes_control` is `true` if the remote controller loses control when a program connects.
- `status` is `documented-not-verified-on-robot` as long as only the documents were checked. It becomes `verified-on-robot` only after every entry was verified on the physical device.
- `actions` are for later; the stop and the basic actions are enough for now. If the vendor has no interface for one, write `null` for the interface and `no-equivalent` for the status.
- Give the source: which document, section and version. If the manual and the real interface differ, follow what can really be called, and note the mistake.

## 5. Write the reader

Skip this section for a model created with `--interface`. For any other model, open `edge/r2_readonly.py`. The shared part takes care of registration, reports and recovery; you only change `connect()` and `read()`:

| Vendor interface | What `connect()` does | What `read()` does | Example |
| --- | --- | --- | --- |
| SDK functions | Loads the SDK and connects; `ReadOnly` lets only the reading functions through | Calls the reading functions | [D1 Ultra](https://github.com/OUSIF-ose/ousif-connector-core/blob/main/adapters/agibot/edge/d1_readonly.py) |
| ROS 2 topics with message types of the vendor | Creates a node and subscribes to the state topics | Takes the latest message; raises `DeviceLost` if none arrived for several seconds | [Lingxi X2](https://github.com/OUSIF-ose/ousif-connector-core/blob/main/adapters/agibot/edge/x2_readonly.py) |
| MQTT, WebSocket push | Connects and keeps the latest message and its arrival time in the background | Returns the latest message; raises `DeviceLost` if it is too old | Same idea as ROS 2 |
| HTTP interface | Reads once to check the address and the permission | Requests the state with a timeout; raises `DeviceLost` on failure | — |
| Vendor cloud | Like HTTP or MQTT, with the key from an environment variable | The same; the report interval must respect the call limit of the vendor | — |

The rules are the same for every vendor:

1. Call reading functions only, never a function that makes the device act.
2. Names and units follow the [common state fields](state-fields.en.md); a state that only this vendor has starts with `acme_`.
3. If the state cannot be read, raise `DeviceLost`. Never return the previous values or 0 instead.
4. If connecting changes who controls the device, write `confirm`: a person on site must add the given argument to start the program, and it never reconnects by itself. See the program of the D1 Ultra.
5. Accounts, keys and passwords come from environment variables, never from the configuration file or the code.

[`packages/edge`](https://github.com/OUSIF-ose/ousif-connector-core/blob/main/packages/edge/README.en.md) lists every option of a reader.

## 6. Fill in the Device Profile and the configuration

1. Fill in `profiles/r2.device-profile.json` with the [Device Profile guide](profile-guide.en.md), all fields of its sections 3 and 4. `capabilities.properties` contains the same names as `read()` returns.
2. Enter the default address of the device and the location of the SDK in `edge/config/r2.example.json`.

## 7. Test

1. Give `edge/fake_sdk/acme_sdk.py` the same functions and units as the vendor SDK. `edge/test/test_r2.py` must cover: a normal reading, no answer, a connection that is lost while reading, a missing SDK, and motion functions that cannot be reached.
2. Run the command below. It runs the unit tests, checks the format of the Profile, binding and configuration and the names of the states, and lists every `TODO` that is left. Each finding names the file and what to change; the command returns 0 when everything fits, so it can run in your own CI.

   ```bash
   ousif-edge check
   ```

3. Rehearse with a real connector as described in [Prepare the lab computer](lab-setup.en.md). With a stand-in for the device, the result of the self-check is `REHEARSAL`.
4. When the device is there, run the self-check of stages 0 and 1 as section 4 of the [overview](README.en.md) says, and keep the report that it writes.

## 8. Write the manual of the model

1. Copy the [template](model-template.en.md) in Chinese and in English and name the files `vendor-model`, such as `acme-r2.md` and `acme-r2.en.md`.
2. Keep the nine sections and fill in every item. State at the top what has not been verified on a physical device.
3. Add an entry as the [rules of the device catalog](listing.en.md) say; the model then appears in the [device catalog](catalog.en.md).

## 9. Submit

Where the adapter files live is the vendor's choice:

- In a repository of the vendor. The SDK and the adapter files stay with the vendor; the manual of the model names the repository.
- In `ousif-connector-core`: put `adapters/acme/` into `adapters/` of that repository and open a pull request; CI runs the same `ousif-edge check`.

The manual of the model and its entry for the device catalog always go to `ousif-docs`, as a pull request. State in the description:

- Sources and versions of the vendor documents.
- Which tests were done, and what has not been verified on a physical device.
- New state fields or kinds of devices, if there are any.

Documents that the vendor marks as confidential, and SDK files without a public licence, never go into the repository.
