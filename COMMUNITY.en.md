# OUSIF Community Governance

> Version: V1.1 · 2026-12-04
>
> License: documentation under CC BY 4.0; code is governed by each repository's LICENSE
>
> This is the full English translation of [`COMMUNITY.md`](COMMUNITY.md). The Chinese document is the working source of truth; both language versions must be updated in the same change.

## 1. Community objectives

OUSIF builds a technical and industrial community around an open interface standards framework for unmanned systems. Through public contracts, open-source reference implementations, adapters and conformance testing, it connects heterogeneous devices with business platforms in verifiable ways. The community supports collaboration in physical AI and all-space unmanned systems, but does not replace device operating systems, business operations or statutory regulation.

## 2. Technical organization and decisions

Planned bodies include a council, technical committee, topic SIGs, operations, and legal and compliance mechanisms. Specific members, roles, terms and voting rights are subject to formal publication. Until then, a proposed list must not be presented as an established governance fact.

Technical changes are classified as editorial revisions, backward-compatible changes, breaking changes and urgent security fixes. Breaking changes to protocol semantics, command states, safety rules, topics or profiles require a change request, impact analysis, migration plan and test evidence. Decisions should preferably be archived in public issues and pull requests.

## 3. Dual platforms and versions

GitHub `OUSIF-ose` is the international collaboration site, and Gitee `ousif` is the domestic mirror. Code is synchronized only through non-force pushes. Divergence is handled manually while preserving both histories; domestic contributions are never directly overwritten.

Every release should identify the versions of the specification, reference implementation and test suite. The current `.proto` file is the semantic baseline, while OpenAPI and AsyncAPI describe the corresponding interfaces. Automatic prose generation, cross-language binding publication and a complete certification pipeline are still being developed; target mechanisms must not be presented as fully implemented.

## 4. Licensing, trademarks and commercial boundaries

Code defaults to Apache-2.0 and documentation to CC BY 4.0. Contributors must ensure that submitted content has a clear origin and authorization. Lightweight contributions may use DCO; contributions requiring a CLA follow the process published by the relevant repository.

Rules for OUSIF trademarks, compatibility marks, training, hosting and certification must be published separately. Sponsorship and commercial partnerships must not purchase technical conclusions, and commercial operations remain separate from community technical decisions. Any proposed fee or certification arrangement is not an active commitment.

## 5. Safety and real devices

Report security vulnerabilities privately through the [security policy](https://github.com/OUSIF-ose/.github/blob/main/SECURITY.md). Never control another party's devices, access another party's data or interrupt services to test a vulnerability.

Before real-device integration, complete authorization, interface and firmware version registration, exception recovery, local safety and on-site validation. Device-local emergency stop, obstacle avoidance, interlocks and minimum-risk handling must not depend on platform connectivity. AI may support recommendations, mappings and testing, but must not bypass human review to control devices.

## 6. Participation

Start with documentation, samples, tests or simulated adapters, and submit clear, reproducible pull requests. Maintainers review evidence, compatibility and safety. The community welcomes different technical approaches, provided that assumptions, limitations and validation scope are stated accurately.

Primary site: https://github.com/OUSIF-ose

Mirror: https://gitee.com/ousif
