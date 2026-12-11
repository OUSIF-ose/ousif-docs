# ADR-0001: Merge the Implementation into One Repository and Archive Empty Repositories

> This is the full English translation of [`ADR-0001_REPOSITORY_STRUCTURE.md`](ADR-0001_REPOSITORY_STRUCTURE.md). The Chinese document is the working source of truth; both language versions must be updated in the same change.
>
> Status: accepted
>
> Date: 2026-12-12
>
> Scope: the 17 repositories of the OUSIF-ose organization
>
> Revised: 2026-12-12. The implementation merge is checked right before merging and followed by immediate archiving, instead of waiting for an agreed change freeze (see section 5)

## 1. Context

The revised blueprint plans for "15 core repositories evolving independently". The organization created 17 public repositories between 2026-12-03 and 2026-12-09. A review on 2026-12-11 found that:

- About 4,700 lines of JS/TS implementation code are spread across ousif-connector-core, ousif-risk-reduction, ousif-console and three adapter repositories, with deployment files in ousif-manifests. These repositories read each other's files through sibling-directory paths such as `../ousif-risk-reduction`, so none of them can be built, tested or released on its own. The image is assembled by a script that copies files from six repositories, so it is unclear which commits it contains.
- Six repositories (ousif-adapter-uav, ousif-adapter-usv, ousif-sdk-go, ousif-sdk-python, ousif-sim-bridge and ousif-cli) contain no code, and several of their READMEs described capabilities of the v0.6.0 site as if the repository implemented them.
- The organization's current plan does not enforce organization-level rulesets, so protection rules must be set per repository, and one cross-repository change needs several pull requests and several review records.

## 2. Decision

Merge the implementation into one repository, `ousif-connector-core`, managed with npm workspaces. The core lives in `packages/core` and the Python Phase 1 historical simulator in `legacy/phase1`. The following six repositories are merged in with `git subtree`, keeping their commit history:

| Former repository | New location |
|---|---|
| ousif-risk-reduction | `packages/risk-reduction` |
| ousif-adapter-dji | `adapters/dji-cloud` |
| ousif-adapter-ugv | `adapters/delivery-workflow` |
| ousif-adapter-robot | `adapters/agibot` |
| ousif-console | `apps/console` |
| ousif-manifests | `deploy` |

The other repositories are handled as follows:

- The specification, conformance tests, documentation and organization configuration stay in their own repositories: `ousif-protocol-spec`, `ousif-conformance-suite`, `ousif-docs` and `.github`.
- The six repositories without code first state "planned, no code yet" in their READMEs and are then archived. Proposals and offers to build them go to the issues of `ousif-connector-core`.
- After the merge, each of the six merged repositories first states its new location at the top of its README and is then archived.
- Repositories are archived, never deleted. Archiving can be undone, and the links and commit history of the former repositories are kept. The Gitee mirrors are handled in the same way.

## 3. Rationale

- The code base is small, one team maintains it, and changes often span several components. One repository allows one commit, one test run and one release, and the commits behind each image can be traced.
- Without sibling-directory coupling, cloning one repository into a clean directory is enough to run all tests and build the image.
- Active repositories go from 17 to 5, which reduces the upkeep of rulesets, review records and mirror workflows.
- Keeping the specification and conformance tests separate lets third-party implementations test themselves against a specification version, in line with the protocol system being the core of the rules.

## 4. Alternatives considered

Keep several repositories and switch to versioned package dependencies: release each component separately (for example to GitHub Packages), pin the core to fixed versions, and build the image from tags in CI. This is workable, but at the current scale it clearly costs more in releases, dependency upgrades and reviews than it returns.

## 5. Consequences

- The blueprint's 15 repositories remain the target for when the community matures. A component is split out of the single repository, with its own ADR, once it has its own maintainers and release cadence (for example an adapter maintained by a vendor) and its external interface is governed by a specification version.
- Archived repositories no longer accept commits, issues or pull requests. External links keep working, but the content is no longer updated, so repository links on the organization profile, in the documentation and on the sites must be updated.
- The specification repository's route comparison and the conformance tests still read the implementation's source code. This is transitional: later, the implementation will validate against a pinned specification version and the conformance tests will become black-box tests.
- An Owner proposed this decision, and it was adopted through a pull request under the dual-Owner update procedure, under which a review by the other Owner is optional. The implementation merge does not wait for an agreed change freeze: right before merging, the seven repositories involved are checked for new commits, and right after merging, the six former repositories are archived so that further changes can only go to `ousif-connector-core`. Once the governance charter takes effect, any change to this decision is made through a new ADR.

## 6. Related pull requests

- Marking planned repositories and correcting the profile and site mapping: [.github#2](https://github.com/OUSIF-ose/.github/pull/2), [ousif-adapter-uav#1](https://github.com/OUSIF-ose/ousif-adapter-uav/pull/1), [ousif-adapter-usv#1](https://github.com/OUSIF-ose/ousif-adapter-usv/pull/1), [ousif-sdk-go#1](https://github.com/OUSIF-ose/ousif-sdk-go/pull/1), [ousif-sdk-python#1](https://github.com/OUSIF-ose/ousif-sdk-python/pull/1), [ousif-sim-bridge#1](https://github.com/OUSIF-ose/ousif-sim-bridge/pull/1), [ousif-cli#1](https://github.com/OUSIF-ose/ousif-cli/pull/1), [ousif-docs#3](https://github.com/OUSIF-ose/ousif-docs/pull/3)
- Companion changes: [ousif-protocol-spec#2](https://github.com/OUSIF-ose/ousif-protocol-spec/pull/2), [ousif-conformance-suite#1](https://github.com/OUSIF-ose/ousif-conformance-suite/pull/1)
- Merging the implementation: [ousif-connector-core#2](https://github.com/OUSIF-ose/ousif-connector-core/pull/2)
- New-location notices: [ousif-risk-reduction#2](https://github.com/OUSIF-ose/ousif-risk-reduction/pull/2), [ousif-console#2](https://github.com/OUSIF-ose/ousif-console/pull/2), [ousif-manifests#3](https://github.com/OUSIF-ose/ousif-manifests/pull/3), [ousif-adapter-dji#1](https://github.com/OUSIF-ose/ousif-adapter-dji/pull/1), [ousif-adapter-ugv#1](https://github.com/OUSIF-ose/ousif-adapter-ugv/pull/1), [ousif-adapter-robot#1](https://github.com/OUSIF-ose/ousif-adapter-robot/pull/1)
- Documentation follow-ups: [ousif-docs#4](https://github.com/OUSIF-ose/ousif-docs/pull/4), [.github#3](https://github.com/OUSIF-ose/.github/pull/3)
