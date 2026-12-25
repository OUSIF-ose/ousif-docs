# 设备目录

> 本页由 `scripts/build-catalog.mjs` 根据 `devices/registry/` 里的文件生成，请不要直接修改。怎样登记和更新，见[设备目录的登记规则](listing.md)。
>
> 每一行写的是这个型号的**接入证据做到了哪一步**。它不是产品认证，也不代表厂商与 OUSIF 有合作关系。

## 1. 已登记的型号

目前登记了 2 个型号，接入方式都是只读：连接器只接收设备的状态，不向设备发送任何指令。**还没有型号在真机上验证过。**

| 型号 | 设备和接口 | 证据等级 | 真机验证 |
| --- | --- | --- | --- |
| [智元 D1 Ultra](agibot-d1-ultra.md) | 机器狗 `ROBOT_DOG`。厂商的本地 SDK。[适配文件](https://github.com/OUSIF-ose/ousif-connector-core/tree/main/adapters/agibot) | `SIMULATED` 模拟通过：只读程序用模拟的 SDK 测试通过，还没有在真机上运行过 | 还没有 |
| [智元灵犀 X2](agibot-x2.md)（Lingxi X2 Ultra、Lingxi X2 EDU） | 人形机器人 `ROBOT`。ROS 2 话题，消息类型来自厂商的 AimDK。[适配文件](https://github.com/OUSIF-ose/ousif-connector-core/tree/main/adapters/agibot) | `SIMULATED` 模拟通过：只读程序用模拟的 ROS 2 测试通过，还没有在真机上运行过 | 还没有 |

型号的名称链接到它的接入手册。真机验证只对写明的型号和固件版本有效，有效期 12 个月。

## 2. 各证据等级的型号数

| 证据等级 | 含义 | 型号数 |
| --- | --- | --- |
| `DEVICE_VERIFIED` 真机验证 | 指定型号和固件的设备通过了某个测试阶段，有签字的自检报告 | 0 |
| `SIMULATED` 模拟通过 | 读取程序用模拟的 SDK 或模拟的设备测试通过 | 2 |
| `DECLARED` 已声明 | 适配文件和型号手册已经提交，还没有测试结果 | 0 |

## 3. 不在目录里的设备

说 MAVLink、VDA 5050 或 ROS 2 标准消息的设备，用通用的读取程序就能只读接入，见[按协议接入](protocols.md)。其他设备按[接入新厂商、新型号](new-device.md)做适配。做完以后，按[登记规则](listing.md)把型号加进目录。

<!-- OUSIF-ENGLISH-SECTION -->
## Full English version

[Read the complete English translation](catalog.en.md). The Chinese document is the working source of truth; both language versions must be updated in the same change.
