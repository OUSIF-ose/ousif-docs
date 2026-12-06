# OUSIF 0.7.0-draft.4 Release Notes

> Release date: 2026-12-06
>
> Nature: homepage branding and operational-metric presentation enhancement draft. This is not a formal standard, production certification or live-device compatibility claim.
>
> This is the full English translation of [`RELEASE_0.7.0-draft.4.md`](RELEASE_0.7.0-draft.4.md). The Chinese document is the working source of truth; both language versions must be updated in the same change.

## 1. Updates

Building on the dual-VI branding in draft.3, this release refines the homepage shared by Tencent Cloud and NAS:

- Adds an **OUSIF × USYS Research** joint-brand lockup to the hero, using the Institute's official bilingual signature and linking to the public brand guide.
- Uses USYS blue, orange and teal signal dots within the joint-brand lockup, establishing a clear initiator / coordinator relationship against the OUSIF deep-navy hero.
- Gives the four metrics—registered devices, online health, transaction records and pending reconciliation—distinct OUSIF violet-blue, deep teal, USYS blue and orange numbers, with matching label dots. All values still come from the live API.
- Fixes the dark-hero rule that overrode the joint-brand English title color, keeping the title legible on its light surface. The logo, title and statement remain within the layout at 375 px.
- Preserves every navigation item, S1–S4 scenario, simulated registration, adapters, D1 teleoperation, X2 guidance, S4 dual-device coordination, transactions, audit and snapshot download. No control-lease logic or online topic routing was changed.
- Adds browser checks for the joint-brand image, readable title and four distinct computed metric colors. The X2 flow now confirms each simulated terminal state before the next action, preventing two-phase network timing from being misreported as a service failure.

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
| Local real Chrome | 53 checks passed with zero console, page or HTTP errors; `/healthz` explicitly returned `0.7.0-draft.4` |
| Tencent Cloud real Chrome | 53 checks passed with zero console, page or HTTP errors |
| NAS real Chrome | 53 checks passed with zero console, page or HTTP errors |
| Responsive and visual review | Desktop and 375 px screenshots reviewed for local, cloud and NAS; legible joint-brand title, distinct metric colors and no full-page horizontal scrolling |
| Shared image | Image ID `sha256: 7303ed5bc5580f5a8729ee853aefbbc7556053f8339f4bfe52659948822a1e2f` on both environments |
| Image transfer archive | SHA-256 `2ff5f17b322b3154493f1cfd756952250dca471c2b92fbd95dab71ee1a95c90e` |

Browser acceptance covers brand assets, every navigation item, S1 / S4 execution, simulated registration, five adapter fixtures, S4 dual-device connection with 18 transactions, D1 press / release / stop / session release, X2 start / speech / pause / resume / takeover / stop, idempotent replay, audit search and snapshot download.

## 4. Deployment and rollback

- Tencent Cloud: http://43.136.64.97/ousif-lab/
- NAS: http://usys.fun:5000/ousif-lab/
- Cloud release directory: `/opt/ousif-connector/releases/0.7.0-draft.4/`
- NAS release directory: `/volume1/docker/ousif-connector/releases/0.7.0-draft.4/`
- The cloud image was first checked under an isolated project at `127.0.0.1:18081`, then switched to the production project. NAS verified the shared image archive SHA-256 before loading it and updating the container.
- Both hosts backed up the `ousif-lab_ousif-data` volume before upgrading and retain the `0.7.0-draft.3` image, release directory and rollback configuration.
- The data volume remains mounted. No other container or the existing industry-exchange homepage was modified.

For rollback, use the `0.7.0-draft.3` release directory and Compose file on the corresponding host, run `up -d --no-build`, and verify `/healthz` plus the critical pages. Any live-device deployment still requires independent TLS, authorization, on-site safety and on-device watchdog validation.

## 5. Boundaries

This remains an engineering draft for simulated integration. Branding does not imply standards approval; passing tests does not imply vendor live-device compatibility, production-safety certification or high-availability acceptance. S4 jumps and backflips remain simulated choreography, and software stop is not a hardware emergency stop.

Related report: [2026-12-06 engineering and branding progress](progress/2026-12-06.md).
