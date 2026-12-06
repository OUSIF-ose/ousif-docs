# OUSIF Revised-Blueprint Alignment Record (2026-12-05)

> Version: V1.0
>
> Nature: public engineering and documentation alignment record. This does not replace formal standards project approval, an architecture-review record or a live-device acceptance report.
>
> This is the full English translation of [`BLUEPRINT_ALIGNMENT_2026-12-05.md`](BLUEPRINT_ALIGNMENT_2026-12-05.md). The Chinese document is the working source of truth; both language versions must be updated in the same change.

## 1. Baseline and decision principles

This revision uses the owner-designated “OUSIF framework documents (revised edition)” as the current blueprint. The review covers the *OUSIF System Architecture Plan*, *OUSIF Connector Platform Construction Plan*, *OUSIF All-Space Unmanned-System Open-Source Community Construction and Operation Plan*, *OUSIF Standards Project Master List*, *OUSIF Development Backlog*, three scenario protocol volumes and the updated ecosystem presentation PDF.

Four principles govern the alignment:

1. **Architecture invariants take precedence.** The system architecture defines three boundaries, a seven-layer architecture and ADR invariants; other public content must not conflict with them.
2. **Plans are separated from facts.** Versions, quantities, performance, dates, organizations and certification goals in the blueprint do not become completed facts merely by appearing in a plan.
3. **Security defects are not preserved through copying.** Legacy wording such as MD5, passwords in business messages and 0-RTT for control traffic is handled through standards CRs and is not carried into new implementations.
4. **Confirmed enhancements are not rolled back.** D1 Ultra / Lingxi X2 interfaces and teleoperation, the S4 circus demonstration, live-device gates, negative tests, evidence grading, identical-source cloud/NAS deployment and automated Chinese-English checks remain effective.

Files whose names are marked “old and requiring update” are used to trace issues. They do not override the highlighted architecture document, the dedicated plans or subsequently confirmed changes.

## 2. Architecture and naming decisions

| Item | Revised unified wording | Action |
|---|---|---|
| Chinese framework name | 开放式无人系统接口标准体系 | Unchanged |
| English dual names | `Open Unmanned Systems Interconnection Framework` for systems and scenarios; `Open Unmanned Systems Interface Framework` for product interfaces | Added to the organization profile, community governance and protocol overview; isolated singular `System` wording is handled by CR-013 |
| Organization | 开放式无人系统接口论坛 / Open Unmanned Systems Interface Forum | Added to community governance without implying completed registration or formal publication |
| Unified whole | The OUSIF protocol system as the rule core | Replaces historical candidate wording that made connector middleware the “unified whole” |
| Two wings | OUSIF-0 through OUSIF-6 standards families + the OUSIF-Connector open-source implementation | Uses `.proto` as the semantic baseline for synchronized specification and code; automatic generation is not claimed prematurely |
| Three foundations | Instruction pool, function pool and coordination center | Runtime foundations of the connector platform |
| Four systems | Instruction-pool system, collaboration-center system, risk-reduction system and open-source community ecosystem | Corrects the erroneous combination in a historical Phase 1 community document |
| Three boundaries | Does not replace device operating systems, business platforms or statutory regulatory procedures | Retained and applied to device and scenario documents |
| Three planes | Business orchestration, device control and independent safety | The independent safety plane and device-local safety take precedence over AI or business efficiency |

## 3. Open-source community alignment

| Blueprint requirement | Current public wording / action | Status |
|---|---|---|
| Three helices: standards organization + open-source community + commercial ecosystem | Included in `ousif-docs/COMMUNITY.md`; commercial partners cannot purchase technical conclusions | Documentation aligned |
| Four governance layers: council, technical committee, operations committee, and legal and compliance committee | Included in community governance and `.github/GOVERNANCE.md`; formal members and powers remain subject to publication | Proposed structure aligned; establishment requires evidence |
| Technical committee with PMC + six SIGs | Six SIGs are protocols, adapters, security, scenarios, simulation and risk reduction; the standards-side TSG + four WGs are described separately | Documentation aligned |
| Fifteen core repositories with independent multi-repo evolution | Current public structure contains 15 topic repositories plus one community configuration repository; the repository map is retained | Aligned |
| GitHub international primary + Gitee China mirror | Uses the actual `OUSIF-ose` / `ousif` addresses and non-force synchronization; divergence preserves both histories | Aligned; alternative organization names in the blueprint are not used |
| CLA / DCO, Apache-2.0, CC BY 4.0 and FRAND | Existing policies retained; signing automation or gates are not described as operational until actually enabled | Aligned |
| Contributor path and activities | User → Contributor → Committer → PMC; tech talks, meetups, hackathons and the developer conference follow formal notices | Aligned |
| Four-level OUSIF-CERT testing and certification | Conformance self-tests, formal certification and mark licensing remain separate; test counts are not certification counts | Continuing work |
| Community KPIs and milestones | Stars, forks, contributors, connected devices, certification and revenue use actual snapshots rather than targets presented as completion | Continuing practice |

## 4. Connector platform alignment

### 4.1 Target architecture

- Four engineering layers: protocol adaptation, data mapping, command middleware and service interfaces.
- Three foundations: the instruction pool handles atoms, dialects, authorization and audit; the function pool handles capability registration, online / authorization / health availability and discovery; the coordination center handles collaboration domains, control leases, SOL, FTD / ETS and MRC.
- Capability clusters: each cluster comprises **commands, attributes and events**. C-01 through C-12 are common foundational clusters; S1 / S2 / S3 are the three standards-scenario cluster groups.
- Separate levels: Level 1 / 2 / 3 denotes capability, L0–L3 denotes data protection, and L1–L4 denotes conformance certification. Risk scores and bands are modeled separately.
- Target southbound topic: `ousif/{tenant_id}/{device_type}/{device_id}/{message_type}/{direction}`. Protocol version is carried by the unified envelope's `spec_version`.
- Eighteen-character code: the 2 + 4 + 12 structure is a candidate internal interconnection key subject to standards-meeting consensus. Statutory unique product identifiers, real-name registration numbers and vendor serial numbers remain controlled references or aliases.
- Deployment target: central cloud + regional nodes + edge nodes, with weak-network buffering, recovery reconciliation, minimum-risk handling after link loss and multi-tenant instances.
- AI red line: AI may understand protocols and generate candidate mappings, stub code and tests. Control fields require human review, and AI must not directly control devices.

### 4.2 Current implementation and targets are not conflated

The current public runtime remains `0.7.0-draft.2`, providing a Node.js single-node engineering draft, a unified envelope, telemetry deduplication, two-stage transactions, control leases, audit, simulated D1 / X2 interfaces and simulated S4 dual-device orchestration. Cloud and NAS deployment evidence remains in the published reports.

The blueprint's Go core, EMQX / PostgreSQL / TimescaleDB, Kubernetes Operator, sidecar sandboxes, eight built-in adapters, 10k-device concurrency, 99.9% availability, P99 performance metrics and formal OUSIF-CERT are targets or pending acceptance. This update does not rename `draft` to `v1.0`, and vendor or protocol entries in adapter planning tables are not presented as vendor-confirmed capabilities.

The existing `ousif/v1/{tenant_id}/{device_id}/{channel}/{direction}` remains documented as a legacy migration input. The new AsyncAPI draft uses the blueprint target topic. Actual routing changes require CR-012, compatibility tests and a separate release; the online service does not switch automatically because documentation changed.

### 4.3 Scenario relationships

The blueprint contains four SaaS demonstration interface groups and three standards-scenario volumes. They occupy different levels:

- Four SaaS demonstration groups: unified drone operations, cultural-tourism companion flight, unmanned delivery, and integrated air-ground patrol.
- Three standards-scenario volumes: S1 urban governance and security patrol, S2 integrated logistics delivery, and S3 cultural-tourism venues and retail integration.
- The confirmed additional S4 circus is an engineering example of dual-device collaboration. It does not replace S3-01 formation performance and does not automatically become a fourth standards-scenario volume.

## 5. Standards projects and drafting explanations

The updated *OUSIF Standards Revision and New-Version Project Proposal Report* now includes:

1. Eleven first-batch items: one update + ten new projects, with the scope and open-source relationship of T/OUSIF 0001, 0002.1–0002.3, 0003.1–0003.4 and 0004.1–0004.3.
2. Second-batch completion of OUSIF-0 through OUSIF-6 and the “early implementation, then family consolidation” relationship, preventing long-term drift between two numbering systems.
3. Twelve medium- and long-term reserve items and seven new proposals, all subject to “pre-research → justification → project approval”; proposals are not represented as approvals.
4. Six stages—project approval, drafting, public comment, review, approval and publication—with exit evidence. Public comment lasts at least 30 days, and review includes at least nine experts from different stakeholder groups.
5. Drafting explanations covering scope, inheritance, technical feasibility, safety and compliance, conformance and certification, Chinese-English consistency, and intellectual property.
6. CR-001 through CR-013. Field types and normative field spellings that affect interoperability are level A. New items address copied blueprint security remnants, topic migration and English-name alignment.
7. Versioning, evidence, negative tests, live-device gates and publication discipline for synchronized specification and code.

See the [English standards revision and new-version project proposal](STANDARD_REVIEW_2026-12-04.en.md) for the full translation; the linked Chinese source remains the working baseline.

## 6. Files updated in this revision

| Repository | Updates |
|---|---|
| `.github` | Dual names and architecture on the organization profile; four governance layers, six SIGs / four WGs, ADR and profile-freezing rules |
| `ousif-docs` | Community overview and governance, standards report, site-alignment record, document index and this record, with Chinese-English synchronization |
| `ousif-protocol-spec` | Blueprint baseline, target topic, legacy-topic migration, legacy security wording and the AsyncAPI draft, with bilingual automated checks |
| `ousif-connector-core` | Current draft compared with the four-layer / three-foundation / three-plane / three-tier deployment target; correction to the historical community description |
| `ousif-sdk-python`, `ousif-sdk-go`, `ousif-cli` | Removed the legacy device model, L1–L5 and seven-channel wording, and linked to the current contracts |
| `ousif-adapter-uav`, `ousif-adapter-usv` | Aligned capability clusters, levels, target topic and 18-character identity boundaries without adding live-device claims |

This revision updates documentation and draft contracts. It does not modify online business code, databases or deployment configuration, and does not require a cloud or NAS restart. Actual topic-routing changes, live-device onboarding and performance acceptance require separate implementation and published evidence.

## 7. Traceable follow-up work

| Priority | Item | Exit evidence |
|---|---|---|
| P0 | Secretariat confirmation of proposed numbers, dual names and actual milestone status | Responsible-body confirmation, numbering table and meeting minutes; public material cites only confirmed results |
| P0 | Resolve level-A issues CR-001 through CR-007, CR-011 and CR-012 | Contract diffs, migration tables, positive / negative tests and corrigenda or revisions in the nearest release; the [dedicated CR-012 review package](CR-012_TOPIC_MIGRATION.en.md) is complete, while actual routing still requires approval and a separate release |
| P0 | Build a traceability matrix across standards prose, Proto, Schema, reference implementation and tests | Every normative clause is retrievable; unimplemented automatic generation is explicitly labelled |
| P1 | Freeze the three scenario volumes into versioned schemas and PICS / PIXIT | Scenario cases, exception matrices, device definitions and test reports share a release |
| P1 | Advance eight built-in adapters and D1 / X2 live-device gates | Vendor authorization, model and firmware, interface versions, on-site safety and device-terminal evidence |
| P1 | Complete full English presentation for key public documents and user interfaces | Reciprocal links, shared-identifier checks, UI functional testing and mobile-layout acceptance |
| P2 | Pre-research on world-model, simulation and Agent interfaces | Simulation evidence boundaries, physical-execution approval, safe feedback and an independent standards pre-research report |

This record is updated when the blueprint, CRs, releases or confirmed enhancements change. Historical records are retained rather than overwritten.
