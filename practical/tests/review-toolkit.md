# Toolkit student audit

Independent first-pass answer transcript: read each scenario, evidence item, choice prompt and option without reading the keys, hints or feedback. Choice indices below are zero-based; code is the independently derived intended reply.

| Module | Lab choices / code | Knowledge answers |
|---|---|---|
| K01 | 0; `Get-CimInstance -ClassName Win32_OperatingSystem \| Select-Object -ExpandProperty Caption`; 1 | 0, 1, 2 |
| K02 | 1; `[version]$installed -ge [version]$minimum`; 2 | 1, 0, 2 |
| K03 | 1; `Test-Path -LiteralPath 'C:\ProgramData\Fictional\config.json'`; 0 | 0, 1, 2 |
| K04 | 1; `Get-Content -LiteralPath 'C:\Lab\AppActionProcessor.log' -Tail 20`; 0 | 0, 1, 2 |
| K05 | `whoami`; 0; 1 | 1, 0, 2 |
| K06 | `git diff`; 1; 2 | 0, 1, 2 |
| K07 | `Invoke-Pester -Path .\Tests -Output Detailed`; 1; `Invoke-ScriptAnalyzer -Path . -Recurse` | 1, 0, 2 |


## Results

- 21 of 21 guided tasks correct and accepted by the published examples or exact choice index.
- 21 of 21 knowledge answers correct; total 42/42.
- Teaching, evidence and prompts were consistent. Context-sensitive ProcMon interpretation, identity versus bitness, installer-vs-detection distinction, and the limitations of static analysis and source control were explicitly tested.
- The seven modules lead from isolation through diagnostics, SYSTEM awareness, source control and unit testing. This is a complement to the core lessons, not a separate introductory course.
- All 17 unique referenced URLs were opened and resolved to actual official Microsoft Learn, Pester or PSAppDeployToolkit documentation. Some legacy Intune and virtualization URLs redirect to the current official article. Pester and PSAppDeployToolkit are community project sources and are identified as such.

## Starter script safety review (static)

The library contains a fictional JSON application, not a true software installer. Verified by reading every PowerShell script, the Pester test suite and the README. No PowerShell runtime was available in this audit environment, therefore the PowerShell commands and Pester tests have not been executed. The student/browser scores are simulated and cannot be represented as real VM runtime evidence.

Checked:

- No network requests, credentials, tenant changes, registry writes, services, actual MSI/EXE installation, automatic elevation, execution policy bypass, reboot, or recursive deletion.
- Initialize creates a new unique, marked directory. Root and named marker checks restrict writes to that designated personal temp child, reject reparse-point roots and markers, and check fixed known target filenames. The README accurately describes remaining hard-link/concurrency limitations and requires a disposable VM.
- The mock installer uses script-relative trusted source, verifies expected source/destination identity, refuses overwriting unknown/malformed state and does not downgrade equal/newer state. Detection is read-only, positive only with valid identity/version, and exits nonzero on absent/malformed state. This minimum-only contract deliberately differs from the final practical assessment's bounded-version example.
- Uninstall targets only the recognized fictional marker, verifies absence and preserves evidence. Requirement output is explicitly not a real enrollment, licensing or architecture check.
- Remediate uses child PowerShell processes to expose exit boundaries and re-detect after repair; README says this is not a drop-in Intune Remediations upload.
- Pester includes valid version equality/ordering/malformed cases and rejects unsafe roots. The sample tests are unit checks, not full installation or integration validation.
- Documentation explains standard-user Windows PowerShell 5.1, explicit setup steps, read-only evidence and safe checkpoint rollback. It forbids arbitrary recursive cleanup and employer systems.

### Defensive improvement requested

The original common helper used Get-Item -ErrorAction SilentlyContinue when inspecting an existing file. Any inspection error should stop the script; only an actual ItemNotFoundException qualifies as normal absence. The toolkit author applied the change, and the updated helper was inspected: it now uses -ErrorAction Stop and catches only [System.Management.Automation.ItemNotFoundException]. Other inspection errors propagate to the caller. Also suggested pinning the Set-PSBreakpoint Microsoft Learn reference to Windows PowerShell 5.1.

### Remaining validation

Follow the downloadable README lifecycle in an authorized disposable Windows VM: requirement, absent detection, installation, positive detection, repeat installation, exact marker removal, negative detection, repair and re-detection. Run Pester and PSScriptAnalyzer there, capture output and logs, and execute the manual engineering assessment rubric. The browser cannot create a VM, provision a real Intune tenant, or run these scripts, so those checks are explicitly not executed here.
