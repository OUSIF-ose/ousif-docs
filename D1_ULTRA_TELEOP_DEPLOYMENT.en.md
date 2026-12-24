# AgiBot D1 Ultra Quadruped Interface and Teleoperation Deployment Guide

> Version: 0.7.0-draft.2
>
> Current status: **The simulated interfaces, teleoperation sessions, console and dual-environment deployment are ready for acceptance. Real robot control has not been integrated or accepted.**
>
> The speed limits and timeouts in this guide are conservative OUSIF demonstration policies, not official vendor parameters, and do not constitute safety certification.
>
> **To connect a physical robot, use the [AgiBot D1 Ultra manual](devices/agibot-d1-ultra.en.md) (2026-12-24).** This guide covers simulated teleoperation as of 0.7.0 and is kept for reference; the statement that every vendor function is `null` has been replaced by the official interface mapping in the manual.
>
> This is the full English translation of [`D1_ULTRA_TELEOP_DEPLOYMENT.md`](D1_ULTRA_TELEOP_DEPLOYMENT.md). The Chinese document is the working source of truth; both language versions must be updated in the same change.

## 1. Delivery scope and non-negotiable boundaries

This guide covers the D1 profile, JSON Schema, HighLevel semantic bindings, edge-agent configuration and example client in `ousif-adapter-robot`, together with the “Remote Operations Demo” page in `ousif-console`.

Implemented:

- In-memory teleoperation sessions and single-device control leases; sessions become invalid after a process restart.
- A 20 Hz heartbeat, strictly increasing `sequence` values, a 250 ms server-side command validity period and a 1200 ms session timeout.
- Motion is prohibited before standing and cannot resume directly after stopping or lying down. Releasing a direction button, window focus loss, page hiding and request errors clear motion commands or trigger a stop.
- Excessive linear or angular speed, non-finite values, lateral motion and stale sequences are rejected; invalid commands are never silently clamped.
- Session creation, discrete actions, software stops, timeouts and releases are audited; high-frequency heartbeats do not generate audit entries.
- Simulated state parsing, a console, a command-line client and automated tests.

Not implemented or unsupported:

- Official ROS, mapping, navigation, waypoints, autonomous patrol and automatic-charging interfaces.
- LowLevel joint or motor control, vendor-unreviewed live jumps or backflips, and unattended operation. Jumps, backflips and other performances in S4 are simulated choreography only and do not change this boundary.
- Real vendor C++ SDK function bindings, direct cloud-to-robot connections, a production-grade secure edge channel and a hardware emergency stop.

`vendor_method=null` is an intentional safety boundary: SDK calls are not guessed before official function signatures have been obtained and reviewed.

## 2. Interface files

| File | Purpose |
|---|---|
| `ousif-adapter-robot/src/agibot-d1-ultra.js` | D1 simulation adapter and teleoperation policy |
| `ousif-adapter-robot/profiles/d1-ultra.json` | Model, candidate SDK versions, network settings and project safety policy |
| `ousif-adapter-robot/interfaces/d1-ultra-teleop.schema.json` | Machine-readable motion-command schema |
| `ousif-adapter-robot/bindings/d1-highlevel.binding.json` | OUSIF semantics and SDK mappings awaiting review |
| `ousif-adapter-robot/examples/d1-edge-agent.example.yaml` | Edge-agent configuration template |
| `ousif-adapter-robot/examples/d1-teleop-client.mjs` | End-to-end HTTP demonstration |
| `ousif-connector-core/src/teleop.js` | Session, heartbeat, timeout, stop and lease implementation |
| `ousif-protocol-spec/openapi.yaml` | Northbound teleoperation API definition |

Core endpoints:

```text
POST   /connector/v1/{tenant}/teleop/sessions
POST   /connector/v1/{tenant}/teleop/sessions/{id}/heartbeat
POST   /connector/v1/{tenant}/teleop/sessions/{id}/action
POST   /connector/v1/{tenant}/teleop/sessions/{id}/stop
DELETE /connector/v1/{tenant}/teleop/sessions/{id}
```

## 3. Local simulated deployment

> Layout change (2026-12-11): `ousif-console`, `ousif-risk-reduction`, `ousif-manifests` and the adapter repositories have been merged into `ousif-connector-core`, and `build-local.sh` has been removed. This section and the build and deployment steps after it keep the multi-repository procedure from the time of writing; for the current build and deployment, see the root README and `deploy/README.en.md` of `ousif-connector-core`.

### 3.1 Preparation

Install Node.js 24+ and npm. Place the following repositories under the same parent directory:

```text
ousif-connector-core
ousif-console
ousif-adapter-dji
ousif-adapter-ugv
ousif-adapter-robot
ousif-manifests
ousif-protocol-spec
```

Run:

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

Open `http://localhost:7100/` and select “Remote Operations Demo”. The development command starts both the core API and the complete adapters. Stop the core process together with the console development process.

### 3.2 Browser acceptance

1. Select “Establish Teleoperation Session” (建立远遥会话). Confirm that the direction buttons remain disabled and zero-speed heartbeats have started.
2. Select “Confirm Stand” (确认站立) and verify that the direction buttons become available.
3. Hold “Forward” (前进). The state should read “Forward” and SEQ should increase. Release the button and confirm that the state returns to “Stationary”.
4. Test backward, left turn and right turn separately. No lateral-motion command is sent.
5. Select “Software Stop and Zero” (软件停止并清零) and confirm that the direction buttons are disabled again.
6. Select “End Session” (结束会话) and verify that the lease is released. Review creation, action, stop and release records under “Events and Audit”.

The command-line demonstration can also be run directly:

```bash
cd ousif-adapter-robot
OUSIF_API_ROOT=http://127.0.0.1:8080/connector/v1/demo node examples/d1-teleop-client.mjs
```

In Windows PowerShell, set the variable with `$env:OUSIF_API_ROOT="http://127.0.0.1:8080/connector/v1/demo"`.

## 4. Tencent Cloud Lighthouse simulated environment

Public entry point: `http://43.136.64.97/ousif-lab/`. This endpoint is for public simulation only; do not place real device data or credentials in it.

### 4.1 Build on a development machine

```bash
cd ousif-console
npm ci
VITE_BASE=/ousif-lab/ npm run build

cd ../ousif-manifests
bash build-local.sh
```

If Windows Git Bash converts paths unexpectedly, use:

```bash
MSYS_NO_PATHCONV=1 VITE_BASE=/ousif-lab/ npm run build
```

`build-local.sh` must dynamically import the packaged adapters and must include `agibot-d1-ultra.js`. Copy `.build/`, `compose.dev.yml` and the required environment-variable templates to `/opt/ousif-connector/releases/0.7.0-draft.2/` on the cloud host. Do not copy a local `.env`, TOKEN, SSH password or real device configuration into the public repository.

### 4.2 Start and verify on the cloud host

Run in the release directory:

```bash
docker compose -p ousif-lab -f compose.dev.yml up -d --build
curl --fail http://127.0.0.1:18080/healthz
curl --fail http://127.0.0.1:18080/connector/v1/demo/adapters
```

The health result must include:

```json
{ "ok": true, "version": "0.7.0-draft.2", "simulation_only": true, "storage_mode": "json-snapshot" }
```

Confirm that both `agibot-d1-ultra` and `agibot-aimrt` are loaded before verifying the public entry point. In Compose, ordinary writes use `OUSIF_RATE_LIMIT=600`, while heartbeats use the independent `OUSIF_TELEOP_RATE_LIMIT=1800`. Do not merge these limits back into 600, or sustained 20 Hz heartbeats will be rate-limited.

## 5. NAS simulated debugging environment

Public entry point: `http://usys.fun:5000/ousif-lab/`. On the LAN, use the configured NAS address and port. Expose it only on trusted networks. Public exposure requires a separate TLS and access-control review.

### 5.1 Offline image migration

After the final cloud image passes its health check, export it:

```bash
docker save ousif-connector:0.7.0-draft.2 | gzip > ousif-connector-0.7.0-draft.2.tar.gz
```

Copy the image, `.build/`, `compose.dev.yml` and environment-variable templates to `/volume1/docker/ousif-connector/releases/0.7.0-draft.2/` on the NAS. For Synology-compatible SCP, use:

```bash
scp -O -P 7177 ousif-connector-0.7.0-draft.2.tar.gz <nas-user>@<nas-host>:/volume1/docker/ousif-connector/releases/0.7.0-draft.2/
```

Run on the NAS:

```bash
docker load -i ousif-connector-0.7.0-draft.2.tar.gz
/usr/local/bin/docker-compose -p ousif-lab -f compose.dev.yml up -d --no-build
curl --fail http://127.0.0.1:18080/healthz
```

Do not rebuild online on the NAS; the cloud and NAS must use identical image content. Their data volumes are independent, so simulated audit evidence from one environment cannot be presented as acceptance evidence for the other.

## 6. Live-device admission gates

A separate controlled live-device branch may only be created after every gate below is complete. The public image is fixed to `OUSIF_ALLOW_LIVE=false`; changing that variable does not mean that a real binding exists.

### 6.1 Documentation, versions and site readiness

- Verify the D1 Ultra model, hardware variant, firmware and delivered SDK. Candidate values in the supplied guide are model `ZYCXD105U` and SDK model `ZSL-1`; actual delivery records take precedence.
- Candidate minimum versions are SDK/motion control `0.2.6` and body `0.2.0`. Confirm them against vendor delivery records instead of upgrading automatically.
- Candidate development environment: Ubuntu 22.04, GCC 11+, CMake 3.8+, Boost 1.74 and Eigen3.
- Review HighLevel function signatures, coordinate frames, units, stand/lie preconditions, stop semantics, error codes and resource release.
- The primary and backup operators, safety lead and development lead must be present. Complete empty-site, clearance, protection, low-battery and takeover drills.
- Confirm that the remote controller cannot take over while the SDK is running. First verify the complete process for terminating the SDK, releasing control resources and restoring remote-controller operation.

### 6.2 Network and edge agent

The candidate wired address is `192.168.168.168` on port `43988`; the candidate WiFi address is `192.168.234.1`. Verify both against the actual delivery.

- Prefer wired Ethernet and an isolated robot VLAN. Never expose the SDK port to the office network or the public internet.
- Deploy the edge agent close to the robot. Expose only the authenticated OUSIF session protocol northbound.
- The current repository contains an edge-agent configuration template but no accepted cloud-to-edge real-time transport implementation. Do not treat a public HTTP heartbeat as a live-device control chain.
- Use vendor-delivered credentials and change them on first use. Store them in a controlled secret-management system, never in a profile, YAML file, image or Git repository.

### 6.3 Independent watchdog and control policy

- Northbound demonstration: a 20 Hz heartbeat, 250 ms command TTL and 1200 ms session timeout. The edge-to-robot send rate must follow the reviewed SDK requirements.
- The edge agent must independently enforce speed limits, sequence checks, expiry rejection, zero speed and resource release. It must not rely solely on the web page or a cloud timer.
- Do not automatically retry motion commands. Sequence rollback, clock errors, network interruption, process exit and page disconnection must all enter the stop path.
- The vendor behavior of damping and lying down after 3 seconds without SDK data is a last line of defense, not a replacement for the project's 250 ms / 1200 ms watchdog.
- The SDK provides no battery protection. New-session and low-battery stop thresholds must be approved on site and monitored independently. The 30% / 20% values in the configuration are example project thresholds only.
- Use more conservative speed limits when people are present. Do not test in crowds, on stairs or slopes, or on unknown surfaces.

## 7. Fault recovery and rollback

### Simulated environment

1. Stop creating new sessions and preserve health responses, audit records and container logs.
2. Roll back to the previous image `ousif-connector:0.7.0-draft.1` and its Compose configuration.
3. Start the old image with `docker compose ... up -d --no-build`; restore the pre-upgrade data-volume backup if necessary.
4. Verify the old version's health endpoint and original home page before investigating the new issue.

### Live-device trials

If the heartbeat is lost, motion becomes abnormal, battery is low, localization or posture is abnormal, or control ownership becomes unclear:

1. Release all inputs. The edge agent submits zero speed and rejects new sessions.
2. Follow the rehearsed process to terminate the SDK process and release its port and control resources, then let on-site staff take over with the remote controller.
3. If necessary, trained personnel execute the official hardware emergency-stop procedure; the web “software stop” is not a substitute.
4. Preserve clock data, sequences, audit records, SDK logs and on-site notes. Do not “try again” before the cause is understood.
5. Roll back to a verified configuration and repeat the empty-site admission gates before resuming trials.

## 8. Acceptance record template

| Level | Required tests | Acceptance evidence |
|---|---|---|
| Unit | Speed limits, non-finite values, lateral motion, sequences and state parsing | Adapter test report |
| Core | Rejection before standing, no heartbeat audit spam, zero speed on timeout and lease release | Core test report |
| HTTP | Actual execution of both example clients | End-to-end test output |
| Browser | Press/release, stop, focus loss, page hiding and mobile layout | Screenshots and zero console/page/HTTP errors |
| Dual environments | Cloud/NAS versions, adapters, sessions and rollback | Independent read-back from each environment |
| Live device | SDK binding, watchdog, control ownership, low battery, takeover and emergency-stop drills | **Authorized on-device report required; not completed** |

Simulated evidence must never be rewritten as “live-device compatibility”, “autonomous patrol” or “safety certification”.
