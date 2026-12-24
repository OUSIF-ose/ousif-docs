# AgiBot Lingxi X2 Embodied Robot Interface and Remote Guide Deployment Guide

> Version: 0.7.0-draft.2
>
> Current status: **The low-frequency remote-guide interface, simulated RPC, console and dual-environment deployment are ready for acceptance. Actual RPC paths and methods, and real robot execution, have not been integrated or accepted.**
>
> This guide does not provide a high-frequency joystick, joint, velocity or torque control, and does not describe a software stop as a hardware emergency stop.
>
> **To connect a physical robot, use the [Lingxi X2 manual](devices/agibot-x2.en.md) (2026-12-24).** This guide covers simulated guidance as of 0.7.0 and is kept for reference. Correction: the HTTP JSON RPC described here has no basis in the official AimDK 1.1.0 documentation; the official interfaces are ROS 2 services and topics.
>
> This is the full English translation of [`X2_REMOTE_GUIDE_DEPLOYMENT.md`](X2_REMOTE_GUIDE_DEPLOYMENT.md). The Chinese document is the working source of truth; both language versions must be updated in the same change.

## 1. Technical approach

Based on the user-supplied operation and secondary-development guide, the approach is to establish a baseline with the official guide package and then fill capability gaps with AimDK:

- **HTTP JSON RPC:** low-frequency state queries, guide start/pause/resume/stop and narration scheduling.
- **ROS 2 Topics:** subscribe to pose, navigation state, task state and exception events only when needed.
- **Local safety plane:** on-board obstacle avoidance, interlocks, the app, remote controller and hardware emergency stop take precedence over the platform.
- **Development/production isolation:** development mode can override official business behavior. It must be possible to return to `Ready` or restart to restore the official application.

RPC is not used for real-time motion. The community `/cmd_vel` navigation extension is not integrated, and no unattended-operation or automatic-charging claim is made. Multi-robot roles, site inspection, speech and preset poses in the S4 circus are simulated choreography only; they do not constitute a live fleet-control or autonomous-mapping claim.

## 2. Interface files

| File | Purpose |
|---|---|
| `ousif-adapter-robot/src/agibot-aimrt.js` | X2 low-frequency business adapter and state boundary |
| `ousif-adapter-robot/profiles/agibot-x2-boundary.json` | Capabilities, runtime candidates, unsupported features and live-device gates |
| `ousif-adapter-robot/interfaces/x2-remote-guide.schema.json` | Remote-guide request schema |
| `ousif-adapter-robot/bindings/x2-remote-guide.binding.json` | OUSIF actions and RPC bindings awaiting review |
| `ousif-adapter-robot/examples/x2-edge-agent.example.yaml` | Edge agent, candidate networks, takeover and rollback configuration |
| `ousif-adapter-robot/examples/x2-remote-guide-client.mjs` | Complete HTTP example client |
| `ousif-console/src/TeleopLab.tsx` | Point selection, narration, guidance and on-site takeover registration UI |

Standard actions:

```text
status.query
guide.start
guide.pause
guide.resume
guide.stop
speech.play
safety.stop (software safety-stop semantics only; not a hardware emergency stop)
```

`vendor_path=null`, `vendor_method=null` and `vendor_topic=null` indicate that the actual vendor interfaces still require review. The adapter rejects motion fields such as `cmd_vel`, `velocity`, `linear_x_m_s`, `angular_z_rad_s`, `joints` and `torque`, including nested occurrences.

## 3. Local simulated deployment

> Layout change (2026-12-11): `ousif-console`, `ousif-risk-reduction`, `ousif-manifests` and the adapter repositories have been merged into `ousif-connector-core`, and `build-local.sh` has been removed. This section and the build and deployment steps after it keep the multi-repository procedure from the time of writing; for the current build and deployment, see the root README and `deploy/README.en.md` of `ousif-connector-core`.

### 3.1 Preparation and startup

Install Node.js 24+ and npm. Place the core, console, adapter and manifest repositories under the same parent directory:

```bash
cd ousif-adapter-robot
npm test

cd ../ousif-connector-core
npm test

cd ../ousif-console
npm ci
npm run lint
npm run build
npm run dev
```

Open `http://localhost:7100/`, select “Remote Operations Demo”, and locate “Embodied Robot Remote Guide”.

### 3.2 Browser acceptance

1. Select “Welcome Point / welcome” and reviewed narration content.
2. Select “Query Status” to create a simulated `status.query` transaction.
3. Select “Start Guide”; the state changes to `RUNNING`.
4. Select “Trigger Narration” and confirm that only a `content_id` is submitted, with no free-form motion parameters.
5. Select “Pause”; the state changes to `PAUSED`. Select “Resume” to return to `RUNNING`.
6. Select “Register On-site Takeover” to create `guide.stop`; the state displays `TAKEOVER`. This does not mean that a real controller has changed ownership.
7. Start the guide again and select “Stop Guide”; the state changes to `STOPPED`.
8. Read the transactions, acceptances and independent simulated terminal states in “Command Workbench” and “Events and Audit”.

Command-line demonstration:

```bash
cd ousif-adapter-robot
OUSIF_API_ROOT=http://127.0.0.1:8080/connector/v1/demo node examples/x2-remote-guide-client.mjs
```

The example performs status query, start, narration, pause, resume and stop in sequence. It does not create a D1-style teleoperation session.

## 4. Tencent Cloud Lighthouse simulated environment

Public entry point: `http://43.136.64.97/ousif-lab/`. Deploy only simulated devices; do not configure real RPC addresses or vendor credentials.

### 4.1 Build and publish

```bash
cd ousif-console
npm ci
VITE_BASE=/ousif-lab/ npm run build

cd ../ousif-manifests
bash build-local.sh
```

Windows Git Bash users may use `MSYS_NO_PATHCONV=1 VITE_BASE=/ousif-lab/ npm run build`.

Copy `.build/`, `compose.dev.yml` and the environment-variable templates to `/opt/ousif-connector/releases/0.7.0-draft.2/`, then run in the release directory:

```bash
docker compose -p ousif-lab -f compose.dev.yml up -d --build
curl --fail http://127.0.0.1:18080/healthz
curl --fail http://127.0.0.1:18080/connector/v1/demo/adapters
```

The health result should show `version=0.7.0-draft.2`, `simulation_only=true` and `storage_mode=json-snapshot`. Confirm that `agibot-aimrt` has `version=0.3.0-draft.0` and `live=false`, with actions for site inspection, guide pause/resume/stop, narration and preset poses.

## 5. NAS simulated debugging environment

Public entry point: `http://usys.fun:5000/ousif-lab/`. Direct debugging is available through the existing LAN configuration. Public exposure requires a separate TLS, access-control and security review.

After verifying the final cloud image, export it:

```bash
docker save ousif-connector:0.7.0-draft.2 | gzip > ousif-connector-0.7.0-draft.2.tar.gz
```

Copy the image and release files to `/volume1/docker/ousif-connector/releases/0.7.0-draft.2/` on the NAS. Synology-compatible SCP example:

```bash
scp -O -P 7177 ousif-connector-0.7.0-draft.2.tar.gz <nas-user>@<nas-host>:/volume1/docker/ousif-connector/releases/0.7.0-draft.2/
```

Run in the NAS release directory:

```bash
docker load -i ousif-connector-0.7.0-draft.2.tar.gz
/usr/local/bin/docker-compose -p ousif-lab -f compose.dev.yml up -d --no-build
curl --fail http://127.0.0.1:18080/healthz
```

The NAS uses the same final image as the cloud host and does not rebuild online. Run the guide flow and retain independent audit evidence in both environments; a result from one environment does not replace acceptance in the other.

## 6. Live-device admission gates

### 6.1 Establish the official baseline before adding RPC integration

- P0: responsible owners, safety baseline, site networking and official guide-package subscription terms are approved.
- P1: trained personnel have completed and signed off power on/off, remote control, app, voice, mode switching and the complete hardware emergency-stop procedure.
- P2: the official guide package has completed the shortest route, with baseline records for maps, points, narration text, task configuration and exception takeover.
- P3A-D01: real RPC binding development starts only after the external-system boundary and interface selection are approved.
- P3A-D04: business acceptance starts only after integration records and a one-click rollback plan pass review.

The guide package is subscribed annually and may be tied to a serial number. Confirm whether maps, points, navigation, narration and voice remain usable after expiry. Back up exportable content in advance and decide whether to renew or migrate to AimDK before the subscription expires.

### 6.2 Versions and networking

Candidate development environment: Ubuntu 22.04, ROS 2 Humble, Python/C++, AimDK sources, `aimdk_msgs` and official examples. The actual AimDK, firmware, app and guide-package versions must come from the same delivery compatibility matrix.

Candidate networks from the guide:

- Wired direct connection: `10.0.1.2` / `10.0.1.41`.
- AP hotspot: `192.168.88.88`.

These addresses are not defaults to apply blindly; verify them against vendor delivery. Real RPC and ROS 2 interfaces must never be exposed directly to the public internet. Place the edge agent close to the robot and use an authenticated, encrypted and controlled northbound channel. The public repository does not contain an accepted live-device edge transport service.

### 6.3 RPC and Topic review checklist

Before implementing a real binding, obtain:

- The exact RPC base URL, paths, methods, request/response schemas, authentication, timeouts and error codes.
- State preconditions and idempotency semantics for guide start, pause, resume and stop.
- Narration content IDs, text review, interruption, recovery and volume policy.
- The effect of modes such as `Ready`, `Develop_Audio` and `Develop_Motion` on official business behavior.
- The on-demand Topic list, message types, rates, timestamps and exception-event definitions.

For live-device integration, perform 100 consecutive read-only or low-frequency business calls and record success rate, average latency and P95 latency. The example control-request timeout is 3000 ms with zero automatic retries. On timeout, query state and reconcile first; never blindly resend start or stop.

## 7. On-site safety and takeover

- Maintain a clearance of at least 1 m. Battery level must exceed 50% before startup. Power off while charging; control is prohibited during charging.
- Use hard, level, non-sloping surfaces. Avoid stairs, rough terrain and steeply curved slopes.
- Notify on-site staff immediately after two consecutive obstacle-avoidance failures, localization loss, repeated narration failures, visitors entering a hazardous area, abnormal vibration or unusual noise.
- Takeover sequence: APP pause → remote-controller takeover → hardware emergency stop if necessary → guide visitors → record and report.
- The hardware emergency stop `L1+R1+Create (创建键)` causes full-body joint power loss and collapse. A protection frame is mandatory, and only trained personnel may execute it. Do not trigger it in a non-emergency.
- Software `guide.stop` / `safety.stop` represents business-stop semantics only and cannot replace a hardware emergency stop or on-site protection.

## 8. Rollback

### Simulated environment

1. Preserve container logs, health read-backs, transactions and audit records.
2. Restore the previous image `ousif-connector:0.7.0-draft.1` and its Compose configuration.
3. Start the old image and verify the health endpoint, console and original site. Restore the data-volume backup if necessary.

### Live-device trials

1. Stop new RPC requests and query current task state; do not retry blindly.
2. On-site staff pause through the app and take over with the remote controller. If necessary, execute the rehearsed hardware emergency-stop procedure.
3. Exit development mode and return to `Ready`, or restart through the official process to restore the official application.
4. Restore accepted maps, points, narration content and official guide-package configuration.
5. Preserve RPC request IDs, responses, task states, Topic events and on-site records. Do not resume trials before the cause is understood.

## 9. Acceptance record template

| Level | Required tests | Acceptance evidence |
|---|---|---|
| Unit | Guide actions, content IDs, nested motion-field rejection and state parsing | Adapter test report |
| HTTP | Complete status, start, narration, pause, resume and stop chain | Example-client end-to-end output |
| Browser | Points, narration, pause/resume, takeover registration and mobile layout | Screenshots and zero console/page/HTTP errors |
| Dual environments | Cloud/NAS versions, adapters, tasks and rollback | Independent read-back from each environment |
| Live-device RPC | 100 calls, average/P95 latency, error codes and state reconciliation | **Authorized on-device report required; not completed** |
| On-site | Official baseline, exception notification, app/controller takeover and hardware emergency-stop drills | **Signed records required; not completed** |

“Simulated guide-task acceptance” does not mean that a robot has reached a point, “software stop” does not mean hardware emergency stop, and an “interface draft” does not mean vendor compatibility or safety certification.
