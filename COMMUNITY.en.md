# OUSIF Community Governance

> Version: V1.2 · 2026-12-05
>
> License: documentation under CC BY 4.0; code is governed by each repository's LICENSE
>
> This is the full English translation of [`COMMUNITY.md`](COMMUNITY.md). The Chinese document is the working source of truth; both language versions must be updated in the same change.

## 1. Community objectives

OUSIF builds a technical and industrial community around the open unmanned-system interface standards framework. Two names share one source of truth: **Open Unmanned Systems Interconnection Framework** addresses system and scenario interconnection, while **Open Unmanned Systems Interface Framework** addresses product-interface standardization. The organization is the Open Unmanned Systems Interface Forum.

Through public contracts, open-source reference implementations, adapters and conformance testing, the community connects heterogeneous devices with business platforms in verifiable ways. Its architecture comprises the OUSIF protocol system as the unified rule core; standards families and open-source implementations as the two carriers; the instruction pool, function pool and coordination center as the three runtime foundations; and four independently operable systems for the instruction pool, collaboration center, risk reduction and the open-source community ecosystem. The community supports collaboration in physical AI and all-space unmanned systems, but does not replace device operating systems, business operations or statutory regulation.

The community follows a three-helix relationship among the standards organization, the open-source community and the commercial ecosystem. The standards organization defines the rules, the community turns them into executable and testable implementations, and commercial activities support sustainable operation without compromising technical neutrality.

## 2. Technical organization and decisions

The blueprint proposes four governance layers: a council, a technical committee, an operations committee, and a legal and compliance committee. The technical committee includes six SIGs for protocols, adapters, security, scenarios, simulation and risk reduction. On the standards side, a TSG and four WGs for core protocols, security, applications, and testing/certification are proposed, with issues flowing between standards and community work. Specific members, roles, terms and voting rights are subject to formal publication. Until then, proposed names and responsibilities must not be presented as established governance facts.

Technical changes are classified as editorial revisions, backward-compatible changes, breaking changes and urgent security fixes. Breaking changes to protocol semantics, command states, safety rules, topics or profiles require a change request, impact analysis, migration plan and test evidence. The blueprint proposes 72-hour lazy consensus for ordinary proposals and a two-thirds affirmative vote for major architecture changes. These procedures apply after the charter takes effect; decisions should preferably be archived in public issues and pull requests.

The contributor path is User→Contributor→Committer→PMC member. Nomination, permissions and review criteria must be public. Sponsorship or commercial partnerships must not directly purchase merge rights, standards conclusions or certification results.

## 3. Dual platforms and versions

GitHub `OUSIF-ose` is the actual international collaboration site, and Gitee `ousif` is the domestic mirror. Other GitHub organization names appearing in earlier blueprint wording are no longer used as link targets. Code is synchronized only through non-force pushes. Divergence is handled manually while preserving both histories; domestic contributions are never directly overwritten.

There are 5 active repositories: `ousif-connector-core`, `ousif-protocol-spec`, `ousif-conformance-suite`, `ousif-docs` and the community configuration repository `.github`. The other 12 repositories are archived; their content was moved into the active ones or is kept for reference. Every release should identify the versions of the specification, reference implementation and test suite. The current `.proto` file is the semantic baseline, while OpenAPI and AsyncAPI describe the corresponding interfaces. Automatic prose generation, cross-language binding publication and a complete certification pipeline are still being developed; target mechanisms must not be presented as fully implemented. Planned dates for code, standards and events are recorded separately, while actual completion is supported by release, submission or meeting evidence.

## 4. Licensing, trademarks and commercial boundaries

Code defaults to Apache-2.0 and documentation to CC BY 4.0. Contributors must ensure that submitted content has a clear origin and authorization. Lightweight contributions may use DCO; contributions requiring a CLA follow the process published by the relevant repository. Essential-patent disclosures and FRAND declarations follow the standards-governance process.

Rules for OUSIF trademarks, compatibility marks, training, hosting and certification must be published separately. Sponsorship and commercial partnerships must not purchase technical conclusions, and commercial operations remain separate from community technical decisions. Any proposed fee, donor benefit or certification arrangement is not an active commitment.

## 5. Safety and real devices

Report security vulnerabilities privately through the [security policy](https://github.com/OUSIF-ose/.github/blob/main/SECURITY.md). Never control another party's devices, access another party's data or interrupt services to test a vulnerability.

Before real-device integration, complete authorization, interface and firmware version registration, exception recovery, local safety and on-site validation. Device-local emergency stop, obstacle avoidance, interlocks and minimum-risk handling must not depend on platform connectivity. An independent safety plane may reject business and control commands. AI may support protocol understanding, mapping suggestions, stub generation and testing, but must not bypass human review to control devices.

## 6. Participation

Start with documentation, samples, tests or simulated adapters, and submit clear, reproducible pull requests. Maintainers review evidence, compatibility and safety. The community welcomes different technical approaches, provided that assumptions, limitations and validation scope are stated accurately.

Public documentation is maintained as a Chinese source, a complete English version, reciprocal links and automated checks of key semantics. User-interface internationalization requires separate acceptance; an English summary is not represented as a full translation. Monthly technical talks, meetups, adapter hackathons and the OUSIF developer conference are governed by formal notices and traceable progress reports.

Primary site: https://github.com/OUSIF-ose

Mirror: https://gitee.com/ousif
