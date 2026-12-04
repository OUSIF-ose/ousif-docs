# OUSIF Phase 1 历史模拟器

> 早期零依赖 Python 参考实现。当前新版工程基线为 `ousif-protocol-spec` 与 Node.js 24 连接器核心。

## 用途

`phase1/` 用 `Universal Verb＋Profile＋Connector Hub` 展示设备注册、指令翻译、风险门禁、功能池、世界模型桥和审计的基本概念。代码仅使用 Python 标准库，可在没有真实设备的环境中理解接口结构。

```bash
cd ousif-connector-core/phase1
python conformance.py
python cli.py run
```

本次原样复跑结果为 11 项自检通过、四个模拟场景完成。该结果证明早期模拟代码可执行，不代表 MAVLink、VDA 5050、ROS 2 或 Modbus 的真实设备互操作。

## 主要模块

| 模块 | 作用 |
|---|---|
| `ousif_core.py` | 早期对象、指令和 Profile 模型 |
| `adapters.py` | 模拟协议分发桩，不是厂商实机驱动 |
| `connector_hub.py` | 内存注册、授权、风险和审计链 |
| `function_pool.py` | 能力注册与匹配概念 |
| `risk_rdp.py`、`security_tisa.py` | 风险门禁与安全概念演示 |
| `worldmodel_bridge.py` | 可替换的预测接口样例 |
| `scenarios.py` | 四个模拟场景 |

## 与新版的关系

Phase 1 中的 D0–D3 数据分级、`COMPLETED` 终态、简化信封和“分发即成功”的演示方式属于历史口径。新版统一使用 L0–L3 数据保护级别、独立风险档位、`ACCEPTED` 与 `SUCCEEDED／FAILED／UNKNOWN` 分离的事务模型，并提供 SQLite 持久化、租约代次、HTTP API 和跨仓库测试。

新版本迁移规则见 [MIGRATION.md](https://github.com/OUSIF-ose/ousif-protocol-spec/blob/main/MIGRATION.md)，中台使用说明见 [ousif-connector-core](https://github.com/OUSIF-ose/ousif-connector-core)。Phase 1 保留用于教学和差异分析，不再作为新功能的首选开发入口。

## 边界

内存态、模拟器、无生产安全验收。不得据此声明设备型号兼容、法定合规、保险效力或 OUSIF 正式认证。真实设备接入须经过官方接口、授权、异常恢复和现场验证。
