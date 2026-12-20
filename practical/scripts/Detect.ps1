# Intune custom detection contract demonstration: exit 0 + one stdout string on detection.
[CmdletBinding()]
param([Parameter(Mandatory)][string]$LabRoot,[version]$MinimumVersion = '2.10.0')
$ErrorActionPreference = 'Stop'
try {
    . (Join-Path $PSScriptRoot 'Lab.Common.ps1')
    $path = Get-AcademyLabFile -LabRoot $LabRoot -Name 'app.json'
    if (-not (Test-Path -LiteralPath $path -PathType Leaf)) { exit 1 }
    $app = Get-Content -LiteralPath $path -Raw | ConvertFrom-Json
    if ($app.Name -eq 'Academy Mock Application' -and (Test-AcademyVersion -Installed $app.Version -Minimum $MinimumVersion)) {
        Write-Output ('Detected: ' + $app.Version)
        exit 0
    }
    exit 1
} catch {
    # Avoid emitting false-positive stdout. Malformed or inaccessible evidence is not detected.
    Write-Error ('Detection failed: ' + $_.Exception.Message) -ErrorAction Continue
    exit 1
}
