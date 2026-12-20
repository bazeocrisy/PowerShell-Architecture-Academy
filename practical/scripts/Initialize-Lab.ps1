# Creates a brand-new sandbox in the current user's temporary directory.
[CmdletBinding()]
param()
$ErrorActionPreference = 'Stop'
$root = Join-Path ([IO.Path]::GetTempPath()) ('PSAcademyLab-' + [guid]::NewGuid().ToString('N'))
# Never reuse an existing directory, even if a GUID collision is extremely unlikely.
if (Test-Path -LiteralPath $root) { throw 'Unexpected lab root collision.' }
New-Item -Path $root -ItemType Directory -ErrorAction Stop | Out-Null
Set-Content -LiteralPath (Join-Path $root '.academy-lab') -Value ([IO.Path]::GetFileName($root)) -Encoding UTF8
Write-Output $root
