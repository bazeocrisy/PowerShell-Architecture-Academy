# Removes only the known fictional marker after validating its identity.
[CmdletBinding()]
param([Parameter(Mandatory)][string]$LabRoot)
$ErrorActionPreference = 'Stop'
try {
    . (Join-Path $PSScriptRoot 'Write-Log.ps1')
    $path = Get-AcademyLabFile -LabRoot $LabRoot -Name 'app.json'
    if (Test-Path -LiteralPath $path -PathType Leaf) {
        $app = Get-Content -LiteralPath $path -Raw | ConvertFrom-Json
        if ($app.Name -ne 'Academy Mock Application') { throw 'Unexpected file content; refusing removal.' }
        Remove-Item -LiteralPath $path -ErrorAction Stop
    }
    if (Test-Path -LiteralPath $path) { throw 'Mock application marker remains.' }
    Write-AcademyLog -LabRoot $LabRoot -Level INFO -Message 'Mock application absent; uninstall complete.'
    Write-Output 'Mock application absent.'
    exit 0
} catch {
    Write-Error ('Mock uninstall failed: ' + $_.Exception.Message) -ErrorAction Continue
    exit 1
}
