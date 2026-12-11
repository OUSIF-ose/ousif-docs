# OUSIF insurance platform: architecture, databases and deployment

| Item | Content |
| --- | --- |
| Engineering versions | Connector / console / protocol `0.9.0-draft.0`; risk-reduction and insurance module `0.2.0-draft.0` |
| Status | Runnable simulated-integration draft |
| Proposed and coordinated by | USYS Research, Shenzhen |
| Updated | 2026-12-09 |

[阅读完整中文版](INSURANCE_PLATFORM.md)

The Chinese document is the working source of truth; both language versions are updated together.

> This release has no live insurer connection; the only existing simulated provider is `SIM-INSURER-01`, and the database has 16 projection tables. It does not automatically determine premiums, underwriting, coverage liability or payment, issue testing/certification results, or control physical devices. Public environments may contain synthetic data only.

## 1. Position and layers

The insurance platform is a data and collaboration layer above the OUSIF connector rather than a separate business silo. It adds:

1. **Ecosystem and asset registry:** participating organizations, OEM models, asset instances, component models, component instances and pseudonymous operators.
2. **Lifecycle evidence:** runtime observations, control responsibility, inspection reports, credentials, installation/removal/replacement, calibration, maintenance work orders and residual disposition.
3. **Service and insurance collaboration:** service plans, maintenance entitlements, product terms, partner links, simulated policies, coverage prechecks and claim-evidence packages.
4. **Risk-reduction linkage:** eligible non-PASS inspections reuse the existing RiskEvent, demonstration RiskAssessment and Mitigation instead of introducing a conflicting risk model.

Northbound integration serves task systems, operating platforms and participant workspaces. Southbound integration reuses device registration, Device Profiles, adapters, authorization, control sessions and audit. CR-012 topics, CR-014 Profile gates and CR-015 authorization/offline boundaries remain unchanged.

## 2. Code and runtime components

| Repository / module | Responsibility |
| --- | --- |
| `ousif-connector-core/packages/risk-reduction/src/index.js` | Existing risk events, demonstration assessment, mitigation, simulated policies, coverage prechecks and claim-evidence packages |
| `ousif-connector-core/packages/risk-reduction/src/insurance-platform.js` | Domain service for organizations, assets, components, operators, observations, inspections, maintenance, service plans, products, partnerships, imports and risk linkage |
| `ousif-connector-core/packages/risk-reduction/examples/insurance/` | Twelve synthetic UTF-8 CSV examples, a machine-readable `manifest.json` and bilingual instructions |
| `ousif-connector-core/packages/core/src/insurance-store.js` | Sixteen normalized SQL projection tables, tenant-scoped keys, foreign keys, indexes, counts and record projection |
| `ousif-connector-core/packages/core/src/store.js` | Authoritative records and projections in the same transaction; JSON snapshots and projection reconstruction after recovery |
| `ousif-connector-core/packages/core/src/risk-runtime.js` | Loads `@ousif/risk-reduction` through npm workspaces, with explicit failure when the insurance module is absent |
| `ousif-connector-core/packages/core/src/server.js` | Explicit HTTP routes, aggregated bootstrap, rate limits, security headers and static console hosting |
| `ousif-connector-core/apps/console/src/InsurancePlatform.tsx` | Six workspaces, real API writes, two-stage CSV import, asset-dossier export and visible responsible-operator ID |
| `ousif-protocol-spec/openapi.yaml` | 65 paths and 89 operations, including 23 insurance-platform paths and 37 operations |
| `ousif-protocol-spec/schemas/insurance-platform.schema.json` | Required fields, enumerations, date-time values, import limits and safety notes |
| `ousif-connector-core/Dockerfile`, `ousif-connector-core/deploy/` | Image build from the same repository, dual-environment Compose, Nginx path and rollback baseline |

`RiskRuntime` loads both `RiskReductionService` and `InsurancePlatformService`. Development and images both resolve `@ousif/risk-reduction` through npm workspaces and use the same code; a missing `insurance-platform.js` or service-class export fails at start-up.

## 3. Database design

### 3.1 Authoritative records and projections

`domain_records` stores complete versioned JSON records. Sixteen insurance tables provide normalized query projections. Each write stores the full record and its projection in one Store transaction; snapshot recovery rebuilds the projections.

Where file-backed SQLite is available, the service uses a real SQLite database. `json-snapshot` uses in-memory SQL plus a JSON snapshot and is limited to single-node simulated integration. It does not provide multi-replica consistency, disaster recovery or high-concurrency transaction guarantees. Production deployment requires a validated production store, formal identity and tenant-level authorization.

### 3.2 Sixteen projection tables

| Group | Table | Principal relationships |
| --- | --- | --- |
| Participants | `insurance_organizations` | Role, legal/display names, registration reference, regions, status and publicity approval |
| OEM catalog | `insurance_models` | OEM, asset class, model name and specifications |
| Assets | `insurance_assets` | Model, connector device, owner/operator, serial reference and lifecycle state |
| Components | `insurance_components` | Component type, model, manufacturer, provenance and certification state |
| Component instances | `insurance_component_instances` | Component model, serial and lot references, status |
| Component history | `insurance_installations` | Asset, instance, work order, action, operator, calibration and evidence |
| Operators | `insurance_operators` | Pseudonymous subject, organization, role, purpose, notice and retention deadline |
| Credentials | `insurance_credentials` | Subject, issuer, scope, validity, verification and evidence |
| Runtime | `insurance_observations` | Asset, operator, control mode/session, health, battery and readings |
| Inspections | `insurance_inspections` | Asset, organization, type, standards, result, findings, validity and verification |
| Maintenance | `insurance_maintenance` | Asset, provider, work type, state, diagnosis, completion, calibration and residual disposition |
| Service | `insurance_service_plans` | Provider, plan type, asset set, entitlements, validity and document reference |
| Products | `insurance_products` | Insurer, broker, terms, coverage, validity and review state |
| Partnerships | `insurance_partner_links` | Parties, relation, agreement, validity, verification and publicity |
| Imports | `insurance_import_batches` | Resource, dry-run flag, counts, row-level outcomes and operator |
| Interventions | `insurance_interventions` | Inspection, asset, risk event, assessment, mitigation and operator |

Every projection has a `(tenant_id, entity_id)` primary key, and foreign keys reference parent records in the same tenant. An organization has one primary role; multi-role business relationships are expressed through explicit partner links. Business records carry simulated evidence types or `simulation=true`.

### 3.3 Single-asset dossier

`GET /insurance/platform/assets/{asset}/dossier` combines the asset, model, owner, related component instances, component history, operator IDs, observations, inspections, maintenance, service plans, existing risk events and simulated policies. The console downloads this view as JSON. It is not an insurance certificate or certification document.

## 4. API and two-stage import

All platform routes use:

```text
/connector/v1/{tenant}/insurance/platform
```

Key endpoints include:

- `GET /bootstrap`, which returns the catalog, overview, every platform collection, existing simulated policies and providers in one request.
- `GET /catalog` and `GET /overview` for enumerations, boundaries, counts and projection status.
- `GET|POST` collection endpoints for organizations, models, assets, components, component instances, operators, credentials, observations, inspections, maintenance, service plans, products and partner links.
- `POST /component-actions`, `POST /maintenance/{workorder}/complete` and `POST /inspections/{inspection}/risk-link`.
- `GET /installations`, `GET /interventions`, `GET|POST /imports` and `GET /assets/{asset}/dossier`.

Import resources are `organizations`, `models`, `assets`, `component_models`, `component_instances`, `operators`, `credentials`, `observations`, `inspections`, `service_plans`, `insurance_products` and `partner_links`. Each batch contains 1–500 rows; the console limits files to 1 MB.

1. `dry_run=true` validates fields and references without writing business records and stores a `VALIDATED` or `VALIDATION_FAILED` preview batch.
2. The console permits formal import only when the exact normalized content is unchanged and the preview is `VALIDATED`.
3. `dry_run=false` writes row by row and returns `COMPLETED`, `PARTIAL` or `FAILED`. Partial success is never reported as complete. Correct errors and retry with non-conflicting new IDs.

## 5. Risk-reduction linkage

Only a non-PASS inspection whose asset is linked to a registered connector device can trigger the linkage:

```text
Inspection report
  → existing RiskEvent (device + operator + evidence)
  → OUSIF-DEMO-RISK@1.0.0 demonstration assessment
  → existing Mitigation (responsible operator + due date)
  → InsuranceIntervention (all correlated IDs)
```

Repeating the same inspection returns the existing `intervention_{inspection_id}` without creating another mitigation. PASS reports do not automatically create an exception. An unlinked asset must complete connector onboarding first. `automatic_device_control=false` and `coverage_determined=false`; linkage neither controls a device nor determines coverage.

## 6. Local build

Node.js 24 or later is required. The core, risk library, adapters, console and deployment manifests are all in `ousif-connector-core`; protocol validation also needs `ousif-protocol-spec` beside it.

```bash
cd ousif-connector-core && npm ci && npm test && npm run test:adapters
npm run console:install && npm run console:lint && npm run console:build
docker build -t ousif-connector:0.9.0-draft.0 .
cd ../ousif-protocol-spec && npm ci && npm test
```

The console inside the image is built with `VITE_BASE=/ousif-lab/`. Protocol validation requires the sibling connector repository for actual-route comparison; CI explicitly checks out the reviewed connector mainline.

For the complete local preview:

```bash
cd ousif-connector-core/apps/console
npm run dev -- --host 0.0.0.0 --port 7100
```

## 7. Tencent Cloud and NAS deployment convention

Target release directories:

```text
Tencent Cloud: /opt/ousif-connector/releases/0.9.0-draft.0/
NAS: /volume1/docker/ousif-connector/releases/0.9.0-draft.0/
```

Back up the existing `ousif-lab_ousif-data` volume and retain the `0.8.0-draft.0` release and image. Preflight the new release on independent port `18081` before switching the formal project. Never upload the development machine's multi-run test database. Both environments use the same build context and image SHA-256.

Public entry-point conventions:

- Tencent Cloud: `http://43.136.64.97/ousif-lab/`
- NAS public mapping: `http://usys.fun:5000/ousif-lab/`
- NAS LAN: retain the existing address and port; do not expose an unprotected LAN service to the public Internet.

Containers fix `OUSIF_ALLOW_LIVE=false`. Existing sites, other Nginx server blocks and unrelated business data must not be overwritten. An environment is recorded as accepted only after health checks, a real-browser business workflow, post-restart readback and screenshots have completed in that environment.

## 8. Security and compliance checklist

- Deploy formal identity, tenant-level authorization, suitable API credentials and TLS. A global API key is not a complete account and permission system.
- Never place passwords, tokens, private keys, identity-card numbers, financial accounts or unnecessary precise trajectories in events, CSV, evidence references or logs.
- Use pseudonymous operators with purpose, notice and retention deadline; provide human review for automated outputs.
- Review the relationship and its public disclosure separately. Frontend labels must not masquerade as external `DECLARED`, `VERIFIED` or `PUBLIC_APPROVED` facts.
- Simulated products retain `regulatory_filing_state=NOT_VERIFIED`, `automatic_pricing=false` and `automatic_underwriting=false`. A separately authorized institution and an upgraded implementation are required for any real process.
- Real application, underwriting, claims, testing, certification and physical-device control require independent professional interfaces, contracts, security controls and on-site acceptance; none is conferred by this simulated release.

See `INSURANCE_PARTICIPANT_GUIDE.en.md` for role-based procedures, `standards/insurance/` for standards candidates and `INSURANCE_RESEARCH_2026-12-09.en.md` for sourced research.
