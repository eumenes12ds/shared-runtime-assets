# Shared Runtime Assets

Versioned browser dependencies and optional UI modules. This repository contains public third-party assets only: no application data, credentials, accounts, or private configuration.

Release: **v2026.09.22.1**. Immutable entry root:

`https://cdn.jsdelivr.net/gh/eumenes12ds/shared-runtime-assets@v2026.09.22.1/vendor/4.9.1/`

The release contains 110 checked files (2,300,909 bytes), covering 25 exact package versions, 15 optional modules, four WOFF2 fonts, six UI icon sheets, 16 module notes, 12 help documents, a changelog and two type-definition downloads, plus license records.

## Verification

Run `node tools/verify.mjs`. The manifest at `vendor/4.9.1/manifest.json` records original public sources, SHA-256 values, exact versions, npm tarball integrity, source snapshot and rewritten dependency edges. ESM imports and CSS resources resolve inside this release. Optional modules are not automatically enabled.

## Package inventory

| Package | Version | Upstream declared license |
|---|---|---|
| jquery-ui-touch-punch | 0.2.3 | Dual licensed under the MIT or GPL Version 2 licenses. |
| jquery-ui | 1.13.2 | MIT |
| jquery | 3.5.1 | MIT |
| @fortawesome/fontawesome-free | 7.3.1 | (CC-BY-4.0 AND OFL-1.1 AND MIT) |
| vue-router | 5.2.0 | MIT |
| vue | 3.5.40 | MIT |
| klona | 2.0.6 | MIT |
| pinia | 3.0.4 | MIT |
| @vue/devtools-api | 7.7.7 | MIT |
| @vue/devtools-kit | 7.7.7 | MIT |
| birpc | 2.4.0 | MIT |
| hookable | 5.5.3 | MIT |
| perfect-debounce | 1.0.0 | MIT |
| @vue/devtools-shared | 7.7.7 | MIT |
| vue | 3.5.22 | MIT |
| @vue/runtime-dom | 3.5.22 | MIT |
| @vue/shared | 3.5.22 | MIT |
| @vue/runtime-core | 3.5.22 | MIT |
| @vue/reactivity | 3.5.22 | MIT |
| zod | 4.6.5 | MIT |
| jsonrepair | 3.15.0 | ISC |
| json5 | 2.2.3 | MIT |
| compare-versions | 6.1.1 | MIT |
| chinese-simple2traditional | 2.3.2 | MIT |
| deep-object-diff | 1.1.9 | MIT |

## Attribution and modifications

All upstream notices remain in the files and in `vendor/4.9.1/licenses/`. There is no blanket relicensing of third-party content. Optional modules retain their upstream **PolyForm Noncommercial 1.0.0** license; mirroring does not grant commercial-use rights. The source documentation and reference snapshots retain their original AFPL license. Original project identities and source URLs remain in attribution and provenance records.

On 2026-09-22, external module imports and static module-note URLs were changed to local relative paths or this versioned repository; obsolete source-map links were removed from transformed optional/ESM files. Runtime versions and module logic are otherwise preserved. CSS-relative fonts and images are byte-for-byte copies. Floating module imports were resolved once and pinned, as recorded in the manifest.

Delivery still uses jsDelivr. Repository ownership and immutable versions do not make the CDN an offline resource or guarantee network availability.
