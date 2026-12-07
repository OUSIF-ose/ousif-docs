# MQTT over TLS transport Profile

| Item | Content |
| --- | --- |
| Working-draft ID | OUSIF-WD-1.3-2027 |
| English title | MQTT over TLS transport Profile |
| Status | V0.1 — meeting-review draft |
| Planned release | R27.1 (June 2027, planned target) |
| Suggested working group | WG-CORE Core Protocol Working Group |
| Proposed and coordinated by | USYS Research, Shenzhen |
| Responsible organization | To be confirmed as a legally established social organization authorized to issue group standards |
| Drafted | 2026-12-07 |


[Chinese source](OUSIF-1.3.md)

> This is a meeting-review draft, not an approved or published standard. The formal standard number is assigned by the responsible organization; this working-draft ID is not a formal group-standard number.

## Foreword

This document is drafted in accordance with GB/T 1.1-2020, Directives for standardization — Part 1: Rules for the structure and drafting of standardizing documents. The clause organization of this specification also refers to GB/T 20001.5-2017, Rules for drafting standards — Part 5: Specification standards.

Attention is drawn to the possibility that some elements of this document may be the subject of patent rights. The publishing organization shall not be held responsible for identifying any or all such patent rights.

This document is proposed and coordinated by USYS Research, Shenzhen. The responsible organization shall be a legally established social organization authorized to issue group standards. Drafting organizations and principal drafters shall be identified by the formal drafting assignment and participation confirmations.

This is a meeting-review draft. It is not an approved project, published group standard, production certification, live-device compatibility statement or legal opinion.

## 1 Scope

This document specifies the OUSIF MQTT 5.0 over TLS 1.3 transport Profile, including Topics, sessions, QoS, retain, message expiry, last will, access control, offline buffering and recovery reconciliation. It does not mandate a Broker product or treat WebSocket, TCP or QUIC as interchangeable without a separate Profile.

## 2 Normative references

The following documents, in whole or in part, are normatively referenced in this document and are indispensable for its application. For dated references, only the edition cited applies. For undated references, the latest edition, including amendments, applies. Working drafts in this review package are cited for coordinated review and do not imply prior publication.

| Reference | Title |
| --- | --- |
| OUSIF-WD-0-2027 | Vocabulary and general architecture (meeting-review draft) |
| OUSIF-WD-1.1-2027 | Message contract: unified envelope and idempotency (meeting-review draft) |
| OASIS MQTT Version 5.0（2019-03-07） | MQTT Version 5.0, OASIS Standard, 07 March 2019 |
| RFC 8446 | The Transport Layer Security (TLS) Protocol Version 1.3 |
| T/SSCIA 001-2023 | Open Unmanned System Interface Protocol Command Set (Phase I) |


## 3 Terms and definitions

| Term | Definition |
| --- | --- |
| Transport Profile | A testable set of transport constraints for protocol version, security, Topics, QoS, expiry and recovery behavior. |
| Last Will message | A message published by the Broker after an abnormal MQTT session interruption, using preregistered content. |
| Retained message | A topic message retained by the Broker for later subscribers; control commands shall not rely on it for recovery. |
| Message expiry | A limit on the time a message remains deliverable within the transport system. |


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

- MQTT 5.0 shall reference OASIS MQTT Version 5.0 dated 2019-03-07. ISO/IEC 20922:2016 corresponds to MQTT 3.1.1 and shall not be cited as MQTT 5.0.
- The southbound target Topic uses six segments: ousif/{tenant_id}/{device_type}/{device_id}/{message_type}/{direction}. The envelope spec_version carries protocol version.
- Transport expiry and envelope expires_at shall apply together. No new control action is permitted after the earlier expiry.

## 6 Functional and interface requirements

Each requirement carries a stable identifier. “Shall” denotes a requirement, “should” a recommendation and “may” a permission. Conditional requirements apply when their stated conditions are met.

| Requirement ID | Normative requirement | Verification evidence |
| --- | --- | --- |
| OUSIF-1.3-REQ-001 | The production Profile shall use TLS 1.3 with mutual authentication. Ungoverned self-signed certificates, MD5 and passwords in business messages shall not be accepted. | Contract check, API response and audit record |
| OUSIF-1.3-REQ-002 | Broker ACLs shall authorize at least by tenant, device, message type and direction, and shall not permit cross-tenant publication or subscription. | Contract check, API response and audit record |
| OUSIF-1.3-REQ-003 | Actual business Topics shall not use wildcards to replace device identity; subscription wildcards shall be limited to an authorized read-only administration boundary. | Contract check, API response and audit record |
| OUSIF-1.3-REQ-004 | Control commands shall use QoS 1 or an approved higher service level with retain=0. MQTT delivery shall not replace the application idempotency ledger. | Contract check, API response and audit record |
| OUSIF-1.3-REQ-005 | Messages shall have risk-appropriate expiry. Expired buffered control actions shall not be executed after reconnection. | Contract check, API response and audit record |
| OUSIF-1.3-REQ-006 | A Last Will message is evidence of connection interruption and subsequent investigation only; it shall not establish physical device state or grant scheduling eligibility by itself. | Contract check, API response and audit record |
| OUSIF-1.3-REQ-007 | L3 control and safety-critical messages shall not use TLS 1.3 0-RTT. After recovery, clock, state and ledgers shall be reconciled before permitted data backfill. | Contract check, API response and audit record |
| OUSIF-1.3-REQ-008 | WebSocket, TCP or QUIC alternatives require a separate Profile with equivalent security, expiry, idempotency, recovery and tests; changing only the transport name is insufficient. | Contract check, API response and audit record |


## 7 Data fields and state rules

| Field | Requiredness | Semantics |
| --- | --- | --- |
| tenant_id | Mandatory | Tenant boundary used in Topic and ACL validation. |
| device_type | Mandatory | Device type from the controlled type registry. |
| device_id | Mandatory | Actual device-instance identifier; no wildcard. |
| message_type | Mandatory | Registered type such as telemetry, events, commands, results or status. |
| direction | Mandatory | Message direction from the controlled enumeration. |
| message_expiry_interval | Mandatory | MQTT message expiry interval; does not replace envelope business expiry. |
| session_expiry_interval | Conditional | Declared for session recovery; shall not revive expired controls. |


## 8 Safety, compliance and evidence boundaries

- Simulated evidence, vendor-service acceptance, device terminal results, cross-implementation interoperability and formal certification shall be recorded separately and shall not be merged into a single “success” conclusion.
- AI may assist protocol understanding, candidate mappings and test generation, but shall not directly control physical devices. Local device safety and human takeover take precedence.
- Statutory permission, public safety, personal information, insurance liability and payment decisions require review by the appropriate professional parties and are not made automatically by an interface.

## 9 Conformance and test cases

Test evidence shall record the requirement and case identifiers, environment, input, expected and actual results, operator, time and software or schema version. An expected rejection is a negative test; FAIL, UNKNOWN or missing evidence is not PASS.

| Test ID | Test method | Covered requirements |
| --- | --- | --- |
| OUSIF-1.3-T01 | Validate a correct six-segment Topic and reject missing segments, wildcards, cross-tenant access and incorrect direction. | OUSIF-1.3-REQ-002、OUSIF-1.3-REQ-003 |
| OUSIF-1.3-T02 | Submit a control command with retain=1 and an expired buffered command; neither shall execute. | OUSIF-1.3-REQ-004、OUSIF-1.3-REQ-005 |
| OUSIF-1.3-T03 | Simulate disconnection and Last Will; verify a connection event without automatic device readmission. | OUSIF-1.3-REQ-006 |
| OUSIF-1.3-T04 | Verify 0-RTT is disabled for L3 messages and reconciliation precedes backfill after recovery. | OUSIF-1.3-REQ-007 |


## Annex A (normative) — Implementation capability statement (PICS)

The implementation shall declare each applicable requirement or device role. M means mandatory and C means conditional. An unsupported or inapplicable declaration shall include its reason and shall not be counted as implemented capability.

| PICS ID | Declaration | Requiredness |
| --- | --- | --- |
| PICS-OUSIF-1.3-REQ-001 | The production Profile shall use TLS 1.3 with mutual authentication. Ungoverned self-signed certificates, MD5 and passwords in business messages shall not be accepted. | M |
| PICS-OUSIF-1.3-REQ-002 | Broker ACLs shall authorize at least by tenant, device, message type and direction, and shall not permit cross-tenant publication or subscription. | M |
| PICS-OUSIF-1.3-REQ-003 | Actual business Topics shall not use wildcards to replace device identity; subscription wildcards shall be limited to an authorized read-only administration boundary. | M |
| PICS-OUSIF-1.3-REQ-004 | Control commands shall use QoS 1 or an approved higher service level with retain=0. MQTT delivery shall not replace the application idempotency ledger. | M |
| PICS-OUSIF-1.3-REQ-005 | Messages shall have risk-appropriate expiry. Expired buffered control actions shall not be executed after reconnection. | M |
| PICS-OUSIF-1.3-REQ-006 | A Last Will message is evidence of connection interruption and subsequent investigation only; it shall not establish physical device state or grant scheduling eligibility by itself. | M |
| PICS-OUSIF-1.3-REQ-007 | L3 control and safety-critical messages shall not use TLS 1.3 0-RTT. After recovery, clock, state and ledgers shall be reconciled before permitted data backfill. | M |
| PICS-OUSIF-1.3-REQ-008 | WebSocket, TCP or QUIC alternatives require a separate Profile with equivalent security, expiry, idempotency, recovery and tests; changing only the transport name is insufficient. | M |


## Annex B (informative) — Blueprint and engineering traceability

| Item | Record |
| --- | --- |
| Work-item family | OUSIF-1.3 |
| Source mapping | The precise blueprint table and CR mapping are maintained in the Chinese source. Family: OUSIF-1.3. |
| Implementation references | ousif-protocol-spec/asyncapi.yaml |
| Evidence boundary | Software, simulated or planned evidence only as stated. No live-device compatibility, production safety or formal certification is implied. |
| Primary blueprint | 03-OUSIF标准体系立项总清单.docx, V1.0; working-copy SHA-256: 791ffd2b06ddd6baf0c665b6b5afbbbb59cf88fa60ea352e63f9721f407ef65d |
