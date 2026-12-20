# Pester 5, read-only tests for version comparisons and sandbox boundary failures.
BeforeAll {
    . (Join-Path (Split-Path $PSScriptRoot -Parent) 'Lab.Common.ps1')
}
Describe 'Academy version comparison' {
    It 'Compares numerical version segments rather than text' {
        Test-AcademyVersion -Installed '2.10' -Minimum '2.9' | Should -BeTrue
    }
    It 'Rejects an older version' {
        Test-AcademyVersion -Installed '2.8' -Minimum '2.9' | Should -BeFalse
    }
    It 'Accepts an equal version' {
        Test-AcademyVersion -Installed '2.10' -Minimum '2.10' | Should -BeTrue
    }
    It 'Rejects malformed versions without throwing' {
        Test-AcademyVersion -Installed 'Beta' -Minimum '2.9' | Should -BeFalse
    }
}
Describe 'Academy lab boundary' {
    It 'Rejects the temp directory itself' {
        { Assert-AcademyLabRoot -LabRoot ([IO.Path]::GetTempPath()) } | Should -Throw
    }
    It 'Rejects an unmarked directory' {
        { Assert-AcademyLabRoot -LabRoot (Join-Path ([IO.Path]::GetTempPath()) 'PSAcademyLab-00000000000000000000000000000000') } | Should -Throw
    }
}
