# OUSIF 0.8.0-draft.0 Release Notes

> Release date: 2026-12-06
> Nature: engineering draft for multi-device simulated authorization, offline coordination, independent risk reduction and simulated insurance interfaces. It is not an approved standard, production certification, live insurer integration or live-device compatibility claim.
>
> This is the full English translation of [`RELEASE_0.8.0-draft.0.md`](RELEASE_0.8.0-draft.0.md). The Chinese document is the working source of truth; both language versions must be updated in the same change.

## 1. Updates

- Adds `SIMULATED_AUTHORIZATION`, binding device, operator, Profile digest, audience, action allowlist, online anchor, maximum offline duration, clock tolerance, revocation-cache age, boot sequence and nonce. Offline expiry, revocation, Profile changes, replay and excessive roles deny new work; reconnection requires a fresh online check.
- Unadapted devices use `CONNECTOR_RELAY` and cannot acquire offline eligibility through client parameters. Every member of a coordination domain is checked independently, and any failure rejects the entire simulated coordination rather than suggesting partial execution.
- Northbound task plans select candidate devices by scene and capability with `execution_granted=false`. New models produce only `REVIEW_REQUIRED` candidates with connection and dispatch disabled.
- Adds the independent `ousif-risk-reduction` library for events, demonstration assessments, mitigation, simulated policies, coverage prechecks and claim documents, with explicit event, device, operator and evidence identifiers.
- The only insurance provider is `SIM-INSURER-01`. Coverage prechecks do not determine liability; `RECEIVED_SIMULATED` is not live acceptance, and `PENDING_INSURER_REVIEW` only simulates waiting for human review.
- The console adds complete Authorization / Offline Coordination and Risk / Insurance pages while preserving CR-014 onboarding, D1 teleoperation, X2 guidance, S4 circus, audit and branding.

See the [CR-015 Chinese candidate](AUTHORIZATION_RISK_REDUCTION.md) and its [complete English translation](AUTHORIZATION_RISK_REDUCTION.en.md).

## 2. Machine-readable contracts and persistence

- OpenAPI `0.8.0-draft.0` contains 42 paths and 52 operations, including 18 new CR-015 paths, with input constraints for authorization, risk events, simulated policies and claim documents.
- `domain_records` stores authorization, coordination, northbound plans, candidate adapters, risk events, assessments, mitigation, policies and claims. `offline_receipts` stores the anti-replay ledger visible to this connector.
- Missing new tables in older JSON snapshots restore as empty; the draft.5 implementation ignores them on rollback. Snapshot mode still provides no production multi-replica consistency or unified cross-entry ledger.
- `ousif-manifests` packages the independent risk module as `vendor/risk-reduction/index.js` and validates both the `/ousif-lab/` asset base and Dockerfile vendor COPY, preventing silent degradation.
- Browser demonstration grants explicitly set `max_clock_skew_ms=5000` for public-network round trips. It remains a checked token property and changes neither the server default of 250 ms nor D1's 250 ms command TTL.

## 3. Verification results

| Item | Observed result |
|---|---|
| Cross-repository regression | 139 passed: core 78, independent risk library 9, DJI 4, delivery 3, robot 20 and CR-012 contract-level 25 |
| Console and contracts | ESLint, production build and a zero-vulnerability dependency audit passed; OpenAPI parsing and unique operation IDs passed; bilingual standards and README checks passed |
| Local real Chrome | 85 checks passed with zero console, page or HTTP errors; a clean start from the actual packaging directory returned `0.8.0-draft.0` through `/healthz` |
| Tencent Cloud real Chrome | 85 checks passed with zero console, page or HTTP errors |
| NAS real Chrome | 85 checks passed with zero console, page or HTTP errors; the public health endpoint returned `0.8.0-draft.0` |
| Visual and responsive review | Desktop and 375 px screenshots reviewed for both new pages, with no full-page horizontal overflow |
| Shared cloud and NAS image | Both environments report image ID `sha256:f1be41ebb6e0292e6785f8daf7fda01bfa68a9efe05b3869dca98972e52cbbf7`; image archive SHA-256 `0976e4f2cfc2f6994c4610cdf89fba36a8987428055d4364a1071d244a33a9d0` |

The browser suite preserves all 67 earlier checks and adds authorization binding, offline decisions, online rechecks, two-device coordination, revocation, northbound planning, candidate adapters, risk scoring, mitigation completion, coverage prechecks, evidence manifests and simulated submission.

## 4. Deployment and rollback

- Tencent Cloud: http://43.136.64.97/ousif-lab/ ; release directory `/opt/ousif-connector/releases/0.8.0-draft.0/`.
- NAS: http://usys.fun:5000/ousif-lab/ ; release directory `/volume1/docker/ousif-connector/releases/0.8.0-draft.0/`; the same image is loaded and healthy.
- The cloud release was prechecked under an isolated project at `127.0.0.1:18081` for version, risk catalog and simulated insurance provider before backing up `ousif-lab_ousif-data` and switching the production project.
- Both hosts backed up data before upgrading and retain the `0.7.0-draft.5` image, release directory and rollback configuration. NAS administrator permission was used only for this image load, backup, switch and health verification.
- For rollback, run `up -d --no-build` with the draft.5 Compose file on the corresponding host, then verify `/healthz`, existing devices and critical pages. Never force-overwrite remote Git history.

## 5. Boundaries and next steps

There is no formal OUSIF device certification, production certificate or key system, cross-entry revocation synchronization, unified production ledger, live device connection or live insurer interface. Offline anti-replay covers only records visible to this connector and cannot prove that another entry has not reused a quota.

Production work requires real certificates, managed keys, trustworthy boot cycles, cross-entry revocation and idempotency, unified identity and tenant authorization, secure offline-audit upload, on-site safety acceptance, and the insurance partner's actual API, terms mapping, privacy retention and legal review. AI does not directly control devices, and simulated scores do not directly trigger control actions.

Related report: [2026-12-06 engineering progress](progress/2026-12-06.md).
