# Independent student and safety audit: infrastructure toolkit and practical assessment

## Test boundary and original course protection

- Compared every existing module source (`content/01.json` through `content/50.json`) and the five generated `phase-*.js` bundles in the local index against the corresponding GitHub default-branch file blob hashes, via the GitHub connector: **55/55 exact matches** before practical additions. Baseline module/index digest (ordered index records): `f7472bfdd29ef1869e3bb2daf2b30558442cc76f10f7d31d6a6cb6b39d2afc6b`.
- Re-ran the existing `node tests/logic.cjs` offline suite: 50 modules, 463 tasks, 313 section checks, 265 assessment questions; persistence, reset, completion certificate, retry and unsupported-response rejection all passed.
- The practical app uses a separate browser storage key and links to the correct original module routes. It escapes teaching, evidence, prompts, options and student feedback before HTML interpolation.
- Browser labs check answers against curated cases and synthetic evidence. They do not execute PowerShell. The downloadable scripts were independently reviewed statically for their behavior, contracts and safety boundary. No Windows VM, native PowerShell runtime, Pester runtime or live Intune tenant is available in this audit environment. These were not execution-tested and no actual software deployment occurred. Actual optional Windows procedures must still be performed by the learner.

## Downloadable starter script review

Checked `Initialize-Lab.ps1`, `Lab.Common.ps1`, `Install.ps1`, `Detect.ps1`, `Uninstall.ps1`, `Requirements.ps1`, `Remediate.ps1`, `Write-Log.ps1`, `Tests/Academy.Tests.ps1`, synthetic source manifest, README and deployment record.

- Required direct GUID-shaped temp directory; matching lab marker; reject known reparse points and directories; validate known filenames. The scripts write only the fictional state and log in that intended lab folder. No registry operations, real application installation, network downloads, credentials, tenant or recursive deletion.
- Installation reviews identity and numeric version; corrected during review to refuse unknown/malformed state or newer-version overwrite, with repeat-safe equal/newer handling as described in the learner instructions. Corrected potentially ambiguous TrimEnd char binding. Uninstallation only targets recognized mock state and verifies absence.
- Distinguishes detection's success-output/exit contract from remediation's trigger, and requirement output comparison. Uses separate Windows PowerShell processes and immediate exit capture to avoid ending the learner's interactive shell.
- README says no work-managed device, no SYSTEM, no security policy bypass, and to use an isolated disposable VM. The path checks are guardrails, not a hardened sandbox against hard links, adversarial state or concurrent modifications. Pester tests demonstrate limited unit-level cases rather than claiming real installation coverage. Official Pester v5 guide has an explicit versioned URL; flagged obsolete unversioned link which now resolves v6.
- Source cross-check: Microsoft Learn's [Win32 app documentation](https://learn.microsoft.com/en-us/intune/app-management/deployment/add-win32), [PowerShell 5.1 automatic variables](https://learn.microsoft.com/en-us/powershell/module/Microsoft.PowerShell.Core/about/about_automatic_variables?view=powershell-5.1), [PSScriptAnalyzer overview](https://learn.microsoft.com/en-us/powershell/utility-modules/psscriptanalyzer/overview), [Pester v5 quick start](https://pester.dev/docs/v5/quick-start) and [PSAppDeployToolkit introduction](https://psappdeploytoolkit.com/docs/introduction) all opened. The last two are project documentation, not Microsoft-owned sources; the course should label that distinction.

## Practical assessment: independent student attempt

Method: rendered the four cases with `node practical/tests/independent-student.cjs prompt practical/content/exam.json`, which excludes correct-answer data, feedback and hints. Derived all choices and commands directly from case evidence, exact task constraints and prior course concepts. Wrote submitted responses separately before invoking the checker. Initial result: **23/23 task responses, 20/20 knowledge responses (43/43 total)** on four cases. This is a reasoning self-study audit, not a native script execution test.

| Case | Tasks | Knowledge | Independent reasoning evidence |
|---|---:|---:|---|
| E01 Release intake | 5/5 | 5/5 | Compute SHA256, inspect Authenticode, hold mismatched artifact even when signer is expected, only LAB-A eligible after provenance resolution, LAB-E lacks delivery readiness. |
| E02 Install wrapper | 6/6 | 5/5 | Create log directory, quote MSI/log paths in argument string, wait for and retain child process; preserve 3010; terminating pre-launch setup errors cannot be success. |
| E03 Detection/upgrade/rollback | 6/6 | 5/5 | Read marker, cast versions to System.Version and check range, verify executable presence, positive-only stdout plus zero, in-place upgrade without pre-uninstall. |
| E04 Incident diagnosis | 6/6 | 5/5 | Select-String with literal match/context, inspect ACL (no mutation), trace access denied and 32-bit registry mismatch, review pending restart, pause broader rollout. |

All **19 unique initial Microsoft Learn exam reference URLs** resolved, including redirected legacy Win32 documentation. Suggested explicit Windows PowerShell 5.1 version qualifiers for relevant command reference links where missing. Requested the exam author align the E03 version requirement with both marker and executable-version evidence if that is the stated contract. Checked a suspected doubled-separator issue; independent parsed-JSON inspection confirms the evidence uses conventional single Windows separators; the doubled-backslash display was tooling escaping, not a content defect. Recheck revised exam below.

## Toolkit: independent student attempt

Method: read only the rendered toolkit teaching, scenarios, synthetic exhibits and question choices. Derived responses before opening answer keys. `node practical/tests/independent-student.cjs compare practical/content/toolkit.json /tmp/toolkit-answers.json` reported **7/7 exercises, 21/21 practical task responses and 21/21 knowledge responses; zero mismatches**.

| Case | Tasks | Knowledge | Selected reasoning and command |
|---|---:|---:|---|
| K01 Personal lab | 3/3 | 3/3 | Clean test VM and preserve source/evidence before revert; `Get-CimInstance -ClassName Win32_OperatingSystem \| Select-Object -ExpandProperty Caption`. |
| K02 Visual Studio Code | 3/3 | 3/3 | Break before failing comparison; `[version]$installed -ge [version]$minimum`; old/equal/new/malformed tests. |
| K03 ProcMon | 3/3 | 3/3 | Correlate CreateFile ACCESS DENIED with wrapper error; `Test-Path -LiteralPath 'C:\ProgramData\Fictional\config.json'`, inspect context rather than weaken controls. |
| K04 CMTrace/IME | 3/3 | 3/3 | AppActionProcessor for detection; `Get-Content -LiteralPath 'C:\Lab\AppActionProcessor.log' -Tail 20`; installer success not detection success. |
| K05 Context | 3/3 | 3/3 | `whoami`; SYSTEM differs from interactive account; script-relative package files. |
| K06 Git | 3/3 | 3/3 | `git diff`; deployment record ties source hash and tests to revision; no production logs/secrets. |
| K07 Pester/analyzer | 3/3 | 3/3 | `Invoke-Pester -Path .\Tests -Output Detailed`, `Invoke-ScriptAnalyzer -Path . -Recurse`; unit tests + static review are not live package verification. |

All 17 unique toolkit source URLs opened, comprising 15 Microsoft Learn resources and two distinctly identified community project documentation resources (Pester and PSAppDeployToolkit). Cross-checked official Intune log responsibilities, custom detection stdout/stderr/exit code contract, and PsExec local-only operation when no computer is specified. Suggested K01 assessment question 1 reword the keyed option to describe the actual risk a clean baseline avoids, rather than the desired behavior; author notified.

## Correction re-test and final verdict

- K01 question 1 now correctly states the risk: false confidence caused by developer artifacts or prior installation state. Re-ran all toolkit answers against revised content: **42/42**.
- E03 case now explicitly requires both numeric marker AND binary file versions within the approved range; it adds a binary-version read and range comparison. This removes the pedagogical mismatch between stated policy and tasks. Before viewing keys, derived `$binaryVersion = (Get-Item -LiteralPath 'C:\Program Files\LedgerLab\Agent\Agent.exe' -ErrorAction Stop).VersionInfo.FileVersion` and a `[version]`-cast lower/upper comparison. Re-ran all assessment cases with the two new responses: **25/25 tasks and 20/20 knowledge questions (45/45)**.
- Accessibility finding: practical app skip-to-main anchor initially navigated to overview owing to the hash router; app author corrected the handler to preserve the current lab and move focus to main, confirmed in source.
- Final original-course regression again passed all 50 modules; file digest unchanged and no working-tree diff in the original course's 50 JSON modules or five phase bundles.
- Independently derived exact student response records are retained in `student-toolkit-answers.json` and `student-exam-answers.json` for automated replay with the reviewer utility. The learner is still encouraged to solve without consulting these files.
- **No outstanding blocker found in reviewed content/script safety by static and simulated review.** Real Windows/Pester/Intune execution remains explicitly unverified; the browser assessment and manual VM rubric correctly distinguish that limitation. Whole-site browser/runtime validation and deployment verification are separate from this content audit.
