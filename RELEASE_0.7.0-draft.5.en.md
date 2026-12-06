# OUSIF 0.7.0-draft.5 Release Notes

> Release date: 2026-12-06
>
> Nature: engineering draft for Device Profiles, startup self-checks and visual onboarding integration. This is not a formal standard, production certification or live-device compatibility claim.
>
> This is the full English translation of [`RELEASE_0.7.0-draft.5.md`](RELEASE_0.7.0-draft.5.md). The Chinese document is the working source of truth; both language versions must be updated in the same change.

## 1. Updates

This release turns the revised blueprint's device gates and six-stage onboarding lifecycle into an operable software workflow:

- Adds a common Device Profile for device identity, functional actions, declared performance, interfaces, collaboration roles, local safety and authorization requirements. The recommended POSIX path is `/etc/ousif/device-profile.json`; other systems map `ousif://local/device-profile.json` to an equivalent controlled location.
- Provides nine built-in classes: UAVs, UGVs, robot dogs, embodied robots, service robots, USVs, underwater vehicles / robots, indoor robots and automated docks / collaborating infrastructure.
- Supports tenant-custom `custom.<name>` types with required and optional parameters and dynamically generated forms. Unknown parameters and credential fields are rejected; custom types bind only to the generic simulator.
- Adds a six-step **Onboarding and Integration** wizard: device type, Profile parameters, startup self-check, connectivity, scene collaboration, and admission / operation.
- Supports online / offline self-checks with injected read, safety and clock faults. Every item produces PASS / FAIL / WARN evidence and FAIL blocks subsequent stages. Offline success grants no new online privilege.
- The connectivity view presents the device–adapter–platform topology, health and measured processing time. Scene collaboration creates a real new-device role probe transaction and runs existing simulated scene participants.
- Profiles and onboarding evidence packages are downloadable and parseable. Neither a Profile nor its SHA-256 digest is a signature or trusted authorization; the public implementation remains `SIMULATED_UNTRUSTED`.
- Preserves homepage joint branding, four metric colors, D1 teleoperation, X2 guidance, S4 choreography, transactions, audit and snapshots. Online topic routing is unchanged.

Standards candidate: [Common Device Profile and Onboarding Self-Check Specification, CR-014](DEVICE_PROFILE_ONBOARDING.md), with its [complete English translation](DEVICE_PROFILE_ONBOARDING.en.md).

## 2. Machine-readable contracts and persistence

- `ousif-protocol-spec/schemas/device-profile.schema.json`: JSON Schema Draft 2020-12.
- `ousif-protocol-spec/examples/device-profile.ugv.json`: complete UGV example.
- `ousif-protocol-spec/openapi.yaml`: seven onboarding path groups covering the catalog, custom types, session read / creation, self-check, connectivity and scenario checks.
- The core adds `device-profile.js`, `onboarding.js` and `test/onboarding.test.js`; custom types and onboarding sessions are stored in SQLite / explicit JSON snapshots.
- Missing new tables in an older snapshot restore as empty. During rollback to draft.4, the previous implementation ignores the additional tables without overwriting existing devices, transactions or audit.

## 3. Verification results

| Item | Observed result |
|---|---|
| Console static analysis and build | ESLint and TypeScript + Vite production build passed |
| Console dependency audit | 0 vulnerabilities |
| Device Profile Schema | Complete Ajv Draft 2020-12 example passed; negative cases for missing local safety, unknown action and enabled credential fields were rejected |
| Cross-repository regression | 120 passed: core 68, DJI 4, delivery 3, robot 20 and CR-012 contract-level 25 |
| Local real Chrome | 67 checks passed with zero console, page or HTTP errors; `/healthz` returned `0.7.0-draft.5` after a clean start |
| Tencent Cloud real Chrome | 67 checks passed with zero console, page or HTTP errors |
| NAS real Chrome | 67 checks passed with zero console, page or HTTP errors |
| Visual and responsive review | Self-check, three-node topology, scene collaboration, final evidence and 375 px device-type screenshots reviewed individually |
| Shared image | Image ID `sha256: 9413203e3eea2c1a0fe5d322b9f8a499f10a6f8789688a5539343a8f80896715` on both environments |
| Image transfer archive | SHA-256 `2368752cf848fdae4464b37df8bccd72891642bab57964f22458aed113fe4bd5` |

Browser acceptance actually exercises the nine-class catalog, built-in type selection, Profile creation and download, offline fault blocking, online self-check, simulated connectivity, the S1 new-device `inspection.start` probe, two existing scene tasks, required parameters on a custom type, evidence download, and all existing navigation / teleoperation / audit flows.

## 4. Deployment and rollback

- Tencent Cloud: http://43.136.64.97/ousif-lab/
- NAS: http://usys.fun:5000/ousif-lab/
- Cloud release directory: `/opt/ousif-connector/releases/0.7.0-draft.5/`
- NAS release directory: `/volume1/docker/ousif-connector/releases/0.7.0-draft.5/`
- The cloud release was prechecked under an isolated project at `127.0.0.1:18081` for version and Profile catalog before switching the production project. NAS verified and loaded the shared image archive.
- Both hosts backed up `ousif-lab_ousif-data` before upgrading and retain the `0.7.0-draft.4` image, release directory and rollback configuration.
- No other container or the existing industry-exchange homepage was modified.

For rollback, run `up -d --no-build` with the draft.4 Compose file on the corresponding host, then verify `/healthz`, the device list and critical pages. Live devices still require independent TLS, identity, authorization, on-site safety and on-device watchdog validation.

## 5. Boundaries and next steps

This remains a simulated integration draft. Device declarations, self-checks and simulated scene execution do not replace mTLS, device attestation, statutory / operational prerequisites, scene authorization or live-device safety validation. CR-014 still requires standards-workgroup review and controlled field validation with at least one real device type.

Live onboarding proceeds through registration / pre-registration, network authentication, presence / discovery, handshake / capability negotiation, routine communication / scene collaboration, and exit / exception handling. Loss of any required input removes the affected scheduling capability; recovery requires revalidation.

Related report: [2026-12-06 engineering progress](progress/2026-12-06.md).
