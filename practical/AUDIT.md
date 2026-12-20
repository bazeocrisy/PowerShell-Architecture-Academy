# Practical Engineering Lab — release audit

Audit date: December 19, 2026 (Eastern time). This is an independent personal training extension, not Microsoft certification or production validation.

## Curriculum and student reviews

| Track | Exercises | Tasks | Knowledge checks | Independent review |
|---|---:|---:|---:|---|
| Personal lab and tools | 7 | 21 | 21 | [42/42](tests/review-toolkit.md) |
| PowerShell coding | 12 | 36 | 36 | [72/72](tests/review-coding.md) |
| Packaging workshop | 10 | 30 | 30 | [60/60](tests/review-packaging.md) |
| Troubleshooting academy | 12 | 36 | 36 | [72/72](tests/review-troubleshooting.md) |
| Practical assessment | 4 | 25 | 20 | [45/45](tests/review-exam.md) |
| Total | 45 | 148 | 143 | 291/291 aligned responses |

Six agents wrote or independently reviewed the new material. Cross-reviewers derived responses from the teaching and evidence, checked answers against the keys and corrected unclear prompts, legitimate alternative syntax, source redirects, and assessment wording. Another independent reviewer replayed toolkit and revised exam cases: [report](tests/review-toolkit-exam.md). The curriculum includes 74 code tasks and 86 distinct documentation URLs across Microsoft Learn and relevant official vendor sources. These are instructional simulations, not actual package installations.

## Regression and interaction audit

- [Schema validation and bundle generation](tests/validation-results.txt): 45 exercises, all pass. Each links to Microsoft Learn.
- [Practical logic harness](tests/logic-results.txt): all 45 exercises passed with wrong/correct responses, retry, exam submission gate, completion, first-attempt record, saved progress and reset isolation. JavaScript syntax checks passed.
- [Original course regression](tests/original-regression.txt): all 50 modules passed, including 463 tasks, 313 checks and 265 assessment items. Original 50 lesson JSON files, five phase bundles, app.js and style.css were verified unchanged against the original repository/index. Only the original home page sidebar link and README were added outside the new practical directory.
- Desktop browser preview: original course to practical link, dashboard, coding lab, incorrect/correct responses and synthetic output, reload persistence, assessment rejecting incomplete submission and withholding solutions. Browser sample smoke test, not a full desktop/tablet/phone matrix.
- Starter ZIP passed archive integrity test. Starter scripts were statically reviewed for sandbox boundaries, explicit path validation, and fail-closed checking; they operate only on fictional marker state. No package binaries or actual tenant credentials are bundled.

## Limits and recommended real-world verification

The browser grades curated code strings, not arbitrary PowerShell execution. A valid but unmatched implementation may need comparison with the worked solution or independent VM rubric. Logs, payload names, hashes, device records and exit code fixtures are synthetic. Actual Windows execution, Pester execution, real installer behavior, registry changes, and Intune assignment/delivery have not been tested because no authorized Windows VM or test tenant was available. Never practice on a work-managed endpoint. Follow the optional disposable personal VM procedures, official vendor source documentation and [manual practical rubric](content/exam-rubric.md). Browser storage is local and separate from the original course; no cross-device synchronization. The completion record is personal study evidence, not a Microsoft credential.

## Reproduce the automated checks

From the repository root:
```sh
node practical/tests/validate.cjs
node practical/tests/logic.cjs
node tests/logic.cjs
node practical/tests/independent-student.cjs compare practical/content/coding.json practical/tests/student-coding-answers.json
node practical/tests/independent-student.cjs compare practical/content/toolkit.json practical/tests/student-toolkit-answers.json
node practical/tests/independent-student.cjs compare practical/content/exam.json practical/tests/student-exam-answers.json
```
