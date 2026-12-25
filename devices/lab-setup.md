# 实验室电脑准备

> 写给部署工程师。做完这一页，实验室里就有一台可以接真机的连接器，任何厂商的设备都用它。设备还没到也可以先做，并用第 6 节的示例设备演练一遍。

命令都在实验室电脑的终端里执行。程序装在 `/opt`，配置放在 `/etc/ousif`。

## 1. 电脑和网络

| 项目 | 要求 |
| --- | --- |
| 系统 | Ubuntu 22.04，装在实体机上，不用虚拟机或 WSL。厂商 SDK 要求别的系统时，以型号手册为准 |
| 处理器 | x86_64（一般的台式机、笔记本）。用其他处理器之前，先确认厂商 SDK 支持 |
| 网卡 | 每台设备单独用一块网卡。网口不够时加 USB 网卡 |
| 位置 | 放在设备旁边。不用云服务器，也不用日常办公电脑 |
| 时间 | `timedatectl` 显示 `System clock synchronized: yes` |

先列一张表，写清每块网卡接哪台设备。设备地址从型号手册第 2、3 节查，下面是智元两款的例子：

| 网卡 | 接到 | 电脑地址 | 设备地址 |
| --- | --- | --- | --- |
| 有线 1 | 灵犀 X2 背部网口 | `10.0.1.2/24`，固定 | X2 Ultra `10.0.1.41`；X2 EDU `10.0.1.40` |
| Wi-Fi | D1 Ultra 的热点 | 自动获取 `192.168.234.x` | `192.168.234.1` |

- 各条线路要在不同的网段。两台设备出厂就是同一个网段时，不能同时接在一台电脑上：换一台电脑，或按厂商的方法改掉其中一台的地址。
- 设备的网络不接路由器，也不接办公网。安装软件需要上网时，先装好再接设备。
- 只有云端接口的设备，电脑另外用一块网卡上网，不要和设备共用。

给网卡设置固定地址。`IFACE` 换成第一条命令显示的网卡名，`NAME` 自己起，`ADDRESS` 是表里的电脑地址：

```bash
nmcli device status
IFACE=enp3s0
NAME=x2
ADDRESS=10.0.1.2/24
sudo nmcli con add type ethernet ifname "$IFACE" con-name "$NAME" \
  ipv4.method manual ipv4.addresses "$ADDRESS" ipv4.never-default yes ipv6.method disabled
sudo nmcli con up "$NAME"
```

## 2. 安装软件

```bash
sudo apt update
sudo apt install -y git curl docker.io docker-compose-v2 python3-pip
sudo install -d -o "$USER" /opt/ousif-connector-core /opt/ousif-protocol-spec /etc/ousif
git clone https://github.com/OUSIF-ose/ousif-connector-core.git /opt/ousif-connector-core
git clone https://github.com/OUSIF-ose/ousif-protocol-spec.git /opt/ousif-protocol-spec
python3 -m pip install --user /opt/ousif-connector-core/packages/edge
python3 -m ousif_edge --version
```

最后两条命令安装边缘代理的公共包 `ousif-edge`，并显示它的版本。厂商 SDK 按各型号手册的第 4 节安装。

## 3. 启动连接器

```bash
cd /opt/ousif-connector-core
cp deploy/lab.env.example deploy/lab.env
sed -i "s/^OUSIF_API_KEY=.*/OUSIF_API_KEY=$(openssl rand -hex 32)/" deploy/lab.env
chmod 600 deploy/lab.env
sudo docker compose --env-file deploy/lab.env -f deploy/compose.lab.yml up -d --build
curl --fail http://127.0.0.1:18080/healthz
```

最后一条命令应显示 `"ok":true` 和 `"simulation_only":false`。第二项表示这台连接器允许登记真机。

`deploy/lab.env` 里是访问密钥，不要提交到 Git，也不要发到聊天群。

## 4. 打开控制台

1. 查看密钥：`grep OUSIF_API_KEY /opt/ousif-connector-core/deploy/lab.env`
2. 在这台电脑的浏览器打开 `http://127.0.0.1:18080/`，输入密钥。
3. 右上角应显示“真机只读接入”。

控制台默认只能在这台电脑上打开。确实需要从实验室的另一台电脑看时，把 `lab.env` 里的 `OUSIF_BIND_HOST` 改成这台电脑在实验室网络里的地址，再执行一次第 3 节的 `docker compose` 命令。不要改成 `0.0.0.0`。

## 5. 放好设备 Profile 和配置

每个型号的示例文件在 `adapters/<厂商>/` 下。前两行换成你的厂商和型号，例如灵犀 X2 Ultra 的型号写 `x2-ultra`。适配文件由厂商自己保管的，第三行换成厂商给的文件夹：

```bash
VENDOR=agibot
MODEL=d1-ultra
cd /opt/ousif-connector-core/adapters/$VENDOR
cp profiles/$MODEL.device-profile.json /etc/ousif/
cp edge/config/$MODEL.example.json /etc/ousif/$MODEL.json
```

1. 按[设备 Profile 填写指南](profile-guide.md)修改 `/etc/ousif/` 里的 `型号.device-profile.json`。
2. 按型号手册第 4 节修改 `/etc/ousif/` 里的 `型号.json`。其中的 `profile` 要指向上一步的文件。
3. 校验 Profile。这条命令不需要在电脑上安装 Node.js：

```bash
sudo docker run --rm -v /opt/ousif-protocol-spec:/spec -v /etc/ousif:/profiles:ro -w /spec node:24-alpine \
  sh -c "npm ci --silent && npm run --silent check:device-profile -- /profiles/$MODEL.device-profile.json"
```

显示 `PASS` 就可以用；显示 `FAIL` 时，下面会写明改哪一项。

## 6. 没有真机时先演练

`ousif-edge` 里带着一台示例设备，自带模拟的 SDK，可以先把整个过程走一遍：

```bash
mkdir -p ~/ousif-rehearsal && cd ~/ousif-rehearsal
python3 -m ousif_edge example           # 在当前文件夹生成 adapters/example/
set -a; . /opt/ousif-connector-core/deploy/lab.env; set +a        # 把访问密钥读进当前终端
python3 adapters/example/edge/rover_readonly.py --config adapters/example/edge/config/rover.example.json
```

1. 控制台“设备与接入”页出现“示例巡检车 实验室 01”，标签是“真机 · 只读 · 在线”，下面列出电量、速度等状态。
2. 按 Ctrl+C 停止程序，20 秒内标签变成“离线”。
3. 向它发停止指令，应返回 409，提示没有发送任何指令：

```bash
curl -s -w "\nHTTP %{http_code}\n" -H "X-API-Key: $OUSIF_API_KEY" -H "Content-Type: application/json" \
  -d '{"device_id":"example-rover-lab-01","action":"safety.stop","issuer":"operator"}' \
  http://127.0.0.1:18080/connector/v1/demo/tasks
```

4. 用自检命令把同样的过程再走一遍，它会生成一份测试报告。结果是 `REHEARSAL`，报告第一行写着“演练”，因为数据来自模拟的设备，而且只上报了 1 分钟。真机做阶段 1 时不加 `--minutes`。

```bash
python3 -m ousif_edge verify adapters/example/edge/rover_readonly.py --config adapters/example/edge/config/rover.example.json --minutes 1
```

5. 清空演练数据，重新启动连接器。**接过真机以后不要再用 `down -v`，它会删除全部记录。**

```bash
sudo docker compose --env-file deploy/lab.env -f deploy/compose.lab.yml down -v
sudo docker compose --env-file deploy/lab.env -f deploy/compose.lab.yml up -d
```

## 7. 日常操作

以下命令都在 `/opt/ousif-connector-core` 下执行。为了简短，先定义 `lab`：

```bash
alias lab='sudo docker compose --env-file deploy/lab.env -f deploy/compose.lab.yml'
```

| 要做的事 | 命令 |
| --- | --- |
| 看日志 | `lab logs --tail 100` |
| 停止、启动 | `lab stop`、`lab start` |
| 备份数据 | 先 `lab stop`，再执行下方的备份命令，最后 `lab start` |
| 升级 | 先备份，用 `git log --oneline -1` 记下当前提交号，再 `git pull --ff-only`，然后 `lab up -d --build`，最后重新执行第 2 节的 `pip install` 命令 |
| 退回旧版本 | `git checkout 记下的提交号`，再 `lab up -d --build` |

```bash
sudo docker run --rm -v ousif-lab_ousif-lab-data:/data:ro -v "$HOME":/backup node:24-alpine \
  tar czf /backup/ousif-lab-$(date +%Y%m%d-%H%M).tgz -C /data .
```

## 8. 排查

| 现象 | 原因 | 处理 |
| --- | --- | --- |
| 启动时报 `required variable OUSIF_API_KEY is missing a value` | `deploy/lab.env` 没有填密钥 | 重新执行第 3 节的 `sed` 命令 |
| 启动时报 `port is already allocated` | 18080 端口被占用，常见于同一台电脑还运行着模拟环境 | 停掉模拟环境；或修改 `lab.env` 的 `OUSIF_BIND_PORT`，同时修改边缘代理配置的 `connector_url` |
| 边缘代理提示 `没有设置环境变量 OUSIF_API_KEY` 或 `连接器返回 401` | 当前终端没有密钥，或密钥不一致 | 在 `/opt/ousif-connector-core` 执行 `set -a; . deploy/lab.env; set +a` |
| `连接器返回 403 LIVE_DEVICE_DISABLED` | 连到了模拟环境的连接器 | 核对 `connector_url`；它的 `/healthz` 应显示 `"simulation_only":false` |
| `连接器返回 409 DEVICE_MODE_CONFLICT` | 这个 `device_id` 已经登记为模拟设备 | 换一个 `device_id` |
| `连接器返回 429` | 请求太多 | 确认同一台设备只运行了一个边缘代理 |
| `连接器返回 404 ADAPTER_NOT_FOUND` | Profile 里的 `interfaces.adapter_id` 写错了 | 改成型号手册写明的值；新厂商写 `ousif-edge-readonly` |
| `Profile 里还有没填的项目` | 新型号的 Profile 还留着模板里的 `TODO` | 按[设备 Profile 填写指南](profile-guide.md)填完 |
| `本程序只用于 …` | 用了另一个型号的 Profile 或程序 | 核对配置里的 `profile` 和启动命令 |
| `读取函数出错` | 厂商 SDK 内部报错，或读取程序有问题 | 把提示原文连同 SDK 版本交给做适配的工程师 |
| 控制台显示“离线” | 15 秒没有收到新状态 | 看边缘代理终端里的提示，再查型号手册的排查表 |

<!-- OUSIF-ENGLISH-SECTION -->
## Full English version

[Read the complete English translation](lab-setup.en.md). The Chinese document is the working source of truth; both language versions must be updated in the same change.
