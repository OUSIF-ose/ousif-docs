# ADR-0002: Describe Device Capabilities with Cluster Definition Files; Vendor Capabilities Go into Extension Packs

> This is the full English translation of [`ADR-0002_CAPABILITY_CLUSTERS.md`](ADR-0002_CAPABILITY_CLUSTERS.md). The Chinese document is the working source of truth; both language versions must be updated in the same change.
>
> Status: accepted
>
> Date: 2026-12-30
>
> Scope: how the interface specification, the reference implementation and the conformance suite express what a device can do
>
> Checked against: specification v0.10.0, reference implementation main at 4c6ea04, 2027 standards drafts V0.1 (meeting-review drafts)

## 1. Context

Specification v0.10.0 and the reference implementation use one fixed list for the actions a device can perform:

- The list has 21 action names. It is an enumeration in the Device Profile Schema, and `capabilities` allows no additional fields. A Profile in which a vendor declares an action outside the list fails validation.
- The parameters of an action are not defined: the `payload` of a dispatch request only has to be an object. In the demonstration scenarios of the reference implementation, `delivery.start` takes `order_ref` for one device and `handoff_ref` for another, and a work area is written in three ways: `zone`, `work_zone` and `work_zone_id`. A northbound platform has to know which adapter sits behind a device before it knows how to fill in the parameters.
- The complete list is written out in 7 files: 2 in the specification (the Profile Schema and the OpenAPI document) and 5 in the reference implementation (3 in the core, 1 in the console, and the copy of the Schema in the edge agent package). The authorization, teleoperation and demonstration modules of the core, and every adapter, refer to part of it by name as well.
- Which actions a role may use, three demonstration scenarios and one demonstration programme are written in the core code of the reference implementation. A new scenario means changing the core.
- "Which vendor interface a standard action maps to" exists twice: in the binding file (`*.binding.json`) and in a table in the adapter code. The code table is the one used at run time; the binding file is only checked by `ousif-edge check`.

Existing documents already describe capabilities with a different model:

- The 2027 standards drafts define a capability cluster as "a versioned collection of commands, properties and events organized around a common capability" and specify 12 common clusters, C-01 to C-12. The drafts require that published Profiles are frozen and new capabilities use a new version or an extension pack (OUSIF-0-REQ-004); that a change to a cluster or a field updates the Schema, the prose, the reference implementation and the tests together (OUSIF-2.1-REQ-007); and that the mapping of an adapter is bound to the vendor protocol version, the device model and the firmware, and is versioned semantically (OUSIF-ADP-REQ-002, OUSIF-ADP-REQ-003). The 16 requirements of the drafts OUSIF-2.1 and OUSIF-2.2 all name a "Cluster Schema" as verification evidence; the specification repository has no such file today.
- In the Protobuf definition of the specification, a capability consists of a cluster, a cluster version, a name, a requirement level, a condition, an evidence reference and a status. The name is not limited to a list.
- `cluster` and `cluster_version` are mandatory fields of the message envelope. The reference implementation fills them in from the prefix of the action name: C-04 for names that start with `safety.`, C-05 for all others, always with version 1.0.0.

Read-only access already works without changing the connector for each vendor: the edge agent reports the common state fields, vendor-specific states carry the vendor prefix, and the connector receives them through one generic read-only adapter. There is no counterpart for the control direction yet.

Control of physical devices is not implemented: the connector answers task and lease requests for a physical device with 409; the device onboarding manual marks stage 2 (stationary actions) and every later stage as not possible; and the four existing adapters only produce simulated messages and call no vendor interface.

On 2026-12-30 these facts were checked while discussing whether three practices of MCP can be reused (self-described tools, automatic discovery and standardized invocation). This document records the conclusion.

## 2. Decision

What a device can do is described with cluster definition files. Standard clusters are defined by the specification; capabilities that belong to a vendor or a scenario owner use the same file format and form an extension pack. A "command" below is what the present Profile and code call an "action".

1. **Cluster definition files are the single source.** The specification repository provides one machine-readable definition file for each cluster, with the cluster identifier, the version, and every command, property and event of the cluster. The action list in the OpenAPI document, the reference implementation, the console and the edge agent package read or generate from these files and no longer keep a copy of their own.
2. **Every command carries its own description.** It includes the name, a summary, the parameter format, the result format, the control class, the preconditions, the requirement level, the version in which the command first appeared, and whether it is deprecated. Parameter and result formats use JSON Schema (Draft 2020-12), as the Device Profile does. A request with an undeclared parameter is rejected.
3. **There are three control classes, and the connector acts on the class, not on the command name.** Read: no lease needed. Control: the device gate must be ready, and an authorization and a valid lease are required. Stop: does not wait for an ordinary lease or a business approval. The requirements of the three classes come from the draft requirements OUSIF-1.2-REQ-001 and OUSIF-1.2-REQ-008. Dispatch in the reference implementation already treats gate and lease in these three ways, with hard-coded tables of names, and does not check authorization records at dispatch yet; from now on the class is a field of the command description.
4. **Capabilities have two tiers.** Standard clusters (the common clusters C-01 to C-12 and the scenario clusters defined by the scenario volumes) are maintained in the specification repository and change through change requests; a northbound platform that depends only on this tier works across vendors. Extension packs are published by a vendor or a scenario owner in the same format. Their cluster identifiers and command names carry the prefix of their owner, must not repeat a standard name and must not override a standard command. A command of an extension pack that several parties have implemented can become a standard command through a change request.
5. **Extension packs are not callable by default.** A device that declares an extension command cannot receive it yet. Three conditions must hold: the extension pack file has passed the format check and is registered; after the same review as for a candidate adapter (OUSIF-ADP-REQ-005), the tenant administrator has enabled it for the device model; and the adapter has a binding for that model and that firmware. Every command has an evidence level for each model, using the three levels of the device catalog: DECLARED, SIMULATED and DEVICE_VERIFIED.
6. **The Profile declares clusters.** A new Profile version adds an optional declaration of clusters: which clusters are implemented, their versions, and which of their commands. A Profile does not declare its own evidence level; the review records of item 5 determine it. The existing `capabilities.actions` stays; when both are filled in, they must agree. Published Profile versions do not change.
7. **The binding file is the mapping that the adapter uses at run time.** There is one for each model and each firmware version. It states, for every command, the vendor interface, the conversion of parameters, the preconditions, the effect and the result codes, and it is versioned semantically. The adapter reads it and no longer keeps a table of its own in code; what data cannot express (connections, state machines, safety checks) stays in code. The digest of the binding file becomes part of the digest that an authorization is bound to, so that a changed binding invalidates existing authorizations.
8. **Northbound platforms can query capabilities.** The connector provides a query interface that returns the commands a device can receive at the moment, with the description, the control class, the version and the evidence level of each. Tasks are matched to devices by cluster, command and version.
9. **Scenarios and roles are data.** Which commands a role may use and which steps a scenario consists of move from the core code into data files.
10. **AI does not control devices directly.** AI may read state, query capabilities and produce candidate mappings and task plans (OUSIF-0-REQ-007). An interface for AI, for example the connector wrapped as an MCP Server, exposes only read commands and plan generation; execution requires an authorization by a person and a lease.
11. **Versions and deprecation.** Clusters are versioned semantically. A new optional command or optional parameter raises the minor version. A changed meaning or a removal raises the major version; the old and the new major version exist side by side, and the old one states that it is deprecated and when it ends.

## 3. What this decision does not change

- Physical devices stay read-only until a model has passed the safety review of stage 2. This decision opens no control of physical devices.
- The local safety functions of the device and a person taking over on site come first. A software stop is not a hardware emergency stop.
- The specification, the reference implementation and the conformance suite use the same version number.
- The text of the 2027 standards drafts is decided by the standards working group. This decision binds only the open-source specification, reference implementation and conformance suite, and does not change the drafts.

## 4. Rationale

- This puts the model that the standards drafts and the Protobuf definition already have into the JSON contracts and the code that are actually in use. It is not a second model.
- Only when parameters have one format can a northbound platform stop caring which adapter sits behind a device.
- When a vendor upgrades its firmware, the binding file changes, and an extension pack is added if there are new functions. The specification and the core of the connector need no release for each vendor. A command that the new firmware removed no longer appears in its declaration and is rejected before dispatch; a command whose meaning changed uses a new version. In the reference implementation an authorization is bound to the Profile digest, the adapter and the capability list, so a change to any of them invalidates existing authorizations (simulated authorizations for now).
- The code that controls physical devices has not been written yet, so settling the format now causes no rework.
- Read-only access has already shown that this division of work is workable: a common field table, vendor prefixes and one generic adapter.

## 5. Alternatives considered

- **Keep the fixed list and add what is missing.** Every new action or scenario changes the specification and the core and needs a release, and parameters remain undefined.
- **Only add parameter formats to the 21 existing actions.** This solves the parameter problem, but new vendor functions still have no way in. It is the first step of this decision, not its end.
- **Open everything and let AI call devices from the descriptions.** Ordinary northbound software cannot understand an unknown capability, and it contradicts the rule that AI does not control devices directly.
- **Use MCP itself as the device interface.** OUSIF already has its own envelope, command transaction and lease, so there is no need to replace the protocol. What is reused are three practices: self-description, automatic discovery and standardized invocation.

## 6. Consequences

- The specification gains the format of cluster definition files and the first files, the Profile gets a new version, and the action list of the OpenAPI document is generated from the definition files.
- The core of the reference implementation decides by description instead of by name, the adapters read binding files, and the console reads the definitions.
- The conformance suite needs new cases: the format of definition files, rejection of undeclared parameters, rejection of extension commands that are not enabled, and the gate of each of the three control classes.
- There is more to review. Every extension pack and every binding needs a reviewer, and people still have to define what a command means. One example is `safety.stop`: the binding of the D1 Ultra maps it to damping followed by lying down slowly, and the binding of the Lingxi X2 states that there is no equivalent interface. A description format can record such a difference; it cannot remove it.
- Every model still needs an adapter.
- Compatibility: every change is additive. Profiles and clients written for v0.10.0 remain valid. New parameter validation for existing actions first gives a warning only and becomes a rejection after at least one release.
- Out of scope: collecting and cross-checking the results of tasks that involve several devices. The simulation of the reference implementation already has coordination domains (2 to 16 devices, roles, a work area, and rejection of the whole execution when any member fails its check); collecting and cross-checking results does not exist yet. It belongs to stage 4 (scenario) and gets an ADR of its own at that time. Understanding natural language is the task of the northbound platform; the connector accepts structured commands only.

## 7. Order of work

No step has a date.

1. This decision and the change request in the specification repository. No code changes.
2. After the read-only tests with physical devices of 0.11.0: the format of definition files and the first files; parameter and result formats first for the commands that stage 2 needs; binding files read at run time.
3. While the control code of stage 2 is written: generic dispatch, the capability query interface, and registration and enabling of extension packs.
4. Stage 4: tasks with several devices, with an ADR of its own. An interface for AI comes after that.

## 8. Related issues and pull requests

- Change request for the specification: [ousif-protocol-spec#15](https://github.com/OUSIF-ose/ousif-protocol-spec/issues/15)
- Read-only tests with physical devices: [ousif-connector-core#25](https://github.com/OUSIF-ose/ousif-connector-core/issues/25), [ousif-connector-core#26](https://github.com/OUSIF-ose/ousif-connector-core/issues/26)
- Source documents: [Device Profile Schema](https://github.com/OUSIF-ose/ousif-protocol-spec/blob/v0.10.0/schemas/device-profile.schema.json), [Protobuf definition](https://github.com/OUSIF-ose/ousif-protocol-spec/blob/v0.10.0/ousif/v1/ousif_v1.proto), [OUSIF-0](../standards/2027/OUSIF-0.en.md), [OUSIF-1.2](../standards/2027/OUSIF-1.2.en.md), [OUSIF-2.1](../standards/2027/OUSIF-2.1.en.md), [OUSIF-ADP](../standards/2027/OUSIF-ADP.md) (Chinese), [the stage table of the device onboarding manual](../devices/README.en.md)
