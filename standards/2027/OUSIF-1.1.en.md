# Message contract: unified envelope and idempotency

| Item | Content |
| --- | --- |
| Working-draft ID | OUSIF-WD-1.1-2027 |
| English title | Message contract: unified envelope and idempotency |
| Status | V0.1 — meeting-review draft |
| Planned release | R27.1 (June 2027, planned target) |
| Suggested working group | WG-CORE Core Protocol Working Group |
| Proposed and coordinated by | USYS Research, Shenzhen |
| Responsible organization | To be confirmed as a legally established social organization authorized to issue group standards |
| Drafted | 2026-12-07 |


[Chinese source](OUSIF-1.1.md)

> This is a meeting-review draft, not an approved or published standard. The formal standard number is assigned by the responsible organization; this working-draft ID is not a formal group-standard number.

## Foreword

This document is drafted in accordance with GB/T 1.1-2020, Directives for standardization — Part 1: Rules for the structure and drafting of standardizing documents. The clause organization of this specification also refers to GB/T 20001.5-2017, Rules for drafting standards — Part 5: Specification standards.

Attention is drawn to the possibility that some elements of this document may be the subject of patent rights. The publishing organization shall not be held responsible for identifying any or all such patent rights.

This document is proposed and coordinated by USYS Research, Shenzhen. The responsible organization shall be a legally established social organization authorized to issue group standards. Drafting organizations and principal drafters shall be identified by the formal drafting assignment and participation confirmations.

This is a meeting-review draft. It is not an approved project, published group standard, production certification, live-device compatibility statement or legal opinion.

## 1 Scope

This document specifies the OUSIF unified message envelope, identifiers, time and expiry, endpoints, sequence, payload, signature, idempotency keys, retries and result correlation. It applies to structured message exchange among devices, connector platforms, task systems and adapters. Vendor-specific payload semantics are outside its scope.

## 2 Normative references

The following documents, in whole or in part, are normatively referenced in this document and are indispensable for its application. For dated references, only the edition cited applies. For undated references, the latest edition, including amendments, applies. Working drafts in this review package are cited for coordinated review and do not imply prior publication.

| Reference | Title |
| --- | --- |
| OUSIF-WD-0-2027 | Vocabulary and general architecture (meeting-review draft) |
| RFC 8259 | The JavaScript Object Notation (JSON) Data Interchange Format |
| RFC 9110 | HTTP Semantics |
| T/SSCIA 001-2023 | Open Unmanned System Interface Protocol Command Set (Phase I) |


## 3 Terms and definitions

| Term | Definition |
| --- | --- |
| Unified envelope | A common structure carrying message identity, transaction correlation, endpoints, time, authorization, payload and signature. |
| Message identifier | An identifier uniquely identifying one message instance. |
| Transaction identifier | An identifier correlating a command, acceptance, result and audit records within one business transaction. |
| Idempotency | The property that repeating the same valid request causes no additional business side effect beyond the first request. |
| Unknown outcome | A state in which available evidence cannot establish a terminal outcome and reconciliation is required instead of assuming success or failure. |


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

- The envelope shall decouple business semantics from transport. Protocol version shall be carried by spec_version and shall not be inferred from Topic path text.
- The target southbound Topic is ousif/{tenant_id}/{device_type}/{device_id}/{message_type}/{direction}. Legacy forms require explicit migration and control messages shall not be dual-written.
- JSON and Protobuf representations shall preserve equivalent field semantics. Time mapping shall state precision and timezone; ISO 8601 strings and JWT NumericDate shall not be conflated.

## 6 Functional and interface requirements

Each requirement carries a stable identifier. “Shall” denotes a requirement, “should” a recommendation and “may” a permission. Conditional requirements apply when their stated conditions are met.

| Requirement ID | Normative requirement | Verification evidence |
| --- | --- | --- |
| OUSIF-1.1-REQ-001 | Every message shall contain spec_version, cluster, cluster_version, message_type, name, message_id, transaction_id, source, target, sequence, occurred_at, sent_at, expires_at, trace_id and payload; conditional fields shall follow their stated conditions. | Contract check, API response and audit record |
| OUSIF-1.1-REQ-002 | message_id shall be unique within its generation domain. Retransmission of the same message may retain it, but a new action or different payload shall not reuse it as another business request. | Contract check, API response and audit record |
| OUSIF-1.1-REQ-003 | occurred_at, sent_at and expires_at shall use explicit time values with timezone. A message at or beyond expires_at shall not initiate a new business action. | Contract check, API response and audit record |
| OUSIF-1.1-REQ-004 | An idempotency key shall bind at least tenant, source, transaction identifier and action. Identical content under the same key returns the existing result; different content under the same key is rejected and audited as a conflict. | Contract check, API response and audit record |
| OUSIF-1.1-REQ-005 | Acceptance shall not replace a terminal execution result. ACCEPTED and SUCCEEDED, FAILED, UNKNOWN or other outcomes shall be recorded separately. | Contract check, API response and audit record |
| OUSIF-1.1-REQ-006 | For an unknown outcome, transaction and resource state shall be retained for reconciliation; actions that could duplicate side effects shall not be resent automatically. | Contract check, API response and audit record |
| OUSIF-1.1-REQ-007 | An endpoint shall contain stable id, tenant_id and kind. The receiver shall check target tenant, device and message direction and shall not accept cross-tenant misdelivery. | Contract check, API response and audit record |
| OUSIF-1.1-REQ-008 | An empty signature or simulated signature state may only support simulated evidence and shall not be described as production identity verification. | Contract check, API response and audit record |


## 7 Data fields and state rules

| Field | Requiredness | Semantics |
| --- | --- | --- |
| spec_version | Mandatory | Message contract version; not inferred from Topic. |
| message_id | Mandatory | Unique identifier of the message instance. |
| transaction_id | Mandatory | Transaction identifier linking command, acceptance, result and audit. |
| correlation_id | Conditional | Used when linking an upstream or another transaction. |
| sequence | Mandatory | Non-negative integer increasing as defined for the message stream. |
| expires_at | Mandatory | Business expiry; no new action after expiry. |
| state_version | Conditional | Used for precondition checks or long-running task control. |
| auth_context | Mandatory | Subject, scopes, authorization version and applicable lease context. |
| payload | Mandatory | Structured object; no passwords, private keys or access tokens. |
| signature | Conditional | Verified according to the production Profile; simulated null values require explicit labeling. |


| State | Meaning |
| --- | --- |
| ACCEPTED | Accepted by the adapter or receiver; execution is not complete. |
| SUCCEEDED | Independent result evidence establishes success. |
| FAILED | Independent result evidence establishes failure. |
| UNKNOWN | Terminal state cannot be established; retain the transaction for reconciliation. |


## 8 Safety, compliance and evidence boundaries

- Simulated evidence, vendor-service acceptance, device terminal results, cross-implementation interoperability and formal certification shall be recorded separately and shall not be merged into a single “success” conclusion.
- AI may assist protocol understanding, candidate mappings and test generation, but shall not directly control physical devices. Local device safety and human takeover take precedence.
- Statutory permission, public safety, personal information, insurance liability and payment decisions require review by the appropriate professional parties and are not made automatically by an interface.

## 9 Conformance and test cases

Test evidence shall record the requirement and case identifiers, environment, input, expected and actual results, operator, time and software or schema version. An expected rejection is a negative test; FAIL, UNKNOWN or missing evidence is not PASS.

| Test ID | Test method | Covered requirements |
| --- | --- | --- |
| OUSIF-1.1-T01 | Submit a complete valid envelope and verify fields, endpoints, version and time. | OUSIF-1.1-REQ-001、OUSIF-1.1-REQ-007 |
| OUSIF-1.1-T02 | Submit missing required fields, invalid time and expired envelopes; each shall be rejected. | OUSIF-1.1-REQ-001、OUSIF-1.1-REQ-003 |
| OUSIF-1.1-T03 | Submit identical and different payloads under the same idempotency key; verify original-result return and conflict rejection respectively. | OUSIF-1.1-REQ-004 |
| OUSIF-1.1-T04 | Simulate a lost result after ACCEPTED and verify UNKNOWN retention and no blind retransmission. | OUSIF-1.1-REQ-005、OUSIF-1.1-REQ-006 |


## Annex A (normative) — Implementation capability statement (PICS)

The implementation shall declare each applicable requirement or device role. M means mandatory and C means conditional. An unsupported or inapplicable declaration shall include its reason and shall not be counted as implemented capability.

| PICS ID | Declaration | Requiredness |
| --- | --- | --- |
| PICS-OUSIF-1.1-REQ-001 | Every message shall contain spec_version, cluster, cluster_version, message_type, name, message_id, transaction_id, source, target, sequence, occurred_at, sent_at, expires_at, trace_id and payload; conditional fields shall follow their stated conditions. | M |
| PICS-OUSIF-1.1-REQ-002 | message_id shall be unique within its generation domain. Retransmission of the same message may retain it, but a new action or different payload shall not reuse it as another business request. | M |
| PICS-OUSIF-1.1-REQ-003 | occurred_at, sent_at and expires_at shall use explicit time values with timezone. A message at or beyond expires_at shall not initiate a new business action. | M |
| PICS-OUSIF-1.1-REQ-004 | An idempotency key shall bind at least tenant, source, transaction identifier and action. Identical content under the same key returns the existing result; different content under the same key is rejected and audited as a conflict. | M |
| PICS-OUSIF-1.1-REQ-005 | Acceptance shall not replace a terminal execution result. ACCEPTED and SUCCEEDED, FAILED, UNKNOWN or other outcomes shall be recorded separately. | M |
| PICS-OUSIF-1.1-REQ-006 | For an unknown outcome, transaction and resource state shall be retained for reconciliation; actions that could duplicate side effects shall not be resent automatically. | M |
| PICS-OUSIF-1.1-REQ-007 | An endpoint shall contain stable id, tenant_id and kind. The receiver shall check target tenant, device and message direction and shall not accept cross-tenant misdelivery. | M |
| PICS-OUSIF-1.1-REQ-008 | An empty signature or simulated signature state may only support simulated evidence and shall not be described as production identity verification. | M |


## Annex B (informative) — Blueprint and engineering traceability

| Item | Record |
| --- | --- |
| Work-item family | OUSIF-1.1 |
| Source mapping | The precise blueprint table and CR mapping are maintained in the Chinese source. Family: OUSIF-1.1. |
| Implementation references | ousif-protocol-spec/ousif/v1/ousif_v1.proto、schemas/envelope.schema.json |
| Evidence boundary | Software, simulated or planned evidence only as stated. No live-device compatibility, production safety or formal certification is implied. |
| Primary blueprint | 03-OUSIF标准体系立项总清单.docx, V1.0; working-copy SHA-256: 791ffd2b06ddd6baf0c665b6b5afbbbb59cf88fa60ea352e63f9721f407ef65d |
