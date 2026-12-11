# OUSIF insurance platform participant guide

| Item | Content |
| --- | --- |
| Document ID | OUSIF-GUIDE-INS-001 |
| Version | V1.0 — simulated integration |
| Applicable releases | `0.9.0-draft.0` / risk library `0.2.0-draft.0` |
| Prepared by | USYS Research, Shenzhen |
| Date | 2026-12-09 |

[阅读完整中文版](INSURANCE_PARTICIPANT_GUIDE.md)

The Chinese document is the working source of truth; both language versions are updated together.

> This guide is for functional demonstrations and interface integration with synthetic data. Entering an organization, person, serial number, credential, inspection, service plan, policy or partnership does not make it a real-world fact. Live business requires separate eligibility, contracts, authorization, data protection and professional review.

## 1. Roles and boundaries

| Participant | Principal actions | Prohibited shortcut |
| --- | --- | --- |
| Platform administrator | Deploy, back up, initialize synthetic data, check health, review access and publication | Treat the public simulator as a production database |
| OEM | Register organization, models, assets, service plans and maintenance entitlements | Present self-declarations as certification or coverage |
| Component supplier | Register component models, instances, serial/lot references, provenance and specifications | Upload trade secrets, production keys or unrelated data |
| Operator organization | Link devices, register pseudonymous operators and record runtime/control responsibility | Enter real identity, financial accounts or sensitive trajectories in the public demo |
| Maintenance provider | Create work orders and record component actions, calibration, completion evidence and residual disposition | Substitute the simulated completion button for actual service acceptance |
| Testing body | Register object, standards, result, findings, report reference and validity | Claim testing or certification outside its approved scope |
| Certification body | Register controlled certificate references, scope and state with independent verification | Treat an OUSIF page state as its own issued certificate |
| Insurer | Register simulated products, terms and relationships and review simulated material | Use a demonstration score for pricing, underwriting, liability or payment |
| Insurance broker | Maintain authorized partner relationships and document workflows | Rent, lend or transfer a licence |
| Financing/asset party | Maintain controlled ownership or partner records | Replace statutory registration, contracts or credit approval with platform registration |
| Regulator/auditor/reviewer | Inspect audit and export dossiers within authorization | Treat simulated screenshots as enforcement, certification or claims decisions |

## 2. Before starting

1. Open the deployed OUSIF console and enter **Insurance Platform**.
2. Confirm version `0.9.0-draft.0` and `simulation_only=true`.
3. On **Ecosystem Overview**, confirm `live_insurer_connection=false`, `automatic_pricing=false` and `automatic_underwriting=false`.
4. Confirm the workspace. The default demo tenant is `demo`; tenant data is isolated.
5. Use synthetic data only. Stop and contact the administrator if the version, module or boundaries are absent; do not bypass a gate.

Prepare a stable identifier, the responsible-operator ID (for example `DEMO-ADMIN`), a non-secret evidence reference, timezone-aware ISO 8601 timestamps, allowed enumerations and all referenced parent records. Never use an identity-card number or other sensitive identifier as a record ID.

## 3. First demonstration: all twelve import resources

Use `ousif-connector-core/packages/risk-reduction/examples/insurance/`. The files contain 18 synthetic rows: seven organizations and one row for each of the other eleven resources.

### 3.1 Import organizations

1. Open **Import Center** and set the responsible-operator ID to `DEMO-ADMIN`.
2. Select `organizations` and upload `organizations.csv`.
3. Review the content and select **Preview and validate**.
4. Only when the result is `VALIDATED` and the content is unchanged, select **Formally import validated content**.
5. Confirm `COMPLETED`, seven successes and zero failures.

The synthetic OEM, operator, supplier, maintainer, testing body, insurer and broker are all explicitly marked as non-real organizations.

### 3.2 Import the remaining resources in dependency order

| Order | Resource | File | Created object |
| --- | --- | --- | --- |
| 1 | `models` | `models.csv` | Synthetic UAV model `DEMO-MODEL-UAV` |
| 2 | `assets` | `assets.csv` | Asset `DEMO-ASSET-001` linked to simulated device `sim-dji-m30-01` |
| 3 | `component_models` | `component_models.csv` | Battery model `DEMO-BATTERY-MODEL` |
| 4 | `component_instances` | `component_instances.csv` | Battery instance `DEMO-BATTERY-001` |
| 5 | `operators` | `operators.csv` | Pseudonymous operator `DEMO-OP` |
| 6 | `credentials` | `credentials.csv` | Demonstration training record with `DECLARED` state |
| 7 | `observations` | `observations.csv` | Remote-control observation, health, battery and synthetic readings |
| 8 | `inspections` | `inspections.csv` | `CONDITIONAL` inspection with findings |
| 9 | `service_plans` | `service_plans.csv` | Service contract separate from an insurance policy |
| 10 | `insurance_products` | `insurance_products.csv` | Synthetic product draft with unverified filing state |
| 11 | `partner_links` | `partner_links.csv` | Private synthetic brokerage relationship |

Repeat preview, validation, import and readback for every resource. If asset import returns `DEVICE_NOT_FOUND`, register `sim-dji-m30-01` as a simulated device first or replace the CSV value with an existing simulated device ID. Never substitute a real device in an attempt to bypass simulation gates.

### 3.3 Interpret batch states

- `VALIDATED`: preview passed; business records have not yet been formally imported.
- `COMPLETED`: every row in the formal batch was stored.
- `PARTIAL`: some rows succeeded; inspect row errors and do not claim full success.
- `FAILED`: every row failed.
- `VALIDATION_FAILED`: preview errors were found and that preview did not write business records.

An existing ID causes a conflict. Do not repeatedly reuse the same ID for changed content. Correct the data, use non-conflicting new IDs and retain the batch audit trail.

## 4. OEM procedures

### 4.1 Register a model

Open **Assets and Components → OEM model database**. Enter model ID, OEM, model name, asset class and specification JSON. Specifications may contain synthetic mass, dimensions or firmware baseline, but never keys. Saving a model means that declared model data was stored, not that OUSIF certified the model.

### 4.2 Register an asset

Select an existing model and owner/operator organization, then enter asset ID and controlled serial reference. Link a registered connector device when the risk-reduction chain is required; leave it unlinked for asset-registry-only work.

Keep statutory unique product identification, real-name registration, vendor SN and OUSIF `asset_id` separate. Public examples use values such as `SYNTHETIC-SN-001`.

### 4.3 Register a service plan

Open **Maintenance and Service → Warranty / service plan / maintenance entitlements**. Select provider and plan type, and enter assets, validity, entitlements and document reference. Do not conflate `WARRANTY`, `EXTENDED_WARRANTY`, `SERVICE_CONTRACT`, `MAINTENANCE_PACKAGE` and `INSURANCE_POLICY`.

## 5. Component-supplier procedures

1. Register the component model, type, manufacturer, provenance and certification state. Use `UNKNOWN` when appropriate rather than an unsupported `CERTIFIED` label.
2. Register each instance with its model, serial reference and lot.
3. Work with the maintainer to record installation, removal, replacement, calibration or inspection. Link the asset, instance, actual action, operator, evidence and applicable work order.
4. Check state transitions: installation/replacement produces `IN_SERVICE`; removal produces `REMOVED`; calibration or inspection alone does not invent a service-state change.
5. Verify component history, calibration and completion evidence in the single-asset dossier.

## 6. Operator-organization procedures

### 6.1 Register a pseudonymous operator

Open **Runtime and Inspection → Operator registration**. Enter operator ID, organization, display alias, pseudonymous subject reference, role, privacy-notice reference, processing purpose and retention deadline.

`subject_ref` is a mapping key in a controlled identity system. Do not enter identity-card numbers, phone numbers, bank accounts or raw biometric data. Purpose and retention must be bounded.

### 6.2 Record a runtime observation

Select asset and operator; enter control mode, control-session ID, health, battery, readings JSON and evidence reference. Distinguish `AUTONOMOUS`, `MANUAL`, `REMOTE`, `SUPERVISED`, `MAINTENANCE` and `UNKNOWN`.

This stores a simulated observation, not real telemetry, and sends no command to a device. A live implementation must obtain authoritative source and timestamp data from an adapter or trusted operating platform.

### 6.3 Manage credentials

Register subject, credential type, issuer, validity, scope, evidence and verification state. Use `subject_type` to distinguish operator, organization, asset and component-model credentials. Expiry or scope mismatch requires authorized review, not a cosmetic state edit.

## 7. Maintenance-provider procedures

1. Create a work order with asset, provider, work type, diagnosis and evidence.
2. For component replacement, record the component action and link the work order before closure.
3. After actual work, select **Register simulated completion** on the work-order row. The demonstration records completer, completion report, calibration, residual disposition and synthetic completion evidence.
4. Repeating a completed order returns the existing record without changing its completion time.
5. `PENDING` or `FAILED` calibration is not completion. Use `REUSE`, `REPAIR`, `RECYCLE`, `DISPOSE` or `UNKNOWN` for residual disposition.

The simulated button proves only software execution. Real work requires actual service records, personnel, timestamps, calibration reports and acceptance evidence.

## 8. Testing and certification procedures

### 8.1 Register a report

Enter report ID, asset, organization, report type, standard references, result, findings, verification state and evidence. Separate multiple standard references with `|`.

Report `PASS`, `FAIL`, `CONDITIONAL` or `UNKNOWN` faithfully. `DECLARED` is a registered declaration. Only authorized personnel may mark `VERIFIED` after checking external evidence; that state still is not OUSIF certification.

### 8.2 Create a risk-reduction linkage

For a non-PASS report, select **Create linkage**. The response displays risk-event, demonstration-assessment and mitigation IDs. Repeating the same report returns the existing linkage without a duplicate mitigation.

A PASS report is rejected for automatic exception linkage. An asset without a connector-device link must complete onboarding first. Linkage neither dispatches device control nor determines insurance liability.

## 9. Insurer and broker procedures

### 9.1 Register a simulated product

Open **Insurance Collaboration → Product and terms versions**. Select insurer and optional broker; enter product code, name, coverage, terms version, validity and document reference.

The record retains `regulatory_filing_state=NOT_VERIFIED`, `automatic_pricing=false` and `automatic_underwriting=false`. `DRAFT`, `UNDER_REVIEW` and `PILOT_AUTHORIZED` are internal review states, not evidence of regulatory filing or authorization for public sale.

### 9.2 Register a partner link

Enter both organizations, relation type, controlled agreement reference and validity. Publicity defaults to `PRIVATE`. `PUBLIC_APPROVED` requires separate content review and disclosure authorization. Unsigned agreements, prospects, pricing and meeting discussions do not belong in the public community.

### 9.3 Run the existing simulated policy and claim-evidence chain

After Sections 3 and 8, use:

- Simulated provider `SIM-INSURER-01`.
- Event `risk_DEMO-INSPECTION-001`.
- Device `sim-dji-m30-01`.
- Claim-material operator `DEMO-OP`.
- Covered event type `DEVICE_FAULT`.
- A policy validity window covering the inspection event time.

In **Risk and Insurance**, register the simulated policy, run the coverage precheck, create claim material and simulate submission. Expected states are `SIMULATED_UNVERIFIED`, `ELIGIBLE_FOR_REVIEW` or `NOT_ELIGIBLE`, and `PENDING_INSURER_REVIEW`.

`RECEIVED_SIMULATED` is not live insurer acceptance. `PENDING_HUMAN_REVIEW` is not approval, denial or payment. Before live integration, the insurer must provide formal identity, authorization, field/terms mappings, evidence preservation and audit requirements.

## 10. Administrator deployment and recovery

1. Verify compatible core, risk-library, console and protocol versions; require tests and package checks to pass.
2. Back up the `ousif-lab_ousif-data` volume and Nginx configuration; retain the previous release directory and image.
3. Publish into a new directory, preflight on port `18081`, and do not upload a development test database.
4. Check `/healthz`, `/system`, adapters, insurance catalog and `/bootstrap`.
5. Run the synthetic organization → asset → inspection → risk linkage → maintenance → service → simulated insurance-material chain.
6. Restart the container and read back the same asset and import batch.
7. Inspect browser console, network requests and screenshots before switching the formal entry point.
8. For rollback, stop the new version and restore the previous container and configuration. Back up before data migration or rollback; never force-overwrite another environment.

## 11. Export and review a single-asset dossier

1. Open **Assets and Components → Single-asset dossier**.
2. Select the asset and verify model, owner, components, component actions, runtime, inspections, maintenance, service plans, risk events and simulated policies.
3. Select **Export JSON**.
4. Review record IDs, responsible actors, time, standard/terms versions, evidence references and states—not just counts.
5. Manage the export according to data classification and retention; repeat redaction and publication review before disclosure.

## 12. Troubleshooting

| Symptom | Cause and action |
| --- | --- |
| Repeated loading or HTTP 429 | Reduce refreshes and wait; use aggregated `/bootstrap` rather than weakening rate limits |
| Model cannot be saved | Confirm that the OEM organization exists with role `OEM` |
| Asset cannot be saved | Check model, owner/operator and any linked connector device |
| Credential cannot be saved | Check subject type/ID, validity and required evidence/scope |
| Observation cannot be saved | Check asset/operator, battery 0–100 and readings as a JSON object |
| Risk linkage is unavailable | PASS does not auto-create an exception; non-PASS also requires a registered connector-device link |
| Formal import is disabled | Preview must pass and the selected content must remain unchanged |
| Import is PARTIAL | Some rows succeeded; correct row errors and do not report full success |
| Product is NOT_VERIFIED | This is an intentional boundary; never bypass it by renaming or editing frontend text |

## 13. Participant acceptance checklist

| Item | Pass condition |
| --- | --- |
| Version and boundaries | Versions match; simulation, no live insurer and no automated insurance decisions are visible |
| Organizations and authorization | Roles, responsible actors, agreements and publicity states are accurate; no unlicensed or rented-licence arrangement |
| OEM and component databases | Models, instances, assets, components and component actions are readable in the dossier |
| Runtime and operators | Pseudonymization, purpose, notice, retention, control mode, session and evidence are complete |
| Inspection and risk reduction | A non-PASS report produces one idempotent linkage; PASS is blocked |
| Maintenance and residual value | Work order, actual completer, calibration, completion evidence and disposition are traceable |
| Service/insurance separation | Service plans, products, simulated policies and claim material do not impersonate each other |
| Import | Preview precedes write; row outcomes and PARTIAL are explicit |
| Persistence and recovery | The target environment returns identical records after restart; backup and rollback work |
| Publication review | No secrets, unauthorized partners, real policies, false certification or live-device claims |

Passing this checklist establishes simulated functional acceptance only. It is not production, regulatory, certification, insurance or physical-device acceptance.
