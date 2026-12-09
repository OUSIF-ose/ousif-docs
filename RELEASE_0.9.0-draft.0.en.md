# OUSIF `0.9.0-draft.0` release notes: insurance platform and lifecycle databases

| Item | Content |
| --- | --- |
| Release date | 2026-12-09 |
| Connector / console / protocol | `0.9.0-draft.0` |
| Risk-reduction and insurance module | `0.2.0-draft.0` |
| Proposed and coordinated by | USYS Research, Shenzhen |
| Status | Engineering draft validated locally and accepted in the Tencent Cloud and NAS simulated environments |

[阅读完整中文版](RELEASE_0.9.0-draft.0.md)

The Chinese document is the working source of truth; both language versions are updated together.

> This release has no live insurer connection. It does not automatically determine premiums, underwriting, coverage liability or payment, issue formal testing/certification, or connect to or control physical devices. Public environments contain synthetic data only.

## 1. Updates

### Insurance platform and participants

- Six workspaces: Ecosystem Overview, Assets and Components, Runtime and Inspection, Maintenance and Service, Insurance Collaboration, and Import Center.
- Eleven organization roles: insurer, broker, OEM, component supplier, operator, maintainer, testing, certification, financing, platform and regulator.
- Separate OEM model, asset-instance, component-model and component-instance databases. Installation, removal, replacement, calibration, work orders and residual disposition retain responsible actors and evidence.
- Service contracts, extended warranty, maintenance entitlements and insurance policies are separate objects. Product records retain unverified filing and prohibit automatic pricing and underwriting.

### Databases and risk reduction

- 16 tenant-isolated normalized SQL projection tables. Authoritative JSON records and projections commit in one transaction; projections are rebuilt after snapshot recovery.
- A non-PASS inspection linked to a registered connector device reuses the existing RiskEvent, `OUSIF-DEMO-RISK@1.0.0` demonstration assessment and Mitigation.
- Repeating an inspection returns the existing intervention without duplicating mitigation. It neither controls a device nor determines insurance liability.
- The asset dossier exports the asset, model, owner, components, runtime, inspections, maintenance, service plans, risk events and existing simulated policies.

### Contracts and imports

- OpenAPI now has 65 paths and 89 operations, including 23 insurance-platform paths and 37 operations, with automated actual-route comparison.
- `schemas/insurance-platform.schema.json` uses Draft 2020-12 for required fields, enumerations, date-time values and import limits.
- The risk library provides 12 synthetic CSV resources and a machine-readable `manifest.json`. Each batch has 1–500 rows, preview precedes import of identical content, and `COMPLETED`, `PARTIAL` and `FAILED` are explicit.
- Fixed import batches incorrectly recording a parent object ID as `record_id`. Resource-specific entity IDs now cover preview, formal import and post-restart recovery.

### Public documents and standards working drafts

- [Architecture, databases and deployment](INSURANCE_PLATFORM.en.md) with the [Chinese source](INSURANCE_PLATFORM.md).
- [Participant guide](INSURANCE_PARTICIPANT_GUIDE.en.md), [Chinese source](INSURANCE_PARTICIPANT_GUIDE.md) and [formal DOCX](OUSIF保险中台各方参与者操作指南.docx).
- [Public research on insurance, testing, certification and service](INSURANCE_RESEARCH_2026-12-09.en.md), covering public regulatory material, Apple, DJI, Huawei, ACORD, ISO and AAS.
- [RD-01–RD-03 standards working drafts](standards/insurance/README.en.md): 38 normative requirements, 28 test designs, drafting explanation, meeting decisions and five formal DOCX files.

## 2. Verification results

| Verification | Actual result |
| --- | --- |
| Independent risk library | 17 tests passed |
| Connector core | 80 tests passed, including normalized projections, entity IDs and snapshot recovery |
| Console | ESLint and production build passed; dependency audit reported 0 vulnerabilities |
| Protocol | 65/89 route parity, 37 insurance operations, request schemas and negative cases passed; dependency audit reported 0 vulnerabilities |
| Local insurance browser workflow | 18 checks passed with zero console, page, HTTP or request failures |
| Synthetic CSV | 18 rows across 12 resources passed preview, formal import and readback |
| Tencent Cloud insurance workflow | 18 checks passed with zero console, page, HTTP or request failures |
| NAS insurance workflow | 18 checks passed with zero console, page, HTTP or request failures |
| Tencent Cloud existing regression | 85 checks passed with zero console, page or HTTP errors |
| NAS existing regression | 85 checks passed after clock synchronization, with zero console, page or HTTP errors |
| Tencent Cloud post-restart readback | 11 checks passed; every pre-restart record ID remains while subsequent append-only growth is allowed |
| NAS post-restart readback | 11 checks passed; every pre-restart record ID remains while subsequent append-only growth is allowed |
| Formal documents | Five DOCX files passed OOXML validation; 47 pages reviewed in Kimi final view with zero content loss and no near-blank pages |

The preview engine reports compatibility-degradation categories for the TOC content control and selected low-level formatting, without detecting body-content loss. This is not represented as visual compatibility testing across every desktop Word version.

## 3. Dual-environment deployment and identical image

| Item | Tencent Cloud | NAS |
| --- | --- | --- |
| Accepted entry point | http://43.136.64.97/ousif-lab/ | http://usys.fun:5000/ousif-lab/ |
| Release directory | `/opt/ousif-connector/releases/0.9.0-draft.0-fixed/` | `/volume1/docker/ousif-connector/releases/0.9.0-draft.0-fixed/` |
| Preflight | Independent port 18081 and temporary data volume | Independent port 18081 and temporary data volume |
| Formal service | Port 18080 through the existing Nginx entry point | Port 18080 through the existing Nginx entry point |
| Rollback baseline | `0.8.0-draft.0` retained | `0.8.0-draft.0` retained |

Both environments use image ID `sha256:3500a73c3ccf4c46291c0386a82f0e98ac8551283a62121bb2475b51521d2905` and image-package SHA-256 `8f496155fbfa7a0fb48b6b4d95298d4beaba95bb1178e58b86a20911ddb1255d`. No development test database was uploaded. Existing data volumes were backed up, and all newly added test records are synthetic.

The first full NAS regression detected a clock approximately 5.4 seconds fast and correctly failed closed with `CLOCK_SKEW_EXCEEDED`. With the owner's authorization, only a one-time NTP correction was performed; the subsequent estimated offset was approximately 0.3 seconds and all checks passed. Permanent time-synchronization configuration was not changed. Operations should confirm automatic NTP sources and drift alerts.

## 4. Review and synchronization

This release follows the standing mechanism: latest mainline, content review, candidate commit, open-PR file-conflict check, CI and Owner self-review merge. Both Owners were verified with 2FA. Owner self-review does not fabricate approval records; independent Owner review remains an optional enhancement. Force-pushing an old baseline over newer work is prohibited.

Public repositories:

- [ousif-risk-reduction](https://github.com/OUSIF-ose/ousif-risk-reduction)
- [ousif-connector-core](https://github.com/OUSIF-ose/ousif-connector-core)
- [ousif-console](https://github.com/OUSIF-ose/ousif-console)
- [ousif-protocol-spec](https://github.com/OUSIF-ose/ousif-protocol-spec)
- [ousif-manifests](https://github.com/OUSIF-ose/ousif-manifests)
- [ousif-docs](https://github.com/OUSIF-ose/ousif-docs)

Final commits, PRs, CI and non-force Gitee synchronization are established by each repository's actual merge record. No commit hash or approval conclusion is invented before merging.

## 5. Boundaries and next work

1. JSON snapshots are for single-node simulated integration only, not a production database. Production deployment requires a validated store, account permissions, key management, backup recovery and security audit.
2. Live insurance integration requires formal interfaces, contracts, terms mapping, authorization, privacy, retention, evidence preservation and human review by authorized institutions.
3. Testing and certification references require issuer, standards, capability scope, object and validity checks. A page declaration is not OUSIF certification.
4. OEMs and component suppliers must provide authoritative sources and sharing scopes. Public repositories must not contain real pricing, commissions, equity, unsigned agreements, prospective partners or production credentials.
5. Existing onboarding, S4 circus, D1 teleoperation and X2 guidance are simulated evidence and do not imply vendor-device compatibility or production-safety acceptance.
