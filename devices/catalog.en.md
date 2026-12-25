# Device catalog

> This page is written by `scripts/build-catalog.mjs` from the files in `devices/registry/`; please do not edit it. How to add and update a model is in the [rules of the device catalog](listing.en.md).
>
> Each row says **how far the evidence for the onboarding of a model goes**. It is no product certification, and it does not mean that the vendor cooperates with OUSIF.
>
> This is the full English translation of [`catalog.md`](catalog.md). The Chinese document is the working source of truth; both language versions must be updated in the same change.

## 1. Listed models

2 models are listed, all with read-only access: the connector only receives the state of the device and sends it no command. **No model has been verified on a physical device yet.**

| Model | Device and interface | Evidence | On a device |
| --- | --- | --- | --- |
| [AgiBot D1 Ultra](agibot-d1-ultra.en.md) | Robot dog `ROBOT_DOG`. Local SDK of the vendor. [Adapter files](https://github.com/OUSIF-ose/ousif-connector-core/tree/main/adapters/agibot) | `SIMULATED`: The read-only program passes its tests with a simulated SDK; it has not been run on a physical robot | Not yet |
| [AgiBot Lingxi X2](agibot-x2.en.md) (Lingxi X2 Ultra, Lingxi X2 EDU) | Humanoid robot `ROBOT`. ROS 2 topics with the message types of the vendor's AimDK. [Adapter files](https://github.com/OUSIF-ose/ousif-connector-core/tree/main/adapters/agibot) | `SIMULATED`: The read-only program passes its tests with a simulated ROS 2; it has not been run on a physical robot | Not yet |

The name of a model links to its manual. A verification on a device holds only for the model and the firmware version that it names, for 12 months.

## 2. Models at each evidence level

| Evidence level | Meaning | Models |
| --- | --- | --- |
| `DEVICE_VERIFIED` | A device of a named model and firmware passed a test stage, with a signed self-check report | 0 |
| `SIMULATED` | The reader passes its tests with a stand-in for the SDK or for the device | 2 |
| `DECLARED` | The adapter files and the manual of the model exist; there is no test result yet | 0 |

## 3. Devices that are not in the catalog

A device that speaks MAVLink, VDA 5050 or standard ROS 2 messages is connected read-only with a generic reader; see [Connect by protocol](protocols.en.md). Any other device is adapted as [Connect a new vendor or model](new-device.en.md) says. After that, add the model to the catalog as the [rules](listing.en.md) say.
