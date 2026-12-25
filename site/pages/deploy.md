# 参考实现与部署

> 参考实现是按 OUSIF 规范实现的连接器，可直接部署运行。本页说明它的组成、三种部署方式和部署后的验证方法。代码和配置在 [ousif-connector-core](https://github.com/OUSIF-ose/ousif-connector-core)，当前版本为 v{{release}}。

## 1. 组成与部署方式

| 组成 | 位置 | 说明 |
| --- | --- | --- |
| 连接器核心 | `packages/core` | 北向接口、设备登记、遥测、指令事务、控制租约和审计 |
| 边缘代理 | `packages/edge` | 可以安装的 Python 包 `ousif-edge`：真机只读接入的公共部分、检查命令和新厂商的适配模板 |
| 风险减量库 | `packages/risk-reduction` | 风险事件的评估规则 |
| 适配器 | `adapters/` | 智元、大疆和配送流程的适配器 |
| 控制台 | `apps/console` | 浏览器界面 |
| 部署配置 | `deploy/` | Docker Compose 文件、Nginx 示例和说明 |

| 部署方式 | 启动方法 | 是否接入真机 |
| --- | --- | --- |
| 本机试用与开发 | npm | 否 |
| 服务器或 NAS 上的演示环境 | `deploy/compose.dev.yml` | 否 |
| 实验室环境 | `deploy/compose.lab.yml` | 是，只读 |

公网服务器只使用演示环境。接入真机的连接器部署在实验室内，不得从公网访问。

## 2. 本机试用

需要 Node.js 24 或更高版本。

```bash
git clone https://github.com/OUSIF-ose/ousif-connector-core.git
cd ousif-connector-core
npm install
npm run console:install
npm run console:dev
```

用浏览器打开 `http://localhost:7100/`。其中的设备均为模拟设备，可以自由操作。

## 3. 演示环境

主机上只需要 Docker。在仓库根目录执行：

```bash
docker build -t ousif-connector:{{release}} .
docker compose -f deploy/compose.dev.yml up -d
curl --fail http://127.0.0.1:18080/healthz
```

- 默认只监听本机的 18080 端口，由 Nginx 转发到 `/ousif-lab/`。配置示例见 `deploy/nginx/ousif-lab.conf.example`。
- 演示环境没有账号系统，不得存放真实设备、个人信息或业务数据。
- 群晖 NAS、离线升级、限流和回退的做法见 [deploy/README.md](https://github.com/OUSIF-ose/ousif-connector-core/blob/main/deploy/README.md)。

## 4. 实验室环境

按[实验室电脑准备](../../devices/lab-setup.md)操作。该手册从安装系统软件开始，包括启动、演练、备份和回退。真机目前为只读接入：连接器接收设备状态，不向真机发送指令。

## 5. 部署验证

访问 `/healthz`，核对三项：

| 字段 | 预期值 |
| --- | --- |
| `ok` | `true` |
| `version` | 所部署的版本 |
| `simulation_only` | 演示环境为 `true`，实验室环境为 `false` |

`simulation_only` 与预期不符时，应先停止操作，核对所用的 Compose 文件。
