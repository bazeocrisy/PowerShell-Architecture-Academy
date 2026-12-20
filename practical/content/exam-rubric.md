# Practical Engineering Assessment: manual VM performance rubric

The four browser cases assess independent reasoning against fictional evidence. Their score is not proof that a script executes correctly on Windows or that an app can deploy through Intune. Browser code tasks use a documented set of expected examples, not a PowerShell runtime. Equivalent syntax can earn credit in this separate hands-on rubric. No certificate, score or result constitutes Microsoft certification or employer authorization.

## Scope and safety

Use your own authorized disposable Windows test VM, a fresh checkpoint and user-owned scratch folders. Use the fictional file-based app in the Academy's starter library or harmless text-file/process fixtures, never a made-up MSI GUID or an existing employer-managed app. Avoid exposing personal identifiers in evidence. Do not upload real company diagnostics or passwords, do not modify production tenants, do not grant broad ACLs, force a reboot, or disable protections. SYSTEM identity experiments, if needed, are restricted to authorized disposable local VMs and intentionally harmless read-only statements. Obtain approved, authentic installer artifacts and separately verify vendor evidence before testing real installers; never assume the fictional commands identify actual products. Guest operating systems and virtualization require appropriate licenses, supported hardware and any needed administrative authorization.

## Candidate deliverables

Produce a folder containing:

1. **Intake.md**: package identity, source, independently verified digest and signer, architecture, requirements and approval scope.
2. **Install.ps1 / Uninstall.ps1 / Detect.ps1 / Requirements.ps1**: readable, narrowly scoped, non-destructive fictional fixture scripts (or approved VM-only package wrappers). Include a README and a short comment explaining the purpose, expected result and error handling for each logical block.
3. **TestResults.csv**: record case ID, expected state, observed state, host PowerShell version/bitness, execution context, stdout/stderr, wrapper exit code, child exit code if relevant, log location and pass/fail. For actual MSI, include authentic product identity and reboot handling.
4. **IncidentReport.md**: each of the three supplied incidents explained using evidence, chronology, leading hypothesis, read-only verification, targeted next step and release verdict. Record why alternatives were rejected.
5. **Rollback.md**: prove the fixture can be re-run without unintended changes, restore the previous version using a safe scratch fixture or approved vendor method, preserve separately created user-data marker and re-verify state.

## Scoring: 100 possible points

| Criterion | Points | Full-credit evidence |
|---|---:|---|
| Intake and applicability | 15 | Authenticity checks, exact artifact digest, source and approval record, architecture, build, storage and delivery-readiness distinction; unresolved mismatches stop release. |
| Install wrapper | 20 | Correctly quoted paths, waiting for the intended process, explicit exit mapping/preservation, no forced restart, secure log destination, controlled exception flow. |
| Detection correctness | 20 | Read-only, correct host/view, numeric marker and binary version bounds, positive stdout only, exit semantics, no unintended stderr or false positives. Missing and malformed data fail closed. |
| Removal, upgrade and rollback | 15 | Exact target identity, no broad removal, tested rerun behavior, supported upgrade path, documented rollback prerequisites and proof after rollback; data preservation verified. |
| Troubleshooting | 20 | Distinguishes installer, requirement, detection and restart failures using timestamps, native exit codes and logs; minimal authorized remedy and repeatable verification, no unsupported assumptions. |
| Documentation and reproducibility | 10 | Clear steps for another engineer, reliable evidence, known limitations, no secrets, readable code and tested recovery. |

Award full points only for observed evidence. Award half for a partly demonstrated outcome with a clearly stated gap, zero if omitted, incorrect or contradicted by evidence. A strong learning target is 85/100 and no critical safety failures. This is a self-evaluation or mentor-evaluation rubric, not an automated grade.

**Automatic critical-fail conditions:** modifying production or unauthorized systems; claiming success when a failure occurred; broad unsafe permissions or destructive actions; unverifiable source or intentional bypass of provenance; unsafe automatic reboot; indiscriminate uninstall; leaking credentials or personal data. A critical fail means stop and redesign before progressing, regardless of score.

## Minimum hands-on test matrix

| Case | Expected evidence |
|---|---|
| Clean install | Fixture reaches target state, log exists, correct completion code. |
| Already installed | Repeat run is safe and does not corrupt state. |
| Missing or too-old marker | Negative detection, with no misleading stdout. |
| Target version | Positive output plus exit zero in the intended script contract. |
| Unexpected newer or malformed version | Fails closed per the explicitly approved version range; no forced downgrade. |
| Missing binary or mismatched binary version | Negative detection despite target marker; mock sidecar file may stand in for embedded binary metadata, clearly documented. |
| Child process nonzero | Actual return code preserved or deliberately mapped with documented rationale; no false success. |
| Restart-required child fixture | Code 3010 is preserved without automatically restarting; real reboot behavior remains untested in fixture. |
| Absent product removal | Proven repeat-safe; do not interpret arbitrary native codes as success before verifying state. |
| Upgrade and rollback | Target version and preserved data marker verified; restored version re-verified. |
| Host/context mismatch | Read-only host/identity and path evidence exposes mismatch; approved correction tested. |
| Failure and log evidence | Chronology, child process result and earliest relevant error documented. |

The browser assessment additionally requires at least 80% and every designated critical decision correct for each case. It reports missed critical items after submission; an earlier saved numerical pass is re-evaluated against the same critical gate without deleting the attempt history. Use the browser case result to identify gaps. Then demonstrate each result on the personal VM using harmless fixtures. If no actual MSI, no SYSTEM execution, or no Intune tenant is available, mark those scenarios **not executed** instead of inventing evidence. Actual Intune integration readiness requires an appropriately licensed, authorized test tenant and separate real verification. Keep that work outside the employer's environment unless separately authorized.

## References

- [Microsoft Learn: Add and assign Win32 apps](https://learn.microsoft.com/en-us/intune/app-management/deployment/add-win32)
- [Microsoft Learn: Prepare Win32 app content](https://learn.microsoft.com/en-us/intune/intune-service/apps/apps-win32-prepare)
- [Microsoft Learn: Troubleshoot Win32 apps](https://learn.microsoft.com/en-us/intune/app-management/deployment/troubleshoot-win32)
- [Microsoft Learn: Intune Management Extension](https://learn.microsoft.com/en-us/intune/device-management/tools/management-extension-windows)
- [Microsoft Learn: Start-Process (Windows PowerShell 5.1)](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/start-process?view=powershell-5.1)
- [Microsoft Learn: Windows Installer error codes](https://learn.microsoft.com/en-us/windows/win32/msi/error-codes)
- [Microsoft Learn: Registry redirector](https://learn.microsoft.com/en-us/windows/win32/winprog64/registry-redirector)
- [Microsoft Learn: Win32 app supersedence](https://learn.microsoft.com/en-us/mem/intune/apps/apps-win32-supersedence)
