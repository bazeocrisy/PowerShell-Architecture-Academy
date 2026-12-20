# Demonstration custom Intune requirement script: configured String equals Ready.
# Does not make a claim about actual Intune enrollment, licensing, or architecture readiness.
[CmdletBinding()]
param([Parameter(Mandatory)][string]$LabRoot)
$ErrorActionPreference = 'Stop'
try {
    . (Join-Path $PSScriptRoot 'Lab.Common.ps1')
    $null = Assert-AcademyLabRoot -LabRoot $LabRoot
    Write-Output 'Ready'
    exit 0
} catch {
    Write-Error ('Requirement check failed: ' + $_.Exception.Message) -ErrorAction Continue
    exit 1
}
