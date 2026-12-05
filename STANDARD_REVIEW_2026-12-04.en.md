# OUSIF Standards Revision and New-Version Project Proposal Report

> Version: V0.1 (engineering review draft)
>
> Date: 2026-12-04
>
> Scope: T/SSCIA 001-2023, the existing V0.09 / V0.1 drafts, the 2026 framework documents and the current open-source implementation
>
> This is the full English translation of [`STANDARD_REVIEW_2026-12-04.md`](STANDARD_REVIEW_2026-12-04.md). The Chinese document is the working source of truth; both language versions must be updated in the same change.

## Executive summary

The existing framework has established the right engineering direction of “interface standards + connector middleware + open-source community”. Material divergence nevertheless remains among the standards text, legacy implementations and the online operating baseline. T/SSCIA 001-2023 provides an industrial foundation for connecting low-speed unmanned ground vehicles, while retaining early-protocol issues in security, transactions, field types and editorial consistency. A purely editorial cleanup is therefore insufficient. A new version should proceed through change requests (CRs): first freeze the unified envelope, command state machine, safety baseline and compatibility mappings, then include the reference implementation, negative tests and PICS / PIXIT in the same release.

All modifications proposed in this report are **review recommendations**. They do not indicate approval by the responsible standards organization, nor do they invalidate the existing standard. Published standards must be changed through corrigenda, revision or a new version; public text must never be replaced without preserving its history.

## 1. Version and numbering baseline

| Issue | Current evidence | Recommended decision |
|---|---|---|
| Conflicting group-standard numbers | The concise plan dated 2026-12-04 still contains `T/OUSIF 001—003`, while the October revision list uses `T/OUSIF 0001—0004` | The secretariat should publish one authoritative numbering table, with all documents citing the same version; historical numbers are archived read-only |
| Confusion between “10 items” and “11 items” | The list actually contains 1 update plus 10 additions | State “10 additions and 1 update” separately in public material to avoid ambiguous totals |
| V0.09 / V0.1 version-order inversion | V0.09 is newer but abridged; V0.1 is more complete, and their internal titles are identical | Assign a new editorial version and document hash; merge the content into V1.0-rc rather than inferring semantic versions from file modification times |
| Inconsistent architecture terminology | Some community documents define “the unified whole” as the connector middleware, while the latest architecture defines it as the interface standards framework | Follow the formally reviewed architecture decision; until a decision exists, label the terminology as a candidate and avoid multiple competing official definitions |
| Conflicting release milestones | December 15, December 16, December 25 and a launch event in January of the following year appear in different materials | Separate code release, standards submission, forum launch and formal release into distinct events, each with its own evidence and accountable owner |

## 2. Legacy-standard issues requiring priority action

| CR | Level | Location / observation | Risk | Required change in the new version |
|---|---|---|---|---|
| CR-001 | A | The legacy version permits RSA-1024 and self-signed certificates without a complete trust chain, revocation or key-protection requirements | Identity forgery, weak algorithms and certificates that cannot be revoked | Remove RSA-1024; specify trusted CAs, mTLS, certificate lifecycles, revocation and algorithm suites. Ungoverned self-signed certificates must not be accepted in production |
| CR-002 | A | Registration/login messages carry enterprise passwords, historical uploads carry FTP passwords, and MD5 is used | Credential disclosure, integrity loss and supply-chain risk | Credentials must not appear in business messages or logs; use short-lived authorization and secure upload channels; file digests must use the SHA-256 family and be signature-verified |
| CR-003 | A | Requests and responses share `msgId`; transaction IDs, idempotency keys, business expiry and separation of execution results are missing | Retries can repeat actions and timeouts cannot be determined | Introduce `message_id / transaction_id / correlation_id / expires_at`; identical retries return the original result, while reuse with a different request is rejected; `ACCEPTED` must not be treated as completion |
| CR-004 | A | `auto-msg-report` is used for both autonomous-driving perception and exception states; multiple commands lack independent result states | Message-routing conflicts and overwritten safety events | Assign stable resource names to each business category; add `SUCCEEDED / FAILED / UNKNOWN` and reconciliation rules; unknown outcomes must not be resent automatically |
| CR-005 | A | UGV remote driving specifies only a speed limit, without unified control ownership, lease generations, interlocks, human takeover or a minimum-risk state after link loss | Competing platforms seize control, or stale commands execute after reconnection | Add control leases, generations, validity periods, local-safety precedence and human-takeover evidence; ordinary business locks must not block a safety stop |
| CR-006 | B | `remainTime` and `remainDistance` are declared bool / repeated although they represent numbers; Boolean alarms are declared repeated | Implementation and interoperability failures | Create a field-level corrigendum covering types, units, requiredness and null semantics; provide legacy-field adapters rather than silently changing live meanings |
| CR-007 | B | Misspellings such as `vehcileId`, `longtitude`, `location-repor`, `valtage`, `streanType`, `dataype`, `filesLs` and `Int32r` | Implementers may write incorrect spellings into live protocols | Use normalized field names in the new version; retain legacy spellings only in read-only mappings, with dual examples and a deprecation period; never emit both forms in control commands |
| CR-008 | B | The relationship between the 18-character OUSIF code and the statutory unique product identifier is insufficiently distinguished | Internal IDs may be mistaken for statutory codes | Use the OUSIF ID only as an internal interconnection key; retain GB 46860 identifiers, vendor serial numbers and real-name registration numbers as controlled aliases or references |
| CR-009 | B | “L1–L5” may be interpreted simultaneously as capability, data, risk and certification levels | Unclear scope of certification claims | Use the `CAP-L*`, `DATA-L*`, `CERT-L*` and `RISK-*` namespaces; link every declaration to an independent profile |
| CR-010 | C | Duplicate table numbers, drifting section references, mixed use of “request / application / response” and other copy residues | Reduced reviewability of the standard | Create an editorial corrigendum package with automatic checks for table numbers, field names, references, terminology and Chinese-English consistency |

## 3. Priorities for new standard directions

| Priority | Proposed item | Exit criteria |
|---|---|---|
| P0 | OUSIF-1 message contracts and command transactions | Protobuf, JSON Schema, AsyncAPI, OpenAPI, migration tables and positive/negative examples are aligned |
| P0 | OUSIF-3 security and identity baseline | mTLS, authorization, leases, audit, key protection, revocation and the local safety plane all have tests |
| P0 | OUSIF-6 conformance and test methods | PICS / PIXIT, negative tests, report formats and evidence grading are executable |
| P1 | Adapter development and evidence-grading specification | SPI, version binding, mapping review, and simulated / accepted / on-device / interoperable evidence are explicit |
| P1 | Logistics handoff transaction specification | Complete normal and exception chains for PREPARE→AUTHORIZE→PHYSICAL_TRANSFER→VERIFY→COMMIT |
| P1 | Task-level interface specification for embodied robots | Model / SDK / ROS 2 versions, task capabilities, local emergency stop and human takeover are declarable |
| P2 | World-model and simulation interface specification | Virtual/physical message consistency, simulation evidence boundaries, physical-execution approval and safe feedback are reviewed |

## 4. Acceptance gates for synchronized specification and code

1. Every specification change must start with a CR linking the Proto, JSON Schema, reference implementation and tests.
2. Every profile must declare its scope, mandatory / conditionally mandatory / optional capabilities, prohibited declarations and version.
3. Every control action must cover at least success, rejection, expiry, duplication, reordering, disconnection, stale leases, unknown outcomes and human takeover.
4. Simulator results must include `simulation=true`; vendor-service acceptance, device terminal states and interoperability reports must not be merged into one “success” field.
5. The standard, reference implementation and test suite must record the same version identifier and content digest in a release.
6. Before on-device and on-site validation is complete, only “software conformance evidence” may be published; “production safety certification” must not be claimed.

## 5. Recommended CR process

Submit actual messages, impact analysis and a target version together with each issue. The working group first assigns level A, B or C: level-A safety or interoperability defects enter the nearest release as a corrigendum or revision; level-B issues produce an explicit migration table; level-C issues enter an editorial corrigendum. After approval, change the machine-readable contract first, then generate the prose and tests, and finally request joint review by device vendors, platform providers, scenario owners and test organizations. Urgent security issues may follow a private remediation process with subsequent public disclosure, but records must not be omitted.

This report is for engineering and standards discussion only and does not constitute legal, certification or insurance advice. Regulatory applicability, insurance liability and the effect of certification must be reviewed and confirmed by the responsible organization and the appropriate professional parties.
