# Independent student review — Modules 02–10

**Reviewer:** separate module author (31–40), not the author of these modules.
**Scope:** 9 modules, 27 teaching sections, 54 guided tasks and 27 independent tasks, 54 knowledge-check questions, 45 module-assessment questions (99 total). Reviewed the displayed-content equivalent in JSON, including text, questions, commands, simulated outputs and source links. Derived quiz answers from the lessons without displaying answer keys, then compared authored keys. This is a content and fixture audit, not an actual Windows execution or browser walkthrough.

| Module | Section knowledge checks | Assessment | Total |
|---|---:|---:|---:|
| 02 Cmdlets | 6/6 | 5/5 | 11/11 |
| 03 Discovery/help | 6/6 | 5/5 | 11/11 |
| 04 Parameters/quoting | 6/6 | 5/5 | 11/11 |
| 05 Variables/types | 6/6 | 5/5 | 11/11 |
| 06 Objects | 6/6 | 5/5 | 11/11 |
| 07 Pipelines | 6/6 | 5/5 | 11/11 |
| 08 Comparisons | 6/6 | 5/5 | 11/11 |
| 09 Conditions/loops | 6/6 | 5/5 | 11/11 |
| 10 Functions | 6/6 | 5/5 | 11/11 |
| **Combined** | **54/54** | **45/45** | **99/99** |

Each original question was answerable from its assigned teaching, with useful explanations. Commands and expected output semantics were inspected; OS table output and registry/path examples are clearly fictional and environment-dependent. No actual PowerShell runtime was used. All 33 original distinct Microsoft Learn references opened successfully in the web tool, as did two new references (about scripts and execution policies).

## Findings and corrections

- Module 02 independent prompt "Identify the command type" could reasonably lead a student to return only the property. Changed it to explicitly request full metadata from Get-Command, matching the simulated expected command.
- Module 04 quoting question included a confusing pseudo-quoted distractor. Changed it to a clear literal string without the dollar sign.
- Module 10 previously introduced functions but did not walk a beginner through saving and invoking a script file. Added explicit Notepad/VS Code instructions, verifying .ps1 versus .txt extension, Set-Location, Get-ChildItem, relative invocation, full-path invocation with call operator, and safe policy inspection. Added official Microsoft Learn references and a replacement assessment item testing the new skill. Independently checked its correct answer is index 0.
- Module 08 source assessment answer keys were clustered in one position; application shuffles visible options deterministically (confirmed in code). The data keys remain intact.
- Found no blocking factual errors in the reviewed teaching. Content moves progressively from command discovery through version-aware comparisons and reusable functions, without performing machine modifications.

## Limitations

Simulator responses represent prescribed fixture commands, not semantic evaluation of arbitrary valid PowerShell. Some equivalent command variants may be rejected; lesson UI discloses this and allows hints/revealed examples. Real Windows, process bitness, native commands, app installation, and Intune management require separate authorized disposable-VM tests. Multiple-choice distractors are appropriate for foundational recognition but do not replace open-ended script writing; the optional real practice exercises and advanced capstone are important for actual skill transfer.
