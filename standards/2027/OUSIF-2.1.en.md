# Common capability clusters (C-01 to C-06)

| Item | Content |
| --- | --- |
| Working-draft ID | OUSIF-WD-2.1-2027 |
| English title | Common capability clusters (C-01 to C-06) |
| Status | V0.1 — meeting-review draft |
| Planned release | R27.2 (September 2027 review and December 2027 publication, planned target) |
| Suggested working group | WG-CORE Core Protocol Working Group |
| Proposed and coordinated by | USYS Research, Shenzhen |
| Responsible organization | To be confirmed as a legally established social organization authorized to issue group standards |
| Drafted | 2026-12-07 |


[Chinese source](OUSIF-2.1.md)

> This is a meeting-review draft, not an approved or published standard. The formal standard number is assigned by the responsible organization; this working-draft ID is not a formal group-standard number.

## Foreword

This document is drafted in accordance with GB/T 1.1-2020, Directives for standardization — Part 1: Rules for the structure and drafting of standardizing documents. The clause organization of this specification also refers to GB/T 20001.5-2017, Rules for drafting standards — Part 5: Specification standards.

Attention is drawn to the possibility that some elements of this document may be the subject of patent rights. The publishing organization shall not be held responsible for identifying any or all such patent rights.

This document is proposed and coordinated by USYS Research, Shenzhen. The responsible organization shall be a legally established social organization authorized to issue group standards. Drafting organizations and principal drafters shall be identified by the formal drafting assignment and participation confirmations.

This is a meeting-review draft. It is not an approved project, published group standard, production certification, live-device compatibility statement or legal opinion.

## 1 Scope

This document specifies commands, properties, events, requiredness and tests for C-01 identity access, C-02 status telemetry, C-03 positioning and navigation, C-04 motion control, C-05 task management and C-06 alarm events. It applies to common capabilities of unmanned systems and cooperating facilities. Device definitions shall be tailored by function, configuration and risk; fixed facilities shall not implement meaningless motion control.

## 2 Normative references

The following documents, in whole or in part, are normatively referenced in this document and are indispensable for its application. For dated references, only the edition cited applies. For undated references, the latest edition, including amendments, applies. Working drafts in this review package are cited for coordinated review and do not imply prior publication.

| Reference | Title |
| --- | --- |
| OUSIF-WD-0-2027 | Vocabulary and general architecture (meeting-review draft) |
| OUSIF-WD-1.1-2027 | Message contract: unified envelope and idempotency (meeting-review draft) |
| OUSIF-WD-1.2-2027 | Command interaction and control leases (meeting-review draft) |
| T/SSCIA 001-2023 | Open Unmanned System Interface Protocol Command Set (Phase I) |


## 3 Terms and definitions

| Term | Definition |
| --- | --- |
| Identity access cluster | C-01, covering device identity, certificates, registration, deregistration and activation state. |
| Status telemetry cluster | C-02, covering battery, health, fault codes and operating mode. |
| Positioning and navigation cluster | C-03, covering position, trajectory, geofence and navigation quality. |
| Motion control cluster | C-04, covering start/stop, path execution, speed and attitude control. |
| Task management cluster | C-05, covering task dispatch, progress, pause, cancellation and result reporting. |
| Alarm event cluster | C-06, covering event classification, reporting, acknowledgement and handling. |


## 4 Abbreviations and bilingual identifiers

Normative field names and state identifiers remain stable across language versions. The Chinese source is the working source of truth during the review process; both language versions are updated together.

| Abbreviation | English full name |
| --- | --- |
| OUSIF | Open Unmanned Systems Interconnection Framework / Open Unmanned Systems Interface Framework |
| API | Application Programming Interface |
| JSON | JavaScript Object Notation |
| MQTT | Message Queuing Telemetry Transport |
| TLS | Transport Layer Security |
| PICS | Protocol Implementation Conformance Statement |
| PIXIT | Protocol Implementation eXtra Information for Testing |


## 5 Object and role model

- Each cluster shall declare commands, properties and events separately, with mandatory, conditional or optional requiredness. Conditional requirements shall use machine-evaluable predicates.
- Field type, unit, enumeration, nullability and time precision shall be consistent across Schema, prose and tests.
- A device definition shall list selected clusters and roles. Once a capability is declared, a private protocol shall not bypass the corresponding standard cluster.

## 6 Functional and interface requirements

Each requirement carries a stable identifier. “Shall” denotes a requirement, “should” a recommendation and “may” a permission. Conditional requirements apply when their stated conditions are met.

| Requirement ID | Normative requirement | Verification evidence |
| --- | --- | --- |
| OUSIF-2.1-REQ-001 | C-01 shall bind device, tenant, identity and Profile digest. Registration or deregistration shall not automatically grant action privileges. | Cluster Schema, API response, audit and test record |
| OUSIF-2.1-REQ-002 | C-02 telemetry shall carry device_id, boot_id, sequence and observed_at. Duplicate message_id shall be handled idempotently and shall not overwrite the original event time. | Cluster Schema, API response, audit and test record |
| OUSIF-2.1-REQ-003 | C-03 positions shall state latitude, longitude, altitude, horizontal/vertical datums, observation time and applicable accuracy. Missing datums preclude precision dispatch. | Cluster Schema, API response, audit and test record |
| OUSIF-2.1-REQ-004 | C-04 motion control shall be constrained by device capability, authorization, lease, expiry and local safety. Fixed facilities shall not claim motion-control capability. | Cluster Schema, API response, audit and test record |
| OUSIF-2.1-REQ-005 | C-05 tasks shall use transaction identifiers, state versions and independent results. Pause, resume, cancel and abort require state-precondition checks. | Cluster Schema, API response, audit and test record |
| OUSIF-2.1-REQ-006 | C-06 events shall contain source, occurrence time, type, severity and handling state. Algorithm observations shall not automatically become legal, accident or liability conclusions. | Cluster Schema, API response, audit and test record |
| OUSIF-2.1-REQ-007 | Cluster or field changes shall use a CR to update Schema, prose, reference implementation and tests. Unknown fields shall not silently change existing semantics. | Cluster Schema, API response, audit and test record |
| OUSIF-2.1-REQ-008 | PICS shall declare each cluster, role, condition and version. Undeclared capabilities or unmet conditions shall not count toward dispatchable capacity. | Cluster Schema, API response, audit and test record |


## 7 Data fields and state rules

| Field | Requiredness | Semantics |
| --- | --- | --- |
| cluster / cluster_version | Mandatory | Cluster identifier and version. |
| requirement / condition | Mandatory | Requiredness and condition predicate. |
| device_id / tenant_id | Mandatory | Device and tenant boundary. |
| boot_id / sequence | Mandatory for state and events | Boot cycle and monotonic sequence. |
| observed_at / occurred_at | Mandatory | Observation or event time; not overwritten by send time. |
| position | Mandatory for C-03 | Position, datums, accuracy and observation time. |
| capability status | Mandatory | Controlled state such as DECLARED, VERIFIED, UNSUPPORTED or WITHDRAWN. |


## 8 Safety, compliance and evidence boundaries

- Simulated evidence, vendor-service acceptance, device terminal results, cross-implementation interoperability and formal certification shall be recorded separately and shall not be merged into a single “success” conclusion.
- AI may assist protocol understanding, candidate mappings and test generation, but shall not directly control physical devices. Local device safety and human takeover take precedence.
- Statutory permission, public safety, personal information, insurance liability and payment decisions require review by the appropriate professional parties and are not made automatically by an interface.

## 9 Conformance and test cases

Test evidence shall record the requirement and case identifiers, environment, input, expected and actual results, operator, time and software or schema version. An expected rejection is a negative test; FAIL, UNKNOWN or missing evidence is not PASS.

| Test ID | Test method | Covered requirements |
| --- | --- | --- |
| OUSIF-2.1-T01 | Validate positive messages for all six clusters and check commands, properties, events and PICS consistency. | OUSIF-2.1-REQ-001、OUSIF-2.1-REQ-008 |
| OUSIF-2.1-T02 | Submit duplicate telemetry, missing position datum, unknown action and invalid field type; verify explicit rejection or isolation. | OUSIF-2.1-REQ-002、OUSIF-2.1-REQ-003、OUSIF-2.1-REQ-007 |
| OUSIF-2.1-T03 | Submit motion-control declarations from a fixed facility or motion without a lease; verify rejection. | OUSIF-2.1-REQ-004 |
| OUSIF-2.1-T04 | Submit an unreviewed algorithm observation as a liability conclusion; verify retention only as an observation with review status. | OUSIF-2.1-REQ-006 |


## Annex A (normative) — Implementation capability statement (PICS)

The implementation shall declare each applicable requirement or device role. M means mandatory and C means conditional. An unsupported or inapplicable declaration shall include its reason and shall not be counted as implemented capability.

| PICS ID | Declaration | Requiredness |
| --- | --- | --- |
| PICS-OUSIF-2.1-REQ-001 | C-01 shall bind device, tenant, identity and Profile digest. Registration or deregistration shall not automatically grant action privileges. | M |
| PICS-OUSIF-2.1-REQ-002 | C-02 telemetry shall carry device_id, boot_id, sequence and observed_at. Duplicate message_id shall be handled idempotently and shall not overwrite the original event time. | M |
| PICS-OUSIF-2.1-REQ-003 | C-03 positions shall state latitude, longitude, altitude, horizontal/vertical datums, observation time and applicable accuracy. Missing datums preclude precision dispatch. | M |
| PICS-OUSIF-2.1-REQ-004 | C-04 motion control shall be constrained by device capability, authorization, lease, expiry and local safety. Fixed facilities shall not claim motion-control capability. | M |
| PICS-OUSIF-2.1-REQ-005 | C-05 tasks shall use transaction identifiers, state versions and independent results. Pause, resume, cancel and abort require state-precondition checks. | M |
| PICS-OUSIF-2.1-REQ-006 | C-06 events shall contain source, occurrence time, type, severity and handling state. Algorithm observations shall not automatically become legal, accident or liability conclusions. | M |
| PICS-OUSIF-2.1-REQ-007 | Cluster or field changes shall use a CR to update Schema, prose, reference implementation and tests. Unknown fields shall not silently change existing semantics. | M |
| PICS-OUSIF-2.1-REQ-008 | PICS shall declare each cluster, role, condition and version. Undeclared capabilities or unmet conditions shall not count toward dispatchable capacity. | M |


## Annex B (informative) — Blueprint and engineering traceability

| Item | Record |
| --- | --- |
| Work-item family | OUSIF-2.1 |
| Source mapping | The precise blueprint table and CR mapping are maintained in the Chinese source. Family: OUSIF-2.1. |
| Implementation references | ousif-protocol-spec/ousif/v1/ousif_v1.proto |
| Evidence boundary | Software, simulated or planned evidence only as stated. No live-device compatibility, production safety or formal certification is implied. |
| Primary blueprint | 03-OUSIF标准体系立项总清单.docx, V1.0; working-copy SHA-256: 791ffd2b06ddd6baf0c665b6b5afbbbb59cf88fa60ea352e63f9721f407ef65d |
