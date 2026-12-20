# Native PowerShell starter library — Academy fictional app

These are teaching scripts, not universal enterprise installers. They represent a mock **Academy Mock Application** at version 2.10.0 with a JSON state marker. There is no MSI, EXE, service, registry write, download, credential, or tenant connection. Nothing in the course browser runs these files. Use only your own disposable Windows VM and standard user account; not a work device, not SYSTEM. Never deploy them to Intune unchanged.

## Prepare the lab

1. Download the entire scripts folder (including Source and Tests) from the Academy. Extract to a folder in your personal VM. Inspect the files. Use Windows PowerShell 5.1 (not PowerShell 7 for this demo), then change to that extracted folder.
2. Follow your own machine's approved execution policy. If it blocks a script, inspect policy and consult Microsoft Learn. **Do not disable protections or use an execution-policy bypass.** Files downloaded from the Internet may require an approved trust/unblocking process.
3. Initialize a unique temp sandbox; this command creates a new GUID-named directory and writes a marker file. It returns the path.

```powershell
$lab = & .\Initialize-Lab.ps1
$lab
```

The following calls use a separate Windows PowerShell process for each script. That makes the exit-code boundary observable without ending your interactive shell.

```powershell
powershell.exe -NoProfile -File .\Requirements.ps1 -LabRoot $lab
$LASTEXITCODE    # 0, Ready
powershell.exe -NoProfile -File .\Detect.ps1 -LabRoot $lab
$LASTEXITCODE    # 1, no detection string
powershell.exe -NoProfile -File .\Install.ps1 -LabRoot $lab
$LASTEXITCODE    # 0
powershell.exe -NoProfile -File .\Detect.ps1 -LabRoot $lab
$LASTEXITCODE    # 0, Detected: 2.10.0
Get-Content -LiteralPath (Join-Path $lab 'activity.log')
powershell.exe -NoProfile -File .\Install.ps1 -LabRoot $lab
$LASTEXITCODE    # 0, no changes (repeat-safe)
powershell.exe -NoProfile -File .\Uninstall.ps1 -LabRoot $lab
$LASTEXITCODE    # 0
powershell.exe -NoProfile -File .\Detect.ps1 -LabRoot $lab
$LASTEXITCODE    # 1
powershell.exe -NoProfile -File .\Remediate.ps1 -LabRoot $lab
$LASTEXITCODE    # 0, mock repair then re-detection
powershell.exe -NoProfile -File .\Uninstall.ps1 -LabRoot $lab
```

The scripts validate an explicit root inside the current user's temp directory. They accept only a GUID-shaped lab name, reject directory/reparse-point markers, require a matching lab identity marker, check known destination files, and never recursively delete directories. These checks are useful guardrails, not a hardened sandbox against an adversarial local user, hard links or concurrent changes. Do not tamper with the directory while running scripts. A personal VM/checkpoint is the actual isolation boundary. The logs and marker remain inside the sandbox. After reading the log, revert your checkpoint or close your disposable Windows Sandbox; do not run recursive cleanup commands.

A detection result of 1 with empty stdout is an example of the absent state. Unexpected errors produce stderr and exit 1. For custom Win32 app detection the service considers nonzero exit or stderr failure and needs exit 0 plus stdout to detect. Remediations have a different contract: detection exit 1 triggers remediation. The `Remediate.ps1` script is a local teaching repair wrapper, **not a script to upload as-is**. Requirement scripts use an explicitly configured output comparison; the sample simulates a String requirement equal to Ready.

## Files and concepts

| File | Purpose and why it matters |
|---|---|
| Initialize-Lab.ps1 | Generates a unique lab root. New-Item creates a directory, Out-Null discards the object; Write-Output returns only the root. |
| Lab.Common.ps1 | Path normalization and allowance checks, reparse-point checks, exact identity marker, fixed known filenames, typed numeric version comparison. |
| Source/AcademyApp.json | Fictional product manifest: name, version, publisher. This stands in for an installed application in the demo. |
| Install.ps1 | Checks source and destination identities, compares versions and refuses unknown or newer state overwrite, writes the fictional marker, logs, returns a deliberate exit code. |
| Detect.ps1 | Reads only, validates the expected product name and minimum version, emits a detection message only on success. |
| Requirements.ps1 | Reads environment evidence and emits a scalar output for a configured comparison. Not a claim about device enrollment or license. |
| Uninstall.ps1 | Removes only the exact, recognized marker (non-recursive), verifies absence, and preserves logs. Idempotent for absence. |
| Write-Log.ps1 | Creates UTC timestamps and structured compact JSON log lines. Dot-source to import the function from a script directory. Add-Content writes a line. No password/token/employee info. |
| Remediate.ps1 | Reuses the detector and installer as subprocesses; copies LASTEXITCODE immediately, refuses unexpected marker content, verifies final state. |
| Tests/Academy.Tests.ps1 | Pester tests for numeric comparisons and boundary rejection. Not a full integration test. |
| Docs/Deployment-Record.md | A template for documenting source, architecture, commands, versions, return codes, tests, evidence and rollback. |

## Test and analyze (optional modules, personal VM only)

Follow the official module installation guidance and inspect package publishers/versions before installing them yourself. Use Pester 5 syntax, not the legacy Windows inbox Pester 3 syntax.

```powershell
Get-Module -ListAvailable Pester,PSScriptAnalyzer | Select Name,Version
# If the required modules are not installed, review the official installation pages:
# Pester v5 and PSScriptAnalyzer are community/Microsoft modules, respectively.
Import-Module Pester -MinimumVersion 5.0
Invoke-Pester -Path .\Tests -Output Detailed
Invoke-ScriptAnalyzer -Path . -Recurse
```

A static warning is a review clue, not proof of failure. Pester unit tests cover specified cases only; the real VM lifecycle remains necessary. The toolkit is designed for Windows PowerShell 5.1; actual Windows execution and module installation were not available in the browser-course audit. Use the VM to verify behavior before relying on it. PSAppDeployToolkit is an optional community framework; learn native wrappers before choosing it.

## Sources

- [Microsoft Learn — automatic variables](https://learn.microsoft.com/en-us/powershell/module/Microsoft.PowerShell.Core/about/about_automatic_variables?view=powershell-5.1)
- [Microsoft Learn — PSScriptAnalyzer](https://learn.microsoft.com/en-us/powershell/utility-modules/psscriptanalyzer/overview)
- [Microsoft Learn — add Win32 apps](https://learn.microsoft.com/intune/app-management/deployment/add-win32)
- [Pester — official Quick Start](https://pester.dev/docs/v5/quick-start)
- [PSAppDeployToolkit — official introduction](https://psappdeploytoolkit.com/docs/introduction)
