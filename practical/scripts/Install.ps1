# Demonstration only: installs a fictional JSON marker into one temporary sandbox.
[CmdletBinding()]
param([Parameter(Mandatory)][string]$LabRoot)
$ErrorActionPreference = 'Stop'
try {
    . (Join-Path $PSScriptRoot 'Write-Log.ps1')
    $destination = Get-AcademyLabFile -LabRoot $LabRoot -Name 'app.json'
    $source = Join-Path $PSScriptRoot 'Source\AcademyApp.json'
    $app = Get-Content -LiteralPath $source -Raw | ConvertFrom-Json
    if ($app.Name -ne 'Academy Mock Application' -or $app.Version -ne '2.10.0') {
        throw 'The fictional source manifest is invalid.'
    }
    if (Test-Path -LiteralPath $destination -PathType Leaf) {
        $existing = Get-Content -LiteralPath $destination -Raw | ConvertFrom-Json
        if ($existing.Name -ne 'Academy Mock Application') { throw 'Unexpected marker; refusing overwrite.' }
        $installedVersion = [version]$existing.Version
        if ($installedVersion -ge [version]$app.Version) {
            Write-AcademyLog -LabRoot $LabRoot -Level INFO -Message 'Target or newer version already present; no changes.'
            Write-Output 'Mock application already at target or newer version.'
            exit 0
        }
    }
    Write-AcademyLog -LabRoot $LabRoot -Level INFO -Message 'Starting mock install.'
    # Write only the known mock app file. Never launch an arbitrary installer.
    Set-Content -LiteralPath $destination -Value ($app | ConvertTo-Json -Compress) -Encoding UTF8
    Write-AcademyLog -LabRoot $LabRoot -Level INFO -Message 'Mock installation complete; verify using Detect.ps1.'
    Write-Output 'Mock application installed.'
    exit 0
} catch {
    Write-Error ('Mock install failed: ' + $_.Exception.Message) -ErrorAction Continue
    exit 1
}
