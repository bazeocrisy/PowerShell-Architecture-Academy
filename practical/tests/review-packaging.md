# Independent student walkthrough — packaging P01–P10

Reviewer: coding curriculum agent. Method: read ten projects' teaching, scenario and evidence with task keys withheld; derive the command/decision, then compare to stored accepted answers and assessment keys. Cross-check installer contracts and Microsoft terminology against publisher and Microsoft Learn documentation using live public retrieval. This is desk-based student emulation, not execution of installers, PowerShell, an actual Intune tenant, licensing, or Windows VM. Browser interaction may be verified separately by the UI auditor.

| Project | Independently derived task outcomes | Assessment choices (1-based) | Outcome |
|---|---|---|---|
| P01 7-Zip MSI | Start-Process msiexec with /i, /qn, /norestart, /l*v, specified paths and Wait/PassThru; verified ProductCode plus version; /x known ProductCode with a separate log | 2,1,3 | All six matched; added quoted-path and executable-name variants |
| P02 Notepad++ | Start-Process exact EXE /S; read executable VersionInfo.ProductVersion via Get-Item -LiteralPath; verify vendor uninstall operation on checkpoint | 1,3,2 | Matched after adding safer LiteralPath variant |
| P03 Chrome | 900.0.11.0 >= 900.0.4.0 when both cast to [version]; do not downgrade compliant version; verify machine identity and distinguish user installation | 2,1,3 | Matched; accepted parenthesized numeric expression |
| P04 Edge | Evaluate built-in app type where eligible; version 901.4.0.0 meets 901.0.0.0; supported removal only | 1,1,3 | Matched; added actual Entra join and IME prerequisite exception |
| P05 VC++ | Remove v prefix from x86 version then compare numerically; x64 does not replace required x86 runtime; launch x86 installer using documented flags | 2,1,3 | Matched semantics; corrected missing log filename in prompt and added documented registry view and alternate entered version |
| P06 .NET | Invoke explicit x64 host --list-runtimes; no qualifying Desktop 8.0 patch; select verified x64 desktop installer with documented restart switches and recheck | 2,1,3 | Matched; added exact host path to evidence |
| P07 M365 Apps | ODT configure applies XML, download stages only; invoke explicit setup path and XML; inspect execution-context TEMP and wrapper result | 2,3,1 | Matched; accepted double-quoted path |
| P08 Teams | Filter provisioned packages on MSTeams DisplayName; provisioned does not imply per-user launch; online bootstrapper -p | 2,1,3 | Matched; accepted simplified Where-Object and clarified current directory for relative invocation |
| P09 Windows KB | Filter online packages by exact PackageName; pending restart means not final compliance; confirm successor build officially rather than force older KB | 2,1,3 | Matched; accepted simplified Where-Object and added checkpoint cumulative update caveat and source |
| P10 custom package | Read exact marker with Get-Content -Raw and Trim; exit 0 and emit Detected only for correct content; remove owned known file only | 1,2,3 | Matched; practice separately teaches missing/inaccessible state; fixture concerns known existing marker |

Totals: all 30 lab decisions and 30 assessment questions align with teaching and evidence; 13 code tasks independently solved. Two previously legitimate alternative commands initially absent from exact accepted forms were added, along with other reasonable equivalent variants. The log path in the VC++ task was not originally stated; corrected. No untested uninstall switch introduced.

Primary documentation checked:
- https://learn.microsoft.com/en-us/intune/app-management/deployment/add-win32 — positive detection: zero exit, nonempty stdout, no stderr; 32-bit toggle; dependency must also be Win32.
- https://learn.microsoft.com/en-us/intune/app-management/deployment/create-win32-package — current canonical packaging doc.
- https://learn.microsoft.com/en-us/windows/win32/msi/command-line-options — standard MSI syntax.
- https://www.7-zip.org/faq.html — MSI and EXE options differentiated.
- https://github.com/notepad-plus-plus/npp-usermanual/blob/master/content/docs/command-prompt.md — documented case-sensitive uppercase /S and /D constraints.
- https://support.google.com/chrome/a/answer/7650032 and https://support.google.com/chrome/a/answer/7650247 — enterprise MSI bundle, machine/user context, no downgrade over newer release.
- https://learn.microsoft.com/en-us/intune/app-management/deployment/add-edge-windows — built-in Edge deployment, channels, system context, workplace join restriction.
- https://learn.microsoft.com/en-us/cpp/windows/redistributing-visual-cpp-files — architecture-specific VC registry, version fields and install/log switches.
- https://learn.microsoft.com/en-us/dotnet/core/install/windows and https://learn.microsoft.com/en-us/dotnet/core/tools/dotnet — family/architecture, executable installation modes, reboot result.
- https://learn.microsoft.com/en-us/intune/app-management/deployment/add-microsoft-365-windows, https://learn.microsoft.com/en-us/microsoft-365-apps/deploy/overview-office-deployment-tool, https://learn.microsoft.com/en-us/microsoft-365-apps/deploy/office-deployment-tool-configuration-options — native M365 type, ODT modes, executing-account TEMP logs, targeted removal XML.
- https://learn.microsoft.com/en-us/microsoftteams/teams-client-bulk-install and https://learn.microsoft.com/en-us/powershell/module/dism/get-appxprovisionedpackage — verified online/offline flags and provisioned versus registered state.
- https://learn.microsoft.com/en-us/troubleshoot/windows-client/installing-updates-features-roles/command-line-switches-deploy-update-packages — WUSA switch availability depends on target Windows version; verify /? and the KB.
- https://learn.microsoft.com/en-us/windows/deployment/update/catalog-checkpoint-cumulative-updates — preceding checkpoint update prerequisites for manual Catalog install.
- https://learn.microsoft.com/en-us/powershell/module/dism/get-windowspackage and https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/get-hotfix?view=powershell-5.1 — read-only servicing and QFE inventory distinction.
- https://learn.microsoft.com/en-us/intune/app-management/deployment/troubleshoot-win32 — operational troubleshooting reference.

Retest: practical schema validator passed after all corrections and rebuilt the data bundle. All ten projects retain safety boundaries and personal disposable VM instructions. Source links are references to current docs, not authorization for actual deployment. Real installation, removal, exit codes and logs still require personal Windows VM verification against approved real package identity, version, and source. Exact code checking is constrained to the recognized answers, not an interpreter, so valid alternatives beyond those supplied may require reference comparison; the site must disclose this.
