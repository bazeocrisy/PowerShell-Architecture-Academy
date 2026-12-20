# Independent learner review — Modules 21–30

Reviewed all 10 app-packaging modules as an endpoint engineer learning PowerShell. Read all 30 section teaching passages, diagrams, guided command/output pairs and challenge prompts, then reasoned through section and end-module questions from the taught content. Compared results against the provided keys; this is content walkthrough and static reasoning about synthetic outputs, not a live Windows, MSI, Intune or browser execution test.

| Module | Student question-key agreement | Lab walkthrough | Result |
|---|---:|---:|---|
| 21 Installation process | 11/11 | 9/9 | Correct separation of content packaging, execution, and detection |
| 22 Package formats | 11/11 | 9/9 | Correct source, package registration and servicing concepts |
| 23 Silent installation | 11/11 | 9/9 | Correct vendor switch, signature and reboot handling |
| 24 MSI identity | 11/11 | 9/9 | Clarified symbolic family labels are not literal GUIDs |
| 25 App registry inventory | 11/11 | 9/9 | Added Microsoft troubleshooting reference for Win32_Product |
| 26 Detection | 11/11 | 9/9 | Corrected incomplete detection rule explanation and modeled empty STDERR |
| 27 Wrappers | 11/11 | 9/9 | Correct script-relative media, safe argument preview and wait/exit result |
| 28 Uninstallation | 11/11 | 9/9 | Correct precise target, verify absence before treating 1605 as harmless |
| 29 Upgrades | 11/11 | 9/9 | Correct supported transition, dependency, supersedence relationship |
| 30 Logging | 11/11 | 9/9 | Distinguished failed-MSI and successful-exit/failed-detection cases |
| **Total** | **110/110** | **90/90** | No key mismatches |

## Microsoft documentation spot checks

- [Intune Win32 app detection rules](https://learn.microsoft.com/intune/app-management/deployment/add-win32): zero exit and nonempty STDOUT **and no STDERR data**. Corrected original less categorical wording and updated lab predicate, visual, section question, module assessment.
- [Intune supersedence](https://learn.microsoft.com/en-us/mem/intune/apps/apps-win32-supersedence): verifies "Uninstall previous version" behavior and distinctions between required and available targeting.
- [Intune Management Extension logging](https://learn.microsoft.com/en-us/intune/intune-service/apps/intune-management-extension) and [Win32 troubleshooting](https://learn.microsoft.com/en-ie/intune/app-management/deployment/troubleshoot-win32): log location and roles are consistent with teaching.
- [Windows Installer consistency checks](https://learn.microsoft.com/en-us/troubleshoot/windows-server/admin-development/windows-installer-reconfigured-all-applications): added direct source for avoiding broad Win32_Product inventory.

## Limits and recommendations
Challenge commands are deterministic fixture-based syntactic exercises. Correct reasoning about those outputs is not a substitute for running approved media inside a disposable Windows VM, reviewing vendor-specific command lines, testing actual user and system contexts, or validating Intune results. The course correctly labels synthetic scenarios, recommends isolated practice and never launches actual installation, registry-writing or removal commands. This reviewer did not exercise the web UI or execute real PowerShell; those require the separate integration and host testing.
