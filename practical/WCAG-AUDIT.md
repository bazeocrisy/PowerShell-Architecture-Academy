# Practical Engineering Lab — WCAG 2.2 AA remediation and browser evidence

Target: [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/), levels A and AA. This is a remediation/evaluation record, **not certification or a declaration of complete conformance**. Assessments use the simulator, not live Windows or Intune.

## Findings corrected

| Criterion(s) | Observed defect / risk | Remediation |
|---|---|---|
| 1.4.3 | Small brand text (4.41:1) and blue eyebrow text (4.47:1) failed contrast on white across sampled pages. | Darkened those colors; retained light labels against dark navy. |
| 1.3.1, 4.1.2 | Lab references used an unlabeled generic container, task legends and buttons repeated identical wording, completed exercise IDs were replaced by a checkmark. | Added reference navigation role/name, unique task context, labelled check buttons, accessible text for completed exercise links; quiz feedback linked to question groups; decorative meters marked hidden while text communicates progress. |
| 2.1.1, 2.4.1, 2.4.3, 2.4.6, 2.4.7, 2.4.11 | Initial scripted focus skipped the first focusable element; hash navigation scrolled to page top rather than visible heading; sticky top header and toast could obscure controls; low-contrast original focus rings. | Retained initial natural Tab order; visible mobile skip link; descriptive route titles and programmatic heading focus with scroll margin; in-flow header/status and high contrast focus boundaries. |
| 1.4.10, 1.4.12 | Home headline overflowed at 320 CSS px with WCAG text spacing; narrow header and cards could compress; mobile workflow summary hidden. | Allowed wrapping, flexible tracks, visible workflow summary and narrower layout; no horizontal page overflow. |
| 1.4.11, 2.5.8 | Muted control outlines, small link targets. | Strengthened input/choice borders and focus treatments, including forced-colors; increased controls' target space. |
| 3.3.1, 3.3.2, 4.1.3 | Missing-answer message was generic; dynamically hidden live result region; feedback included disclosure interactions inside a status region; no indication of no search match. | Named missing task/question, focused input; mounted independent task and quiz status regions; search count/no-results announcements; persistent in-flow save messages; storage conflict focus. |
| 2.4.4, 3.2.2 | Several external/prerequisite links opened new tabs without warning. | Added "(new tab)" to labels; added shared accessibility statement link. |

All learning data, scoring logic and critical safety gates are unchanged.

## Retest method

- Chromium via Playwright, axe-core rules tagged WCAG 2.0/2.1/2.2 A/AA (see tests/wcag-browser.cjs). 53 unique routes (home, 5 track overviews, 45 exercises, library, locked completion), at 1280 and 320 CSS px.
- Five representative screens with line height 1.5, letter spacing .12em, word spacing .16em, paragraph spacing 2em.
- Keyboard skip and heading navigation; missing-response focus; keyboard activation of disclosures; search no-results; incorrect/correct task and quiz feedback; failed/passed review for each of 4 exams; unlocked completion record (test fixture) and print-media visibility.
- All 45 exercises, 148 tasks, 74 code, 143 questions and 4 exam case flows independently rerun by existing logic test. Stale-tab regression also passed.
- Manual review of axe incomplete color-contrast flags: hero gradient worst (lightest) background #1c4e73 contrasts at 8.80:1 white, 6.55:1 eyebrow #c3e2ff, 7.42:1 lead #e2edf8. Hero panel darker. Arrow icons #1469b2 on white 5.69:1; completed checkmarks #86b7dd on #102638 7.25:1 and current-item background #25465f 4.64:1; visible text and screen-reader completion names communicate meaning. Control boundary #72879a on white 3.72:1, search boundary #9bb4c6 against #20384a 5.64:1, focus ring #162c40 against white 14.30:1, #f4c75c on navy #102638 9.71:1.
- Actual assistive technology user tests (NVDA/JAWS/VoiceOver), physical mobile devices, and all user preference combinations remain to complete; no formal claim. Browser printable records are not asserted to be PDF/UA. Linked third-party pages are outside this audit. 

## Final candidate results

- 127/127 automated scans: zero WCAG-tagged axe violations and zero horizontal page overflow, including the 106 normal route/viewport scans and 21 interactive, text-spacing and completion states.
- 15 incomplete rule occurrences were color-contrast review markers only; manually resolved for the specific gradient/icon cases above. The detailed browser output is in tests/wcag-browser-results.txt.
- Keyboard interactions and existing grading, critical safety gate, save/reload, reset and stale-tab tests passed. Zero browser page errors.
