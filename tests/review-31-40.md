# Independent student audit: Modules 31–40

Reviewed from the perspective of an endpoint administrator learning PowerShell. This is a content/fixture review, not a Windows runtime execution or real Intune deployment.

## Method
- Read all 30 sections in order, then independently selected responses to the six section checks and five module assessment questions per module before opening the recorded answer keys.
- Compared all 110 selected answers with the stored answer keys. Each answer was derivable from teaching; no answer-key disagreements.
- Inspected all 90 guided/challenge lab commands against their supplied synthetic outputs for command syntax, concept alignment, state transitions, and intended effect.
- Checked that sources are official Microsoft Learn and spot-verified relevant technical claims using Microsoft Learn search results.
- Reviewed lab safety: examples confined to illustrative paths/read-only inspection, harmless child processes, simulated state changes, supported WhatIf or controlled VM exercises. No live tenant or production execution.

| Module | Sections | Tasks | Independent answers matching key |
| --- | ---: | ---: | ---: |
| 31 Error handling | 3 | 9 | 11/11 |
| 32 Start-Process | 3 | 9 | 11/11 |
| 33 Exit codes & streams | 3 | 9 | 11/11 |
| 34 Logs | 3 | 9 | 11/11 |
| 35 ACLs & policy | 3 | 9 | 11/11 |
| 36 Signing & trust | 3 | 9 | 11/11 |
| 37 Debugging | 3 | 9 | 11/11 |
| 38 WMI/CIM | 3 | 9 | 11/11 |
| 39 CSV/JSON | 3 | 9 | 11/11 |
| 40 Idempotency | 3 | 9 | 11/11 |
| **Total** | **30** | **90** | **110/110** |

## Findings and corrections
- Module 31: clarified the distinction between statement-terminating and script-terminating errors.
- Module 33: made the empty success-stream array count unambiguous by using an array subexpression directly on Write-Warning rather than counting a variable that might be interpreted as null.
- Module 38: added Microsoft's documented MSI reconfiguration caution for Win32_Product; direct WMI class and collection examples for hardware and OS fields.
- Module 39: added a precise ConvertFrom-Json reference.
- Module 40: author independently corrected a duplicate exercise; reviewed conceptual progression and stateful fixture outputs.

## Residual observations
- Several MCQ distractors are intentionally basic, sometimes trivially rejectable, so the hands-on tasks and final practical project remain important for evaluating transfer to real workflows. The app shuffles option positions; positional answer patterns cannot be used directly.
- Many lab examples use simulated state from earlier commands. The supplied fixture is explicitly not a real PowerShell interpreter; real-world equivalence and precise formatting depend on PowerShell version and host.
- No Windows VM or live Intune environment was used in this review. Before applying commands outside the website the learner should use an isolated personal Windows VM, consult the linked source and vendor-specific guidance, and follow their approved boundaries.
- No known content blocker remains in this range based on independent reading, answer-key verification and fixture review.
