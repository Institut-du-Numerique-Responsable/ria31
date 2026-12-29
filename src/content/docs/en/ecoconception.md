---
title: Ecodesign report
description: "Ecodesign audit of the RIA31 website with nr-analysis-cli: scores, weight and requests of ten pages, fixes, remaining issues and limits."
editUrl: false
tableOfContents: false
---

Measured on 29 December 2026 on ten pages of the live website, before and after a series of fixes.

The INR audited this website with [nr-analysis-cli](https://github.com/Institut-du-Numerique-Responsable/nr-analysis-cli), version 2.2.0. This free tool checks web pages against the RGESN, GR491 and the Web Sustainability Guidelines. The INR publishes both the tool and this website: this report is a self-assessment.

## Results

| Area | Before | After |
|---|---|---|
| Ecodesign (37 rules) | 82 out of 100 (B) | 86 out of 100 (B) |
| EcoIndex | 75 out of 100 (B) | 75 out of 100 (B) |
| Accessibility (17 automatic checks) | 100 out of 100 (A) | 100 out of 100 (A) |
| Server performance (7 checks) | 62 out of 100 (C) | 71 out of 100 (C) |
| Security (14 checks) | 65 out of 100 (C) | 65 out of 100 (C) |

The accessibility score covers 17 automatic checks. It is not a compliance rate for the RGAA, the French accessibility standard.

## Page by page

This table gives the measurement made after the fixes.

The tool counts the files received until the initial load ends. A browser then requests more: search, icons, audience measurement. The last column gives the total, after scrolling each page to the bottom with an empty cache.

| Page | EcoIndex | Elements (DOM) | According to the tool | Full load |
|---|---|---|---|---|
| [Home, in French](/) | 82 (A) | 238 | 6 requests, 40 KB | 10 requests, 96 KB |
| [Home, in English](/en/) | 82 (A) | 233 | 6 requests, 40 KB | 10 requests, 93 KB |
| [V1 criteria](/v1/) | 68 (B) | 565 | 7 requests, 46 KB | 10 requests, 73 KB |
| [V2 criteria](/v2/) | 60 (C) | 814 | 7 requests, 47 KB | 10 requests, 75 KB |
| [V1 criterion STR-1.01](/v1/str-1-01/) | 79 (A) | 295 | 6 requests, 38 KB | 9 requests, 66 KB |
| [V2 criterion STR-1.04](/v2/str-1-04/) | 74 (B) | 430 | 6 requests, 40 KB | 10 requests, 96 KB |
| [Method](/methode/) | 69 (B) | 544 | 6 requests, 44 KB | 9 requests, 72 KB |
| [Glossary](/glossaire/) | 73 (B) | 438 | 6 requests, 40 KB | 9 requests, 70 KB |
| [FAQ](/faq/) | 79 (A) | 294 | 6 requests, 39 KB | 9 requests, 67 KB |
| [Contribute](/contribuer/) | 79 (A) | 299 | 6 requests, 38 KB | 9 requests, 66 KB |

Except for the English home page, we measured the French pages. Our budget is 100 KB and 10 requests per page. All ten pages meet it, but three of them exceed 90 KB.

## Fixes

After the first measurement, we fixed three points:

- **Dark mode**: pages declare their light and dark modes to the browser.
- **Animations**: the website turns transitions off if your system asks for reduced motion.
- **Cache**: your browser keeps a page for ten minutes without downloading it again.

The second measurement confirms all three fixes.

## Remaining issues

- **V2 criteria list**: 814 elements, above the threshold of 800 that the tool recommends. This page has the lowest EcoIndex.
- **Scripts and styles inside pages**: some come from the Starlight theme, some from our audience measurement. The tool prefers separate, minified files.
- **ETags**: these tags avoid downloading an unchanged file again. We enabled them in the configuration, but the server does not send them.
- **Compression**: the server sends gzip. We also asked for Brotli, which compresses better, with no effect so far.
- **Logos without `srcset`**: we keep this choice, because an SVG image adapts to any size.

## Limits

- Ten pages do not represent the whole website.
- The tool simulates a computer on a wired connection. We did not measure the display on a phone.
- The full load weight excludes the response of the audience measurement server. The number of requests includes it.
- The tool estimates each visit at 1.5 g of CO₂e. Almost all of this figure is a flat rate per visit, the same for all pages: it cannot be used to judge this website.
- An automatic measurement does not replace a full audit. This report is not a declaration of compliance with the RGESN.

## Repeat the measurement

Install the tool by following [its guide](https://github.com/Institut-du-Numerique-Responsable/nr-analysis-cli/blob/main/docs/guide.en.md). Write the page addresses in `urls.txt`, one per line, then run:

```sh
nr analyse urls.txt --language en
```

## Cite the tool

Institut du Numérique Responsable and contributors, *nr-analysis-cli*, version 2.2.0, 28 December 2026, AGPL-3.0 licence, <https://github.com/Institut-du-Numerique-Responsable/nr-analysis-cli>.
