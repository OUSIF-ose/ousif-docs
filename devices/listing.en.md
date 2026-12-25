# Rules of the device catalog

> For vendors and adapting engineers who want their model in the [device catalog](catalog.en.md), and for the maintainers who review.
>
> The device catalog says **how far the evidence for the onboarding of each model goes**. It is no product certification, it grants no mark, and it does not mean that the vendor cooperates with OUSIF.
>
> This is the full English translation of [`listing.md`](listing.md). The Chinese document is the working source of truth; both language versions must be updated in the same change.

## 1. What the catalog says

One row for each model, with five facts: whose model it is, which interface the device offers, how it is accessed today, the evidence level, and how far it has been verified on a physical device, with which firmware version.

The catalog rests only on material that can be checked again: adapter files, tests and self-check reports. What the applicant says, tests with a stand-in and tests on a device are recorded apart and never merged into one "supported".

## 2. Evidence levels

| Level | Meaning | What it needs | What the review checks |
| --- | --- | --- | --- |
| `DECLARED` | The adapter files and the manual of the model exist; there is no test result yet | Device Profile, interface binding, reader and manual are complete, and the manual gives its sources | The files are complete and every statement has a source |
| `SIMULATED` | The reader passes its tests with a stand-in for the SDK or for the device | `ousif-edge check` passes. CI checks every change of adapter files in `ousif-connector-core`; for files in a repository of the vendor, the entry names the commit | `ousif-edge check` is run on the commit that the entry names |
| `DEVICE_VERIFIED` | A device of a named model and firmware passed a test stage | A report of `ousif-edge verify` with the result `PASS`, whose manual confirmations are filled in and signed | The original report: model, firmware, result and digest |

A level is a statement about evidence, not about what a device can do. `DEVICE_VERIFIED` always comes with a stage: stage 1 means a read-only link, not that the device can be controlled. The pass criteria of each stage are in section 4 of the [overview](README.en.md).

The specification has two more levels, which the catalog does not use yet: `VENDOR_ACCEPTED` (the service of the vendor accepted a command, which does not mean that the action was done) does not apply to read-only access; `INTEROPERABLE` (at least two different implementations verified with each other) has to wait for a second independent implementation.

## 3. Add a model

1. Adapt the device as [Connect a new vendor or model](new-device.en.md) says, and write the manual of the model in Chinese and in English.
2. Add a file to `devices/registry/` named `vendor-model.json` and fill it in as section 4 says. Copying an existing file is a good start.
3. Run the command below. It checks the entry and writes the two pages of the device catalog again.
4. Open a pull request to `ousif-docs` with the manual, the entry and the regenerated catalog. Say where the information comes from, which tests were done, and what has not been verified on a physical device.
5. After the review it is merged, and the device catalog on the website follows.

```bash
node scripts/build-catalog.mjs
```

The adapter files may stay in a repository of the vendor; the entry then names the repository and the commit. A confidential SDK is handed to nobody.

## 4. What an entry holds

| Field | What to write |
| --- | --- |
| `id` | `vendor-model` in lower-case letters, the same as the file name |
| `vendor`, `model`, `kind` | The names of the vendor, the model and the kind of device, in Chinese and in English |
| `variants` | The exact models that this entry covers, one by one; a series name does not stand for them |
| `device_type`, `transport` | As in the Device Profile |
| `interface` | The interface that the device offers, in one sentence, in Chinese and in English |
| `access` | `READ_ONLY` is the only value today |
| `manual` | The file name of the manual of the model, without `.md` |
| `adapter` | Where the adapter files are: the `repository`, the folder `path`, and the `profile_ids` of the Device Profiles. For files in a repository of the vendor, `ref` names the commit that was reviewed |
| `evidence.level`, `evidence.summary` | The level of section 2, and one true sentence about it |
| `evidence.stage` | The highest stage passed on a physical device; only with `DEVICE_VERIFIED` |
| `evidence.records` | One for each passed test on a physical device, see section 5 |
| `updated` | The day on which this entry was last checked |

The format is defined by [`registry.schema.json`](registry/registry.schema.json), and the command above checks an entry against it.

## 5. The record of a test on a device

One record stands for one report written by `ousif-edge verify`:

| Field | What to write |
| --- | --- |
| `date` | The day of the test |
| `variant`, `firmware`, `sdk` | Which exact model was tested, with which firmware version and which SDK version |
| `stage` | The stage that was passed |
| `tool` | The self-check tool and its version, as the report gives them |
| `report_sha256` | The SHA-256 digest of `report.json` |
| `reviewed_in` | The pull request in which the report was reviewed |

The applicant keeps the original report. It holds the address of the device and the names of people, so it is not public by default. The reviewer has to see the original: the result is `PASS`, the manual confirmations are filled in and signed, model and firmware are those of the entry, and the digest fits. If a record is questioned later, the digest shows whether the report that is produced is the same one.

A report with the result `REHEARSAL` or `FAIL` cannot be recorded.

## 6. When a model has to be verified again

1. A verification on a device holds only for the model and the firmware version that the record names. After a change of the firmware, the SDK, the reader or the wiring, start again at stage 0 and add a record.
2. A record counts for 12 months, and the catalog shows the day on which it runs out. After that the test is repeated; if it is not, the maintainers set the level back to `SIMULATED`.
3. When a safety problem is found, or an entry does not match reality, the maintainers may lower the level first and find out afterwards.

## 7. Corrections and objections

Anyone who finds something wrong in the catalog can [open an issue](https://github.com/OUSIF-ose/ousif-docs/issues/new). The comments of the review and every change are public in the pull request, and the history stays in Git.

A reviewer who belongs to the same organization as the applicant says so in the pull request. The maintainers of today belong to one organization; for a model that this organization adapted, the whole review is public as well, and maintainers of other organizations will review it again once there are any.

## 8. What may be said in public

- The words of the catalog may be repeated, for example "model X (firmware Y) is listed in the OUSIF device catalog as `DEVICE_VERIFIED`, stage 1, read-only access".
- Do not say "certified by OUSIF", "officially compatible with OUSIF" or anything like it. OUSIF has no certification today and has authorized no product to use a mark.
- How the name and the logo of OUSIF are used is in the [brand statement](../BRAND.en.md). The rules for a compatibility mark and for the trademark have not been written yet; they will be published separately.

## 9. Relation to the draft standards

The rules correspond to two draft standards for 2027. Both are drafts for discussion in a meeting, not published standards:

| Draft | What the catalog takes from it |
| --- | --- |
| [Adapter development and evidence grading](../standards/2027/OUSIF-ADP.md) (OUSIF-ADP, in Chinese) | Simulation, acceptance by the vendor and results on the device are recorded apart; test evidence names environment, input, expected and actual result, operator, time and versions; what failed or lacks evidence does not count as passed |
| [Conformance and certification: certification levels and mark authorization](../standards/2027/OUSIF-6.2.md) (OUSIF-6.2, in Chinese) | An application names the exact model and firmware, not a series; evidence is valid for a limited time; a change of scope means a new assessment; a review discloses interests |

The device catalog does the part of them that an open-source process can do, and collects practical experience for the drafts. The certification platform, the certificates and the mark authorization of the drafts remain planned; the catalog does not replace them.
