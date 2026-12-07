# OUSIF Standards Revision and New-Version Project Proposal Report

> Version: V0.2 (engineering review draft)
>
> First issued: 2026-12-04; this revision: 2026-12-05
>
> Scope: T/SSCIA 001-2023, the existing V0.09 / V0.1 drafts, the revised OUSIF framework documents and the current open-source implementation
>
> This is the full English translation of [`STANDARD_REVIEW_2026-12-04.md`](STANDARD_REVIEW_2026-12-04.md). The Chinese document is the working source of truth; both language versions must be updated in the same change.

## Executive summary

This revision uses the revised *OUSIF System Architecture Plan*, *OUSIF Connector Platform Construction Plan*, *OUSIF All-Space Unmanned-System Open-Source Community Construction and Operation Plan*, *OUSIF Standards Project Master List* and three scenario protocol volumes as the current blueprint. The architecture baseline is explicit: the “unified whole” is the OUSIF protocol system, and the “two wings” are the standards families and open-source implementations. The connector platform is the executable carrier, while the open-source community enables collaboration and adoption.

Previously confirmed D1 / X2 / S4 demonstrations, evidence grading, negative tests and automated Chinese-English checks are retained. They are not rolled back to the blueprint's lower-maturity wording.

Added on 2026-12-07: the [2027 standards meeting-review package](standards/2027/README.en.md) contains 18 drafts covering the 15 second-batch subdivisions, Level 1 / 2 and the adapter specification, plus six complete English drafts for OUSIF-0 / 1 / 2. These remain meeting-review drafts and do not replace project justification, responsible-body confirmation or the formal publication process.

T/SSCIA 001-2023 provides an industrial foundation for connecting low-speed unmanned ground vehicles, while retaining early-protocol issues in security, transactions, field types and editorial consistency. A purely editorial cleanup is therefore insufficient. A new version should proceed through change requests (CRs): first freeze the unified envelope, command state machine, safety baseline and compatibility mappings, then include the reference implementation, negative tests and PICS / PIXIT in the same release.

All modifications proposed in this report are **review recommendations**. They do not indicate approval by the responsible standards organization, nor do they invalidate the existing standard. T/OUSIF numbers, batches, dates and proposed participants are blueprint plans. Actual project approval, submission and publication must be supported by evidence from the responsible organization; completion must not be inferred from a planned date.

## 1. Version and numbering baseline

| Issue | Blueprint or current evidence | Unified wording / recommended decision |
|---|---|---|
| Conflicting group-standard numbers | An early concise plan used `T/OUSIF 001—003`, while the revised master list uses `T/OUSIF 0001—0004` | Use the revised `T/OUSIF 0001—0004` series as the current proposed-numbering baseline. The secretariat should issue one authoritative table for confirmation by the responsible organization; historical numbers are archived read-only |
| Confusion between “10 items” and “11 items” | The list contains one update plus ten new projects | State “11 items in the first batch: one update and ten new projects.” Where M9 mentions ten submission drafts, clarify that the one updated standard is excluded |
| V0.09 / V0.1 version-order inversion | V0.09 is newer but abridged; V0.1 is more complete, and their internal titles are identical | Assign a new editorial version and document hash; merge the content into V1.0-rc rather than inferring semantic versions from file modification times |
| Inconsistent architecture terminology | Historical community documents defined the “unified whole” as connector middleware or the interface standards framework | Follow the revised architecture blueprint: it is the OUSIF protocol system. “Interface standards framework” may describe the overall system, but is no longer a competing definition of the “unified whole” |
| English dual-name spelling drift | The architecture plan and presentation use `Systems`, while isolated parts of the standards list use `System` | Use plural `Systems` as the current editorial baseline and unify the wording through CR-013, without changing the technical meaning |
| Conflicting target topics | The blueprint uses a six-segment form containing `device_type`; the earlier engineering candidate contains `v1` but not `device_type` | Adopt the blueprint form as the target and place the existing runtime form under explicit migration. See CR-012; control messages must not be written twice |
| Conflicting release milestones | Historical materials contain different dates for code release, standards submission, forum launch and formal release | The revised plan uses M9 = November 30 for the submission plan, M10 = December 15 for the open-source release plan, M11 = December 20 for ecosystem goals and M12 = December 31 for review. These are planned milestones; actual status requires separate evidence |

## 2. Project list and consolidation into standards families

### 2.1 First batch: one update plus ten new projects

The following is the blueprint's plan for the second half of 2026 and does not demonstrate that project approval or submission has occurred. Each item should invite 3–5 participants covering device vendors, platform providers and users / scenario owners. Insurance items also require insurance institutions. Formal participation is subject to signed confirmations.

| Proposed number | Title | Type | Open-source implementation / drafting focus |
|---|---|---|---|
| T/OUSIF 0001-2026 | All-space unmanned systems — Terms and definitions | Update | Align existing terminology and unify dual naming, the five-level object model and architecture terms |
| T/OUSIF 0002.1-2026 | OUSIF connector platform technical architecture specification | New | Four-layer engineering architecture, three runtime foundations and deployment; corresponding to `ousif-connector-core` |
| T/OUSIF 0002.2-2026 | OUSIF connector platform northbound interface specification | New | RESTful + WebSocket, multi-tenancy, authentication and rate limiting; corresponding to OpenAPI |
| T/OUSIF 0002.3-2026 | Unmanned-system device coding and identification specification | New | Candidate 18-character code, vendor-code governance and statutory-identifier references; consensus at a standards meeting is required |
| T/OUSIF 0003.1-2026 | Common command set for unmanned systems — Part 1: Basic session management | New | Registration, authentication, tokens and heartbeat; passwords must not appear in business messages |
| T/OUSIF 0003.2-2026 | Common command set for unmanned systems — Part 2: Data reporting specification | New | Status, location, battery, actuation, perception and exceptions, with explicit units, time and quality |
| T/OUSIF 0003.3-2026 | Common command set for unmanned systems — Part 3: Remote-control commands | New | Two-stage commands, tasks, media side channels, control leases and the local safety plane |
| T/OUSIF 0003.4-2026 | Common command set for unmanned systems — Part 4: Cross-platform protocol mapping specification | New | Sidecar / SPI, 1:1 / 1:N / function mappings, SemVer and migration tests |
| T/OUSIF 0004.1-2026 | Technical specification for an unmanned-system risk-reduction data platform | New | RDP data aggregation, operational databases, qualifications and alert handling |
| T/OUSIF 0004.2-2026 | Guidelines for operational safety evaluation of unmanned systems | New | Risk scores, bands, evaluation methods and linkage to risk-reduction coefficients |
| T/OUSIF 0004.3-2026 | Unmanned-system insurance data interface specification | New | Insurance APIs, evidence indexes, redaction and custody chains, without replacing underwriting or claims decisions |

### 2.2 Second batch: completing the OUSIF-0 to OUSIF-6 families

| Family | Scope | Blueprint consolidation requirement |
|---|---|---|
| OUSIF-0 | Terms and overall architecture | Unify dual naming, the five-level object model, capability clusters, security domains and architecture principles |
| OUSIF-1 | Message contracts and transport profiles | Unified envelope, idempotency, two-stage commands, control leases and MQTT over TLS; inherit mature first-batch content |
| OUSIF-2 | Common foundational clusters | Commands, attributes, events and three levels of requiredness for C-01 through C-12 |
| OUSIF-3 | Security and identity | Priority within the family's first batch; certificates and authorization, dual-track credentials, L0–L3 data protection and statutory operational gates |
| OUSIF-4 | Collaboration and operational governance | Collaboration domains, lease arbitration, SOL, FTD / ETS and MRC |
| OUSIF-5 | Scenario volumes | Elevate the urban governance and security patrol, integrated logistics delivery, and cultural-tourism / retail volumes |
| OUSIF-6 | Conformance and certification | PICS / PIXIT, positive and negative tests, report formats, certification levels and mark licensing |

The first and second batches follow an “early implementation, then family consolidation” relationship. Two independently drifting semantic tracks must not persist. Every inherited item must document inheritance, replacement or coexistence and the applicable migration period.

### 2.3 Reserve items and new proposals

The blueprint retains twelve medium- and long-term reserve items: core specification V2.0; Level 1 / 2 / 3; adapter development; dedicated UAV, UGV, robot and water-domain extensions; integrated air-ground inspection applications; data compliance and authorization; and conformance testing and certification. Reserve items follow “pre-research → justification → project approval.” A proposed number or title alone must not be reported as an approved project.

Seven additional proposals are retained: simulation and digital-twin interfaces; coordination-center collaboration domains; risk-reduction coefficients; financing-lease device-supervision interfaces; insurance-claims evidence chains; multi-link converged communications access; and a continuing program for English standards editions and international liaison. World models, physical AI and embodied-robot interface research may provide pre-research evidence, but formal drafting starts only after scenario requirements, reference implementations and safety boundaries have been reviewed.

## 3. Legacy-standard issues requiring priority action

The revised blueprint defines three defect levels: level A affects safety, control correctness or interoperability; level B covers ambiguity or incompleteness that does not prevent interoperable implementations; level C covers editorial defects. A field type or normative field name that has entered implementations and affects interoperability is level A, even if the visible symptom appears editorial.

| CR | Level | Location / observation | Risk | Required change in the new version |
|---|---|---|---|---|
| CR-001 | A | The legacy version permits RSA-1024 and self-signed certificates without a complete trust chain, revocation or key-protection requirements | Identity forgery, weak algorithms and certificates that cannot be revoked | Remove RSA-1024; specify trusted CAs, mTLS, certificate lifecycles, revocation and algorithm suites. Ungoverned self-signed certificates must not be accepted in production |
| CR-002 | A | Registration/login messages carry enterprise passwords, historical uploads carry FTP passwords, and MD5 is used | Credential disclosure, integrity loss and supply-chain risk | Credentials must not appear in business messages or logs; use short-lived authorization and secure upload channels; file digests must use the SHA-256 family and be signature-verified |
| CR-003 | A | Requests and responses share `msgId`; transaction IDs, idempotency keys, business expiry and separation of execution results are missing | Retries can repeat actions and timeouts cannot be determined | Introduce `message_id / transaction_id / correlation_id / expires_at`; identical retries return the original result, while reuse with a different request is rejected; `ACCEPTED` must not be treated as completion |
| CR-004 | A | `auto-msg-report` is used for both autonomous-driving perception and exception states; multiple commands lack independent result states | Message-routing conflicts and overwritten safety events | Assign stable resource names to each business category; add `SUCCEEDED / FAILED / UNKNOWN` and reconciliation rules; unknown outcomes must not be resent automatically |
| CR-005 | A | UGV remote driving specifies only a speed limit, without unified control ownership, lease generations, interlocks, human takeover or a minimum-risk state after link loss | Competing platforms seize control, or stale commands execute after reconnection | Add control leases, generations, validity periods, local-safety precedence and human-takeover evidence; ordinary business locks must not block a safety stop |
| CR-006 | A | `remainTime` and `remainDistance` are declared bool / repeated although they represent numbers; Boolean alarms are declared repeated | Implementation and interoperability failures | Create a field-level corrigendum covering types, units, requiredness and null semantics; provide legacy-field adapters rather than silently changing live meanings |
| CR-007 | A | Misspellings such as `vehcileId`, `longtitude`, `location-repor`, `valtage`, `streanType`, `dataype`, `filesLs` and `Int32r` appear in normative fields | Implementers may write incorrect spellings into live protocols, causing interoperability failures | Use normalized field names in the new version; retain legacy spellings only in read-only mappings, with dual examples and a deprecation period; never emit both forms in control commands |
| CR-008 | B | The relationship between the 18-character OUSIF code and the statutory unique product identifier is insufficiently distinguished, and the blueprint notes that standards-meeting consensus is required | Internal IDs may be mistaken for statutory codes or frozen prematurely | Use the OUSIF ID only as an internal interconnection key; retain GB 46860 identifiers, vendor serial numbers and real-name registration numbers as controlled aliases or references; freeze the code structure only after standards-meeting confirmation |
| CR-009 | B | “L1–L5” may be interpreted simultaneously as capability, data, risk and certification levels | Unclear scope of certification claims | Use Level 1–3 for capability, L0–L3 for data protection and L1–L4 for certification in prose. Machine-readable declarations may use `CAP-L*`, `DATA-L*`, `CERT-L*` and `RISK-*`; link every declaration to an independent profile |
| CR-010 | C | Duplicate table numbers, drifting section references, mixed use of “request / application / response” and other copy residues | Reduced reviewability of the standard | Create an editorial corrigendum package with automatic checks for table numbers, field names, references, terminology and Chinese-English consistency |
| CR-011 | A | Isolated tables in the revised connector plan still copy “FTPS + MD5,” while the security section broadly permits TLS 1.3 0-RTT | The blueprint target conflicts with the confirmed security baseline, creating replay or weak-integrity risks | Remove MD5 and in-message password requirements; use controlled secure upload channels and SHA-256-family digests; prohibit 0-RTT for L3 control and safety-critical messages; revise all derived documents consistently |
| CR-012 | A | The blueprint target is `ousif/{tenant_id}/{device_type}/{device_id}/{message_type}/{direction}`, while the earlier engineering candidate is `ousif/v1/{tenant_id}/{device_id}/{channel}/{direction}` | Routing divergence, duplicate delivery or incorrect version inference | Adopt the blueprint form as the target; carry protocol version in `spec_version`; map legacy topics explicitly, preserving transactions and original timestamps; never dual-write control commands to old and new topics. See the [dedicated review package](CR-012_TOPIC_MIGRATION.en.md) for mappings, examples and tests |
| CR-013 | C | The blueprint's English names drift between `System` and `Systems` | Inconsistent naming in international material | Standardize on `Open Unmanned Systems Interconnection Framework` and `Open Unmanned Systems Interface Framework`; use `Open Unmanned Systems Interface Forum` for the forum |
| CR-014 | A | A common instance Profile and startup self-check are missing for device capabilities, performance, collaboration interfaces and security authorization; self-declarations may be mistaken for trusted authorization | Unverified capabilities enter the function pool, offline privileges expand, or devices remain schedulable after self-check failure | Add a common Device Profile, controlled discovery, online / offline self-checks, dynamic type parameters, gate interaction and positive / negative tests; neither a Profile nor its digest grants authorization. See the [Common Device Profile and Onboarding Self-Check Specification](DEVICE_PROFILE_ONBOARDING.en.md) |
| CR-015 | A | Multi-device offline authorization lacks time limits, revocation-cache rules, replay prevention, member roles and reconnection checks; risk events and insurance documents lack explicit device, operator and evidence links | Offline privilege expansion, cross-entry replay, unadapted devices bypassing the connector, and unsupported risk or insurance conclusions | Freeze offline windows, clock tolerance, revocation-cache age, action allowlists and persistent anti-replay; northbound plans grant no execution and new models require review; scores are demonstrations only and insurance checks are for human pre-review. See the [Authorization, Offline Coordination and Risk-Reduction Candidate](AUTHORIZATION_RISK_REDUCTION.en.md) |

## 4. Priorities for new standard directions

The following are engineering pre-research priorities and do not replace the formal batches in Section 2:

| Priority | Proposed item | Exit criteria |
|---|---|---|
| P0 | OUSIF-1 message contracts and command transactions | Protobuf, JSON Schema, AsyncAPI, OpenAPI, migration tables and positive/negative examples are aligned |
| P0 | OUSIF-3 security and identity baseline | mTLS, authorization, leases, audit, key protection, revocation and the local safety plane all have tests |
| P0 | OUSIF-6 conformance and test methods | PICS / PIXIT, negative tests, report formats and evidence grading are executable |
| P1 | Adapter development and evidence-grading specification | SPI, version binding, mapping review, and simulated / accepted / on-device / interoperable evidence are explicit |
| P1 | Logistics handoff transaction specification | Complete normal and exception chains for PREPARE→AUTHORIZE→PHYSICAL_TRANSFER→VERIFY→COMMIT |
| P1 | Task-level interface specification for embodied robots | Model / SDK / ROS 2 versions, task capabilities, local emergency stop and human takeover are declarable; D1 / X2 examples are pre-research evidence only |
| P2 | World-model and simulation interface specification | Virtual/physical message consistency, simulation evidence boundaries, physical-execution approval and safe feedback are reviewed |

## 5. Drafting instructions and six-stage exit criteria

### 5.1 Six-stage drafting process

| Stage | Required work | Exit evidence |
|---|---|---|
| Project approval | Pre-research, scenario and existing-standard analysis, responsible-body justification and drafting assignment | Pre-research report; 3–5 expressions of interest; explicit scope, relationship to existing standards and target release |
| Drafting | Draft clauses, Proto / Schema, reference implementation and tests together | Minutes of at least two internal workshops; every normative requirement traceable to contracts and tests |
| Public comment | Solicit comments through platforms, industry meetings and directed letters | At least 30 days; coverage of device vendors, platform providers and users / scenario owners; complete comment-disposition table |
| Review | Clause-by-clause review by experts from different stakeholder groups | At least nine experts covering industry, academia, research, users and testing; accessible negative evidence for safety and interoperability |
| Approval | Produce the approval draft and submit it to the responsible organization | Approval package, closed comments, patent disclosures and consistent version digests |
| Publication | Publish through official channels, archive historical versions and conduct outreach | Standard text, reference implementation and test suite share the release; CRs, migration guide and public records are retrievable |

### 5.2 Questions the drafting explanation must answer

1. **Purpose and scope:** applicable devices, scenarios, roles, interface directions and exclusions. A platform's technical record must not be described as a statutory permission or liability decision.
2. **Inheritance and changes:** the relationship to T/SSCIA 001-2023, terminology standards and applicable regulations; itemize additions, inheritance, replacement, deprecation and migration periods.
3. **Technical feasibility:** actual messages, vendor versions, mapping rules, reference implementation and positive / negative tests. Examples do not replace a safety case.
4. **Safety and compliance:** local safety plane, independent emergency stop, leases, expiry, human takeover, data minimization, retention and cross-border boundaries. AI must not directly control devices.
5. **Conformance and certification:** device definitions, three levels of requiredness, PICS / PIXIT, test environments, evidence levels and prohibited claims. Profiles freeze on publication, and new capabilities use extension packs.
6. **Chinese-English consistency:** preserve stable English identifiers for normative fields; map “应 / 宜 / 可” to “shall / should / may” by meaning; check dual names, versions, numbers, thresholds and tables together.
7. **Intellectual property and open collaboration:** participation confirmations, essential-patent disclosures, FRAND, code and documentation licenses, and third-party material provenance must all be recorded.

## 6. Acceptance gates for synchronized specification and code

1. Every specification change must start with a CR linking the Proto, JSON Schema, reference implementation and tests.
2. Every profile must declare its scope, mandatory / conditionally mandatory / optional capabilities, prohibited declarations and version.
3. Every control action must cover at least success, rejection, expiry, duplication, reordering, disconnection, stale leases, unknown outcomes and human takeover.
4. Simulator results must include `simulation=true`; vendor-service acceptance, device terminal states and interoperability reports must not be merged into one “success” field.
5. The standard, reference implementation and test suite must record the same version identifier and content digest in a release.
6. Before on-device and on-site validation is complete, only “software conformance evidence” may be published; “production safety certification” must not be claimed.
7. Standards prose, contracts and SDKs / adapters are checked on the proposed weekly cadence. Automatic generation that is not yet implemented must not be reported as operational; every discrepancy requires an issue and closing evidence.
8. Each release separately lists approved standards, submission drafts, engineering drafts, simulated demonstrations and planned goals. A shared version label must not be interpreted as identical maturity.

## 7. Recommended CR process

Submit actual messages, impact analysis and a target version together with each issue. The working group first assigns level A, B or C: level-A safety or interoperability defects enter the nearest release as a corrigendum or revision; level-B issues are clarified through drafting explanations, interpretation sheets or migration tables and incorporated in the next version; level-C issues enter an editorial corrigendum. After approval, change the machine-readable contract first, then generate the prose and tests, and finally request joint review by device vendors, platform providers, scenario owners and test organizations. Urgent security issues may follow a private remediation process with subsequent public disclosure, but records must not be omitted.

The blueprint proposes a half-year release train: R26.1 with v1.0.0, R27.1 with v1.5 and R27.2 with v2.0, followed by Level 3, simulation and international-liaison work. Actual releases may be adjusted according to evidence, and content missing a gate moves to the next release. The release train must not be used to bypass exit criteria, and planned dates must not be reported as completed facts.

This report is for engineering and standards discussion only and does not constitute legal, certification or insurance advice. Regulatory applicability, insurance liability and the effect of certification must be reviewed and confirmed by the responsible organization and the appropriate professional parties.
