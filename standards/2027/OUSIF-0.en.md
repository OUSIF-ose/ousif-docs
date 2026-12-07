# Vocabulary and general architecture

| Item | Content |
| --- | --- |
| Working-draft ID | OUSIF-WD-0-2027 |
| English title | Vocabulary and general architecture |
| Status | V0.1 — meeting-review draft |
| Planned release | R27.1 (June 2027, planned target) |
| Suggested working group | WG-CORE Core Protocol Working Group |
| Proposed and coordinated by | USYS Research, Shenzhen |
| Responsible organization | To be confirmed as a legally established social organization authorized to issue group standards |
| Drafted | 2026-12-07 |


[Chinese source](OUSIF-0.md)

> This is a meeting-review draft, not an approved or published standard. The formal standard number is assigned by the responsible organization; this working-draft ID is not a formal group-standard number.

## Foreword

This document is drafted in accordance with GB/T 1.1-2020, Directives for standardization — Part 1: Rules for the structure and drafting of standardizing documents. The clause organization of this specification also refers to GB/T 20001.5-2017, Rules for drafting standards — Part 5: Specification standards.

Attention is drawn to the possibility that some elements of this document may be the subject of patent rights. The publishing organization shall not be held responsible for identifying any or all such patent rights.

This document is proposed and coordinated by USYS Research, Shenzhen. The responsible organization shall be a legally established social organization authorized to issue group standards. Drafting organizations and principal drafters shall be identified by the formal drafting assignment and participation confirmations.

This is a meeting-review draft. It is not an approved project, published group standard, production certification, live-device compatibility statement or legal opinion.

## 1 Scope

This document specifies the dual naming convention, vocabulary, five-level object model, capability clusters, security domains, capability levels, general architecture and relationships among OUSIF standards families. It applies to standards drafting, device definitions, connector implementations, scenario onboarding and conformance testing. It does not grant administrative permission or certify the safety of a physical device.

## 2 Normative references

The following documents, in whole or in part, are normatively referenced in this document and are indispensable for its application. For dated references, only the edition cited applies. For undated references, the latest edition, including amendments, applies. Working drafts in this review package are cited for coordinated review and do not imply prior publication.

| Reference | Title |
| --- | --- |
| T/SZUIA 090-2025 | Unmanned System in All Space — Terms and Definitions |
| T/SSCIA 001-2023 | Open Unmanned System Interface Protocol Command Set (Phase I) |


## 3 Terms and definitions

| Term | Definition |
| --- | --- |
| All-space unmanned system | A cooperative system comprising unmanned equipment in aerial, terrestrial, aquatic and other operating spaces, together with connectors, task systems and supporting facilities. |
| Scenario | An application context bounded by business objectives, actors, area, time, regulatory prerequisites and risk limits. |
| Device definition | A set of capability clusters, performance declarations, security domains and evidence requirements for a device kind performing a specified scenario function. |
| Capability cluster | A versioned collection of commands, properties and events organized around a common capability. |
| Connector platform | Infrastructure that performs protocol adaptation, semantic mapping, authorization, command transactions and audit between task systems and heterogeneous devices. |
| Device instance Profile | A machine-readable document describing the identity, capabilities, performance, interfaces, collaboration, safety and self-check information of an individual device instance. |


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

- The object model shall be organized as scenario → function → device type → device kind → device definition. A vendor model shall not replace a scenario function.
- A capability cluster shall comprise commands, properties and events. Requiredness shall be mandatory, conditional or optional.
- Business orchestration, device control and the independent safety plane shall be modeled separately. The independent safety plane may reject business and control commands.
- Security domains are SD-0 identity root, SD-1 platform administration, SD-2 scenario operation and SD-3 device access. Cross-domain access requires authorization, controlled forwarding and audit.

## 6 Functional and interface requirements

Each requirement carries a stable identifier. “Shall” denotes a requirement, “should” a recommendation and “may” a permission. Conditional requirements apply when their stated conditions are met.

| Requirement ID | Normative requirement | Verification evidence |
| --- | --- | --- |
| OUSIF-0-REQ-001 | The Chinese system name shall be “开放式无人系统接口标准体系”. Use Open Unmanned Systems Interconnection Framework for system interconnection, Open Unmanned Systems Interface Framework for product interfaces, and Open Unmanned Systems Interface Forum for the forum. | Bilingual naming and terminology check |
| OUSIF-0-REQ-002 | Standards text, Profiles, Schemas, reference implementations and tests shall use the same five-level object model without conflicting hierarchies. | Contract check, API response and audit record |
| OUSIF-0-REQ-003 | Capability Level 1–3, data protection L0–L3 and conformance certification L1–L4 shall be modeled separately; identical-looking level labels shall not imply equivalent conclusions. | Contract check, API response and audit record |
| OUSIF-0-REQ-004 | Published Profiles shall be frozen. New capabilities shall use a new version or extension pack; requirements shall not be silently appended to an existing version. | Contract check, API response and audit record |
| OUSIF-0-REQ-005 | Statutory permissions, registration, operational identification, operator qualifications and liability insurance shall be represented by references, status, source and validity, not replaced by OUSIF procedures. | Contract check, API response and audit record |
| OUSIF-0-REQ-006 | Device declarations, simulated outcomes and platform authorization shall be labeled separately; neither declarations nor simulations shall be described as formal certification. | Contract check, API response and audit record |
| OUSIF-0-REQ-007 | AI may assist protocol understanding, candidate mappings, stub code and test generation, but shall not directly control devices. Safety-critical control fields require human review. | Contract check, API response and audit record |
| OUSIF-0-REQ-008 | Additions, inheritance, replacement, coexistence and deprecation between standards families shall have explicit records and migration periods; unresolved semantic divergence shall not persist indefinitely. | Contract check, API response and audit record |


## 7 Data fields and state rules

| Field | Requiredness | Semantics |
| --- | --- | --- |
| scenario | Mandatory | Scenario boundary, business objective, actors and risk constraints. |
| function | Mandatory | Capability unit derived from a business process. |
| device_type | Mandatory | Broad device class supporting the function. |
| device_kind | Mandatory | Configuration or purpose-specific subdivision of a device type. |
| definition_id | Mandatory | Versioned stable identifier of the device definition. |
| profile_version | Mandatory | Version of the frozen Profile or extension pack. |


## 8 Safety, compliance and evidence boundaries

- Simulated evidence, vendor-service acceptance, device terminal results, cross-implementation interoperability and formal certification shall be recorded separately and shall not be merged into a single “success” conclusion.
- AI may assist protocol understanding, candidate mappings and test generation, but shall not directly control physical devices. Local device safety and human takeover take precedence.
- Statutory permission, public safety, personal information, insurance liability and payment decisions require review by the appropriate professional parties and are not made automatically by an interface.

## 9 Conformance and test cases

Test evidence shall record the requirement and case identifiers, environment, input, expected and actual results, operator, time and software or schema version. An expected rejection is a negative test; FAIL, UNKNOWN or missing evidence is not PASS.

| Test ID | Test method | Covered requirements |
| --- | --- | --- |
| OUSIF-0-T01 | Verify dual names, the five-level model and the three cluster elements across Chinese and English material. | OUSIF-0-REQ-001、OUSIF-0-REQ-002 |
| OUSIF-0-T02 | Submit declarations mixing capability, data and certification levels and verify rejection or required correction. | OUSIF-0-REQ-003 |
| OUSIF-0-T03 | Append an action to a frozen Profile and verify that existing semantics do not change. | OUSIF-0-REQ-004 |
| OUSIF-0-T04 | Submit a certification claim supported only by simulation and verify that no certified conclusion is produced. | OUSIF-0-REQ-006 |


## Annex A (normative) — Implementation capability statement (PICS)

The implementation shall declare each applicable requirement or device role. M means mandatory and C means conditional. An unsupported or inapplicable declaration shall include its reason and shall not be counted as implemented capability.

| PICS ID | Declaration | Requiredness |
| --- | --- | --- |
| PICS-OUSIF-0-REQ-001 | The Chinese system name shall be “开放式无人系统接口标准体系”. Use Open Unmanned Systems Interconnection Framework for system interconnection, Open Unmanned Systems Interface Framework for product interfaces, and Open Unmanned Systems Interface Forum for the forum. | M |
| PICS-OUSIF-0-REQ-002 | Standards text, Profiles, Schemas, reference implementations and tests shall use the same five-level object model without conflicting hierarchies. | M |
| PICS-OUSIF-0-REQ-003 | Capability Level 1–3, data protection L0–L3 and conformance certification L1–L4 shall be modeled separately; identical-looking level labels shall not imply equivalent conclusions. | M |
| PICS-OUSIF-0-REQ-004 | Published Profiles shall be frozen. New capabilities shall use a new version or extension pack; requirements shall not be silently appended to an existing version. | M |
| PICS-OUSIF-0-REQ-005 | Statutory permissions, registration, operational identification, operator qualifications and liability insurance shall be represented by references, status, source and validity, not replaced by OUSIF procedures. | M |
| PICS-OUSIF-0-REQ-006 | Device declarations, simulated outcomes and platform authorization shall be labeled separately; neither declarations nor simulations shall be described as formal certification. | M |
| PICS-OUSIF-0-REQ-007 | AI may assist protocol understanding, candidate mappings, stub code and test generation, but shall not directly control devices. Safety-critical control fields require human review. | M |
| PICS-OUSIF-0-REQ-008 | Additions, inheritance, replacement, coexistence and deprecation between standards families shall have explicit records and migration periods; unresolved semantic divergence shall not persist indefinitely. | M |


## Annex B (informative) — Blueprint and engineering traceability

| Item | Record |
| --- | --- |
| Work-item family | OUSIF-0 |
| Source mapping | The precise blueprint table and CR mapping are maintained in the Chinese source. Family: OUSIF-0. |
| Implementation references | ousif-docs、ousif-protocol-spec |
| Evidence boundary | Software, simulated or planned evidence only as stated. No live-device compatibility, production safety or formal certification is implied. |
| Primary blueprint | 03-OUSIF标准体系立项总清单.docx, V1.0; working-copy SHA-256: 791ffd2b06ddd6baf0c665b6b5afbbbb59cf88fa60ea352e63f9721f407ef65d |
