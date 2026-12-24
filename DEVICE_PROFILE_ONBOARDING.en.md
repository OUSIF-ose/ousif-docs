# OUSIF Common Device Profile and Onboarding Self-Check Specification (CR-014 Candidate)

> Version: V1.0 · 2026-12-06
>
> Status: standards-revision and engineering-draft candidate; not yet approved by the TSG or the responsible standards organization
>
> Reference implementation: `0.7.0-draft.5`. The public environment provides simulated integration only and makes no live-device compatibility, production-safety or certification claim.
>
> To fill in the Profile of a physical device, use the [Device Profile guide](devices/profile-guide.en.md). Since specification 0.10.0 a Profile can describe a physical device under read-only test (`TEST_UNTRUSTED`), which did not exist when this document was written.
>
> This is the full English translation of [`DEVICE_PROFILE_ONBOARDING.md`](DEVICE_PROFILE_ONBOARDING.md). The Chinese document is the working source of truth; both language versions must be updated in the same change.

## 1. Purpose and scope

This specification defines a common machine-readable onboarding entry point for UAVs, UGVs, robot dogs, embodied and service robots, USVs, underwater vehicles and robots, indoor robots, automated docks and other collaborating infrastructure. It answers four questions:

1. How a device declares its identity, functions, performance, collaboration interfaces, safety restrictions and authorization requirements.
2. How startup checks run locally without network access and how the platform revalidates the device after networking becomes available.
3. How an operator selects or creates a device type, enters required and optional parameters and inspects debugging evidence.
4. How a new device progresses through the OUSIF admission gates and six onboarding stages into a real application.

This specification does not replace the device operating system, vendor safety mechanisms, statutory permissions, regulatory approval, on-site safety assessment or formal certification. A device asserting *supported*, *safe* or *authorized* is making a declaration, not establishing a trusted platform conclusion.

## 2. Reference practices and inheritance

- W3C Web of Things Thing Description 1.1 distinguishes minimal validation that can run offline from full validation requiring actual device behavior. This specification adopts the same separation of evidence. [W3C](https://www.w3.org/TR/wot-thing-description11/)
- FIDO Device Onboard establishes secure supply-chain onboarding through device credentials and ownership vouchers. OUSIF borrows the separation between credentials and descriptive documents but does not claim to implement FDO. [FIDO Alliance](https://fidoalliance.org/specs/FDO/FIDO-Device-Onboard-PS-v2.0-20260402/FIDO-Device-Onboard-PS-v2.0-20260402.html)
- IETF BRSKI, RFC 8995, requires mutual identity and authorization relationships between a device and its registrar. The OUSIF requirements for mTLS, device attestation and authorization gates follow that principle. [RFC Editor](https://www.rfc-editor.org/info/rfc8995/)
- The specification inherits the revised blueprint's five-level object model, three-part capability clusters, three runtime foundations, separation of credentials from authorization, independent safety plane, three-dimensional function-pool availability and six-stage onboarding lifecycle.

## 3. Profile layers and discovery locations

### 3.1 Three information layers must remain distinct

| Layer | Question answered | Maintained by | Directly grants authorization |
|---|---|---|---|
| Device type / Domain Profile | Functions, parameters and constraints expected for a device class | OUSIF standards workflow | No |
| Device-instance Profile | What this particular device declares, with versions and boundaries | Vendor, integrator or operator | No |
| Trust and authorization records | Whether identity is trusted and what the device may currently do | Trusted issuers, platform and scene owner | Yes, subject to validity and scope |

Product-model capabilities may be reused across multiple devices. Controlled serial-number references, firmware, installation location and current self-check state are instance data. A published Profile is frozen; new capabilities are added through extension packs or new versions rather than silently changing published semantics.

### 3.2 Controlled discovery locations

The recommended primary file on POSIX devices is:

```text
/etc/ousif/device-profile.json
/etc/ousif/trust/          # Trust anchors or controlled references, never business passwords
/var/lib/ousif/            # Self-checks, sequences, cached authorization and reconciliation state
```

Non-POSIX or resource-constrained devices use the logical URI `ousif://local/device-profile.json`, mapped by the device onboarding agent to an equivalent controlled location. A file location does not confer trust. Implementations should restrict writes, record changes and support offline reads.

Machine-readable schema: `ousif-protocol-spec/schemas/device-profile.schema.json`. Complete example: `examples/device-profile.ugv.json`.

## 4. Normative Device Profile structure

| Field | Requiredness | Requirement |
|---|---|---|
| `profile_version`, `profile_id` | Required | Versioned, traceable and frozen after publication |
| `media_type` | Required | `application/ousif-device-profile+json` |
| `spec_version` | Required | Current common-envelope major version is `1.0` |
| `device` | Required | Instance ID, name, device class, vendor, model, firmware and controlled serial-number reference |
| `capabilities` | Required | Level, standard actions, properties and events; unknown actions must not be silently accepted |
| `performance` | Required | Declared values use unit-bearing keys such as `max_speed_m_s`; declarations are not measurements |
| `interfaces` | Required | Adapter, endpoint, transport, heartbeat and clock source; no secrets |
| `collaboration` | Required | Collaboration roles, lease and time-synchronization requirements |
| `safety` | Required | Local safety plane, offline policy and device-defined minimum-risk state; software stop is not a hardware emergency stop |
| `security` | Required | Identity mode, L0–L3 data protection, signature state, trust state and prohibition of credential fields |

Passwords, access tokens, private keys and business secrets must never enter a Profile, log, snapshot or Git. A SHA-256 Profile digest supports content identification and change detection. It is not a digital signature and proves neither device identity nor authorization.

## 5. Startup self-check and online / offline behavior

The device onboarding agent shall run checks at every startup, Profile change, firmware change, authorization revocation and return to the function pool.

### 5.1 Offline self-check

Offline checks cover at least file readability, JSON Schema, version compatibility, parameter types and completeness, the local safety plane, minimum-risk state, monotonic clock / cached time, boot sequence and state storage. These checks can complete without platform connectivity.

Offline success means only that local declarations and local safety conditions are satisfied. The device may use only cached authorization that remains valid, can be verified offline and is replay-protected, and may execute pre-approved safety behavior. It must not acquire new online privileges or assume that remote revocation state has already synchronized.

### 5.2 Online revalidation

After networking resumes, processing continues with mutual device / platform authentication, certificate-chain / validity / revocation checks, device attestation, Profile digest and signature verification, platform and scene policy retrieval, time-synchronization quality, adapter health, capability-cluster and role matching, statutory / operational prerequisites and scene authorization.

Link recovery alone must not trigger re-entry into the pool. Self-check, identity, capabilities, authorization and health must be revalidated. Whenever a required item is `FAIL` or `UNKNOWN`, the device must not enter `OPERATION_READY`.

### 5.3 Check evidence

Each check records at least its code, `PASS / FAIL / WARN`, observation time, `boot_id`, Profile digest, evidence source and simulation flag. Every `WARN` must explain its limitation; `UNKNOWN` is not a pass. The public simulated implementation always uses `SIMULATED_UNTRUSTED` and `UNSIGNED_SIMULATION`.

## 6. Admission gates and function-pool interaction

The Profile and self-check supply gate inputs but do not reorder the blueprint's admission states:

```text
TECH_IDENTIFIED
  → CAPABILITY_VERIFIED
  → REGULATORY_READY
  → SCENE_AUTHORIZED
  → OPERATION_READY
```

Loss of any required element may cause `SUSPENDED` or an applicable restricted state. When a device goes offline, loses authorization, fails a statutory prerequisite or self-check, or is reassigned, its affected capabilities leave the schedulable function pool. Recovery requires revalidation rather than heartbeat recovery alone.

Local obstacle avoidance, geofences, interlocks and emergency stops always take priority. Actions that reduce immediate danger must not wait for cloud scoring, an ordinary control lease or business approval.

## 7. Device types and dynamic-parameter rules

1. The connector shall provide base types including UAV, UGV, ROBOT_DOG, ROBOT, SERVICE_ROBOT, USV, UUV, INDOOR_ROBOT and INFRA, and permit extensions.
2. Each type declares standard actions, collaboration roles, required and optional parameters, parameter types, enum ranges, units and default values.
3. A custom type uses a tenant-isolated `custom.<name>` identifier and cannot overwrite a published standard type.
4. New parameter keys use lowercase snake_case. Supported types are `string`, `number`, `boolean` and `enum`; unknown parameters are explicitly rejected.
5. Parameter names or content involving passwords, tokens, secrets or private keys are rejected from the Profile. Real credentials use controlled secret management and identity protocols.
6. A type or parameter change creates a new version and reruns affected self-checks, scene validation and authorization review.

## 8. Visual onboarding and collaborative debugging

The connector console provides a six-step **Onboarding and Integration** wizard:

| Step | Operator action | System output |
|---|---|---|
| 1. Device type | Select a built-in type or create a custom type | Action, role and dynamic-parameter definitions |
| 2. Profile parameters | Enter instance, vendor, model and required / optional parameters | Downloadable Profile, SHA-256 digest and onboarding session |
| 3. Startup self-check | Select online / offline mode and optionally inject read, safety or clock faults | Itemized PASS / FAIL / WARN evidence; FAIL blocks subsequent stages |
| 4. Connectivity | Run the simulated adapter connection | Topology, health, measured processing time and simulated registration |
| 5. Scene collaboration | Select S1–S4 and a role permitted by the Profile | New-device probe, existing-participant scene tasks and terminal evidence |
| 6. Admission and operation | Review gate gaps, download evidence or open the command workbench | Closed simulated evidence loop and live-device work remaining; no automatic live authorization |

The reference API includes `GET /onboarding/catalog`, `POST /onboarding/device-types`, `POST /onboarding/sessions`, and session-scoped `self-check`, `connectivity` and `scenario-check` operations. See `ousif-protocol-spec/openapi.yaml` for the complete northbound definition.

## 9. Step-by-step workflow into a real application

The following inherits the blueprint's six onboarding stages and uses the Profile as continuous evidence:

1. **Registration and pre-registration:** submit vendor, model, firmware, device definition, PICS / PIXIT, safety description and credential approach; the platform creates a record and reviews the Profile. Pre-registration is not an operating permit.
2. **Network authentication:** complete mTLS, device attestation and binding of the certificate to the immutable identifier. Success enters only `TECH_IDENTIFIED`.
3. **Presence and discovery:** register presence with a validity period and use Keep Alive, will messages, application heartbeats and safety-link quality together. Candidate discovery grants no control rights.
4. **Handshake and capability negotiation:** negotiate the envelope, Schema, capability clusters, transport Profile and time synchronization; read the instance Profile and verify actions, performance, conditional capabilities, statutory prerequisites and scene roles.
5. **Routine communication and scene collaboration:** complete positive and negative tests in simulation or a controlled environment before entering the field. Commands, telemetry and events use the common contract with leases, idempotency, two-phase acknowledgements, exception recovery and audit.
6. **Exit and exception handling:** handle deregistration, relocation, retirement, offline operation and link loss according to the device-defined minimum-risk policy. Revoke authorization and reservations; after recovery, synchronize time and reconcile ledgers and state before replay and pool re-entry.

Real application admission requires separate technical-identity, capability, regulatory, scene and current-risk evidence. A UI result labelled *simulation verified* must never be converted into a live-device or production conclusion.

## 10. Conformance and acceptance requirements

Coverage includes at least a complete valid Profile, missing local safety, unknown actions, credential fields, missing required parameters, wrong types, invalid enums, expired time, new offline privileges, connectivity before self-check, out-of-scope scene roles, cross-tenant access, restart recovery and pool removal after authorization revocation.

`ousif-protocol-spec/scripts/check-device-profile.mjs` uses JSON Schema Draft 2020-12 to validate a complete example and execute negative cases. `ousif-connector-core/test/onboarding.test.js` covers types, sessions, online / offline behavior, blocking, collaboration and persistence. Browser acceptance must actually click through the six steps and parse the downloaded files.

## 11. CR-014 change request and exit criteria

The proposal recommends coordinated incorporation into OUSIF-0 overall architecture, OUSIF-1 messaging and transport Profiles, OUSIF-2 device definitions / common clusters, OUSIF-3 security and identity, and OUSIF-6 conformance and certification.

Exit requires aligned normative fields and Schema, same-version reference implementation and tests, joint vendor / platform review, online / offline and revocation review, controlled on-field validation of at least one real device type, and synchronized Chinese and English text. Until then, this remains a **CR-014 candidate** and must not be presented as an approved standard.
