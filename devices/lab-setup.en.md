# Prepare the lab computer

> For deployment engineers. After this page, the lab has a connector that physical devices can use. You can do this before the robot arrives and rehearse with the simulated data of section 6.
>
> This is the full English translation of [`lab-setup.md`](lab-setup.md). The Chinese document is the working source of truth; both language versions must be updated in the same change.

Run all commands in a terminal on the lab computer. Programs go to `/opt`, configuration to `/etc/ousif`.

## 1. Computer and network

| Item | Requirement |
| --- | --- |
| System | Ubuntu 22.04 on a physical computer, no virtual machine and no WSL |
| Processor | x86_64 (ordinary desktops and laptops); the D1 SDK also has an aarch64 version |
| Network cards | A separate one for each robot. Add a USB network card if ports are missing |
| Place | Next to the robot. Not a cloud server and not an office computer |
| Time | `timedatectl` shows `System clock synchronized: yes` |

Use these addresses. The lines are not connected to each other:

| Network card | Connected to | Computer address | Device address |
| --- | --- | --- | --- |
| Wired 1 | Rear network port of the Lingxi X2 | `10.0.1.2/24`, fixed | X2 Ultra `10.0.1.41`; X2 EDU `10.0.1.40` |
| Wi-Fi | Hotspot of the D1 Ultra (first test) | Automatic, `192.168.234.x` | `192.168.234.1` |
| Wired 2 | Network port of the D1 Ultra (long-term tests) | `192.168.168.100/24`, fixed | `192.168.168.168` |

To set a fixed address, here for the X2 card, replace `enp3s0` with the name shown by the first command:

```bash
nmcli device status
sudo nmcli con add type ethernet ifname enp3s0 con-name x2 \
  ipv4.method manual ipv4.addresses 10.0.1.2/24 ipv4.never-default yes ipv6.method disabled
sudo nmcli con up x2
```

The robot network has no router and no link to the office network. Install the software first if that needs internet access, then connect the robot.

## 2. Install the software

```bash
sudo apt update
sudo apt install -y git curl docker.io docker-compose-v2 libpython3.10
sudo install -d -o "$USER" /opt/ousif-connector-core /opt/ousif-protocol-spec /etc/ousif
git clone https://github.com/OUSIF-ose/ousif-connector-core.git /opt/ousif-connector-core
git clone https://github.com/OUSIF-ose/ousif-protocol-spec.git /opt/ousif-protocol-spec
```

The vendor SDK is installed in section 4 of each device manual.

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

Here for the D1 Ultra; for the X2, replace `d1-ultra` with `x2-ultra` in the file names:

```bash
cd /opt/ousif-connector-core/adapters/agibot
cp profiles/d1-ultra.device-profile.json /etc/ousif/
cp edge/config/d1-ultra.example.json /etc/ousif/d1-ultra.json
```

1. Edit `/etc/ousif/d1-ultra.device-profile.json` as described in the [Device Profile guide](profile-guide.en.md).
2. Edit `/etc/ousif/d1-ultra.json` as described in section 4 of the device manual.
3. Check the Profile. This command needs no Node.js on the computer:

```bash
sudo docker run --rm -v /opt/ousif-protocol-spec:/spec -v /etc/ousif:/profiles:ro -w /spec node:24-alpine \
  sh -c "npm ci --silent && npm run --silent check:device-profile -- /profiles/d1-ultra.device-profile.json"
```

`PASS` means that the file can be used. After `FAIL`, the lines below say what to change.

## 6. Rehearse without a robot

The repository contains a simulated D1 SDK and a simulated ROS 2, so the whole procedure can be rehearsed. The rehearsal uses its own device id and ends by clearing the data, so that it never mixes with records of physical devices.

```bash
cd /opt/ousif-connector-core
mkdir -p ~/rehearsal/sdk/$(uname -m)
cp adapters/agibot/edge/test/fakes/mc_sdk_zsl_1_py.py ~/rehearsal/sdk/$(uname -m)/
sed 's/d1-ultra-lab-01/rehearsal-d1-01/' adapters/agibot/profiles/d1-ultra.device-profile.json > ~/rehearsal/d1.device-profile.json
sed "s#/opt/agibot_D1_Edu-Ultra/lib/zsl-1#$HOME/rehearsal/sdk#; s#/etc/ousif/d1-ultra#$HOME/rehearsal/d1#" \
  adapters/agibot/edge/config/d1-ultra.example.json > ~/rehearsal/d1.json

set -a; . deploy/lab.env; set +a        # loads the API key into this terminal
python3 adapters/agibot/edge/d1_readonly.py --config ~/rehearsal/d1.json --robot-is-lying-down
```

1. `rehearsal-d1-01` appears on the page “设备与接入” (devices) of the console with the label “真机 · 只读 · 在线” (physical, read-only, online).
2. Stop the program with Ctrl+C. Within 20 seconds the label changes to “离线” (offline).
3. Send it a stop command. The answer must be 409 with the message that no command was sent:

```bash
curl -s -w "\nHTTP %{http_code}\n" -H "X-API-Key: $OUSIF_API_KEY" -H "Content-Type: application/json" \
  -d '{"device_id":"rehearsal-d1-01","action":"safety.stop","issuer":"operator"}' \
  http://127.0.0.1:18080/connector/v1/demo/tasks
```

4. Clear the rehearsal data and start the connector again. **Never use `down -v` after a physical device has been connected: it deletes every record.**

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
| Upgrade | Back up, note the current commit with `git log --oneline -1`, run `git pull --ff-only`, then `lab up -d --build` |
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
| The console shows “离线” (offline) | No new state for 15 seconds | Read the messages of the edge agent, then the troubleshooting table of the device manual |
