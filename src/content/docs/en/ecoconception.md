---
title: Ecodesign report
description: "Ecodesign audit of the RIA31 website with nr-analysis-cli: scores, weight and requests of ten pages, fixes, remaining issues and limits."
editUrl: false
tableOfContents: false
---

Measured on 29 December 2026, on ten pages of the live website.

The INR audited this website with [nr-analysis-cli](https://github.com/Institut-du-Numerique-Responsable/nr-analysis-cli), version 2.2.0. This free tool checks web pages against the RGESN, GR491 and the Web Sustainability Guidelines. The INR publishes both the tool and this website: this report is a self-assessment.

## Results

| Area | Average score |
|---|---|
| Ecodesign (37 rules) | 82 out of 100 (B) |
| EcoIndex | 75 out of 100 (B) |
| Accessibility (17 automatic checks) | 100 out of 100 (A) |
| Server performance (7 checks) | 62 out of 100 (C) |
| Security (14 checks) | 65 out of 100 (C) |

The accessibility score covers 17 automatic checks. It is not a compliance rate for the RGAA, the French accessibility standard.

## Page by page

The tool counts the files received until the initial load ends. A browser then requests more: search, icons, audience measurement. We therefore added a second measurement, scrolling each page to the bottom with an empty cache.

| Page | EcoIndex | Elements (DOM) | According to the tool | Full load |
|---|---|---|---|---|
| [Home, in French](/) | 82 (A) | 232 | 6 requests, 40 KB | 10 requests, 96 KB |
| [Home, in English](/en/) | 82 (A) | 232 | 6 requests, 40 KB | 10 requests, 93 KB |
| [V1 criteria](/v1/) | 68 (B) | 564 | 6 requests, 45 KB | 10 requests, 73 KB |
| [V2 criteria](/v2/) | 60 (C) | 813 | 6 requests, 47 KB | 10 requests, 75 KB |
| [V1 criterion STR-1.01](/v1/str-1-01/) | 79 (A) | 294 | 6 requests, 38 KB | 9 requests, 66 KB |
| [V2 criterion STR-1.04](/v2/str-1-04/) | 74 (B) | 429 | 6 requests, 40 KB | 10 requests, 96 KB |
| [Method](/methode/) | 69 (B) | 543 | 6 requests, 44 KB | 9 requests, 72 KB |
| [Glossary](/glossaire/) | 73 (B) | 437 | 6 requests, 40 KB | 9 requests, 67 KB |
| [FAQ](/faq/) | 79 (A) | 293 | 6 requests, 39 KB | 9 requests, 67 KB |
| [Contribute](/contribuer/) | 79 (A) | 298 | 6 requests, 38 KB | 9 requests, 66 KB |

Except for the English home page, we measured the French pages. Our budget is 100 KB and 10 requests per page. All ten pages meet it, but three of them exceed 90 KB.

## Fixes

The tool found three defects that we fixed in the code after the measurement:

- **Dark mode**: pages declare their light and dark modes to the browser.
- **Animations**: the website turns transitions off if your system asks for reduced motion.
- **Cache**: the server configuration asks for ETags and keeps pages for ten minutes, so your browser avoids downloading an unchanged file again.

The tool validates the first two on a local copy of the website. The third depends on the host: only a new online measurement will confirm it. The scores above predate these fixes.

## Remaining issues

- **V2 criteria list**: 813 elements, above the threshold of 800 that the tool recommends. This page has the lowest EcoIndex.
- **Scripts and styles inside pages**: some come from the Starlight theme, some from our audience measurement. The tool prefers separate, minified files.
- **Compression**: the server sends gzip. Brotli would reduce the weight further, if the host offers it.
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
