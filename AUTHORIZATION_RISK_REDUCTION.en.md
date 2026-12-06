# CR-015 Candidate: Multi-Device Authorization, Offline Coordination and Risk-Reduction Interfaces

> Version: `0.8.0-draft.0` · Status: `REVIEW_CANDIDATE` · Proposed: 2026-12-06
> Initiated and coordinated by USYS Research, Shenzhen.
> This is an engineering draft, not an approved standard, formal certification specification, insurance policy or legal opinion. The Chinese document is the working source of truth; both language versions are updated together.

[阅读完整中文版](AUTHORIZATION_RISK_REDUCTION.md)

## 1. Purpose and scope

CR-015 extends the Device Profile and startup checks in CR-014 with authorization and operational evidence for unfamiliar unmanned systems, task systems, the OUSIF connector, device adapters, operators, the risk-reduction library and insurance-document interfaces.

It addresses four questions:

1. How a northbound task system requests candidate devices by scene and capability without mistaking a capability plan for execution authorization.
2. How southbound device models are registered and bound to adapters, or remain under review when evidence is insufficient.
3. How OUSIF-adapted devices coordinate offline within frozen safety policies, while unadapted devices continue through connector protocol or control relay.
4. How risk events, mitigation, device-policy documents and claim evidence reference explicit events, devices, operators and evidence.

This candidate does not directly control physical devices, grant regulatory permission, or determine premiums, coverage liability or claim payment.

## 2. Roles and directions

- **Northbound:** a task system submits `task_system_id, scene_id, required_actions, access_mode, operator_id`. It receives a `plan_id`, candidates, access modes and `execution_granted=false`. Every device still requires authorization.
- **Southbound:** device registration, Profile digests, model-adapter binding, capability probes and audit. A new model produces only a `REVIEW_REQUIRED` candidate with `connect_enabled=false, dispatch_enabled=false`. Connection and dispatch remain disabled until vendor mappings, safety, key management and conformance evidence are reviewed.
- **Connector relay:** a device without a verified OUSIF adaptation uses `CONNECTOR_RELAY` and must not be marked eligible for new offline work.
- **Operators:** authorization, offline decisions, risk events, mitigation, completion evidence, policy documents and simulated submissions retain a stable `operator_id`, with `operator_role`, assignee and actual completer where applicable.

## 3. Simulated authorization record

Version `0.8.0-draft.0` implements only `SIMULATED_AUTHORIZATION`; Profile trust remains `SIMULATED_UNTRUSTED`. A demonstration grant contains at least:

| Field group | Required content |
|---|---|
| Identity and binding | `authorization_id, tenant_id, device_id, subject, audience, profile_digest` |
| Permissions | `capabilities, scenes, access_mode, issuer` |
| Time | `issued_at, not_before, expires_at, last_online_at, max_offline_seconds` |
| Offline limits | `max_clock_skew_ms, revocation_cache_max_age_ms, boot_sequence, nonce_policy` |
| Anti-replay | `jti`, per-operation `nonce`, persistent `receipt_id` |
| State and evidence | `status, revoked_at, revocation_generation, signature_state, trust_state, simulation` |

The Profile binding covers the device instance, Profile version, declared digest, adapter, actions and gate state. A change to any of them invalidates the grant for new work and requires renewed onboarding and authorization.

A JWT implementation must separately follow RFC 7519 semantics for `aud, exp, nbf, jti`, using NumericDate rather than ISO strings. Online status and caching may be informed by RFC 7662, but a local signature cannot prove current remote revocation state.

## 4. Offline decisions and refusal

New offline work requires all of the following:

1. ACTIVE status, matching device, operator and Profile digest, and an action in the allowlist.
2. `not_before ≤ now < expires_at`, with no more than `max_offline_seconds` since `last_online_at`.
3. Device/verifier clock error within `max_clock_skew_ms`.
4. A valid revocation observation no older than `revocation_cache_max_age_ms`.
5. A matching coordination audience and a role allowed to perform the action.
6. An unused `jti + nonce` for the current `boot_sequence`.

Any expired, missing or indeterminate condition denies new work rather than defaulting to allow. Reference reasons include `AUTHORIZATION_REVOKED, PROFILE_DIGEST_MISMATCH, OFFLINE_WINDOW_EXPIRED, CLOCK_SKEW_EXCEEDED, REVOCATION_CACHE_EXPIRED, REPLAY_DETECTED, ROLE_ACTION_FORBIDDEN, OFFLINE_REQUIRES_CONNECTOR_RELAY`.

Client parameters cannot grant offline eligibility to `CONNECTOR_RELAY` equipment. Revoked grants fail closed even in offline requests. Reconnection requires a fresh online status check, a new online anchor and audit evidence; offline evidence does not automatically become online-valid evidence.

## 5. Coordination domains

A coordination domain declares at least `domain_id, scene_id, audience, work_zone, members, expires_at, offline_allowed`. Every member binds its own `device_id, role, authorization_id, operator_id`. A shared business grant must not remove device-level identity, sessions, quotas or audit.

Minimum role scopes are:

- `COMMANDER`: status, scene inspection, zone setting, speech, preset poses and stop.
- `PERFORMER`: status, declared performance semantics, stand/lie and stop.
- `OBSERVER`: status only.

The device Profile and adapter further restrict these scopes. X2 may declare `scene.inspect, speech.play, pose.perform`; D1 zone setting and performance semantics cannot be transferred to X2.

Every member is checked before execution. Missing members, excessive privileges, expiry or replay rejects the entire coordination rather than suggesting partial execution. `SIMULATED_ACCEPTED` indicates only a simulated policy outcome, with `live_devices_connected=false`; a zone remains `verified_on_device=false`.

## 6. Multi-entry and production gates

The current anti-replay ledger covers only records visible to this connector. Shared spending or usage quotas across entry points require a single online ledger, or an audience restricted to one verifying device or controlled gateway. Independent device ledgers cannot prove global uniqueness.

Production use still requires real device certificates, managed production keys, trustworthy boot cycles, cross-entry revocation synchronization, reconciliation after reconnection, unified identity and tenant access control, secure offline-audit upload and on-site safety acceptance. Until then, no claim of formal OUSIF certification, production disconnected autonomy or direct physical control is permitted.

## 7. Independent risk-reduction library

The library persists through an injected repository rather than a specific database. Its entities are:

- `RiskEvent`: type, occurrence/receipt times, device, operator and role, source, severity, exposure, vulnerability, uncertainty, transaction/session/authorization, zone and evidence.
- `RiskAssessment`: `rule_id, rule_version, score, band, factors, recommended_action, requires_human_review`.
- `Mitigation`: action, event, assignee, deadline, state, actual completer, completion time, result and evidence ID.
- `Policy`: simulated insurer, product, validity window, covered events, devices, terms version, jurisdiction, document reference and verification state.
- `Claim`: policy, events, claimant operator, state, evidence-manifest digest, external simulated reference and insurer decision.

Every event references a registered device. Missing operators, unknown devices, invalid factors, cross-workspace reads and different content under the same ID are rejected. Assessment is required before mitigation or claim-document creation.

The demonstration formula is `severity/5*50 + exposure*20 + vulnerability*20 + uncertainty*10`, rounded to one decimal place. Bands are `LOW < 25`, `MODERATE 25–<50`, `HIGH 50–<75` and `CRITICAL ≥75`. `OUSIF-DEMO-RISK@1.0.0` demonstrates prioritization only; it is not an actuarial model and never triggers device actions directly.

## 8. Simulated insurance interfaces

The public demonstration provider is `SIM-INSURER-01`, with no live insurer connection. Policies remain `SIMULATED_UNVERIFIED`. Coverage prechecks independently evaluate event time, covered devices and event type, returning `ELIGIBLE_FOR_REVIEW` or `NOT_ELIGIBLE`, with `coverage_determined=false, liability_determined=false`.

Events must be assessed before claim documents are created. The submitter must match the claimant operator, and every event must pass the coverage precheck before a `RECEIVED_SIMULATED` receipt leads to `PENDING_INSURER_REVIEW`. The insurer decision remains `PENDING_HUMAN_REVIEW`; it must not be described as live acceptance, approval, denial or payment.

A live integration requires the insurance partner's actual API specification, identity, authorization, field/terms mapping, evidence preservation, privacy and retention requirements, plus professional insurance and legal review.

## 9. Conformance acceptance

Tests cover offline expiry, clock error, stale revocation cache, forged online anchors, nonce replay, Profile changes, revocation, online recheck after recovery, relay-only offline refusal, cross-workspace access, missing members, excessive roles, inert candidate adapters, unknown devices, missing operators, missing policies, expired policies, uncovered devices, uncovered events, unassessed events, operator mismatch and duplicate submission.

The `0.8.0-draft.0` evidence set contains 78 core tests, 9 independent risk-library tests and 85 browser checks per environment. Remote results must be recorded only after they actually complete; local results cannot substitute for cloud or NAS verification. API paths are in `ousif-protocol-spec/openapi.yaml`; implementations are in `ousif-connector-core` and `ousif-risk-reduction`.

## 10. Relationship to existing standards

CR-015 inherits the identity, credential, transaction, result-separation and control-ownership principles of CR-001 through CR-005, and the Profile and gate model of CR-014. It does not change the CR-012 target Topic or introduce FTPS, MD5, in-message passwords or control-command dual writes. It is proposed for the next standards-working-group review and, only after approval, inclusion in the relevant security, adapter, coordination and risk-reduction clauses.

<!-- OUSIF-ENGLISH-SECTION -->
## Chinese source

[阅读完整中文版](AUTHORIZATION_RISK_REDUCTION.md). This file is the full English translation; the Chinese document is the working source of truth.
