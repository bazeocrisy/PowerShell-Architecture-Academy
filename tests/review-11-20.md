# Independent student review: Windows architecture (11–20)

Reviewer: foundational PowerShell chapter author; not author of these chapters. Reviewed original lesson prose, visual flow, simulated commands/outputs and assessment wording; derived answers without consulting answer keys and then compared. No commands executed on a real Windows host or employer device. This is a content/fixture review, not proof of production behavior.

| Module | Concepts read and applied | Simulated tasks reasoned through | Section checks agreed | Assessment agreed |
|---|---|---:|---:|---:|
| 11 | OS layers; version, edition, build/UBR; eligibility inventory | 9 | 6/6 | 5/5 |
| 12 | Kernel/user mode; processes vs threads; process evidence | 9 | 6/6 | 5/5 |
| 13 | x86/x64/ARM64; WOW64 bitness; package architecture | 9 | 6/6 | 5/5 |
| 14 | System32/SysWOW64; Sysnative; executable path selection | 9 | 6/6 | 5/5 |
| 15 | Environment scope; Join-Path; PATH resolution | 9 | 6/6 | 5/5 |
| 16 | Program Files; ProgramData; AppData and profile-scoped detection | 9 | 6/6 | 5/5 |
| 17 | Registry roots and types; property inspection; missing vs access errors | 9 | 6/6 | 5/5 |
| 18 | WOW64 registry views; explicit OpenBaseKey view; detection architecture | 9 | 6/6 | 5/5 |
| 19 | Service runtime vs startup; task definition and run result; correlation | 9 | 6/6 | 5/5 |
| 20 | Access tokens/UAC; LocalSystem; user-vs-system detection | 9 | 6/6 | 5/5 |
| Total | 30 taught sections | 90 | 60/60 | 50/50 |

The assessment questions all have a clear correct answer supported by earlier text. Synthetic values and state variability are explained; no live actions are required. Challenges follow guided concepts. Important architecture facts are correctly separated: OS vs process vs app, file vs registry view, user vs SYSTEM token, supported requirements vs detected presence, installed machine state vs current runtime status. Registry handles are disposed in normal fixture paths and the text flags exception handling for real scripts.

## Findings and corrective action
- Module 13.3 switched from the WOW64 fixture in section 2 to native x64 output without stating the switch explicitly. Author clarified the section 3 scenario; reviewed new scenario.
- Verified each distinct documentation URL using Microsoft Learn web lookups (current source pages or redirects). One unpinned Is64BitOperatingSystem URL yielded a web retrieval error; .NET Framework 4.8-pinned reference successfully resolved and replaced it in modules 13/14. Canonicalized current Intune Win32 and add/assign links, KnownFolderID, LocalSystem and UAC links to Microsoft Learn's verified redirect target.
- Added Win32_Service official WMI/CIM property reference to module 19 and whoami official Windows command reference to module 20 to strengthen provenance for labs.
- Reviewed for hazardous guidance: examples are read-only or path construction; no production modification, no UAC disablement, no registry deletion, no service/task manipulation recommended. The module 18 physical Wow6432Node example is explicitly labeled observational; guidance favors logical view APIs.

## Limits
This review validates conceptual consistency and answer mapping; outputs are fictional fixtures, not observed real Windows or Intune results. Windows runtime execution, provider permission edge cases and host architecture compatibility still require a disposable Windows VM. Browser lab matching is deliberately restricted to canonical lesson examples rather than evaluating arbitrary PowerShell. Recommended to explain this to learners, preserve reveal-and-insert support and ensure no dependency on nonexistent state across tasks. No blockers remaining in reviewed content after fixes.
