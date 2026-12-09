# OUSIF research record: insurance collaboration, testing, certification and lifecycle service

| Item | Content |
| --- | --- |
| Document ID | OUSIF-RES-INS-2026-12-09 |
| Version | V1.0 — public research record |
| Proposed and coordinated by | USYS Research, Shenzhen |
| Research date | 2026-12-09 |
| Scope | Connector platform, risk-reduction library, OEM/component databases, testing, certification and insurance-collaboration drafts |

[阅读中文版](INSURANCE_RESEARCH_2026-12-09.md)

The Chinese document is the working source of truth; both language versions are updated together.

> This record uses public regulatory, standards, vendor and insurance-service material. Meeting material was used only to identify requirements, not as evidence of public facts, premiums, partnerships or insurance decisions. This is not legal, actuarial, certification or underwriting advice.

## 1. Findings

1. The insurance platform is a **data and collaboration layer above the connector platform**. It does not sell insurance, calculate premiums, underwrite, determine coverage or pay claims automatically.
2. OEM model, asset-instance, component-model and component-instance records are separate databases. Installation, removal, replacement, calibration and maintenance work orders provide their relationship history.
3. Warranty, extended warranty, service contracts, maintenance entitlements and insurance policies are different objects. A repair entitlement is not insurance coverage; a policy does not remove product responsibilities or safety duties.
4. Inspection reports, qualifications, certification and insurance material require issuer, scope, standards, validity, evidence references and verification state. A platform declaration is not independent verification, and testing does not determine accident liability.
5. The transferable lessons from Apple, DJI and Huawei are asset eligibility, parts provenance, authorized service, entitlement boundaries, privacy isolation and service closure—not their prices, insurers or consumer-device terms.

## 2. Regulatory and standards boundaries

The 2023 property-insurance risk-reduction opinion supports risk assessment, hazard inspection, monitoring, early warning, training and qualified third-party services, together with agreed scope, data protection, cost control and retrospective evaluation.[1] OUSIF can structure events, observations, inspections, mitigation and evidence; it does not assume an insurer's statutory or data-security responsibilities.

The 2026 low-altitude-insurance implementation opinion discusses an information platform, data specifications and exploration of data sharing across underwriting/claims, flight operations, credit, violations, geography, weather and electromagnetic conditions. Its 2027 target is the initial establishment of a liability-insurance compulsory-insurance system for unmanned aircraft, not a claim that every unmanned device is already subject to one uniform mandate.[2] The interim flight-management regulation distinguishes applicable operational and aircraft categories.[3]

Relevant references include GB 42590-2023, effective 2024-06-01; GB 46761-2025 and GB 46750-2025, effective 2026-05-01; GB/T 47575-2026, effective 2026-09-01; and GB/Z 261-2026 for digital conformity-certificate exchange.[4][5][6][7] Each reference still requires product- and scenario-specific applicability review.

Statutory unique product identification, real-name registration, vendor serial numbers and OUSIF internal asset identifiers are stored separately.[8][9] CQC product certification or technical evaluation and CMA laboratory accreditation are scope-dependent; neither means that every unmanned-system test or liability determination is covered.[10][11] `DECLARED` and `VERIFIED` remain distinct: the former is a registered declaration, while the latter refers only to the cited external verification evidence and is not an OUSIF-issued credential.

## 3. Service-system comparison

| Source | Transferable mechanism | OUSIF design response |
| --- | --- | --- |
| Apple AppleCare / AppleCare+ | Separate service plans, eligibility, repair/replacement, fees or deductibles and authorized service networks by plan and jurisdiction.[12][13] | Separate plan types, asset bindings, terms versions and evidence; no assertion of one universal current Apple insurer |
| Apple parts and service history | Genuine, used or unknown part states, calibration completion and installation/removal history.[14][15] | Component instances, provenance, work orders, component actions, calibration and residual disposition |
| DJI Care Enterprise | Product-specific repair, replacement, flyaway and maintenance services; some products have separate third-party-liability provisions.[16] | Model–asset–plan–entitlement–terms traceability without assuming identical coverage across models |
| DJI Agriculture care plan | Public material identifies plan-specific insurers and uses SN, activation, component, repair-limit, deductible and authorized-repair information.[17] | Structured asset/component import and maintenance evidence without publishing commercial pricing or implying OUSIF partnerships |
| DJI third-party-liability guidance | The insurer and coverage are governed by the electronic policy.[18] | Human verification of policy terms, applicability and evidence; scores never determine liability |
| HUAWEI Care+ | Original parts, service networks, entitlement lookup, selected battery services and repair-mode privacy protection.[19] | Parts provenance, service entitlements, maintenance data minimization and privacy separation |
| HarmonyOS Intelligent Mobility service page | Public vehicle-insurance partnerships and real-name application/payment requirements.[20] | Partner links with verification, publicity approval, agreement references and validity; no extrapolation to every unmanned system |

The common architecture is device identity and eligibility, parts and service history, operating observations, service entitlements, insurance documents, independent verification and human decisions.

## 4. Data and interface references

ACORD P&C standards and reference architecture inform policy, party and claims semantics without copying restricted text.[21][22] ISO 14224:2016 informs equipment taxonomy, failure causes/consequences, maintenance activities, resources and downtime.[23] ISO 13374-2:2007 and ISO 13374-3:2012 inform condition-monitoring processing, communication and open architecture.[24][25] IEC 63278 / Asset Administration Shell practice and public IDTA submodels inform digital nameplates, hierarchy, technical data, maintenance instructions and lifecycle documentation.[26]

Connected-vehicle testing material informs identifiers, testing, insurance evidence, remote monitoring and operating records for UGV mappings, subject to local admission rules.[27] ISO 13482:2014 remains the current edition in the official record consulted; a second edition in the publication process is not described as current.[28][29] ISO 3691-4:2023 is a reference for driverless industrial trucks and maintenance modes where applicable.[30]

## 5. Corrections applied to the implementation

- **No licence renting or lending.** Insurance-broker licences are not rented, lent or transferred as an implementation shortcut.[31]
- **No transfer of the insurer's data-security accountability.** Platform contracts and authorization allocate duties without outsourcing the insurer's statutory responsibility.[32][33]
- **No score-driven insurance decision.** `OUSIF-DEMO-RISK@1.0.0` is a demonstration-priority rule only.
- **No automatic public partnership.** Partner links default to `PRIVATE`; `PUBLIC_APPROVED` requires independent authorization.
- **No blanket testing or certification claim.** Standard, object, scope, report and validity must match.
- **No unnecessary operator identity or financial data.** The platform uses pseudonymous references, purpose, notice and retention deadline. Personal-information and automated-decision requirements include minimization, transparency and applicable human review.[34]

## 6. Traceability and next review

The implementation maps these findings to organization and credential records; OEM model and asset databases; component models and instances; component actions and maintenance; pseudonymous operators and runtime observations; inspection reports; service plans and simulated products; CSV validation/import; and the existing RiskEvent → demonstration assessment → Mitigation workflow. See `ousif-risk-reduction/src/insurance-platform.js`, `ousif-connector-core/src/insurance-store.js` and `ousif-protocol-spec/openapi.yaml`.

Insurance/legal specialists must confirm business eligibility, product terms, data authorization, notices, retention and jurisdictional rules. Testing/certification bodies must confirm scope and evidence. OEMs and suppliers must identify authoritative model, serial, maintenance and calibration sources. Operators must confirm operating responsibility, incident handling and evidence preservation. The standards meeting must decide how RD-01–RD-03 relate to OUSIF-3.2, 6.1, 6.2, ADP and scenario subdivisions.

## Sources

1. Chinese Government, property-insurance risk-reduction opinion, 银保监办发〔2023〕7 号: https://www.gov.cn/zhengce/zhengceku/2023-01/31/content_5739343.htm
2. CAAC, 2026 low-altitude-insurance implementation opinion: http://www.caac.gov.cn/XXGK/XXGK/ZCFB/202602/t20260212_230056.html
3. Chinese Government, Interim Regulation on Flight Management of Unmanned Aircraft: https://www.gov.cn/zhengce/zhengceku/202306/content_6888800.htm
4. SAMR, GB 42590-2023 publication information: https://www.samr.gov.cn:8890/xw/zj/art/2023/art_c6f510fdf6fb4a59836770b68fb5a2cc.html
5. SAMR, GB 46761-2025 and GB 46750-2025 publication information: https://www.samr.gov.cn/xw/sj/art/2025/art_d802799857c248f7b42b2d33abf0d68a.html
6. National standards portal, GB/T 47575-2026: https://openstd.samr.gov.cn/bzgk/std/showGb?type=online&hcno=F5C4C49E2761CC5EAB22130B73F14229&request_locale=zh
7. National standards portal, GB/Z 261-2026: https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=004DE6CB3F5AEBCB358AE0CB92B65EDA
8. MIIT, unique product identification and production-management material: https://www.miit.gov.cn/gyhxxhb/jgsj/cyzcyfgs/bmgz/jdcjxl/art/2024/art_60819d411ad149d58ac3b0a03fd05fcb.html
9. MIIT, unmanned-aircraft production-management policy explanation: https://www.miit.gov.cn/zwgk/zcjd/art/2023/art_33c81673ed0245ee85e46d3be04ad332.html
10. CQC, unmanned-aircraft certification scope: https://www.cqc.com.cn/www/chinese/c/2021-08-20/553764.shtml
11. SAMR, CMA registry and capability-scope material: https://www.samr.gov.cn/rzjgs/xczl/art/2026/art_b1a54b8398da4f03a910ad0f8c1c2afb.html
12. Apple, AppleCare products: https://www.apple.com/applecare/
13. Apple Support, theft and loss claims: https://support.apple.com/iphone/theft-loss-claims
14. Apple Support, parts and service history: https://support.apple.com/en-us/102658
15. Apple Support, parts, repair and calibration information: https://support.apple.com/en-us/123123
16. DJI Enterprise, DJI Care Enterprise: https://enterprise.dji.com/cn/djicare-enterprise
17. DJI, Agriculture care-plan public description: https://repair.dji.com/help/content?customId=01700009250&spaceId=17&re=CN&lang=zh-CN&documentType=&paperDocType=ARTICLE
18. DJI Support, third-party-liability guidance: https://support.dji.com/help/content?customId=zh-cn03400006899&spaceId=34&re=CN&lang=zh-CN
19. Huawei, HUAWEI Care+: https://consumer.huawei.com/cn/support/huawei-care/
20. HarmonyOS Intelligent Mobility, service and insurance information: https://hima.auto/zhijie/service/
21. ACORD, Property & Casualty Data Standards: https://www.acord.org/standards-architecture/acord-data-standards/Property_Casualty_Data_Standards
22. ACORD, Reference Architecture: https://www.acord.org/standards-architecture/reference-architecture
23. ISO 14224:2016: https://www.iso.org/standard/64076.html
24. ISO 13374-2:2007: https://www.iso.org/standard/36645.html
25. ISO 13374-3:2012: https://www.iso.org/standard/37611.html
26. IDTA, Asset Administration Shell submodels: https://industrialdigitaltwin.org/en/content-hub/submodels
27. Chinese Government, connected-vehicle road-testing and demonstration material: https://www.gov.cn/zhengce/zhengceku/2021-08/03/content_5629199.htm
28. ISO 13482:2014: https://www.iso.org/standard/53820.html
29. ISO 13482 second-edition development record: https://www.iso.org/standard/83498.html
30. ISO 3691-4:2023: https://www.iso.org/standard/83545.html
31. NFRA, insurance-broker regulatory provisions: https://www.nfra.gov.cn/cn/view/pages/rulesDetail.html?docId=1025629
32. NFRA, data-security management provisions: https://www.nfra.gov.cn/cn/view/pages/governmentDetail.html?docId=1192311&itemId=861&generaltype=1
33. NFRA, data-security and outsourced-responsibility material: https://www.nfra.gov.cn/cn/view/pages/ItemDetail.html?docId=1029035
34. National People's Congress, Personal Information Protection Law: http://www.npc.gov.cn/c2/c30834/202108/t20210820_313088.html
