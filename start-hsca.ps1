#Requires -Version 5.1
[CmdletBinding()]
param([switch]$ResetKey)

$ErrorActionPreference = 'Stop'
if ([Environment]::OSVersion.Platform -ne [PlatformID]::Win32NT) {
    throw 'This launcher uses Windows credential encryption.'
}

$node = (Get-Command node.exe -CommandType Application | Select-Object -First 1).Source
$keyDirectory = Join-Path $env:LOCALAPPDATA 'HSCA-NguVan'
$keyFile = Join-Path $keyDirectory 'gemini-key.xml'

if ($ResetKey -or -not (Test-Path -LiteralPath $keyFile -PathType Leaf)) {
    $secureKey = Read-Host 'Paste your Gemini API key and press Enter' -AsSecureString
    $saveKey = $true
} else {
    $secureKey = Import-Clixml -LiteralPath $keyFile
    $saveKey = $false
}

if ($secureKey -isnot [System.Security.SecureString] -or $secureKey.Length -eq 0) {
    throw 'The API key is empty or invalid. Run start-hsca.ps1 -ResetKey to replace it.'
}

$previousKey = $env:GEMINI_API_KEY
$key = [System.Net.NetworkCredential]::new('', $secureKey).Password.Trim()
try {
    if ([string]::IsNullOrWhiteSpace($key)) { throw 'The API key cannot be blank.' }
    if ($saveKey) {
        New-Item -Path $keyDirectory -ItemType Directory -Force | Out-Null
        Export-Clixml -InputObject $secureKey -LiteralPath $keyFile
    }

    $env:GEMINI_API_KEY = $key
    & $node (Join-Path $PSScriptRoot 'server.cjs')
    if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
} finally {
    $env:GEMINI_API_KEY = $previousKey
    $key = $null
    $secureKey.Dispose()
}
