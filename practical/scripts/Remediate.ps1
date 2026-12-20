# Repair the fictional marker if absent or too old. Re-run detection after repair.
[CmdletBinding()]
param([Parameter(Mandatory)][string]$LabRoot)
$ErrorActionPreference = 'Stop'
try {
    . (Join-Path $PSScriptRoot 'Lab.Common.ps1')
    $null = Assert-AcademyLabRoot -LabRoot $LabRoot
    # Separate process makes the exit-code boundary explicit.
    $ps = Join-Path $PSHOME 'powershell.exe'
    $detector = Join-Path $PSScriptRoot 'Detect.ps1'
    $installer = Join-Path $PSScriptRoot 'Install.ps1'
    & $ps -NoProfile -File $detector -LabRoot $LabRoot
    $detectionCode = $LASTEXITCODE
    if ($detectionCode -eq 0) { Write-Output 'No repair required.'; exit 0 }
    # Do not overwrite malformed evidence; only absence or known older versions may be repaired.
    $file = Get-AcademyLabFile -LabRoot $LabRoot -Name 'app.json'
    if (Test-Path -LiteralPath $file -PathType Leaf) {
        $app = Get-Content -LiteralPath $file -Raw | ConvertFrom-Json
        if ($app.Name -ne 'Academy Mock Application') { throw 'Unexpected marker; refusing repair.' }
        $null = [version]$app.Version
    }
    & $ps -NoProfile -File $installer -LabRoot $LabRoot
    $installCode = $LASTEXITCODE
    if ($installCode -ne 0) { exit $installCode }
    & $ps -NoProfile -File $detector -LabRoot $LabRoot
    exit $LASTEXITCODE
} catch {
    Write-Error ('Mock remediation failed: ' + $_.Exception.Message) -ErrorAction Continue
    exit 1
}
