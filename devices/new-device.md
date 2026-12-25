# 接入新厂商、新型号

> 写给做设备适配的工程师，包括设备厂商的工程师。目标是先做到只读接入，动作以后再逐项增加。
>
> 连接器的代码不用改。一个型号只需要一个读取类和几个填写好的文件，下面用厂商 `acme`、型号 `r2` 举例。

## 1. 要做出哪几样东西

| 交付物 | 说明 | 做法 |
| --- | --- | --- |
| 厂商信息表 | 厂商的接口、连接方式和停止方法 | 第 2 节 |
| 接口绑定 | 每个状态和动作对应厂商的哪个接口 | 第 4 节 |
| 读取程序 | 从厂商接口读状态，换算成通用单位 | 第 5 节 |
| 设备 Profile 和配置示例 | 同型号的每台设备都从它开始填 | 第 6 节 |
| 型号手册 | 接线、第一次连接、排查和测试记录 | 第 8 节 |

## 2. 向厂商要资料

把[厂商信息表](vendor-form.md)发给厂商。拿到之后先看两个问题的答案，它们决定读取程序怎么写：

- **一连上，遥控器会不会失去控制权？** 会的话，设备必须先处于安全姿态，由现场人员确认后才能启动程序。智元 D1 Ultra 就是这样。
- **程序退出或断网后，设备会做什么？** 会倒下、滑行或坠落的，第一次测试前要先准备好场地和保护措施。

## 3. 生成一套文件

需要 Python 3.10 以上，在自己的开发电脑上做。不需要真机，也不需要克隆任何仓库：

```bash
pip install "git+https://github.com/OUSIF-ose/ousif-connector-core.git#subdirectory=packages/edge"
mkdir acme-ousif && cd acme-ousif
ousif-edge new acme r2
```

第一条命令安装边缘代理的公共包 [`ousif-edge`](https://github.com/OUSIF-ose/ousif-connector-core/blob/main/packages/edge/README.md)，它只用 Python 标准库。`acme-ousif` 可以是任何文件夹，例如厂商自己的仓库。Windows 上把下面命令里的 `python3` 换成 `python`。

设备说 MAVLink、VDA 5050 或 ROS 2 标准消息的，生成时加上 `--interface`。这样读取程序不用自己写，第 5 节可以跳过；配置里填什么、能读到哪些状态，见[按协议接入](protocols.md)。

```bash
ousif-edge new acme x1 --interface mavlink
ousif-edge new acme t100 --interface vda5050
ousif-edge new acme m1 --interface ros2
```

厂商名用小写英文字母和数字；型号还可以用连字符，例如 `scout-pro`。同一厂商再加一个型号，换个型号名再执行一次。生成的文件都在 `adapters/acme/`：

| 文件 | 内容 |
| --- | --- |
| `bindings/r2.binding.json` | 接口绑定 |
| `edge/r2_readonly.py` | 读取程序 |
| `edge/config/r2.example.json` | 边缘代理配置 |
| `edge/fake_sdk/acme_sdk.py` | 模拟的厂商 SDK，测试时代替真正的 SDK。加了 `--interface` 的型号没有这个文件，它们的模拟设备在 `ousif-edge` 包里 |
| `edge/test/test_r2.py` | 读取程序的测试 |
| `profiles/r2.device-profile.json` | 设备 Profile |

它们用模拟的 SDK 或模拟的设备马上就能运行。这时读到的每一条状态都带有提醒 `SIMULATED_SOURCE`，表示数据不是来自真机：

```bash
python3 adapters/acme/edge/r2_readonly.py --config adapters/acme/edge/config/r2.example.json --once
```

要自己填写的地方都标着 `TODO`，`ousif-edge check` 会逐个文件列出所在的行。没有填完，检查不会通过，也不能登记真机。

## 4. 写接口绑定

打开 `bindings/r2.binding.json`，把厂商信息表第 4 节的内容填进去。格式由 [`binding.schema.json`](https://github.com/OUSIF-ose/ousif-connector-core/blob/main/packages/edge/ousif_edge/schemas/binding.schema.json) 检查，要点是：

- `state` 里每个状态写一条：[通用状态字段](state-fields.md)的名称、厂商的接口、单位和换算方法。
- `connection.takes_control`：连接后遥控器会失去控制权的写 `true`。
- `status`：只核对过文档的写 `documented-not-verified-on-robot`，在真机上逐条验证之后才改成 `verified-on-robot`。
- `actions` 以后用，可以先只写停止和基本动作。厂商没有对应接口的，接口写 `null`，状态写 `no-equivalent`。
- 写明来源：哪份文件、哪一节、哪个版本。手册和实际接口不一致时，以实际能调用的为准，并把笔误记下来。

## 5. 写读取程序

生成时加了 `--interface` 的型号跳过这一节。其他型号打开 `edge/r2_readonly.py`。登记、上报、断线处理都已经由公共部分做好，只需要改 `connect()` 和 `read()`：

| 厂商接口 | `connect()` 做什么 | `read()` 做什么 | 参考 |
| --- | --- | --- | --- |
| SDK 函数 | 加载 SDK 并连接，用 `ReadOnly` 只放行读取函数 | 调用读取函数 | [D1 Ultra](https://github.com/OUSIF-ose/ousif-connector-core/blob/main/adapters/agibot/edge/d1_readonly.py) |
| ROS 2 话题，用的是厂商自己的消息类型 | 建立节点，订阅状态话题 | 取最近一次收到的消息；超过几秒没有新消息，抛出 `DeviceLost` | [灵犀 X2](https://github.com/OUSIF-ose/ousif-connector-core/blob/main/adapters/agibot/edge/x2_readonly.py) |
| MQTT、WebSocket 推送 | 建立连接，在后台保存最近一条消息和收到的时间 | 返回最近一条；太旧就抛出 `DeviceLost` | 思路与 ROS 2 相同 |
| HTTP 接口 | 试读一次，确认地址和授权 | 请求状态接口，设置超时；失败就抛出 `DeviceLost` | — |
| 厂商云 | 同 HTTP 或 MQTT，密钥从环境变量读取 | 同左；上报间隔不要超过厂商的调用限制 | — |

规则对所有厂商相同：

1. 只调用读取函数，不调用任何会让设备动作的函数。
2. 名称和单位按[通用状态字段](state-fields.md)，厂商特有的状态用 `acme_` 开头。
3. 读不到就抛出 `DeviceLost`，不要返回上一次的旧数据，也不要用 0 代替。
4. 连接会改变控制权的设备，要写 `confirm`：现场人员必须加上指定的参数才能启动，断线后也不会自动重连。写法见 D1 Ultra 的程序。
5. 账号、密钥和密码从环境变量读取，不写进配置文件和代码。

读取类能用的全部选项见 [`packages/edge`](https://github.com/OUSIF-ose/ousif-connector-core/blob/main/packages/edge/README.md)。

## 6. 填设备 Profile 和配置

1. 按[设备 Profile 填写指南](profile-guide.md)填写 `profiles/r2.device-profile.json`，第 3、4 节的字段都要填。`capabilities.properties` 与 `read()` 返回的名称一致。
2. 在 `edge/config/r2.example.json` 里填写设备的默认地址和 SDK 的位置。

## 7. 测试

1. 把 `edge/fake_sdk/acme_sdk.py` 改成与厂商 SDK 相同的函数和单位，再让 `edge/test/test_r2.py` 覆盖这几种情况：正常读取、连不上、读到一半断开、SDK 没安装、动作函数调用不到。
2. 执行下面的命令。它运行单元测试，检查 Profile、绑定和配置的格式，核对状态名称，并列出还留着的 `TODO`。每一处都写明在哪个文件、要改什么；全部通过时返回 0，可以放进自己的 CI。

   ```bash
   ousif-edge check
   ```

3. 按[实验室电脑准备](lab-setup.md)在真实的连接器上演练一遍。用模拟设备时，自检的结果是 `REHEARSAL`。
4. 设备到场后，按[总览](README.md)第 4 节做阶段 0 和阶段 1 的自检，把生成的报告保存好。

## 8. 写型号手册

1. 复制[型号手册模板](model-template.md)，中英文各一份，文件名用 `厂商-型号`，例如 `acme-r2.md`、`acme-r2.en.md`。
2. 保留九个小节，逐项填写。没有在真机上验证过的内容，在开头写明。
3. 按[设备目录的登记规则](listing.md)加一个登记文件，型号就会出现在[设备目录](catalog.md)里。

## 9. 提交

适配文件放在哪里，由厂商决定：

- 留在厂商自己的仓库。SDK 和适配文件都由厂商保管，在型号手册里写明仓库的地址。
- 贡献到 `ousif-connector-core`：把 `adapters/acme/` 放进该仓库的 `adapters/`，开一个 PR，CI 会执行同样的 `ousif-edge check`。

型号手册和设备目录的登记文件都提交到 `ousif-docs`，开一个 PR。说明里写清：

- 厂商资料的来源和版本。
- 做过哪些测试，哪些还没有在真机上验证。
- 用到了哪些新的状态字段或设备类型。

厂商标明保密的资料和没有公开授权的 SDK 文件，不要放进仓库。

<!-- OUSIF-ENGLISH-SECTION -->
## Full English version

[Read the complete English translation](new-device.en.md). The Chinese document is the working source of truth; both language versions must be updated in the same change.
