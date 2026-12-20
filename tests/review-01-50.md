# Student review: Module 1 and Module 50

Independent student reviewer: Intune curriculum author; no authorship of these modules. Review performed against the current JSON teaching, lab scenarios, questions and Microsoft Learn sources. The browser lab is a fixture-based simulator, not a real PowerShell, Windows or Intune session. This is a content-level walkthrough; the separate whole-course UI test covers interaction.

## Module 1

I read each of the five sections in order, derived the expected effects of all 16 lab tasks (read-only location, process/service, engine and environment, discovery/parameters, object members and selection, path existence), and solved all ten section checks and the ten final assessment questions before comparing against the stored answer indices.

- Section answer selections (zero-based): [1,2], [1,0], [1,1], [0,1], [1,0].
- Assessment selections: [1,1,0,2,1,1,1,0,1,1].
- Key comparison: 20/20 matched, with no unsupported answer.
- Beginner readiness: terminal vs shell vs OS, separate Windows PowerShell 5.1 and PowerShell 7, current profile vs actual user identity, read-only service/process/path evidence and objects all taught before use. Microsoft Learn overview and command references are appropriate and were cross-checked. Normal unelevated personal test is appropriate.
- Limitation: all five independent task explanations in the migrated module use generic wording ("Compare the displayed result with the concept you just studied") rather than individualized interpretation, although every task has meaningful teaching, instructions and expected output. Recommendation: enhance these explanations in the migrated data if possible without altering the approved original private site.
- No blocking technical or answer-key defects.

## Module 50

I read the five sections, traced the full fictitious Acme application lifecycle (15 lab tasks), and independently solved the 15 section checks and 15 final assessment items.

- Section answers: [1,2,0], [1,2,0], [1,2,0], [2,0,1], [1,2,0].
- Assessment answers: [0,1,2,0,1,2,0,1,2,0,1,2,0,1,2].
- Key comparison: 30/30 matched, with no unsupported answer.
- Verified substantive claims against Microsoft Learn Win32 add/assign/detect, packaging, Windows Installer switches, Intune extension logs and troubleshooting, registry views and PowerShell process-launch references. Prep tool outside the source, strict detection three-channel contract, version range and registry architecture, process wait/passthru, scoped MSI uninstall and 3010 handling, independent rollback and diagnostic evidence are correct.
- Practically traced the three synthetic device cases: A requires restart verification; B has a detection-view mismatch, not a failed MSI; C needs detailed MSI error analysis before release. The expected no-go decision follows the evidence.
- The detection challenge includes a full script in its hint; good scaffolding for a novice, but successful entry only proves execution of the guided fixture, not independent real-world script authoring. The capstone text explicitly separates simulation score from actual lab validation and provides a seven-case real-lab rubric. Preserve that distinction.
- Minor recommendation: shuffle or rotate answer order per attempt (assessment key is visibly periodic 0,1,2 repeated). The questions themselves are coherent and applied; randomization would reduce memorization of positions. No blocker.

Combined coverage: 10 sections, 31 lab tasks conceptually traced, 25 section quiz questions and 25 assessment questions independently solved (50/50 aligned). No claim of actual Windows commands or live tenant access. Separate UI regression should test score/retry, persistence and certificate gates.

## Follow-up review: added capstone script examples

Static line-by-line review of Install.ps1, Detect.ps1 and Uninstall.ps1 (no Windows runtime is available). Verified PowerShell syntax and argument construction by inspection: use of try/catch, native host guard, literal paths, PSScriptRoot, ProgramData log directory, unique timestamps, one formatted native argument string, supported MSI /i or /x /qn /norestart /L*v flags, Start-Process -Wait -PassThru, preservation of 3010 and nonzero result, and scoped exact fictional product identity. The detector performs only read operations, compares typed versions against both limits, writes one success message only for a positive match, and returns exit 1 on query/error or absence. The uninstall returns success for MSI 1605 only after independent absence checks and refuses ambiguous products. Uninstall immediate verification and pending-reboot validation are explained separately. No blocking static issues. Windows PowerShell process bitness is not by itself a guarantee of x64 native OS architecture or SYSTEM identity, and the teaching explicitly treats these as separate deployment preconditions. Script-level failures before MSI launch produce error stream evidence but may lack an MSI log; preserve and correlate agent/wrapper logging in real tests. Never run against employer devices; all three are illustrative scripts with synthetic package identifiers and require real-world validation.

## Retake of independently rewritten assessments in Modules 41–49

Derived answer keys for all nine new scenario-based assessments from the taught content, then compared with saved keys. Results:

| Module | independently selected zero-based answers | result |
| --- | --- | --- |
| 41 | 2,1,0,0,1 | 5/5 |
| 42 | 0,0,1,2,0 | 5/5 |
| 43 | 2,0,2,1,0 | 5/5 |
| 44 | 2,1,2,0,0 | 5/5 |
| 45 | 1,0,1,1,1 | 5/5 |
| 46 | 1,2,2,2,1 | 5/5 |
| 47 | 2,2,2,0,0 | 5/5 |
| 48 | 2,1,0,0,2 | 5/5 |
| 49 | 1,1,2,0,2 | 5/5 |

45/45 match. Every assessment scenario rests on taught concepts in the module. The stronger distractors distinguish real traps (e.g., wrong detection view, positive output in a negative detection branch, code preservation, misleading package evidence and incomplete paging). Combined review coverage for this reviewer: 95 conceptual assessment/check answers independently derived, all matched; 31 static lab-task walkthroughs, three complete illustrative code examples inspected. No Windows runtime execution or cloud service access claimed.
