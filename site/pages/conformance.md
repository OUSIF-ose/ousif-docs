# 一致性测试

> 一致性测试检验一个连接器实现是否符合 OUSIF 规范。测试仅通过 HTTP 接口进行，不依赖实现的源代码，因此与实现所用的语言无关。

## 1. 测试范围

[ousif-conformance-suite](https://github.com/OUSIF-ose/ousif-conformance-suite) `{{release}}` 对应规范 `{{release}}`，共 {{cases}} 条用例：

| 用例 | 内容 |
| --- | --- |
| `OUSIF-API-001`–`005` | 健康检查、系统信息、未知接口的错误格式、适配器目录、登记模拟设备 |
| `OUSIF-API-006`–`009` | 对每个相关操作发送必须拒绝的请求：没有密钥、密钥错误、租户无效、JSON 格式错误 |
| `OUSIF-NEG-001`–`020` | 必须被拒绝的操作，例如没有租约就下发控制动作。其中 2 条要等南向传输规范确定后才能测 |
| `OUSIF-NEG-021`–`023` | 真机的只读边界：对真机的指令（包括软件停止）和控制租约必须被拒绝，真机不能重新登记成模拟设备 |

## 2. 运行方法

先启动被测的连接器，再执行：

```bash
git clone https://github.com/OUSIF-ose/ousif-conformance-suite.git
cd ousif-conformance-suite
npm ci
node run-all.mjs --target http://127.0.0.1:8080
```

- 只对模拟环境运行。用例会新建测试租户，并在里面登记设备、下发任务。
- 一次运行大约发出 300 个请求，运行前把 `OUSIF_RATE_LIMIT` 调到 6000。
- 连接器设了访问密钥时加 `--api-key`，会多测两条鉴权用例。
- 连接器允许登记真机时加 `--live-devices`，会多测三条真机边界用例。**只对没有连接任何真机的连接器这样做**，用例会发送停止指令。

结果写在 `reports/conformance-report.md`，列出每条用例的结果、请求证据和覆盖率。有用例失败时，命令的退出码不是 0。

## 3. 结果的含义

| 证据等级 | 意思 |
| --- | --- |
| `DECLARED` | 实现方自己的说法，还没有验证 |
| `SIMULATED` | 模拟器或公开样例通过 |
| `VENDOR_ACCEPTED` | 厂商服务已受理，不代表动作做完 |
| `DEVICE_VERIFIED` | 指定型号和固件的真机报告 |
| `INTEROPERABLE` | 至少两种不同实现之间互相验证过 |

一致性测试只产生 `SIMULATED` 等级的证据。通过测试不等于产品认证、厂商兼容或真机安全验收。

各个设备型号的接入证据做到了哪一级，公布在[设备目录](../../devices/catalog.md)里，登记和评审的办法见[设备目录的登记规则](../../devices/listing.md)。

## 4. 各版本的测试结果

参考实现每次发布前运行全部用例，其中真机边界的用例对另一个允许登记真机的实例运行。报告附在[参考实现的发布页](https://github.com/OUSIF-ose/ousif-connector-core/releases)。

| 版本 | 通过 | 失败 | 暂不适用 | 规范缺口 |
| --- | --- | --- | --- | --- |
| v{{release}} | {{passed}} | {{failed}} | {{skipped}} | 0 |

功能用例目前调用规范 {{operations}} 个操作中的 {{functional}} 个，通用请求检查调用 {{shared}} 个。扩大功能用例的覆盖范围是 v0.11.0 的工作项，见[版本与路线图](roadmap.md)。
