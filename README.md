# Shared Runtime Assets

Versioned browser dependencies, optional UI modules and Node.js package archives. This repository contains public third-party assets only: no application data, credentials, accounts, or private configuration.

Browser release: **v2026.09.22.1** (unchanged). Immutable entry root:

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

## Server upload security release

Release **v2026.09.22.2** adds `vendor/node/multer/2.4.0/` with eight original npm archives, their complete published contents, licenses and a SHA-256/SHA-512 provenance manifest. Run `node tools/verify-node.mjs` to verify all 79 new package files. Existing browser assets and their release remain unchanged.

| Package | Exact version | License |
|---|---|---|
| multer | 2.4.0 | MIT |
| append-field | 1.0.0 | MIT |
| busboy | 1.6.0 | MIT |
| streamsearch | 1.1.0 | MIT |
| type-is | 1.6.18 | MIT |
| media-typer | 0.3.0 | MIT |
| mime-types | 2.1.35 | MIT |
| mime-db | 1.52.0 | MIT |

The [official 2.4.0 release](https://github.com/expressjs/multer/releases/tag/v2.4.0) includes the three fixes first released in 2.3.0 (GHSA-535w-7cp7-47q4, GHSA-wc9g-mqfw-jrwm and GHSA-qvfw-j98x-7q72) plus the interrupted-upload cleanup fix GHSA-3pph-fpjx-jg34. Version 2.3.0 remains affected by the latter and is not the version shipped here.

The consuming application must explicitly configure `limits.fieldArrayIndexLimit` (its two upload parsers use 100); simply upgrading with the default unlimited array index does not provide this application bound. Archives and package sources are unmodified, with original copyright/license notices retained.

These are server packages, not browser CDN scripts. The consuming application keeps the exact `multer: "2.4.0"` dependency and copies the eight archives into `st/vendor/npm/`; its lockfile resolves these packages to `file:vendor/npm/<archive>`, retaining the original npm integrity values and exact transitive versions. Ordinary `npm ci --omit=dev` installs from this pinned local snapshot. An empty-cache, offline install of the complete eight-package upload dependency graph has been verified; the rest of the application's dependencies are outside this mirror and are not claimed to install offline.
