# Reusable logger: timestamp, level, message. Dot-source this file to load the function.
. (Join-Path $PSScriptRoot 'Lab.Common.ps1')
function Write-AcademyLog {
    [CmdletBinding()]
    param(
        [Parameter(Mandatory)][string]$LabRoot,
        [Parameter(Mandatory)][ValidateSet('INFO','WARN','ERROR')][string]$Level,
        [Parameter(Mandatory)][string]$Message
    )
    $path = Get-AcademyLabFile -LabRoot $LabRoot -Name 'activity.log'
    $entry = [ordered]@{ Timestamp = [DateTime]::UtcNow.ToString('o'); Level = $Level; Message = $Message }
    $entry | ConvertTo-Json -Compress | Add-Content -LiteralPath $path -Encoding UTF8 -ErrorAction Stop
}
