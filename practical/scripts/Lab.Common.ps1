# Shared, intentionally restricted helpers for the Academy's fictional marker app.
# No elevation, registry changes, network access, service changes, or actual installer.
Set-StrictMode -Version 2.0

function Assert-AcademyLabRoot {
    [CmdletBinding()]
    param([Parameter(Mandatory)][string]$LabRoot)

    # Constrain operations to a GUID-named direct child of the current user's temp folder.
    $temp = [IO.Path]::GetFullPath([IO.Path]::GetTempPath()).TrimEnd([char]'\')
    $full = [IO.Path]::GetFullPath($LabRoot).TrimEnd([char]'\')
    if (-not [string]::Equals([IO.Path]::GetDirectoryName($full), $temp, [StringComparison]::OrdinalIgnoreCase) -or
        [IO.Path]::GetFileName($full) -notmatch '^PSAcademyLab-[0-9a-f]{32}$') {
        throw 'Root must be an Academy GUID-named direct child of this user temp directory.'
    }
    $folder = Get-Item -LiteralPath $full -Force -ErrorAction Stop
    if (-not $folder.PSIsContainer -or ($folder.Attributes -band [IO.FileAttributes]::ReparsePoint)) {
        throw 'Refusing a non-directory or reparse-point root.'
    }
    # A marker created by Initialize-Lab proves the expected lab layout is present.
    $marker = Join-Path $full '.academy-lab'
    $item = Get-Item -LiteralPath $marker -Force -ErrorAction Stop
    if ($item.PSIsContainer -or ($item.Attributes -band [IO.FileAttributes]::ReparsePoint)) {
        throw 'Invalid lab marker.'
    }
    if ((Get-Content -LiteralPath $marker -Raw -ErrorAction Stop).Trim() -ne [IO.Path]::GetFileName($full)) {
        throw 'Lab marker does not match this root.'
    }
    return $full
}

function Get-AcademyLabFile {
    [CmdletBinding()]
    param(
        [Parameter(Mandatory)][string]$LabRoot,
        [Parameter(Mandatory)][ValidateSet('app.json','activity.log')][string]$Name
    )
    $root = Assert-AcademyLabRoot -LabRoot $LabRoot
    $path = Join-Path $root $Name
    # Get-Item observes existing files and reparse points; only missing files are normal.
    $item = $null
    try {
        $item = Get-Item -LiteralPath $path -Force -ErrorAction Stop
    } catch [System.Management.Automation.ItemNotFoundException] {
        # Only an absent known file is expected; access or provider errors must terminate.
        $item = $null
    }
    if ($null -ne $item -and ($item.PSIsContainer -or ($item.Attributes -band [IO.FileAttributes]::ReparsePoint))) {
        throw "Refusing unsafe lab file: $Name"
    }
    return $path
}

function Test-AcademyVersion {
    [CmdletBinding()]
    param([Parameter(Mandatory)][string]$Installed,[Parameter(Mandatory)][version]$Minimum)
    try { return ([version]$Installed -ge $Minimum) } catch { return $false }
}
