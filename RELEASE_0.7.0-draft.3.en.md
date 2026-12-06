# OUSIF 0.7.0-draft.3 Release Notes

> Release date: 2026-12-06
>
> Nature: branding and presentation-layer engineering draft. This is not a formal standard, production certification or live-device compatibility claim.
>
> This is the full English translation of [`RELEASE_0.7.0-draft.3.md`](RELEASE_0.7.0-draft.3.md). The Chinese document is the working source of truth; both language versions must be updated in the same change.

## 1. Updates

Using the owner-supplied OUSIF and USYS Research VI documents, this release aligns the GitHub organization profile and the shared Tencent Cloud / NAS console:

- Replaces the simplified navigation placeholder with the official OUSIF wordmark extracted from the original vector PDF.
- Uses the hexagonal-ring O as the favicon and compact identifier.
- Applies semantic tokens based on deep navy `#192350`, teal `#009FAD` and brand violet-blue `#4653A2`, with light work-area panels.
- Preserves all navigation, scenario execution, simulated registration, adapters, D1 teleoperation, X2 guidance, transactions, audit and snapshot-download functions.
- Adds the Institute's bilingual signature, initiator / coordinator statement and USYS Research copyright to the global footer.
- Adds a bilingual *Brand, Logo and Ownership Statement* covering asset provenance, usage rules, standard colors, copyright and open-source licensing boundaries.
- Includes the CR-012 pure-mapping reference module and tests, without changing online topic routing or enabling control publication.

## 2. Initiator and ownership

**Shenzhen CPS Unmanned System Research Institute is the initiator and coordinator of OUSIF.**

Copyright © 2026 Shenzhen CPS Unmanned System Research Institute (USYS Research). All rights reserved.

Rights in the OUSIF and USYS Research names, logos and visual-identity materials remain with the Institute or the respective rights holders. Source code and documentation remain governed by each repository's license. The brand statement does not alter Apache-2.0 / CC BY 4.0 terms or extend rights over third-party material.

See the [brand, logo and ownership guide](BRAND.md) and its [complete English translation](BRAND.en.md).

## 3. Verification results

| Item | Observed result |
|---|---|
| Console static analysis | ESLint passed |
| Production build | TypeScript + Vite build passed |
| Dependency audit | 0 vulnerabilities |
| Cross-repository regression | 111 passed: core 59, DJI 4, delivery 3, robot 20 and CR-012 contract-level 25 |
| Local real Chrome | 51 checks passed with zero console, page or HTTP errors |
| Tencent Cloud real Chrome | 51 checks passed with zero console, page or HTTP errors |
| NAS real Chrome | 51 checks passed with zero console, page or HTTP errors |
| Responsive and visual review | Desktop and 375 px screenshots reviewed; no logo distortion or full-page horizontal scrolling |
| Shared image | Image ID `sha256: c58a2494c9df7718cd7963abd2251e333330bd3b97ae5c51deeeb8dd5f530eb1` on both environments |
| Image transfer archive | SHA-256 `4e01c0fb5200fd40d4498b11203ce5a281f3765b8e8500f92859a284b4c1eb8e` |

Browser acceptance covers brand assets, every navigation item, S1 / S4 execution, simulated registration, five adapter fixtures, S4 dual-device connection with 18 transactions, D1 press / release / stop / session release, X2 start / pause / resume / takeover / stop, idempotent replay, audit search and snapshot download.

## 4. Deployment and rollback

- Tencent Cloud: http://43.136.64.97/ousif-lab/
- NAS: http://usys.fun:5000/ousif-lab/
- Cloud release directory: `/opt/ousif-connector/releases/0.7.0-draft.3/`
- NAS release directory: `/volume1/docker/ousif-connector/releases/0.7.0-draft.3/`
- Both hosts retain the `0.7.0-draft.2` image, previous release directory and pre-upgrade data backup.
- The `ousif-lab_ousif-data` volume remains mounted. No other container or the existing industry-exchange homepage was modified.

For rollback, use the previous `draft.2` release directory and Compose file on the corresponding host, run `up -d --no-build`, and verify `/healthz` plus the critical pages. Any live-device deployment still requires independent TLS, authorization, on-site safety and on-device watchdog validation.

## 5. Boundaries

This remains an engineering draft for simulated integration. Branding does not imply standards approval; passing tests does not imply vendor live-device compatibility, production-safety certification or high-availability acceptance. S4 jumps and backflips remain simulated choreography, and software stop is not a hardware emergency stop.

Related report: [2026-12-06 engineering and branding progress](progress/2026-12-06.md).
