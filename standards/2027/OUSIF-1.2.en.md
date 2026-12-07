# Command interaction and control leases

| Item | Content |
| --- | --- |
| Working-draft ID | OUSIF-WD-1.2-2027 |
| English title | Command interaction and control leases |
| Status | V0.1 — meeting-review draft |
| Planned release | R27.1 (June 2027, planned target) |
| Suggested working group | WG-CORE Core Protocol Working Group |
| Proposed and coordinated by | USYS Research, Shenzhen |
| Responsible organization | To be confirmed as a legally established social organization authorized to issue group standards |
| Drafted | 2026-12-07 |


[Chinese source](OUSIF-1.2.md)

> This is a meeting-review draft, not an approved or published standard. The formal standard number is assigned by the responsible organization; this working-draft ID is not a formal group-standard number.

## Foreword

This document is drafted in accordance with GB/T 1.1-2020, Directives for standardization — Part 1: Rules for the structure and drafting of standardizing documents. The clause organization of this specification also refers to GB/T 20001.5-2017, Rules for drafting standards — Part 5: Specification standards.

Attention is drawn to the possibility that some elements of this document may be the subject of patent rights. The publishing organization shall not be held responsible for identifying any or all such patent rights.

This document is proposed and coordinated by USYS Research, Shenzhen. The responsible organization shall be a legally established social organization authorized to issue group standards. Drafting organizations and principal drafters shall be identified by the formal drafting assignment and participation confirmations.

This is a meeting-review draft. It is not an approved project, published group standard, production certification, live-device compatibility statement or legal opinion.

## 1 Scope

This document specifies command acceptance, execution results, long-running task states, control leases, generations, validity, renewal, release, preemption, unknown outcomes and human takeover. It applies to unmanned systems with remote task or motion-control capabilities. Local collision avoidance, emergency stop and safety interlocks remain authoritative.

## 2 Normative references

The following documents, in whole or in part, are normatively referenced in this document and are indispensable for its application. For dated references, only the edition cited applies. For undated references, the latest edition, including amendments, applies. Working drafts in this review package are cited for coordinated review and do not imply prior publication.

| Reference | Title |
| --- | --- |
| OUSIF-WD-0-2027 | Vocabulary and general architecture (meeting-review draft) |
| OUSIF-WD-1.1-2027 | Message contract: unified envelope and idempotency (meeting-review draft) |
| T/SSCIA 001-2023 | Open Unmanned System Interface Protocol Command Set (Phase I) |


## 3 Terms and definitions

| Term | Definition |
| --- | --- |
| Control lease | A versioned record granting control to a subject for a device, scopes and validity window. |
| Lease generation | A monotonically increasing number identifying the historical order of device control ownership. |
| Two-phase command | Command interaction providing separate acceptance and execution-result evidence. |
| Human takeover | A process in which authorized on-site or remote personnel take control so that ordinary automation yields to safe intervention. |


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

- A controllable device shall have only one valid ordinary motion-control lease at a time. Safety stop is not blocked by an ordinary lease but still requires identity and audit.
- The command lifecycle shall distinguish creation, acceptance, execution, pause, cancellation, terminal outcomes and unknown outcomes. Terminal tasks shall not be revived by ordinary modification commands.

## 6 Functional and interface requirements

Each requirement carries a stable identifier. “Shall” denotes a requirement, “should” a recommendation and “may” a permission. Conditional requirements apply when their stated conditions are met.

| Requirement ID | Normative requirement | Verification evidence |
| --- | --- | --- |
| OUSIF-1.2-REQ-001 | A control action shall validate device gate, action capability, authorization, expiry and the current lease; it shall not be dispatched when any required input is invalid. | Contract check, API response and audit record |
| OUSIF-1.2-REQ-002 | A lease shall record lease_id, tenant_id, device_id, owner, generation, expires_at and scopes. Commands carrying an older generation shall be rejected. | Contract check, API response and audit record |
| OUSIF-1.2-REQ-003 | Lease renewal, transfer, preemption and release shall retain operator, old and new generations, reason and time; preemption requires independent authorization. | Contract check, API response and audit record |
| OUSIF-1.2-REQ-004 | ACCEPTED only indicates receipt for execution. SUCCEEDED, FAILED, CANCELLED, ABORTED, EXPIRED and other terminal states require an independent result message. | Contract check, API response and audit record |
| OUSIF-1.2-REQ-005 | A terminal task shall not change again; only an idempotent read identical to the existing terminal state and result is permitted. | Contract check, API response and audit record |
| OUSIF-1.2-REQ-006 | UNKNOWN shall not automatically become success or failure. Related lease and resource state shall be retained until reconciliation completes. | Contract check, API response and audit record |
| OUSIF-1.2-REQ-007 | Pause, resume, cancel and abort shall perform state-precondition checks and renewed authorization; terminal tasks shall not resume. | Contract check, API response and audit record |
| OUSIF-1.2-REQ-008 | Safety stop and actions reducing immediate danger shall not wait for an ordinary control lease or business approval. The local safety plane may select a more conservative minimum-risk state. | Contract check, API response and audit record |


## 7 Data fields and state rules

| Field | Requiredness | Semantics |
| --- | --- | --- |
| lease_id | Mandatory | Current control-lease identifier. |
| generation | Mandatory | Current lease generation used to reject stale control context. |
| owner | Mandatory | Current control owner; not necessarily the device manufacturer. |
| expires_at | Mandatory | Lease expiry after which ordinary control is not permitted. |
| scopes | Mandatory | Actions permitted by the lease. |
| transaction_id | Mandatory | Command transaction identifier linked to the idempotency key and result. |
| evidence_id | Conditional | Identifier of independent result evidence. |


| State | Meaning |
| --- | --- |
| CREATED / ACCEPTED | Created or accepted; execution is not claimed complete. |
| RUNNING / PAUSED / CANCELLING | Non-terminal long-running task states requiring state and precondition checks. |
| SUCCEEDED / FAILED / CANCELLED / ABORTED / EXPIRED | Terminal states; ordinary commands cannot revive them. |
| UNKNOWN / REJECTED | Unknown outcome or explicit rejection, requiring reconciliation or rejection audit respectively. |


## 8 Safety, compliance and evidence boundaries

- Simulated evidence, vendor-service acceptance, device terminal results, cross-implementation interoperability and formal certification shall be recorded separately and shall not be merged into a single “success” conclusion.
- AI may assist protocol understanding, candidate mappings and test generation, but shall not directly control physical devices. Local device safety and human takeover take precedence.
- Statutory permission, public safety, personal information, insurance liability and payment decisions require review by the appropriate professional parties and are not made automatically by an interface.

## 9 Conformance and test cases

Test evidence shall record the requirement and case identifiers, environment, input, expected and actual results, operator, time and software or schema version. An expected rejection is a negative test; FAIL, UNKNOWN or missing evidence is not PASS.

| Test ID | Test method | Covered requirements |
| --- | --- | --- |
| OUSIF-1.2-T01 | Submit control with no lease, expired lease, stale generation and another owner; each shall be rejected. | OUSIF-1.2-REQ-001、OUSIF-1.2-REQ-002 |
| OUSIF-1.2-T02 | Return ACCEPTED followed by an independent terminal result; verify separate acceptance and terminal evidence. | OUSIF-1.2-REQ-004 |
| OUSIF-1.2-T03 | Attempt to modify a terminal task, resume a cancelled task and replay an identical terminal result; the first two are rejected and the last is idempotent. | OUSIF-1.2-REQ-005、OUSIF-1.2-REQ-007 |
| OUSIF-1.2-T04 | Issue safety stop while another owner holds the ordinary lease and verify that the local safety action is not blocked. | OUSIF-1.2-REQ-008 |


## Annex A (normative) — Implementation capability statement (PICS)

The implementation shall declare each applicable requirement or device role. M means mandatory and C means conditional. An unsupported or inapplicable declaration shall include its reason and shall not be counted as implemented capability.

| PICS ID | Declaration | Requiredness |
| --- | --- | --- |
| PICS-OUSIF-1.2-REQ-001 | A control action shall validate device gate, action capability, authorization, expiry and the current lease; it shall not be dispatched when any required input is invalid. | M |
| PICS-OUSIF-1.2-REQ-002 | A lease shall record lease_id, tenant_id, device_id, owner, generation, expires_at and scopes. Commands carrying an older generation shall be rejected. | M |
| PICS-OUSIF-1.2-REQ-003 | Lease renewal, transfer, preemption and release shall retain operator, old and new generations, reason and time; preemption requires independent authorization. | M |
| PICS-OUSIF-1.2-REQ-004 | ACCEPTED only indicates receipt for execution. SUCCEEDED, FAILED, CANCELLED, ABORTED, EXPIRED and other terminal states require an independent result message. | M |
| PICS-OUSIF-1.2-REQ-005 | A terminal task shall not change again; only an idempotent read identical to the existing terminal state and result is permitted. | M |
| PICS-OUSIF-1.2-REQ-006 | UNKNOWN shall not automatically become success or failure. Related lease and resource state shall be retained until reconciliation completes. | M |
| PICS-OUSIF-1.2-REQ-007 | Pause, resume, cancel and abort shall perform state-precondition checks and renewed authorization; terminal tasks shall not resume. | M |
| PICS-OUSIF-1.2-REQ-008 | Safety stop and actions reducing immediate danger shall not wait for an ordinary control lease or business approval. The local safety plane may select a more conservative minimum-risk state. | M |


## Annex B (informative) — Blueprint and engineering traceability

| Item | Record |
| --- | --- |
| Work-item family | OUSIF-1.2 |
| Source mapping | The precise blueprint table and CR mapping are maintained in the Chinese source. Family: OUSIF-1.2. |
| Implementation references | ousif-connector-core/src/service.js、teleop.js |
| Evidence boundary | Software, simulated or planned evidence only as stated. No live-device compatibility, production safety or formal certification is implied. |
| Primary blueprint | 03-OUSIF标准体系立项总清单.docx, V1.0; working-copy SHA-256: 791ffd2b06ddd6baf0c665b6b5afbbbb59cf88fa60ea352e63f9721f407ef65d |
