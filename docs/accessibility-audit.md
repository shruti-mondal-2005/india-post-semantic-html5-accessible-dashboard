# Accessibility Baseline Report

## 1. Scope

**Target:** India Post — Department of Posts, Government of India  
**Primary URL:** https://www.indiapost.gov.in/  
**Audit date:** 14 September 2026  
**Scope:** Homepage, Track & Trace, Locate Post Office, Contact Us, and public service/portal architecture.

### Evidence sources

- India Post homepage: https://www.indiapost.gov.in/
- India Post Track & Trace: https://www.indiapost.gov.in/_Track/Track.htm
- India Post Locate Post Office: https://www.indiapost.gov.in/locate-postoffice
- India Post Contact Us: https://www.indiapost.gov.in/contactus
- India Post sitemap: https://www.indiapost.gov.in/sitemap
- Google PageSpeed Insights API documentation: https://developers.google.com/speed/docs/insights/v5/reference/pagespeedapi/runpagespeed

## 2. Method

1. Reviewed the live public-service information exposed through indexed page representations.
2. Inspected service flows for Track & Trace, Locate Post Office and Contact Us.
3. Performed a keyboard/accessibility risk review based on interactive controls and their textual/semantic representation.
4. Compared observed patterns against relevant WCAG 2.1/2.2 criteria.
5. Converted the observations into five actionable findings with severity, user impact, remediation and ownership.
6. Added a reproducible Lighthouse/PageSpeed runner so numeric Lighthouse evidence can be captured without inventing a score.

## 3. Executive summary

| ID | Finding | Severity | Priority |
|---|---|---:|---:|
| WEB-001 | CAPTCHA dependency and failure states | High | P1 |
| WEB-002 | Generic “Click here” link labels | Medium | P2 |
| WEB-003 | Track & Trace input labeling needs programmatic verification | High | P1 |
| WEB-004 | Fragmented service/portal architecture | Medium | P2 |
| WEB-005 | Legacy URL/template consistency | Medium | P2 |

### Key risk

The highest user-facing risk is the Track & Trace journey because it is a high-value public service and the workflow depends on CAPTCHA. The second high-priority issue is the form semantics: a visible field name is not enough unless the label is programmatically associated with the input.

## 4. Detailed findings

### WEB-001 — CAPTCHA dependency and failure states

**WCAG:** 1.1.1 Non-text Content; also verify keyboard/focus/error behavior against 2.1.1 and 4.1.3.

**Evidence:** The public Track & Trace page exposes a CAPTCHA as part of the tracking workflow. Indexed page representations show “Initializing CAPTCHA...” and, on some variants, “Error fetching captcha.” Older public captures show a visual CAPTCHA and an audio option.

**Impact:** A CAPTCHA that cannot load, cannot be completed with the available modality, or does not expose clear status can block users from the core service.

**Severity:** High  
**Priority:** P1

**Recommended remediation**
- Provide an accessible CAPTCHA alternative.
- Expose loading/failure status through programmatic status messaging.
- Ensure all CAPTCHA controls are keyboard reachable.
- Provide a non-CAPTCHA fallback where the threat model permits it.
- Test with keyboard-only and screen-reader workflows.

### WEB-002 — Generic “Click here” links

**WCAG:** 2.4.4 Link Purpose (In Context)

**Evidence:** The Contact Us page uses multiple generic “Click here...” labels for different destinations.

**Impact:** Link lists become difficult to scan because several links have nearly identical names.

**Severity:** Medium  
**Priority:** P2

**Recommended remediation**
Use descriptive link text that remains meaningful out of context, e.g.:
- “Open Quick Help”
- “Find Postmaster contact details”
- “Open Speed Post complaint and tracking support”

### WEB-003 — Track & Trace input labeling

**WCAG:** 1.3.1 Info and Relationships; 3.3.2 Labels or Instructions

**Evidence:** The indexed representation exposes the tracking input as “Consignment Number” with “Enter Consignment Number”. The indexed representation cannot prove that a persistent `<label>` is programmatically associated with the input, so this is a high-priority verification item.

**Impact:** Assistive-technology users may receive incomplete or ambiguous field context.

**Severity:** High  
**Priority:** P1

**Recommended remediation**
- Use a visible `<label for="consignment-number">Consignment Number</label>`.
- Keep placeholder text supplemental, never as the only label.
- Associate validation/error text with `aria-describedby` or `aria-errormessage`.
- Test the complete form with a screen reader and keyboard only.

### WEB-004 — Fragmented service/portal architecture

**WCAG-adjacent architecture finding:** Consistent Identification / Consistent Navigation

**Evidence:** The India Post sitemap exposes many service families and separate portals, including Track & Trace, Locate Post Office, PLI, eBanking, IPPB, PRS and other services.

**Impact:** Moving between service areas can expose different navigation, authentication and accessibility behavior.

**Severity:** Medium  
**Priority:** P2

**Recommended remediation**
Create a shared service-shell contract containing:
- consistent skip link
- common header/footer
- common focus-visible styling
- common navigation semantics
- standard error/status patterns
- accessibility statement
- service owner and accessibility owner for each portal

### WEB-005 — Legacy URL/template consistency

**WCAG:** 2.4.2 Page Titled; 2.4.4 Link Purpose; 3.2.3 Consistent Navigation

**Evidence:** Public search results expose multiple legacy/variant URL forms for related services, while common service blocks recur across different page templates.

**Impact:** Users and maintainers may experience inconsistent navigation and difficulty predicting where services live.

**Severity:** Medium  
**Priority:** P2

**Recommended remediation**
- Define canonical routes.
- Redirect legacy paths.
- Standardize titles and breadcrumbs.
- Document one navigation model.
- Add automated checks for page title, heading and landmark consistency.

## 5. Keyboard-only test plan

Run this manually in Chrome/Edge:

1. Start at the homepage.
2. Press `Tab` repeatedly and record focus order.
3. Confirm the first meaningful control is a skip link or equivalent bypass mechanism.
4. Reach Track & Trace without using a mouse.
5. Focus the consignment input.
6. Trigger validation/error behavior.
7. Reach and operate CAPTCHA controls using keyboard only.
8. Navigate through News/Updates and confirm focus is visible.
9. Open Contact Us and test all “Click here” links.
10. Repeat the journey at 200% zoom.

Record:
- focus order
- focus visibility
- keyboard traps
- missing controls
- unclear labels
- dynamic status announcements

## 6. Lighthouse

A real Chrome DevTools Lighthouse run was completed on 14 September 2026 against the India Post homepage. The recorded **Accessibility score is 93/100**. The Lighthouse report visibly flags **“Links do not have a discernible name”** under Names and Labels. The screenshot is preserved at `docs/lighthouse/lighthouse-accessibility-score-93.jpg`.

For reproducibility, the repository also contains a PageSpeed/Lighthouse runner. The public API may rate-limit requests (HTTP 429), so the authoritative evidence for this submission is the Chrome DevTools Lighthouse capture included in `docs/lighthouse/`.

Run locally when the API is available:

```bash
npm run lighthouse
```

Then place the generated result under:

```text
docs/lighthouse/
```

For the final evidence, include:
- Accessibility score
- Best Practices score
- Performance score
- failing audits
- screenshots of the Lighthouse report

## 7. Remediation roadmap

### P1 — immediate
- Fix CAPTCHA accessibility and failure handling.
- Verify/fix Track & Trace form semantics.

### P2 — near term
- Replace generic link labels.
- Establish shared accessibility shell across portals.
- Consolidate URL/template conventions.

### P3 — continuous
- Add automated accessibility testing to CI.
- Repeat keyboard-only regression testing for every major service release.
