# Prepare the lab computer

> For deployment engineers. After this page, the lab has a connector that physical devices of any vendor can use. You can do this before the device arrives and rehearse with the example device of section 6.
>
> This is the full English translation of [`lab-setup.md`](lab-setup.md). The Chinese document is the working source of truth; both language versions must be updated in the same change.

Run all commands in a terminal on the lab computer. Programs go to `/opt`, configuration to `/etc/ousif`.

## 1. Computer and network

| Item | Requirement |
| --- | --- |
| System | Ubuntu 22.04 on a physical computer, no virtual machine and no WSL. If a vendor SDK needs another system, follow the manual of the model |
| Processor | x86_64 (ordinary desktops and laptops). Before using another one, make sure that the vendor SDK supports it |
| Network cards | A separate one for each device. Add a USB network card if ports are missing |
| Place | Next to the devices. Not a cloud server and not an office computer |
| Time | `timedatectl` shows `System clock synchronized: yes` |

First write down which network card belongs to which device. The device address is in sections 2 and 3 of the model's manual; here is an example with the two AgiBot models:

| Network card | Connected to | Computer address | Device address |
| --- | --- | --- | --- |
| Wired 1 | Rear network port of the Lingxi X2 | `10.0.1.2/24`, fixed | X2 Ultra `10.0.1.41`; X2 EDU `10.0.1.40` |
| Wi-Fi | Hotspot of the D1 Ultra | Automatic, `192.168.234.x` | `192.168.234.1` |

- Every line needs its own subnet. Two devices that leave the factory with the same subnet cannot be connected to one computer at the same time: use another computer, or change the address of one device as its vendor describes.
- The device network has no router and no link to the office network. Install the software first if that needs internet access, then connect the device.
- For a device with a cloud interface only, the computer uses a separate network card for the internet, never the one of another device.

To set a fixed address, replace `IFACE` with the name shown by the first command, choose a `NAME`, and set `ADDRESS` to the computer address from the table:

```bash
nmcli device status
IFACE=enp3s0
NAME=x2
ADDRESS=10.0.1.2/24
sudo nmcli con add type ethernet ifname "$IFACE" con-name "$NAME" \
  ipv4.method manual ipv4.addresses "$ADDRESS" ipv4.never-default yes ipv6.method disabled
sudo nmcli con up "$NAME"
```

## 2. Install the software

```bash
sudo apt update
sudo apt install -y git curl docker.io docker-compose-v2 python3-pip
sudo install -d -o "$USER" /opt/ousif-connector-core /opt/ousif-protocol-spec /etc/ousif
git clone https://github.com/OUSIF-ose/ousif-connector-core.git /opt/ousif-connector-core
git clone https://github.com/OUSIF-ose/ousif-protocol-spec.git /opt/ousif-protocol-spec
python3 -m pip install --user /opt/ousif-connector-core/packages/edge
python3 -m ousif_edge --version
```

The last two commands install `ousif-edge`, the package that every edge agent shares, and print its version. Section 4 of each model's manual installs the vendor SDK.

## 3. Start the connector

```bash
cd /opt/ousif-connector-core
cp deploy/lab.env.example deploy/lab.env
sed -i "s/^OUSIF_API_KEY=.*/OUSIF_API_KEY=$(openssl rand -hex 32)/" deploy/lab.env
chmod 600 deploy/lab.env
sudo docker compose --env-file deploy/lab.env -f deploy/compose.lab.yml up -d --build
curl --fail http://127.0.0.1:18080/healthz
```

The last command must show `"ok":true` and `"simulation_only":false`. The second value means that this connector accepts physical devices.

`deploy/lab.env` holds the API key. Never commit it to Git or send it to a chat.

## 4. Open the console

1. Look up the key: `grep OUSIF_API_KEY /opt/ousif-connector-core/deploy/lab.env`
2. Open `http://127.0.0.1:18080/` in a browser on this computer and enter the key.
3. The top right corner must show “真机只读接入” (read-only access of physical devices).

By default the console opens on this computer only. If another computer in the lab really has to see it, set `OUSIF_BIND_HOST` in `lab.env` to the address of this computer in the lab network and run the `docker compose` command of section 3 again. Do not use `0.0.0.0`.

## 5. Place the Device Profile and the configuration

The example files of each model are in `adapters/<vendor>/`. Set the first two lines to your vendor and model; the Lingxi X2 Ultra, for example, is `x2-ultra`. If the vendor keeps the adapter files, set the third line to the folder that the vendor provides:

```bash
VENDOR=agibot
MODEL=d1-ultra
cd /opt/ousif-connector-core/adapters/$VENDOR
cp profiles/$MODEL.device-profile.json /etc/ousif/
cp edge/config/$MODEL.example.json /etc/ousif/$MODEL.json
```

1. Edit the file ending in `.device-profile.json` in `/etc/ousif/` as described in the [Device Profile guide](profile-guide.en.md).
2. Edit the other file in `/etc/ousif/`, the configuration, as described in section 4 of the model's manual. Its `profile` must point to the file of step 1.
3. Check the Profile. This command needs no Node.js on the computer:

```bash
sudo docker run --rm -v /opt/ousif-protocol-spec:/spec -v /etc/ousif:/profiles:ro -w /spec node:24-alpine \
  sh -c "npm ci --silent && npm run --silent check:device-profile -- /profiles/$MODEL.device-profile.json"
```

`PASS` means that the file can be used. After `FAIL`, the lines below say what to change.

## 6. Rehearse without a physical device

`ousif-edge` brings an example device with a stand-in for the vendor SDK, so the whole procedure can be rehearsed:

```bash
mkdir -p ~/ousif-rehearsal && cd ~/ousif-rehearsal
python3 -m ousif_edge example           # creates adapters/example/ in the current folder
set -a; . /opt/ousif-connector-core/deploy/lab.env; set +a        # loads the API key into this terminal
python3 adapters/example/edge/rover_readonly.py --config adapters/example/edge/config/rover.example.json
```

1. “示例巡检车 实验室 01” (Example Rover) appears on the page “设备与接入” (devices) of the console with the label “真机 · 只读 · 在线” (physical, read-only, online) and its battery, speed and other state.
2. Stop the program with Ctrl+C. Within 20 seconds the label changes to “离线” (offline).
3. Send it a stop command. The answer must be 409 with the message that no command was sent:

```bash
curl -s -w "\nHTTP %{http_code}\n" -H "X-API-Key: $OUSIF_API_KEY" -H "Content-Type: application/json" \
  -d '{"device_id":"example-rover-lab-01","action":"safety.stop","issuer":"operator"}' \
  http://127.0.0.1:18080/connector/v1/demo/tasks
```

4. Go through the same once more with the self-check, which writes a test report. The result is `REHEARSAL`, and the first line of the report says so, because the values come from a stand-in for the device and the reports lasted only 1 minute. For stage 1 with a physical device, leave `--minutes` out.

```bash
python3 -m ousif_edge verify adapters/example/edge/rover_readonly.py --config adapters/example/edge/config/rover.example.json --minutes 1
```

5. Clear the rehearsal data and start the connector again. **Never use `down -v` after a physical device has been connected: it deletes every record.**

```bash
sudo docker compose --env-file deploy/lab.env -f deploy/compose.lab.yml down -v
sudo docker compose --env-file deploy/lab.env -f deploy/compose.lab.yml up -d
```

## 7. Everyday operation

Run these commands in `/opt/ousif-connector-core`. To keep them short, define `lab` first:

```bash
alias lab='sudo docker compose --env-file deploy/lab.env -f deploy/compose.lab.yml'
```

| Task | Command |
| --- | --- |
| Show the log | `lab logs --tail 100` |
| Stop, start | `lab stop`, `lab start` |
| Back up the data | `lab stop`, then the backup command below, then `lab start` |
| Upgrade | Back up, note the current commit with `git log --oneline -1`, run `git pull --ff-only`, then `lab up -d --build`, and run the `pip install` command of section 2 again |
| Go back to the old version | `git checkout` with the noted commit, then `lab up -d --build` |

```bash
sudo docker run --rm -v ousif-lab_ousif-lab-data:/data:ro -v "$HOME":/backup node:24-alpine \
  tar czf /backup/ousif-lab-$(date +%Y%m%d-%H%M).tgz -C /data .
```

## 8. Troubleshooting

| Symptom | Cause | What to do |
| --- | --- | --- |
| `required variable OUSIF_API_KEY is missing a value` at the start | `deploy/lab.env` has no key | Run the `sed` command of section 3 again |
| `port is already allocated` at the start | Port 18080 is in use, often by a simulation environment on the same computer | Stop the simulation environment, or change `OUSIF_BIND_PORT` in `lab.env` and `connector_url` in the edge agent configuration |
| The edge agent prints `没有设置环境变量 OUSIF_API_KEY` (no API key set) or `连接器返回 401` (the connector answered 401) | This terminal has no key or a wrong one | Run `set -a; . deploy/lab.env; set +a` in `/opt/ousif-connector-core` |
| `403 LIVE_DEVICE_DISABLED` | The address belongs to a simulation-only connector | Check `connector_url`; its `/healthz` must show `"simulation_only":false` |
| `409 DEVICE_MODE_CONFLICT` | This `device_id` is already registered as a simulated device | Use another `device_id` |
| `429` | Too many requests | Make sure that only one edge agent runs for each device |
| `连接器返回 404 ADAPTER_NOT_FOUND` | `interfaces.adapter_id` in the Profile is wrong | Use the value from the model's manual; a new vendor uses `ousif-edge-readonly` |
| `Profile 里还有没填的项目` (open points) | The Profile of a new model still has a `TODO` of the template | Complete it with the [Device Profile guide](profile-guide.en.md) |
| `本程序只用于 …` (this program is only for …) | The Profile or the program belongs to another model | Check `profile` in the configuration and the command |
| `读取函数出错` (error while reading) | An error inside the vendor SDK, or in the reader | Give the exact message and the SDK version to the engineer who adapted the model |
| The console shows “离线” (offline) | No new state for 15 seconds | Read the messages of the edge agent, then the troubleshooting table of the model's manual |
