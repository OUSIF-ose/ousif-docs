# Common capability clusters (C-07 to C-12)

| Item | Content |
| --- | --- |
| Working-draft ID | OUSIF-WD-2.2-2027 |
| English title | Common capability clusters (C-07 to C-12) |
| Status | V0.1 — meeting-review draft |
| Planned release | R27.2 (September 2027 review and December 2027 publication, planned target) |
| Suggested working group | WG-CORE Core Protocol Working Group |
| Proposed and coordinated by | USYS Research, Shenzhen |
| Responsible organization | To be confirmed as a legally established social organization authorized to issue group standards |
| Drafted | 2026-12-07 |


[Chinese source](OUSIF-2.2.md)

> This is a meeting-review draft, not an approved or published standard. The formal standard number is assigned by the responsible organization; this working-draft ID is not a formal group-standard number.

## Foreword

This document is drafted in accordance with GB/T 1.1-2020, Directives for standardization — Part 1: Rules for the structure and drafting of standardizing documents. The clause organization of this specification also refers to GB/T 20001.5-2017, Rules for drafting standards — Part 5: Specification standards.

Attention is drawn to the possibility that some elements of this document may be the subject of patent rights. The publishing organization shall not be held responsible for identifying any or all such patent rights.

This document is proposed and coordinated by USYS Research, Shenzhen. The responsible organization shall be a legally established social organization authorized to issue group standards. Drafting organizations and principal drafters shall be identified by the formal drafting assignment and participation confirmations.

This is a meeting-review draft. It is not an approved project, published group standard, production certification, live-device compatibility statement or legal opinion.

## 1 Scope

This document specifies commands, properties, events, applicability and tests for C-07 media return, C-08 payload management, C-09 remote maintenance, C-10 time synchronization, C-11 operational governance and C-12 facility interaction. Clusters are selected by declared capabilities; not every device is required to implement all clusters.

## 2 Normative references

The following documents, in whole or in part, are normatively referenced in this document and are indispensable for its application. For dated references, only the edition cited applies. For undated references, the latest edition, including amendments, applies. Working drafts in this review package are cited for coordinated review and do not imply prior publication.

| Reference | Title |
| --- | --- |
| OUSIF-WD-0-2027 | Vocabulary and general architecture (meeting-review draft) |
| OUSIF-WD-1.1-2027 | Message contract: unified envelope and idempotency (meeting-review draft) |
| OUSIF-WD-1.2-2027 | Command interaction and control leases (meeting-review draft) |
| OUSIF-WD-3.2-2027 | Data classification and statutory operation gates (meeting-review draft) |
| GB/T 28181-2022 | Technical requirements for information transmission, switching and control in public-security video surveillance networking systems |


## 3 Terms and definitions

| Term | Definition |
| --- | --- |
| Media return cluster | C-07, negotiating side channels, metadata and access authorization for audio, video and images. |
| Payload management cluster | C-08, abstracting controlled payloads such as gimbals, loudspeakers and cargo doors. |
| Remote maintenance cluster | C-09, covering configuration, log retrieval and firmware update. |
| Time synchronization cluster | C-10, providing time source, synchronization quality, last synchronization and estimated error. |
| Operational governance cluster | C-11, carrying operation gates, compliance references and function-pool state. |
| Facility interaction cluster | C-12, abstracting interactions with docks, transfer cabinets, gates and site facilities. |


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

- Media content uses a controlled side channel. The OUSIF main channel carries negotiation, metadata and short-lived authorization only; media availability does not imply public access.
- Payload and facility actions shall bind expiry, local interlocks, position evidence and audit. Local fire, intrusion and emergency-release mechanisms take priority.
- Time-synchronization quality is evidence metadata; the presence of a timestamp does not establish trusted time.

## 6 Functional and interface requirements

Each requirement carries a stable identifier. “Shall” denotes a requirement, “should” a recommendation and “may” a permission. Conditional requirements apply when their stated conditions are met.

| Requirement ID | Normative requirement | Verification evidence |
| --- | --- | --- |
| OUSIF-2.2-REQ-001 | C-07 shall declare media Profile, encoding, access purpose, short-lived authorization and expiry. Long-lived raw stream URLs or unnecessary personal information shall not appear in the main channel. | Cluster Schema, API response, audit and test record |
| OUSIF-2.2-REQ-002 | C-08 payload actions shall verify device capability, authorization, preconditions and local safety. Door opening, announcements and gimbal actions shall return separate acceptance and terminal results. | Cluster Schema, API response, audit and test record |
| OUSIF-2.2-REQ-003 | C-09 remote configuration or firmware changes require independent authorization, version compatibility, integrity/signature verification, failure rollback and post-change review. | Cluster Schema, API response, audit and test record |
| OUSIF-2.2-REQ-004 | C-10 shall record clock source, last synchronization, estimated error and quality. Time-dependent coordination shall not proceed when error exceeds the Profile limit. | Cluster Schema, API response, audit and test record |
| OUSIF-2.2-REQ-005 | C-11 shall synchronize gate state, statutory references, validity and function-pool state. Invalid prerequisites remove affected dispatch capabilities and require revalidation before recovery. | Cluster Schema, API response, audit and test record |
| OUSIF-2.2-REQ-006 | C-12 facility interaction shall use facility_action_request and independent completion evidence bound to appointment, expiry and local interlocks. Expired unexecuted requests shall be cancelled rather than executed later. | Cluster Schema, API response, audit and test record |
| OUSIF-2.2-REQ-007 | Emergency release and local actions reducing immediate danger shall override ordinary business interactions; safety-event and business-correlation records shall be retained. | Cluster Schema, API response, audit and test record |
| OUSIF-2.2-REQ-008 | PICS for C-07 to C-12 shall declare applicable roles and conditions. Devices without the corresponding sensor, payload or facility capability shall not fabricate observations or completion evidence. | Cluster Schema, API response, audit and test record |


## 7 Data fields and state rules

| Field | Requiredness | Semantics |
| --- | --- | --- |
| media_profile | Conditional for C-07 | Side-channel protocol, encoding, metadata and access policy. |
| payload_type / interlock_state | Conditional for C-08 | Payload type and current interlock state. |
| package_digest / signature_state | Conditional for C-09 | Maintenance package digest, signature state and rollback version. |
| clock_source / last_sync / estimated_error | Mandatory for C-10 | Clock source, last synchronization and estimated error. |
| gate_state / evidence_ref / valid_until | Mandatory for C-11 | Gate state, evidence reference and validity. |
| facility_action_request / action_evidence | Mandatory for C-12 | Facility action request and independent position/completion evidence. |


## 8 Safety, compliance and evidence boundaries

- Simulated evidence, vendor-service acceptance, device terminal results, cross-implementation interoperability and formal certification shall be recorded separately and shall not be merged into a single “success” conclusion.
- AI may assist protocol understanding, candidate mappings and test generation, but shall not directly control physical devices. Local device safety and human takeover take precedence.
- Statutory permission, public safety, personal information, insurance liability and payment decisions require review by the appropriate professional parties and are not made automatically by an interface.

## 9 Conformance and test cases

Test evidence shall record the requirement and case identifiers, environment, input, expected and actual results, operator, time and software or schema version. An expected rejection is a negative test; FAIL, UNKNOWN or missing evidence is not PASS.

| Test ID | Test method | Covered requirements |
| --- | --- | --- |
| OUSIF-2.2-T01 | Verify media side channel and short-lived authorization; long-lived raw stream URLs are rejected. | OUSIF-2.2-REQ-001 |
| OUSIF-2.2-T02 | Simulate invalid firmware signature, version conflict and update failure; verify rejection or rollback and review. | OUSIF-2.2-REQ-003 |
| OUSIF-2.2-T03 | Simulate excessive clock error, expired gate and recovery; verify coordination refusal, pool removal and revalidation. | OUSIF-2.2-REQ-004、OUSIF-2.2-REQ-005 |
| OUSIF-2.2-T04 | Simulate expired facility request and emergency release; verify ordinary request cancellation and local-safety precedence. | OUSIF-2.2-REQ-006、OUSIF-2.2-REQ-007 |


## Annex A (normative) — Implementation capability statement (PICS)

The implementation shall declare each applicable requirement or device role. M means mandatory and C means conditional. An unsupported or inapplicable declaration shall include its reason and shall not be counted as implemented capability.

| PICS ID | Declaration | Requiredness |
| --- | --- | --- |
| PICS-OUSIF-2.2-REQ-001 | C-07 shall declare media Profile, encoding, access purpose, short-lived authorization and expiry. Long-lived raw stream URLs or unnecessary personal information shall not appear in the main channel. | M |
| PICS-OUSIF-2.2-REQ-002 | C-08 payload actions shall verify device capability, authorization, preconditions and local safety. Door opening, announcements and gimbal actions shall return separate acceptance and terminal results. | M |
| PICS-OUSIF-2.2-REQ-003 | C-09 remote configuration or firmware changes require independent authorization, version compatibility, integrity/signature verification, failure rollback and post-change review. | M |
| PICS-OUSIF-2.2-REQ-004 | C-10 shall record clock source, last synchronization, estimated error and quality. Time-dependent coordination shall not proceed when error exceeds the Profile limit. | M |
| PICS-OUSIF-2.2-REQ-005 | C-11 shall synchronize gate state, statutory references, validity and function-pool state. Invalid prerequisites remove affected dispatch capabilities and require revalidation before recovery. | M |
| PICS-OUSIF-2.2-REQ-006 | C-12 facility interaction shall use facility_action_request and independent completion evidence bound to appointment, expiry and local interlocks. Expired unexecuted requests shall be cancelled rather than executed later. | M |
| PICS-OUSIF-2.2-REQ-007 | Emergency release and local actions reducing immediate danger shall override ordinary business interactions; safety-event and business-correlation records shall be retained. | M |
| PICS-OUSIF-2.2-REQ-008 | PICS for C-07 to C-12 shall declare applicable roles and conditions. Devices without the corresponding sensor, payload or facility capability shall not fabricate observations or completion evidence. | M |


## Annex B (informative) — Blueprint and engineering traceability

| Item | Record |
| --- | --- |
| Work-item family | OUSIF-2.2 |
| Source mapping | The precise blueprint table and CR mapping are maintained in the Chinese source. Family: OUSIF-2.2. |
| Implementation references | ousif-protocol-spec 与场景分册 |
| Evidence boundary | Software, simulated or planned evidence only as stated. No live-device compatibility, production safety or formal certification is implied. |
| Primary blueprint | 03-OUSIF标准体系立项总清单.docx, V1.0; working-copy SHA-256: 791ffd2b06ddd6baf0c665b6b5afbbbb59cf88fa60ea352e63f9721f407ef65d |
