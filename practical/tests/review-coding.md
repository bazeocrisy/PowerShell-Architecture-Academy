# Independent student review — PowerShell Coding Lab (C01–C12)

Reviewer role: learner with beginner knowledge progressing toward enterprise Win32 packaging. I read teaching, evidence, practice, prompts and choices without loading answer keys; recorded responses in `student-coding-answers.json`, then ran the independent comparator.

**Result before subsequent answer-position edits:** 12 of 12 lessons; 36 of 36 tasks; 36 of 36 assessment questions. No mismatches. This is a simulated/student content and answer-key audit, not execution of Windows PowerShell or an Intune deployment.

| Lab | Solution trace | Assessment |
|---|---|---|
| C01 | Get-Command, Get-Help -Examples, Get-Service -Name identify the command, documentation and service separately. Running is a point-in-time state. | 3/3 |
| C02 | Join-Path using $PSScriptRoot yields the script-relative path; Test-Path -LiteralPath -PathType Leaf confirms the fixture; double quotes expand environment variables. | 3/3 |
| C03 | Filter current objects by Status, then select Name and Status. Format only for terminal display. | 3/3 |
| C04 | Read a named registry property and inspect process architecture. Match native x64 view; HKCU is account-scoped. | 3/3 |
| C05 | Cast numeric version strings; compare numeric threshold and major version policy. 2.10 exceeds 2.9; absent components differ from 0. | 3/3 |
| C06 | Typed function parameters bind version strings, one Boolean is emitted. Loose success-stream output contaminates predicate. | 3/3 |
| C07 | Format timestamp, level and message, append to literal log file with stopping behavior. Keep diagnostics separate from detection. | 3/3 |
| C08 | Start benign cmd.exe with -Wait -PassThru, inspect $p.ExitCode; 3010 means installer success / reboot required. | 3/3 |
| C09 | Query errors must terminate to reach catch; successful process launch and nonzero child code are separate. | 3/3 |
| C10 | Presence plus version condition controls positive stdout and zero exit only; otherwise nonzero without output. | 3/3 |
| C11 | In fixture with guaranteed absent-or-directory input, create once, verify on repeated calls. Conflict stops rather than deletes. | 3/3 |
| C12 | Analyze static rules and assert below/equal version boundary using Pester. These do not replace lifecycle acceptance. | 3/3 |

## Evidence and source check

All listed reference URLs were independently opened through the web retrieval tool, except one version-specific URL that did not resolve there. The canonical Get-ItemPropertyValue page did resolve, including the read-only syntax, and C04's author was notified to update that URL; the registry provider and registry redirector pages corroborate the view/scoping teaching. Intune Add and Assign Win32 Apps confirmed the script detection contract. The Microsoft Learn Windows Installer return code and Start-Process pages support C08. Version API and comparison operator pages support C05/C06. The Windows PowerShell 5.1 docs cover command discovery, quoting, automatic variables, filtering/projecting, filesystem operations, logging and try/catch. The PSScriptAnalyzer source and Pester v5 documentation independently confirm C12's static versus behavioral distinction and assertion pattern. Some canonical sources default to newer PowerShell versions; the course explicitly targets Windows PowerShell 5.1 syntax, with Pester v5 available only as an optional dependency.

## Findings and safety

- No missing concept was needed to derive an answer. Exact-answer comparator accepted all independently entered solutions, not just choice questions. Source-specific checks remain appropriate for production.
- Existing assessments tend toward answer indexes 0 or 1 and sometimes repeat the same ordering, making them easier to guess. Recommend deterministic shuffle with the answer key remapped; coding author informed. Update the recorded indexes if changed.
- Instructor notes consistently avoid claims that a browser simulation is actual command execution. VM practice uses test files, read-only OS queries, benign process codes, dedicated child processes and no real Intune connection. Optional local testing tools are not installed automatically.
- I did not use a Windows host, execute a local MSI, validate vendor-specific installers, or touch a work endpoint. Real lifecycle/hardware behavior remains to validate in an approved personal VM.

