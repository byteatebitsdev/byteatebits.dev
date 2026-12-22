<#
  Builds the website and deploys it to AWS in one go.

  Run from any folder:
      & "$HOME\byteatebits.dev\deploy.ps1"
  or, from inside the repo folder:
      .\deploy.ps1

  It uses the "byteatebits" AWS profile, signs you in again only if your AWS
  session has expired, builds site/, then deploys the ByteatebitsSite stack.
  If any step fails it stops there and says which one.
#>

$ErrorActionPreference = 'Continue'   # native tools report failure through exit codes, checked below
$repo = $PSScriptRoot
$env:AWS_PROFILE = 'byteatebits'

function Invoke-Step {
    param([string]$Name, [string]$Folder, [scriptblock]$Command)
    Write-Host ""
    Write-Host "==> $Name" -ForegroundColor Cyan
    Push-Location $Folder
    try {
        $global:LASTEXITCODE = 0
        & $Command
        $code = $LASTEXITCODE
    } finally {
        Pop-Location
    }
    if ($code -ne 0) {
        Write-Host ""
        Write-Host "FAILED at step: $Name (exit code $code)." -ForegroundColor Red
        Write-Host "Nothing after this step ran. Read the messages above for the reason." -ForegroundColor Red
        exit 1
    }
}

# 1. AWS sign-in: only open the browser if the current session has expired.
Write-Host "==> Checking AWS sign-in (profile: $env:AWS_PROFILE)" -ForegroundColor Cyan
aws sts get-caller-identity --query Account --output text *> $null
if ($LASTEXITCODE -ne 0) {
    Write-Host "AWS session expired or missing. Opening the browser to sign in..." -ForegroundColor Yellow
    Invoke-Step 'AWS sign-in' $repo { aws sso login }
} else {
    Write-Host "Already signed in."
}

# 2. Build the website.
Invoke-Step 'Install site packages' (Join-Path $repo 'site') { npm install --no-audit --no-fund }
Invoke-Step 'Build site' (Join-Path $repo 'site') { npm run build }

# 3. Deploy.
Invoke-Step 'Install infrastructure packages' (Join-Path $repo 'infra') { npm install --no-audit --no-fund }
Invoke-Step 'Deploy to AWS' (Join-Path $repo 'infra') { npx cdk deploy ByteatebitsSite --require-approval never }

Write-Host ""
Write-Host "Done. https://byteatebits.dev is updated (press Ctrl+F5 if the browser shows the old version)." -ForegroundColor Green
