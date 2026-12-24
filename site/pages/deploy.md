# 部署连接器

> 先看第 1 节选用途，再照对应的一节做。代码和配置都在 [ousif-connector-core](https://github.com/OUSIF-ose/ousif-connector-core)。

## 1. 选哪一种

| 用途 | 用什么启动 | 能接真机吗 |
| --- | --- | --- |
| 在自己电脑上试用、开发 | npm | 不能 |
| 服务器或 NAS 上给别人看的演示环境 | `deploy/compose.dev.yml` | 不能 |
| 实验室里接真机 | `deploy/compose.lab.yml` | 能，只读 |

公网服务器只用第二种。真机的连接器放在实验室里，不能从公网访问。

## 2. 在自己电脑上试用

需要 Node.js 24 或更高版本。

```bash
git clone https://github.com/OUSIF-ose/ousif-connector-core.git
cd ousif-connector-core
npm install
npm run console:install
npm run console:dev
```

浏览器打开 `http://localhost:7100/`。里面是模拟设备，可以随便操作。

## 3. 服务器或 NAS 上的演示环境

主机上只需要 Docker。在仓库根目录执行：

```bash
docker build -t ousif-connector:{{release}} .
docker compose -f deploy/compose.dev.yml up -d
curl --fail http://127.0.0.1:18080/healthz
```

- 默认只监听本机的 18080 端口，由 Nginx 转发到 `/ousif-lab/`。配置示例是 `deploy/nginx/ousif-lab.conf.example`。
- 演示环境没有账号系统，不要放真实设备、个人信息或业务数据。
- 群晖 NAS、离线升级、限流和回退的做法见 [deploy/README.md](https://github.com/OUSIF-ose/ousif-connector-core/blob/main/deploy/README.md)。

## 4. 实验室里接真机

按[实验室电脑准备](../../devices/lab-setup.md)做。它从装系统软件开始，包括启动、演练、备份和回退。

## 5. 怎么知道装对了

打开 `/healthz`，核对三项：

| 字段 | 应该是 |
| --- | --- |
| `ok` | `true` |
| `version` | 你要装的版本 |
| `simulation_only` | 演示环境是 `true`，实验室真机环境是 `false` |

`simulation_only` 与预期不符时，先停下来核对用的是哪一份 compose 文件。
