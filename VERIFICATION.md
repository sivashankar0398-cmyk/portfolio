# Local verification · 31 December 2026

A clean npm install from the lockfile, Astro type check and static build completed. The type checker reported no errors, warnings or hints. The Pages action has not run remotely. No domain or Pages settings were changed.

## Final Lighthouse run

Lighthouse 13.9.1, Chromium 158, mobile preset, simulated throttling, local HTTP server under /portfolio/. These are individual lab measurements. Variability, real devices, caching and GitHub hosting can change the results.

| Page | Performance | Accessibility | Best practices | SEO |
| --- | ---: | ---: | ---: | ---: |
| Home | 100 | 100 | 100 | 100 |
| Multi-agent review | 99 | 100 | 100 | 100 |
| Protocol plugin | 100 | 100 | 100 | 100 |
| Insurance SQL | 100 | 100 | 100 | 100 |
| Insurance retrieval | 100 | 100 | 100 | 100 |

Home performance measured 90 on the first build. Extracting the stack into its own SVG and inlining styles brought the next run to 98. The table records the final build.

## Functional checks

- Refreshed the homepage and all four case studies directly under /portfolio/. Checked 114 internal URLs including repeated navigation, fragments and metadata.
- Ran the Chromium smoke test at 320, 390, 820 and 1440 CSS pixels. Checked the keyboard skip link, mobile navigation, theme persistence, layer callouts, filtering, decision disclosures, clipboard copy, all demo options, the retry branches and adjacent project links. No uncaught browser errors or failed page resources were observed.
- Reviewed desktop, tablet and phone screenshots. Checked both themes for overflow and ran axe-core 4.14.1 on default states at 390 and 1440 pixels with WCAG A and AA tags through 2.1. No automated violations were reported. This does not certify full accessibility or cross-browser compatibility.
- The résumé download matched the original PDF byte for byte. Email and LinkedIn targets match the supplied values. LinkedIn returned HTTP 999 to the automated request, so profile visibility could not be confirmed. No email was sent.
- Verified the standalone HTML review copy in Chromium by opening all four projects, changing examples, navigating home and downloading the original PDF. Browser preview sandboxes may restrict JavaScript and downloads. Open the file locally in a full browser for the complete experience.
