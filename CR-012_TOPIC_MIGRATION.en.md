# CR-012: Target Southbound Topic and Legacy Migration

> Version: V1.0 (engineering review package)
>
> Date: 2026-12-06
>
> Defect level: A — affects interoperability and control routing
>
> Status: `REVIEW_CANDIDATE`; not yet approved by the TSG or responsible standards organization
>
> Target release: R26.1 or the nearest reviewable release assigned by the TSG
>
> Mapping version: `0.1.0-draft.0`
>
> Blueprint references: *OUSIF System Architecture Plan*, *OUSIF Connector Platform Construction Plan*, *OUSIF Development Backlog* and *OUSIF Standards Project Master List*
>
> This is the full English translation of [`CR-012_TOPIC_MIGRATION.md`](CR-012_TOPIC_MIGRATION.md). The Chinese document is the working source of truth; both language versions must be updated in the same change.

## 1. Problem statement

The revised blueprint defines the target southbound topic as:

```text
ousif/{tenant_id}/{device_type}/{device_id}/{message_type}/{direction}
```

The existing site and earlier drafts use:

```text
ousif/v1/{tenant_id}/{device_id}/{channel}/{direction}
```

The forms differ in version placement, device type and message-type naming. Dual-writing from a new implementation could cause two consumers to execute the same control command, while direct replacement could break existing telemetry, events and command results. Because this affects control correctness and interoperability, it is a level-A defect under the blueprint's defect-classification rules.

## 2. Objectives

1. Establish the blueprint's six-segment form as the sole target for new implementations; do not infer a protocol version from `v1` in a topic.
2. Determine `device_type` from both the device registry and its Profile, preventing contradictory topic and registration data.
3. Preserve the original `message_id`, `transaction_id`, `correlation_id`, sequence, timestamps and signature; migration must not create a new transaction.
4. Make migration reviewable, replayable and auditable through explicit mappings, rejection of unknown semantics and positive / negative tests.
5. Provide an executable reference implementation for a future controlled rollout without changing current online routing.

## 3. Scope and exclusions

### In scope

- Parsing, registration validation and target-topic generation for the legacy six-segment form.
- Deterministic mappings for `telemetry`, `events`, `commands`, `results` and `status`.
- Envelope preservation, registration checks, direction checks, command-expiry checks and audit digests.
- Positive, negative, deterministic and source-immutability tests.

### Out of scope

- Actual MQTT Broker publication, subscription switching or deployment of a dual-write gateway.
- Signature verification, permission grants, control-lease issuance or device-action execution; existing safety and control chains remain responsible for them.
- Semantic classification of `requests`; potentially different request Profiles require separate definitions.
- High-frequency `drc` control; a separate safety Profile, live-device gates and on-site validation are mandatory.
- Replacement of the execution-idempotency ledger; downstream transaction ledgers remain required.

## 4. Normative change requirements

1. New southbound implementations **shall** use `ousif/{tenant_id}/{device_type}/{device_id}/{message_type}/{direction}`.
2. The protocol version **shall** be carried by the unified envelope's `spec_version`. A missing value **shall be rejected**; it must not be inferred or populated from the legacy topic's `v1` segment.
3. `device_type` **shall** agree with the device registry and the resolved Profile. The device must be `ACTIVE` and bound to an explicit `profile_id` and `profile_version`.
4. A legacy topic **may** be used only as an explicit migration input. Unknown channels, wildcards, empty segments and direction, tenant or device conflicts **shall be rejected**.
5. Migration must not modify the original envelope. Output must include `mapping_version`, a mapping digest and an envelope digest. Digests support integrity comparison and do not replace a digital signature.
6. Control commands **must not** be dual-written to old and new topics. Expired commands must not be routed, and an `UNKNOWN` result must not be resent automatically.
7. Command execution continues to require the downstream idempotency ledger: the same transaction with identical content returns the original result, while the same key with different content is rejected. This reference mapper does not replace that ledger.
8. The reference implementation produces only `READ_ONLY` or `CONTROL_PREVIEW` results, and `publication_allowed` is always `false`.

## 5. Channel mapping

| Legacy `channel` | Envelope `message_type` | Target `message_type` | Direction | Route mode |
|---|---|---|---|---|
| `telemetry` | `TELEMETRY` | `telemetry` | `up` | `READ_ONLY` |
| `events` | `EVENT` | `event` | `up` | `READ_ONLY` |
| `commands` | `COMMAND` | `command` | `down` | `CONTROL_PREVIEW` |
| `results` | `COMMAND_RESULT` | `command_result` | `up` | `READ_ONLY` |
| `status` | `PROPERTY` | `property` | `up` | `READ_ONLY` |
| `requests` | Not inferred | Not generated | N/A | Reject: `CHANNEL_PROFILE_REQUIRED` |
| `drc` | Not inferred | Not generated | N/A | Reject: `DRC_SEPARATE_PROFILE_REQUIRED` |

Examples:

```text
ousif/v1/city_demo/device-001/telemetry/up
→ ousif/city_demo/uav/device-001/telemetry/up

ousif/v1/city_demo/device-001/commands/down
→ ousif/city_demo/uav/device-001/command/down
```

The second example produces a control preview only. It does not indicate that the command was sent, accepted or executed.

## 6. Reference mapping procedure

1. Validate the legacy topic's segment count, prefix, wildcards, tenant, device and direction.
2. Read the device registry entry and verify `ACTIVE` status, Profile binding, device type and permitted `spec_version`.
3. Resolve the versioned `channel_map`; fail immediately for unregistered channels or rules marked `REJECT`.
4. Validate required envelope fields, message type, tenant and the direction-appropriate device endpoint.
5. Check `expires_at` for commands. Reject every publication request as outside the reference implementation's scope.
6. Clone the original envelope without changing it, then generate the target topic, `mapping_digest` and `envelope_digest`.
7. Hand the result to a subsequent review or controlled adapter chain. The module itself performs no I/O.

## 7. Tests and evidence

### 7.1 Machine-readable deliverables

| Deliverable | Location | Purpose |
|---|---|---|
| Mapping rules | [`ousif-protocol-spec/mappings/cr012-topic-migration.json`](https://github.com/OUSIF-ose/ousif-protocol-spec/blob/main/mappings/cr012-topic-migration.json) | Freeze source / target forms, channels, preserved fields and control policy |
| Mapping schema | [`schemas/topic-migration.schema.json`](https://github.com/OUSIF-ose/ousif-protocol-spec/blob/main/schemas/topic-migration.schema.json) | Validate mapping structure and accept / reject rules |
| Full messages | [`examples/cr012/messages.json`](https://github.com/OUSIF-ose/ousif-protocol-spec/blob/main/examples/cr012/messages.json) | Five positive complete envelopes and registry records |
| Positive and negative cases | [`examples/cr012/cases.json`](https://github.com/OUSIF-ose/ousif-protocol-spec/blob/main/examples/cr012/cases.json) | Five positive + 18 negative cases |
| Reference mapper | [`ousif-connector-core/src/topic-migration.js`](https://github.com/OUSIF-ose/ousif-connector-core/blob/main/packages/core/src/topic-migration.js) | Deterministic mapping without I/O |
| Core unit tests | [`test/topic-migration.test.js`](https://github.com/OUSIF-ose/ousif-connector-core/blob/main/packages/core/test/topic-migration.test.js) | Twenty-two new core tests |
| Contract-level tests | [`ousif-conformance-suite/test/cr012-topic-migration.test.js`](https://github.com/OUSIF-ose/ousif-conformance-suite/blob/main/test/cr012-topic-migration.test.js) | Twenty-five tests executing the normative examples and channel-coverage checks |

### 7.2 Executed results

- Core tests increased from 37 to **59**, all passing; **22** are new CR-012 tests.
- All **25** CR-012 contract-level tests pass, comprising 23 normative cases and two coverage / determinism checks.
- The cross-repository regression total is **111**: core 59 + DJI 4 + delivery 3 + robot 20 + CR-012 contract-level 25.
- The protocol repository's independent check confirms the mapping schema link, five complete messages, 23 cases, field preservation and publication prohibition.
- The tests demonstrate pure mapping behavior. They are not Broker-interoperability, vendor live-device compatibility or production-safety certification evidence.

### 7.3 Negative coverage

Coverage includes wildcards, invalid source forms, tenant / device / endpoint mismatches, direction and message-type conflicts, missing or unsupported `spec_version`, unknown channels, `requests`, `drc`, expired commands, control publication, Profile-type conflicts, inactive devices, missing transaction IDs and invalid segment counts. Existing core tests continue to cover identical-transaction returns, same-key / different-payload rejection, stale-lease rejection and `UNKNOWN` reconciliation.

## 8. Rollout and rollback principles

1. **Review:** run only the pure functions and examples in this package; do not change online topics.
2. **Read-only validation:** after CR approval, telemetry / events may undergo shadow mapping with reconciliation of counts, ordering, digests and original timestamps.
3. **Control integration:** control publication requires separate approval, a persistent idempotency ledger, consumer deduplication, authorization and on-site safety evidence. This package alone must not authorize it.
4. **Rollback:** stop new mapping instances and restore the previous consumer configuration. Never “catch up” on historical control commands through another dual write. Reconcile unknown outcomes first.

The TSG must publish legacy-topic retirement dates, applicable Profiles and final migration windows in a release. This report does not invalidate an existing standard.

## 9. Review and traceability

| Review item | Current evidence | Decision still required |
|---|---|---|
| Architecture consistency | Blueprint target topic and `spec_version` rule | TSG confirmation of the target form and applicable release |
| Compatibility | Mapping rules, five complete messages and 23 cases | Legacy-route retirement and vendor migration windows |
| Safety and control | Dual-write prohibition, preview default, expiry and exception rejection | Separate safety review for control publication; this CR grants no automatic authorization |
| Synchronized specification and code | Mapping schema, reference implementation, core and contract-level tests | Formal prose generation and release-digest binding |
| Standards status | Engineering review package completed | Not approved; must not be presented as a published standard |

This CR may share transaction and evidence requirements with CR-003 / CR-004 / CR-005 in the master report, but does not replace their independent reviews.
