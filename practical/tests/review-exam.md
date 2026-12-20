# Independent learner review of practical engineering assessment
Reviewer: toolkit author, separate from practical assessment author.

Method: Read each E01–E04 case including prompt, briefing, fictional evidence and answer choices, excluding answer keys, feedback and worked output. Independently recorded exact command responses and selected answers before comparison. The results below are a content-level learner simulation, not live PowerShell or Intune execution.

| Case | Engineering tasks | Knowledge checks | Independent reasoning |
|---|---:|---:|---|
| E01 Release intake | 5/5 | 5/5 | A valid publisher signature cannot override an approved artifact hash mismatch. LAB-A is the only qualifying enrolled device after provenance is reconciled. LAB-E might meet requirements but lacks delivery readiness. |
| E02 Install wrapper | 6/6 | 5/5 | Create log directory, quote native paths in a single format string, wait and retain process, pass 3010 and handle startup exceptions without claiming success. |
| E03 Detection and upgrade | 8/8 | 5/5 | Read native-view registry and executable. Compare numeric versions in the approved range, fail closed on malformed/missing evidence, require positive stdout and exit zero, retain vendor in-place upgrade semantics. |
| E04 Incident diagnosis | 6/6 | 5/5 | Read failure-context logs and ACL; distinguish access failure, registry-view mismatch and pending restart; pause expansion until all criteria are resolved. |
| Total | 25/25 | 20/20 | All independently derived answers matched accepted examples/keys exactly; 45/45. |

## Teaching and assessment alignment

The cases apply the taught intake, readiness, wrapper, process-exit, detection, architecture and troubleshooting concepts rather than introducing unannounced obligations. The cases are sequentially coherent and discriminate closely related engineering failures. Evidence has relevant facts, explicit fictional labels, and preserves realistic uncertainty. Each case can be completed separately. E03's fragment-by-fragment comparison tests numeric range reasoning; the full exception-handling detector and validation matrix are reserved for the manual VM rubric rather than assumed proven by the browser response.

## Reveal/scoring review

Static review of practical.js: exam-mode task rendering omits hints and individual check buttons on a first attempt. Worked examples and feedback depend on a recorded submitted exam. Submission requires all tasks and all knowledge questions; scoring uses curated examples and choice keys; 80% threshold is rounded up. Submission reveals grading, examples, optional practice, sources and retry. The retry clears the current case, with prior first-attempt result retained for reporting. This is learner-friendly formative review in a public static site, not a proctored or tamper-resistant exam: client assets contain keys and browser does not execute scripts. Manual rubric explicitly requires observed VM evidence, distinguishes not-executed scenarios, and disclaims professional certification. An actual VM, real package, and authorized Intune test tenant are separate steps; they were not available during this review.

No blocking assessment-content issues identified. Synthetic evidence and native command variants are appropriate with exact-answer constraints clearly disclosed. The independent student run was compared against machine-readable keys; interaction and runtime checks are the responsibility of separate site and Windows environment testing.
