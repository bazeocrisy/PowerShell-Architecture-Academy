# Independent student-content review: Modules 41–49

Reviewer: capstone author, separate from original Modules 41–49 author. Review was conducted in the role of a learner who has worked through the prerequisite material and needs to connect PowerShell to real endpoint engineering.

## Scope and results

- Read all 27 teaching sections, followed the 54 guided task command/fixture pairs and 27 independent challenge command/fixture pairs, and independently reasoned through all 54 section questions plus 45 module assessment questions (99 original items). All original answer keys agreed with the taught concepts.
- Checked the underlying Microsoft Learn evidence for IME/logs, platform-script execution/retry/order, custom requirement and detection contracts, Remediations, MSI result codes, Windows servicing/DISM/WUSA, Graph app inventory/paging/national cloud and Win32 package monitoring. Added source references where additional important technical facts needed direct support.
- Independently checked that each module has distinct task commands for each section, valid source reference indexes, sufficient questions and an explicit synthetic environment. The 81 simulated lab tasks teach safe, bounded reads or explicitly fictional changes.
- Replaced the 45 original module assessment questions with scenario-oriented checks and plausible distractors while preserving the tested concepts. Varied option positions deterministically; retained section questions and re-ordered choices.
- Reviewed original Module 1 migration separately: five section titles, original HTML teaching bodies, 16 task commands and 10 section answer keys exactly matched the previous approved source. Ten final assessment items retained.

| Module | Learner's conclusion | Correction implemented |
|---|---|---|
| 41 IME | Distinguish local service from cloud app policy; identify earliest missing stage and relevant logs. | Assessment now tests event order, requirement logs and recent evidence. |
| 42 Platform scripts | Run identity/bitness are not assignment type; retries and ordering have specific limitations. | Author fixed duplicate challenge to use IsSystem; reviewer retained it. Assessment tests context, timeout and prerequisite ordering. |
| 43 Requirements | Eligibility is distinct from detection; one valid typed output, zero exit for comparison, test threshold boundaries. | Stronger scenarios differentiate failure-to-query from valid below-threshold state. |
| 44 Detection | Installed requires success exit, nonempty output and no STDERR; false positives/negatives matter. | Assessment tests false positive stdout, numeric version comparison and registry architecture. |
| 45 Remediations | Exit 1 triggers configured repair, unlike Win32 detection. Repeat safely and verify the postcondition. | Independent exercise now returns explicit exit 1, not just message text; error/non-triggering branch teaching strengthened. |
| 46 Troubleshooting | Treat applicability, content, process execution and detection as separate events. | Added Microsoft's MSI error-code reference and more realistic scenarios. |
| 47 Servicing | KB inventory is not complete patch proof; use release branch/build and servicing evidence, pending state and reboot. | Added Microsoft release-cycle/build links and 24H2 checkpoint prerequisite explanation. Scenarios challenge KB-only reasoning. |
| 48 Graph | Configured app inventory differs from installed state; read-only scopes, national cloud, paging and context verification. | Clarified test-tenant work/school account versus consumer Microsoft account; assessment tests operational decisions. |
| 49 Deployment testing | Whole lifecycle, controlled pilot, exact evidence and rollback criteria. | Assessment now tests hash interpretation, false positives, distinct pilot statuses, release pause and personal-lab boundaries. |

## Verification limitations

This is an independent teaching/assessment and static fixture review, not execution against a Windows endpoint or Intune tenant. An attempted Chromium/Playwright interactive session failed because the system launcher exists but its executable is missing. The application maintainer must separately perform browser walkthroughs and verify all interactive state changes before release. All exercises are explicitly synthetic, and no credential, live tenant, employer data, package upload, or endpoint mutation was used.
