# Release audit — 19 December 2026 (ET)

## Scope and verdict

Release candidate contains 50 original learning modules, 154 sections, 463 simulated lab tasks, 313 section questions, 265 module/capstone assessment questions (578 total) and over 25,000 teaching words excluding labs/assessment explanations. There are 136 distinct Microsoft Learn URL strings; some links are versioned or redirect to the same article.

Six cross-review agents studied the course content as learners: independently derived answers before comparing keys, mentally traced the lab examples, and compared technical claims with Microsoft Learn. All 50 modules were covered. The original 578 questions matched their keys; 45 rewritten scenario questions were independently rechecked after replacement. Refer to individual reports, which describe each review's scope and limitations.

- [Modules 1 and 50, plus capstone follow-up](tests/review-01-50.md)
- [Modules 2–10](tests/review-02-10.md)
- [Modules 11–20](tests/review-11-20.md)
- [Modules 21–30](tests/review-21-30.md)
- [Modules 31–40](tests/review-31-40.md)
- [Modules 41–49](tests/review-41-49.md)

Corrections included duplicate fixture task commands, missing STDERR detection contract, error-scope nuance, empty output-array example, architecture scenario ambiguity, canonical source links, script-file instructions, scenario-based assessment questions, more useful challenge feedback, and three fully annotated capstone scripts. Final code and content validation repeated following repairs.

## Functional evidence

- [Structural validation results](tests/validation-results.txt): 50/50 module data structures, every section with source refs and lab/assessment, unique command fixtures, options and answer indexes, adequate teaching blocks; phase bundles regenerated.
- [Offline behavior suite](tests/logic-results.txt): production render functions and command/quiz handlers exercised across all 50 modules with a minimal DOM adapter; 463 task fixtures, 313 section questions, 265 assessment questions, fail/retry, rejection of unrecognized commands, simulated saved-state reload/reset and certificate gate. This is not a real-browser or Windows test.
- JavaScript syntax checks passed on app.js and all five phase bundles.
- Actual cloud-browser preview: visual desktop inspection of module 1, 44 and capstone 50; tested guided task, mistake feedback, retry to 100%, persisted progress after reload and locked certificate before course mastery. Full browser automation script is provided but could not run here because local Chromium executable was absent. Mobile styles added, but full device/browser matrix not executed.
- No live PowerShell engine, MSI, employer systems, Intune tenant, or real Windows deployment tested; the command fixtures are deterministic exercises. The practical scripts were independently reviewed statically, not runtime executed. Optional practice is strictly personal disposable VM work; the certificate is personal completion only, not a Microsoft credential or guarantee of enterprise competence.

No unresolved content or offline behavior blockers at release. Real Windows verification remains a learner's separate hands-on exercise.
